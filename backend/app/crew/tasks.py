def build_tasks(company: str, role: str, experience: str, agents):
    from crewai import Task

    research_agent, dsa_mentor_agent, mock_interview_agent, report_generator_agent = agents

    research_task = Task(
        description=(
            f"Research interview preparation signals for company={company}, role={role}, "
            f"experience={experience}. Include likely interview rounds, role expectations, "
            "common technical areas, behavioral themes, and useful public preparation signals."
        ),
        expected_output="A structured company and role research summary.",
        agent=research_agent,
    )

    dsa_task = Task(
        description=(
            "Using the research summary, produce a DSA preparation plan. Include topics, "
            "representative problems, difficulty mix, and a focused practice sequence."
        ),
        expected_output="A role-specific DSA plan with topics, problems, and schedule.",
        agent=dsa_mentor_agent,
        context=[research_task],
    )

    mock_task = Task(
        description=(
            "Using the research and DSA plan, create a mock interview pack. Include technical, "
            "behavioral, project discussion, and system/design questions where appropriate."
        ),
        expected_output="A mock interview question set with answer guidance and evaluation criteria.",
        agent=mock_interview_agent,
        context=[research_task, dsa_task],
    )

    report_task = Task(
        description=(
            "Combine the research, DSA plan, and mock interview pack into a polished final report. "
            "Use Markdown sections and make the plan immediately actionable."
        ),
        expected_output="A complete Markdown interview preparation report.",
        agent=report_generator_agent,
        context=[research_task, dsa_task, mock_task],
    )

    return research_task, dsa_task, mock_task, report_task
