import { SkillProps, skills } from "./skills";

export type WorkItem = {
    title: string;
    company: string;
    period: string;
    location: string;
    description?: string;
    skills?: SkillProps[];
    achievements?: string[];
};

function getSkillByTitle(title : string): SkillProps | undefined {
    return skills.find((skill) => skill.title.toLowerCase() === title.toLowerCase());
}

function requireSkill(title: string): SkillProps {
    const skill = getSkillByTitle(title);
    if (!skill) throw new Error(`Skill not found: ${title}`);
    return skill;
  }


export const workHistory: WorkItem[] = [
    {
        title: "HPC Benchmarking / Python Developer",
        company: "IMS Nanofabrication",
        description: "Multi-beam mask writers for the semiconductor industry. Focused on continuous improvement of development, testing, and deployment workflows.",
        period: "April 2026 - December 2026",
        location: "Vienna, Austria",
        achievements: [
            "Standardized the internal CLI tool used for performance benchmarking, built with Python and Click.",
            "Improved benchmarking graphs for CPU and GPU statistics, making performance results easier to read and compare.",
            "Maintained and expanded internal Python modules.",
            "Implemented and executed automated tests using object-oriented Python and pytest to ensure software quality and reliability.",
            "Developed and maintained database integrations with InfluxDB and similar data stores.",
            "Performed data analysis tasks, including data cleaning, processing, and statistical evaluation with Pandas and Jupyter Notebook.",
            "Automated data extraction, analysis, and visualization workflows to make them more reliable."
        ],
        skills: [
            requireSkill("Python"),
            requireSkill("Click"),
            requireSkill("Pandas"),
            requireSkill("Jupyter Notebook"),
            requireSkill("Plotly"),
            requireSkill("Pytest"),
            requireSkill("InfluxDB"),
            requireSkill("Logging"),
            requireSkill("Linux"),
            requireSkill("Git"),
            requireSkill("Gerrit"),
        ]
    },
    {
        title: "QA Automation Engineer — Deployment & System Validation",
        company: "Oraion",
        period: "August 2025 - January 2026",
        location: "Remote",
        achievements: [
            "Developed and maintained Python-based automated validation checks to verify system readiness and correct behavior across deployed environments.",
            "Executed automated and manual integration tests to validate service availability, configuration correctness, and end-to-end system functionality.",
            "Integrated validation workflows into Git-based CI/CD pipelines, enabling repeatable quality gates during release and deployment processes.",
            "Designed health and readiness checks to ensure systems were operational and met expected functional criteria before release completion.",
            "Improved release reliability by replacing manual verification steps with repeatable, automated validation workflows."
        ],
        skills: [
            requireSkill("Python"),
            requireSkill("Pytest"),
            requireSkill("Docker"),
        ]
    },
    {
        title: "Senior Software Engineer",
        company: "Neke-Neke GmbH",
        description: "Medical software and software services",
        period: "April 2023 - December 2024",
        location: "Salzburg (Full remote)",
        achievements: [
            "Led the project to build a complete patient appointment booking system.",
            "Designed RESTful APIs, planned domain logic, and implemented complete API tests with pytest.",
            "Set up a fully Dockerized deployment.",
            "Set up Git workflows for testing and deployment.",
            "Introduced Django as the company's backend framework and trained the team to use it.",
            "Introduced Sentry across all running projects for continuous performance monitoring."
        ],
        skills:  [
            requireSkill("Django"),
            requireSkill("Docker"),
            requireSkill("RESTful APIs"),
            requireSkill("AWS"),
            requireSkill("Postgres"),
            requireSkill("Redis"),
            requireSkill("Sentry"),
            requireSkill("Celery"),
        ]
    },
    {
        title: "Python Developer and Tester",
        company: "Pixofarm GmbH",
        description: "Agriculture Intelligence",
        period: "July 2021 - March 2023",
        location: "Vienna",
        achievements: [
            "Took charge of testing the mobile app, customer web app, and admin site.",
            "Automated API testing with Python and pytest.",
            "Took ownership of a legacy Django codebase and restructured it into a maintainable state.",
            "Built the company's first AWS Lambda-based feature.",
            "Created dashboards to visualize metrics from collected data."
        ],
        skills:  [
            requireSkill("Django"),
            requireSkill("Docker"),
            requireSkill("RESTful APIs"),
            requireSkill("Pytest"),

        ]
    },
    {
        title: "Test Engineer",
        company: "Omicron GmbH",
        description: "Power Industry testing and diagnosis instruments",
        period: "October 2019 - April 2021",
        location: "Klaus (Vorarlberg)",
        achievements: [
            "Maintained and expanded a pytest-based test framework, writing integration tests for OEM products.",
            "Monitored daily test runs on Buildbot (continuous testing) and debugged failures.",
            "Monitored system performance and added performance tests using Grafana, Prometheus, and InfluxDB.",
        ],
        skills:  [
            requireSkill("Python"),
            requireSkill("Docker"),
            requireSkill("PyTest"),
            requireSkill("Prometheus"),
            requireSkill("Grafana"),            
        ]
    },
    {
        title: "Principal Engineer (QA & Test Automation)",
        company: "IFM Engineering Pvt. Ltd",
        description: "Industrial embedded vision devices - Python-based test automation for camera firmware and system-level functionality.",
        period: "March 2014 - September 2019",
        location: "Pune, India",
        achievements: [
            "Designed and implemented Python-based test frameworks for embedded camera devices (O3D & O3M), performing grey-box testing of firmware-exposed interfaces and system behavior.",
            "Developed automated tests for XML-RPC services, socket-based commands, and device control interfaces, validating functional correctness and system stability.",
            "Implemented scenario-based, validation, and stress tests to verify camera behavior under normal and edge-case conditions.",
            "Built a data-driven test framework to validate camera parameters and internal processing blocks (DSP, KP, GP) over CAN protocol and Ethernet communication.",
            "Executed tests both locally and remotely via Jenkins-based CI pipelines, enabling repeatable and unattended test execution on physical devices.",
            "Collaborated closely with firmware and hardware engineers to analyze failures, validate fixes, and ensure reliable device behavior before releases.",
            "Maintained test infrastructure, test documentation, and execution workflows to support long-term product validation."
        ],
        skills: [
            requireSkill("Python"),
            requireSkill("unittest"),
            requireSkill("Test Framework Designing"),
        ]
    },
    {
        title: "QA Tester",
        company: "bigbasket.com",
        description: "India's largest ecommerce service for groceries. First opportunity to work with automation and Python.",
        period: "March 2012 - March 2014",
        location: "Bangalore, India",
        achievements: [
            "Performed web testing manually and using Selenium WebDriver for the e-commerce platform.",
            "Created automation framework for the website using Selenium WebDriver.",
            "Wrote unit tests for the complete backend using Django's unittest module.",
            "Conducted mobile testing on iOS and Android applications."
        ],
        skills: [
            requireSkill("Python"),
            requireSkill("unittest"),
            requireSkill("Selenium"),
        ]
    },
    {
        title: "Test Analyst",
        company: "Electronic Arts (EA)",
        description: "Testing mobile games on various mobile and handheld devices.",
        period: "February 2010 - March 2012",
        location: "Hyderabad, India",
        achievements: [
            "Tested mobile games across all mobile platforms and handheld devices.",
            "Tested payment processes and gateways for in-game purchases.",
        ],
        skills: [
            requireSkill("Python"),
        ]
    },
]

