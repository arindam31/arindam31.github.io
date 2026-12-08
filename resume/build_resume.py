"""Build the résumé PDF served by the website.

Usage (from the repo root):
    pip install -r resume/requirements.txt
    python resume/build_resume.py

Writes public/Resume_Arindam_Roychowdhury.pdf. Edit the CONTENT section below
and re-run to update it. Text uses ReportLab's mini-markup: <b>bold</b>,
<i>italic</i>, and & must be written as &amp;.
"""

from pathlib import Path

from PIL import Image, ImageDraw
from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_CENTER, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    KeepTogether,
    NextPageTemplate,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)
from reportlab.platypus.flowables import HRFlowable

ROOT = Path(__file__).resolve().parent.parent
PHOTO = ROOT / "public" / "Profile_Pic_Arindam.jpg"
OUTPUT = ROOT / "public" / "Resume_Arindam_Roychowdhury.pdf"

# --------------------------------------------------------------------------
# CONTENT
# --------------------------------------------------------------------------

NAME = "Arindam Roychowdhury"
TITLE = "Python &amp; Test Automation Engineer"

CONTACT = [
    ("Email", "thearc31@gmail.com", "mailto:thearc31@gmail.com"),
    ("Location", "Vienna, Austria", None),
    ("LinkedIn", "linkedin.com/in/arindam-roychowdhury", "https://www.linkedin.com/in/arindam-roychowdhury/"),
    ("GitHub", "github.com/arindam31", "https://github.com/arindam31"),
    ("Website", "arindam31.github.io", "https://arindam31.github.io"),
]

SUMMARY = (
    "Python and test automation engineer with 15+ years of experience designing test "
    "frameworks, automating system validation, and building backend services. Most "
    "recently worked on performance benchmarking and data analysis tooling in an HPC "
    "environment. Strong in object-oriented Python, pytest, Linux, CI/CD and Git-based "
    "workflows, and data analysis and visualization with Pandas and Plotly."
)

SKILLS = [
    ("Testing", "pytest, unittest, Selenium, Allure, Locust, test framework design, "
                "API, integration, performance and stress testing"),
    ("Languages", "Python (OOP), SQL"),
    ("Data", "Pandas, NumPy, Jupyter, Plotly, InfluxDB, Grafana, Prometheus"),
    ("Backend", "Django, Django REST Framework, Flask, FastAPI, Celery, Redis, "
                "PostgreSQL, Elasticsearch, REST APIs"),
    ("DevOps &amp; Tools", "Linux, Git, Gerrit, Jenkins, GitHub Actions, Docker, "
                           "AWS (Lambda, S3), Sentry, Click"),
]

EXPERIENCE = [
    {
        "title": "HPC Benchmarking / Python Developer",
        "company": "IMS Nanofabrication",
        "location": "Vienna, Austria",
        "dates": "04/2026 – 12/2026",
        "about": "Multi-beam mask writers for the semiconductor industry",
        "bullets": [
            "Standardized the internal command-line tool used for performance benchmarking, "
            "built with <b>Python</b> and <b>Click</b>.",
            "Improved <b>CPU and GPU</b> benchmarking graphs with <b>Plotly</b>, making "
            "performance results easier to read and compare.",
            "Implemented automated tests using object-oriented Python and <b>pytest</b>; "
            "maintained and expanded internal Python modules.",
            "Developed database integrations with <b>InfluxDB</b> and performed data cleaning, "
            "processing and statistical evaluation with <b>Pandas</b> and <b>Jupyter</b>.",
            "Automated data extraction, analysis and visualization workflows in a "
            "<b>Git</b>/<b>Gerrit</b> code-review workflow on <b>Linux</b>.",
        ],
    },
    {
        "title": "QA Automation Engineer — Deployment &amp; System Validation",
        "company": "Oraion",
        "location": "Remote",
        "dates": "08/2025 – 01/2026",
        "about": None,
        "bullets": [
            "Developed and maintained <b>Python</b>-based automated validation checks to verify "
            "system readiness across deployed environments.",
            "Executed automated and manual integration tests covering service availability, "
            "configuration correctness and end-to-end functionality.",
            "Integrated validation workflows into Git-based <b>CI/CD</b> pipelines as repeatable "
            "quality gates for releases.",
            "Replaced manual verification steps with automated health and readiness checks, "
            "improving release reliability.",
        ],
    },
    {
        "title": "Senior Software Engineer",
        "company": "Neke-Neke GmbH",
        "location": "Salzburg, Austria (remote)",
        "dates": "04/2023 – 12/2024",
        "about": "Software services in healthcare",
        "bullets": [
            "Led the design and development of a scalable <b>Django</b> patient appointment "
            "system supporting booking for multiple diagnostic methods.",
            "Reached <b>94% API test coverage</b> with <b>pytest</b> and designed the company's "
            "first test framework for AWS Lambda-based APIs (mocking with moto).",
            "Used <b>Celery</b> for background processing, cutting synchronous workloads by 50%, "
            "and <b>Redis</b> caching with TTL for faster data access.",
            "Optimized <b>AWS Lambda</b> functions for a vending-machine backend, doubling API speed.",
            "Secured APIs with <b>JWT</b> authentication and group-based permissions; introduced "
            "<b>Sentry</b> for performance monitoring across projects.",
            "Introduced Django to the company, mentored junior developers, and set up Dockerized "
            "deployments with Git-based test and deploy workflows.",
        ],
    },
    {
        "title": "Python Developer &amp; Tester",
        "company": "Pixofarm GmbH",
        "location": "Vienna, Austria",
        "dates": "07/2021 – 03/2023",
        "about": "Agriculture intelligence",
        "bullets": [
            "Owned testing of the mobile app, customer web app and admin site; automated API "
            "testing with <b>Python</b> and <b>pytest</b>.",
            "Extended <b>Django REST Framework</b> APIs and optimized responses, cutting average "
            "response times by 50%.",
            "Introduced <b>Elasticsearch</b>, making search 5x faster.",
            "Built the company's first AWS cloud feature using <b>S3 triggers</b> and <b>Lambda</b>.",
            "Created graphs and statistics with <b>Pandas</b>, <b>NumPy</b>, <b>Plotly</b> and "
            "Folium to help data analysts improve their models.",
        ],
    },
    {
        "title": "Test Engineer",
        "company": "Omicron GmbH",
        "location": "Klaus, Austria",
        "dates": "10/2019 – 04/2021",
        "about": "Power industry testing and diagnosis instruments",
        "bullets": [
            "Maintained and expanded a <b>pytest</b>-based test framework, writing integration "
            "tests for OEM products.",
            "Monitored daily test runs on Buildbot (continuous testing) and debugged failures.",
            "Introduced performance tests and visualized metrics with <b>Grafana</b>, "
            "<b>Prometheus</b> and <b>InfluxDB</b>.",
        ],
    },
    {
        "title": "Principal Engineer (QA &amp; Test Automation)",
        "company": "IFM Engineering Pvt. Ltd",
        "location": "Pune, India",
        "dates": "03/2014 – 09/2019",
        "about": "Industrial embedded vision devices",
        "bullets": [
            "Designed <b>Python</b> test frameworks for embedded camera devices (O3D, O3M), "
            "grey-box testing firmware interfaces and system behavior.",
            "Automated tests for XML-RPC services, socket commands and device control interfaces, "
            "including scenario, validation and stress tests.",
            "Built a data-driven framework validating camera parameters and processing blocks "
            "over <b>CAN</b> and Ethernet.",
            "Ran tests locally and on physical devices through <b>Jenkins</b> CI pipelines.",
            "Built internal tools: <b>PyQt</b> test-automation UIs and <b>Flask</b>/<b>Django</b> "
            "web apps for product support and interview scheduling.",
        ],
    },
]

EARLIER = [
    ("QA Tester, bigbasket.com, Bangalore", "2012 – 2014",
     "Selenium WebDriver automation framework, Django unit tests, web and mobile testing."),
    ("Test Analyst, Electronic Arts (EA), Hyderabad", "2010 – 2012",
     "Mobile game testing across devices, including in-game payment flows."),
]

PROJECTS = [
    ("Embedded Device Testing with pytest + Allure",
     "Tests gRPC services on an embedded hardware system; Allure reports tagged with test "
     "case IDs, severity and features.",
     "arindam31.github.io/pytest-cookbook/embedded_device_testing",
     "https://arindam31.github.io/pytest-cookbook/embedded_device_testing/"),
    ("Interview Management System",
     "Django + React platform for applications, interview scheduling and assessments; "
     "Dockerized REST API with JWT, pytest API tests with 90% coverage.",
     "github.com/arindam31/Interview_management",
     "https://github.com/arindam31/Interview_management"),
    ("City Weather with Flask",
     "Flask REST API with Swagger docs, Pydantic and SQLAlchemy, third-party API "
     "integration and a full test suite.",
     "github.com/arindam31/CityWeatherWithFlask",
     "https://github.com/arindam31/CityWeatherWithFlask"),
]

EDUCATION = [("B.Tech, Electronics", "Nagpur, India · 2008")]

CERTIFICATIONS = [
    ("ISTQB Certified Tester, Foundation Level", "2011"),
    ("ÖSD Zertifikat A1 (German)", "2025 · passed with distinction"),
]

# --------------------------------------------------------------------------
# LAYOUT
# --------------------------------------------------------------------------

ACCENT = HexColor("#1E6FD9")
TEXT = HexColor("#1F2937")
MUTED = HexColor("#4B5563")
SIDEBAR_BG = HexColor("#EEF4FC")
RULE = HexColor("#C7D7EE")

PAGE_W, PAGE_H = A4
SIDEBAR_W = 186
SIDE_X, SIDE_W = 22, SIDEBAR_W - 40
MAIN_X = SIDEBAR_W + 22
MAIN_W = PAGE_W - MAIN_X - 30
TOP, BOTTOM = 34, 30
HEADER_H = 92          # space for name + title on page 1
PHOTO_D = 112          # photo diameter on page 1

body = ParagraphStyle("body", fontName="Helvetica", fontSize=8.6, leading=11.6, textColor=TEXT)
muted = ParagraphStyle("muted", parent=body, textColor=MUTED)
bullet = ParagraphStyle("bullet", parent=body, leftIndent=10, bulletIndent=1, spaceAfter=1.5)
job_title = ParagraphStyle("job_title", parent=body, fontName="Helvetica-Bold", fontSize=9.8, leading=12.5)
right = ParagraphStyle("right", parent=muted, alignment=TA_RIGHT)
italic = ParagraphStyle("italic", parent=muted, fontName="Helvetica-Oblique")
section = ParagraphStyle("section", parent=body, fontName="Helvetica-Bold", fontSize=10.5,
                         leading=13, textColor=ACCENT, spaceBefore=10)
side_section = ParagraphStyle("side_section", parent=section, fontSize=9.6, spaceBefore=12)
side_label = ParagraphStyle("side_label", parent=body, fontName="Helvetica-Bold", fontSize=8.2,
                            leading=10.5, spaceBefore=4)
side_text = ParagraphStyle("side_text", parent=body, fontSize=8.2, leading=10.8, textColor=MUTED)


def link(text, href):
    return f'<a href="{href}" color="#1E6FD9">{text}</a>' if href else text


def heading(text, style=section):
    return [Paragraph(text.upper(), style),
            HRFlowable(width="100%", thickness=0.8, color=RULE, spaceBefore=2, spaceAfter=5)]


def two_col(left, right_text, left_style, right_style, width):
    t = Table([[Paragraph(left, left_style), Paragraph(right_text, right_style)]],
              colWidths=[width * 0.76, width * 0.24])
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    return t


def main_story():
    story = [NextPageTemplate("later")]
    story += heading("Summary")
    story.append(Paragraph(SUMMARY, body))

    story += heading("Experience")
    for job in EXPERIENCE:
        # Title gets the full width (some are long); dates sit on the company line.
        head = [
            Paragraph(job["title"], job_title),
            two_col(f'{job["company"]} · {job["location"]}', job["dates"], muted, right, MAIN_W),
        ]
        if job["about"]:
            head.append(Paragraph(job["about"], italic))
        head.append(Spacer(1, 3))
        bullets = [Paragraph(b, bullet, bulletText="•") for b in job["bullets"]]
        # Keep each job's header with its first two bullets.
        story.append(KeepTogether(head + bullets[:2]))
        story += bullets[2:]
        story.append(Spacer(1, 7))

    story += heading("Earlier experience")
    for role, dates, text in EARLIER:
        story.append(two_col(f"<b>{role}</b>", dates, body, right, MAIN_W))
        story.append(Paragraph(text, muted))
        story.append(Spacer(1, 4))

    story += heading("Projects")
    for name, text, label, href in PROJECTS:
        story.append(KeepTogether([
            Paragraph(f"<b>{name}</b>", body),
            Paragraph(text, muted),
            Paragraph(link(label, href), muted),
            Spacer(1, 5),
        ]))
    return story


def sidebar_page1():
    flow = heading("Contact", side_section)
    for label, value, href in CONTACT:
        flow.append(Paragraph(label, side_label))
        flow.append(Paragraph(link(value, href), side_text))
    flow += heading("Skills", side_section)
    for group, items in SKILLS:
        flow.append(Paragraph(group, side_label))
        flow.append(Paragraph(items, side_text))
    return flow


def sidebar_page2():
    flow = heading("Education", side_section)
    for degree, detail in EDUCATION:
        flow.append(Paragraph(degree, side_label))
        flow.append(Paragraph(detail, side_text))
    flow += heading("Certifications", side_section)
    for cert, detail in CERTIFICATIONS:
        flow.append(Paragraph(cert, side_label))
        flow.append(Paragraph(detail, side_text))
    return flow


def round_photo():
    img = Image.open(PHOTO).convert("RGB")
    side = min(img.size)
    left, top = (img.width - side) // 2, (img.height - side) // 2
    img = img.crop((left, top, left + side, top + side)).resize((600, 600), Image.LANCZOS)
    mask = Image.new("L", img.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 600, 600), fill=255)
    img.putalpha(mask)
    return ImageReader(img)


def draw_sidebar_bg(canvas):
    canvas.setFillColor(SIDEBAR_BG)
    canvas.rect(0, 0, SIDEBAR_W, PAGE_H, stroke=0, fill=1)


def draw_sidebar(canvas, flowables, top):
    frame = Frame(SIDE_X, BOTTOM, SIDE_W, top - BOTTOM, leftPadding=0, rightPadding=0,
                  topPadding=0, bottomPadding=0, showBoundary=0)
    frame.addFromList(list(flowables), canvas)


def on_first_page(canvas, doc):
    canvas.saveState()
    draw_sidebar_bg(canvas)

    # Photo with an accent ring
    cx, cy = SIDEBAR_W / 2, PAGE_H - TOP - PHOTO_D / 2
    canvas.setFillColor(ACCENT)
    canvas.circle(cx, cy, PHOTO_D / 2 + 3, stroke=0, fill=1)
    canvas.drawImage(round_photo(), cx - PHOTO_D / 2, cy - PHOTO_D / 2, PHOTO_D, PHOTO_D, mask="auto")

    # Name and title
    canvas.setFillColor(TEXT)
    canvas.setFont("Helvetica-Bold", 25)
    canvas.drawString(MAIN_X, PAGE_H - TOP - 28, NAME.upper())
    title = TITLE.replace("&amp;", "&").upper()
    canvas.setFont("Helvetica-Bold", 10)
    tw = canvas.stringWidth(title, "Helvetica-Bold", 10) + 22
    canvas.setFillColor(ACCENT)
    canvas.roundRect(MAIN_X, PAGE_H - TOP - 60, tw, 20, 10, stroke=0, fill=1)
    canvas.setFillColor(HexColor("#FFFFFF"))
    canvas.drawString(MAIN_X + 11, PAGE_H - TOP - 53, title)

    draw_sidebar(canvas, sidebar_page1(), PAGE_H - TOP - PHOTO_D - 8)
    canvas.restoreState()


def on_later_page(canvas, doc):
    canvas.saveState()
    draw_sidebar_bg(canvas)
    if doc.page == 2:
        draw_sidebar(canvas, sidebar_page2(), PAGE_H - TOP)
    canvas.setFont("Helvetica", 7.5)
    canvas.setFillColor(MUTED)
    canvas.drawRightString(PAGE_W - 30, 18, f"{NAME} · page {doc.page}")
    canvas.restoreState()


def build():
    doc = BaseDocTemplate(
        str(OUTPUT), pagesize=A4, title=f"{NAME} – Résumé", author=NAME,
        subject=TITLE.replace("&amp;", "&"), creator="resume/build_resume.py",
    )
    first = Frame(MAIN_X, BOTTOM, MAIN_W, PAGE_H - TOP - HEADER_H - BOTTOM, id="first",
                  leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    later = Frame(MAIN_X, BOTTOM, MAIN_W, PAGE_H - TOP - BOTTOM, id="later",
                  leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    doc.addPageTemplates([
        PageTemplate(id="first", frames=[first], onPage=on_first_page),
        PageTemplate(id="later", frames=[later], onPage=on_later_page),
    ])
    doc.build(main_story())
    print(f"Wrote {OUTPUT.relative_to(ROOT)} ({doc.page} pages)")


if __name__ == "__main__":
    build()
