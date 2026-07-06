from datetime import datetime

from pydantic import BaseModel, Field


class ReportCreate(BaseModel):
    company: str = Field(min_length=1, max_length=120)
    role: str = Field(min_length=1, max_length=120)
    experience: str = Field(min_length=1, max_length=80)


class ReportSummary(BaseModel):
    id: int
    company: str
    role: str
    experience: str
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class ReportDetail(ReportSummary):
    research_output: str | None = None
    dsa_output: str | None = None
    mock_interview_output: str | None = None
    final_report: str | None = None
    error_message: str | None = None
