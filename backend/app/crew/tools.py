from app.core.config import settings


def get_serper_tool():
    if not settings.SERPER_API_KEY:
        return None

    try:
        from crewai_tools import SerperDevTool

        return SerperDevTool(api_key=settings.SERPER_API_KEY)
    except Exception:
        return None
