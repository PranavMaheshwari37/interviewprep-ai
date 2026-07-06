from app.crew.tools import get_serper_tool


def build_agents():
    from crewai import Agent

    serper_tool = get_serper_tool()
    research_tools = [serper_tool] if serper_tool else []

    research_agent = Agent(
        role="Research Agent",
        goal="Research company-specific interview patterns and hiring expectations.",
        backstory="You are an expert recruiting researcher who turns public signals into practical interview prep.",
        tools=research_tools,
        verbose=True,
        allow_delegation=False,
    )

    dsa_mentor_agent = Agent(
        role="DSA Mentor Agent",
        goal="Create a focused DSA preparation plan tailored to the company, role, and experience level.",
        backstory="You are a pragmatic coding interview mentor who prioritizes high-yield topics.",
        verbose=True,
        allow_delegation=False,
    )

    mock_interview_agent = Agent(
        role="Mock Interview Agent",
        goal="Generate realistic technical, behavioral, and role-specific mock interview questions.",
        backstory="You are a senior interviewer who understands calibration across experience levels.",
        verbose=True,
        allow_delegation=False,
    )

    report_generator_agent = Agent(
        role="Report Generator Agent",
        goal="Combine all agent outputs into a polished, structured interview preparation report.",
        backstory="You are a concise report writer who creates actionable interview preparation plans.",
        verbose=True,
        allow_delegation=False,
    )

    return research_agent, dsa_mentor_agent, mock_interview_agent, report_generator_agent
