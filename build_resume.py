# -*- coding: utf-8 -*-
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (SimpleDocTemplate, Paragraph, Spacer, Table,
                                TableStyle, HRFlowable)
from reportlab.lib import colors

DARK = colors.HexColor("#1a1a1a")
ACCENT = colors.HexColor("#1f3864")
GREY = colors.HexColor("#444444")

doc = SimpleDocTemplate(
    r"C:\Users\RAO's\Downloads\Jatin_Yadav_Site_Supervisor_Resume.pdf",
    pagesize=letter,
    leftMargin=0.6 * inch, rightMargin=0.6 * inch,
    topMargin=0.5 * inch, bottomMargin=0.5 * inch,
)

styles = getSampleStyleSheet()

name_style = ParagraphStyle('name', parent=styles['Title'], fontName='Helvetica-Bold',
                            fontSize=20, textColor=ACCENT, alignment=TA_CENTER,
                            spaceAfter=2, leading=23)
title_style = ParagraphStyle('jt', parent=styles['Normal'], fontName='Helvetica-Bold',
                             fontSize=11, textColor=DARK, alignment=TA_CENTER,
                             spaceAfter=3, leading=13)
contact_style = ParagraphStyle('contact', parent=styles['Normal'], fontName='Helvetica',
                               fontSize=8.5, textColor=GREY, alignment=TA_CENTER, leading=12)
section_style = ParagraphStyle('section', parent=styles['Normal'], fontName='Helvetica-Bold',
                               fontSize=11, textColor=ACCENT, spaceBefore=9, spaceAfter=2, leading=13)
role_style = ParagraphStyle('role', parent=styles['Normal'], fontName='Helvetica-Bold',
                            fontSize=10, textColor=DARK, spaceBefore=4, spaceAfter=0, leading=12)
meta_style = ParagraphStyle('meta', parent=styles['Normal'], fontName='Helvetica-Oblique',
                            fontSize=8.5, textColor=GREY, spaceAfter=2, leading=11)
body_style = ParagraphStyle('body', parent=styles['Normal'], fontName='Helvetica',
                            fontSize=9, textColor=DARK, alignment=TA_JUSTIFY, leading=11.5)
bullet_style = ParagraphStyle('bullet', parent=body_style, leftIndent=10, bulletIndent=0,
                              spaceAfter=1.5)

S = []

def section(t):
    S.append(Paragraph(t.upper(), section_style))
    S.append(HRFlowable(width="100%", thickness=0.8, color=ACCENT, spaceBefore=1, spaceAfter=3))

def bullets(items):
    for it in items:
        S.append(Paragraph(it, bullet_style, bulletText=u'•'))

# ---------- HEADER ----------
S.append(Paragraph("JATIN YADAV", name_style))
S.append(Paragraph("Security Site Supervisor", title_style))
S.append(Paragraph(
    "50897 Ford Creek Place, Chilliwack, British Columbia, V4Z 1K5<br/>"
    "+236-883-5470 &nbsp;|&nbsp; jatinyadav2791@gmail.com",
    contact_style))
S.append(Spacer(1, 4))

# ---------- SUMMARY ----------
section("Professional Summary")
S.append(Paragraph(
    "Results-driven, BC-licensed security professional with proven supervisory experience leading "
    "guard teams across healthcare, mobile patrol, retail, and nightlife environments. Demonstrated ability to "
    "lead, plan, organize, delegate, and problem solve while maintaining a safe and energetic work environment. "
    "Skilled in security evaluations, risk assessments, health and safety (OH&amp;S) compliance, staff training, "
    "and incident reporting. Recognized for exceptional verbal and written communication, fostering strong relations "
    "with clients, staff, and local law enforcement including the RCMP. Currently deployed with Paladin Security at "
    "Vancouver Coastal Health, specializing in Code White response, access control, and patient-centered safety. "
    "MBA graduate committed to servant leadership, integrity, and community safety.", body_style))

# ---------- EXPERIENCE ----------
section("Professional Experience")

S.append(Paragraph("Healthcare Security Officer", role_style))
S.append(Paragraph("Paladin Security &ndash; Vancouver Coastal Health (Hospital Setting), Vancouver, BC&nbsp;&nbsp;|&nbsp;&nbsp;February 2026 &ndash; Present", meta_style))
bullets([
    "Provide front-line security at a Vancouver Coastal Health hospital, safeguarding patients, visitors, nursing staff, and healthcare workers across all wards, emergency departments, and restricted areas.",
    "Respond to Code White (violent/aggressive patient or visitor) situations using de-escalation techniques, verbal intervention, and physical containment protocols in compliance with VCH policies.",
    "Conduct scheduled and random patrols of patient floors, psychiatric units, emergency department, and perimeter using TrackTik patrol management software to log checkpoints and patrol times.",
    "Manage and document security incidents using the Omnigo incident reporting platform and SIRS (Security Incident Reporting System), ensuring accurate, timely, and legally compliant records.",
    "Enforce hospital access control procedures including visitor management, ID verification, restricted area monitoring, and after-hours lockdown protocols.",
    "Collaborate with nursing staff, charge nurses, and clinical teams to assess and respond to behavioral health incidents, supporting a trauma-informed, patient-centered security approach.",
    "Monitor CCTV systems and coordinate with dispatch via radio communication to respond to alarms, disturbances, and emergencies throughout the facility.",
    "Complete shift handover reports and maintain security logs in TrackTik; escalate critical incidents to supervisors and hospital administration as required.",
])

S.append(Paragraph("Security Site Supervisor &ndash; Mobile Patrol", role_style))
S.append(Paragraph("Griffin Security &ndash; Chilliwack, BC&nbsp;&nbsp;|&nbsp;&nbsp;June 2025 &ndash; November 2025", meta_style))
bullets([
    "Supervised and coordinated mobile patrol guard teams across Chilliwack, BC, ensuring site policies and procedures were consistently adhered to and that services were delivered as per client requests.",
    "Conducted security evaluations and risk assessments in high-need areas, providing appropriate recommendations to clients to maintain site safety in close collaboration with the Royal Canadian Mounted Police (RCMP).",
    "Monitored, identified, and reported health and safety deficiencies on site, instructing staff in safe work practices and OH&amp;S compliance.",
    "Delegated dispatched calls including theft, domestic disturbances, and physical altercations using ten-code radio communication; directed two-guard patrol units operating under field call signs (e.g., Romeo 4, Charlie 5).",
    "Reviewed and verified daily and nightly incident reports, records, and logs in TrackTik to ensure they were completed, accurate, and filed as required.",
    "Provided continued training, support, and guidance to team members, addressing their needs and concerns and ensuring outstanding issues were resolved promptly.",
    "Fostered strong working relations with local law enforcement and participated in joint initiatives designed to reduce crime and enhance public safety.",
])

S.append(Paragraph("Security Site Supervisor", role_style))
S.append(Paragraph("Spartan Security &ndash; Greater Vancouver, BC&nbsp;&nbsp;|&nbsp;&nbsp;February 2025 &ndash; May 2025", meta_style))
bullets([
    "Oversaw the work activities of front-line security guards across assigned sites, creating a safe, professional, and energetic work environment.",
    "Assisted the Client Service Manager with security evaluations and risk assessments, delivering practical recommendations to maintain site safety and reduce risk.",
    "Ensured new guards read and signed required acknowledgements for Site Orders, the Security Guard Manual, and the OH&amp;S Manual, and provided ongoing training on duties and responsibilities.",
    "Monitored daily incident reports, records, and logs to confirm accurate completion and filing, escalating outstanding issues for timely resolution.",
    "Communicated key operational information to staff and clients, ensuring all contracted services were delivered to standard.",
    "Maintained professionalism in all situations while functioning effectively in a highly dynamic environment.",
])

S.append(Paragraph("Security Supervisor", role_style))
S.append(Paragraph("Harrow Securities &ndash; BC&nbsp;&nbsp;|&nbsp;&nbsp;April 2024 &ndash; January 2025", meta_style))
bullets([
    "Supervised security operations and guard staff at Aberdeen Square Mall (380,000 sq ft), Foody World, and Zodiac Night Club, ensuring compliance with site safety regulations and policies.",
    "Led, organized, and delegated guard assignments, monitoring performance and instructing team members in safe work practices and effective customer service.",
    "Oversaw CCTV surveillance and incident reporting processes, reviewing logs and reports for accuracy and completeness to maintain a secure environment.",
    "Managed access control, ID verification, and conflict resolution in high-risk areas including nightclubs, providing recommendations to clients to strengthen site security.",
    "Supported staff needs and concerns while ensuring theft prevention, emergency response, and customer assistance standards were consistently met.",
])

S.append(Paragraph("Sales Associate", role_style))
S.append(Paragraph("Portflip Ventures Private Limited&nbsp;&nbsp;|&nbsp;&nbsp;September 2022 &ndash; January 2024", meta_style))
bullets([
    "Managed client relationships and provided sales support, leading day-to-day operations to ensure smooth and efficient service delivery.",
    "Oversaw inventory, cash flow, and market analysis for trend-driven goods, organizing and prioritizing tasks in a fast-paced, dynamic environment.",
    "Coordinated administrative functions including payroll, expense tracking, and event management, demonstrating strong organization, problem solving, and attention to detail.",
    "Applied Microsoft Word, Excel, and PowerPoint to prepare reports, track performance, and deliver presentations to team members and stakeholders.",
])

# ---------- EDUCATION ----------
section("Education")
S.append(Paragraph("Master of Business Administration (MBA) &ndash; Trinity Western University", role_style))
S.append(Paragraph("January 2024 &ndash; January 2026 (Completed)", meta_style))
S.append(Paragraph("Bachelor of Business Administration (BBA) &ndash; St. Xavier's College", role_style))
S.append(Paragraph("January 2019 &ndash; January 2022", meta_style))

# ---------- SKILLS ----------
section("Skills & Competencies")
skills_left = [
    "Team Supervision, Leadership &amp; Delegation",
    "Security Evaluations &amp; Risk Assessments",
    "Health &amp; Safety / OH&amp;S Compliance",
    "Site Orders &amp; Policy Enforcement",
    "Staff Training &amp; Development",
    "Incident Reporting, Records &amp; Log Management",
    "Healthcare / Hospital Security Operations",
    "Mobile &amp; Static Patrol Techniques",
    "Code White Response &amp; Management",
]
skills_right = [
    "Verbal &amp; Written Communication (Core Strength)",
    "Conflict Resolution &amp; De-escalation",
    "Law Enforcement / RCMP Liaison",
    "Omnigo, TrackTik &amp; SIRS Platforms",
    "CCTV Surveillance &amp; Access Control",
    "Radio Communications &amp; Dispatch",
    "Microsoft Word, Excel &amp; PowerPoint",
    "Problem Solving &amp; Decision Making",
    "Professionalism, Ethics &amp; Integrity",
]
def sk(t):
    return Paragraph(u"• " + t, ParagraphStyle('sk', parent=body_style, fontSize=8.8, leading=12))
rows = []
for l, r in zip(skills_left, skills_right):
    rows.append([sk(l), sk(r)])
tbl = Table(rows, colWidths=[3.6 * inch, 3.6 * inch])
tbl.setStyle(TableStyle([
    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ('LEFTPADDING', (0, 0), (-1, -1), 0),
    ('TOPPADDING', (0, 0), (-1, -1), 0.5),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 0.5),
]))
S.append(tbl)

# ---------- LICENSES ----------
section("Licenses & Certifications")
lic_left = [
    "BC Security Worker License (Valid)",
    "BST License (Basic Security Training)",
    "OFA Level 2 / Intermediate First Aid",
    "CPR Certification",
    "Class 5 Driver's License (Valid)",
]
lic_right = [
    "Advanced Security Training (AST) &ndash; In Progress",
    "WHMIS Certification",
    "Active Shooter Training for Healthcare Officers",
    "Conflict Resolution &amp; De-escalation Training",
    "Asbestos Awareness Training",
]
rows2 = []
for l, r in zip(lic_left, lic_right):
    rows2.append([sk(l), sk(r)])
tbl2 = Table(rows2, colWidths=[3.6 * inch, 3.6 * inch])
tbl2.setStyle(TableStyle([
    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ('LEFTPADDING', (0, 0), (-1, -1), 0),
    ('TOPPADDING', (0, 0), (-1, -1), 0.5),
    ('BOTTOMPADDING', (0, 0), (-1, -1), 0.5),
]))
S.append(tbl2)

doc.build(S)
print("DONE")
