from fastapi import HTTPException, status
from sqlalchemy import desc, select
from sqlalchemy.orm import Session

from app.crew.workflow import run_interview_prep_workflow
from app.models.report import Report
from app.models.user import User
from app.schemas.report import ReportCreate


def create_report(db: Session, user: User, payload: ReportCreate) -> Report:
    report = Report(
        user_id=user.id,
        company=payload.company.strip(),
        role=payload.role.strip(),
        experience=payload.experience.strip(),
        status="running",
    )
    db.add(report)
    db.commit()
    db.refresh(report)

    try:
        outputs = run_interview_prep_workflow(report.company, report.role, report.experience)
        report.research_output = outputs["research_output"]
        report.dsa_output = outputs["dsa_output"]
        report.mock_interview_output = outputs["mock_interview_output"]
        report.final_report = outputs["final_report"]
        report.status = "completed"
    except Exception as exc:
        report.status = "failed"
        report.error_message = str(exc)

    db.add(report)
    db.commit()
    db.refresh(report)
    return report


def list_reports(db: Session, user: User) -> list[Report]:
    return list(
        db.scalars(
            select(Report).where(Report.user_id == user.id).order_by(desc(Report.created_at))
        )
    )


def get_report(db: Session, user: User, report_id: int) -> Report:
    report = db.get(Report, report_id)
    if report is None or report.user_id != user.id:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Report not found")
    return report


def delete_report(db: Session, user: User, report_id: int) -> None:
    report = get_report(db, user, report_id)
    db.delete(report)
    db.commit()
