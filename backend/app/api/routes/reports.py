from fastapi import APIRouter, Depends, Response, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.report import ReportCreate, ReportDetail, ReportSummary
from app.services.report_service import create_report, delete_report, get_report, list_reports


router = APIRouter()


@router.post("", response_model=ReportDetail, status_code=status.HTTP_201_CREATED)
def create(
    payload: ReportCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_report(db, current_user, payload)


@router.get("", response_model=list[ReportSummary])
def index(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return list_reports(db, current_user)


@router.get("/{report_id}", response_model=ReportDetail)
def show(
    report_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_report(db, current_user, report_id)


@router.delete("/{report_id}", status_code=status.HTTP_204_NO_CONTENT)
def destroy(
    report_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    delete_report(db, current_user, report_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)
