import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def generate_pdf():
    pdf_path = r"c:\Users\shivani\OneDrive\Desktop\portfolio\public\assets\Shivani_Nidigonda_Resume.pdf"
    os.makedirs(os.path.dirname(pdf_path), exist_ok=True)
    
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        rightMargin=36,
        leftMargin=36,
        topMargin=36,
        bottomMargin=36
    )
    
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'HeaderTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        alignment=1, # Center
        textColor=colors.HexColor("#1A2530")
    )
    
    contact_style = ParagraphStyle(
        'HeaderContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        alignment=1,
        textColor=colors.HexColor("#333333")
    )
    
    sec_heading_style = ParagraphStyle(
        'SecHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=colors.HexColor("#0D3B66"),
        spaceBefore=8,
        spaceAfter=3
    )
    
    body_style = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor("#222222")
    )
    
    bullet_style = ParagraphStyle(
        'BulletCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.5,
        leftIndent=12,
        firstLineIndent=-8,
        textColor=colors.HexColor("#222222")
    )
    
    story = []
    
    # Name & Contact
    story.append(Paragraph("<b>SHIVANI NIDIGONDA</b>", title_style))
    story.append(Spacer(1, 3))
    contact_text = "+91-7815863866 &nbsp;|&nbsp; nidigondashivani@gmail.com &nbsp;|&nbsp; linkedin.com/in/shivani-nidigonda &nbsp;|&nbsp; github.com/nidigondashivani-code &nbsp;|&nbsp; wondrous-custard-67b781.netlify.app"
    story.append(Paragraph(contact_text, contact_style))
    story.append(Spacer(1, 6))
    
    def add_section_header(title):
        story.append(Paragraph(f"<b>{title.upper()}</b>", sec_heading_style))
        story.append(HRFlowable(width="100%", thickness=0.8, color=colors.HexColor("#0D3B66"), spaceBefore=1, spaceAfter=4))
        
    # Professional Summary
    add_section_header("Professional Summary")
    summary = ("Computer Science undergraduate (B.Tech, 2026) with hands-on full-stack development experience across Java "
               "(Spring Boot, Hibernate), Python (Django, FastAPI), and React.js. Skilled in designing, building, testing, "
               "and deploying RESTful APIs and full-stack web applications, with practical exposure to relational and cloud-native "
               "databases (Oracle, MySQL, Supabase/PostgreSQL). Comfortable using Git for version control, collaborating in cross-functional "
               "teams, and researching new technologies. Strong analytical, problem-solving, and communication skills; eager to contribute "
               "as an entry-level Software Developer in a collaborative, fast-paced environment.")
    story.append(Paragraph(summary, body_style))
    story.append(Spacer(1, 6))
    
    # Technical Skills
    add_section_header("Technical Skills")
    skills = [
        "<b>Languages:</b> Java, Python, JavaScript, SQL, HTML5, CSS3",
        "<b>Backend Frameworks:</b> Spring Boot, Spring MVC, Spring Data JPA, Hibernate, Django, FastAPI, JDBC, Servlets, JSP",
        "<b>Frontend:</b> React.js, HTML5, CSS3, JavaScript",
        "<b>Databases:</b> Oracle Database, MySQL, PostgreSQL (Supabase), Redis, SQL",
        "<b>Tools & Platforms:</b> Git, GitHub, Postman, Apache Tomcat, Eclipse IDE, Visual Studio Code",
        "<b>Python Libraries:</b> Pandas, NumPy, Matplotlib",
        "<b>Concepts:</b> OOP, MVC Architecture, REST APIs, Exception Handling, Collections Framework, Agile/SDLC awareness"
    ]
    for s in skills:
        story.append(Paragraph(s, body_style))
        story.append(Spacer(1, 1.5))
    story.append(Spacer(1, 4))
    
    # Internship & Training
    add_section_header("Internship & Training")
    story.append(Paragraph("<b>Java Full Stack Developer Intern (Backend Role)</b> — <i>Melmatech</i> | 2026", body_style))
    intern_bullets = [
        "• Worked primarily as a Backend Developer, responsible for designing, developing, and testing Java backend modules using Spring Boot and REST APIs.",
        "• Wrote, debugged, and maintained backend code, implemented business logic, and performed unit testing to ensure functionality and reliability.",
        "• Designed and exposed RESTful API endpoints for consumption by the frontend team, and collaborated with them on React.js/JavaScript integration.",
        "• Participated in code reviews, incorporated feedback from senior developers, and documented implementation details as part of a fast-paced, cross-functional team."
    ]
    for b in intern_bullets:
        story.append(Paragraph(b, bullet_style))
        story.append(Spacer(1, 1.5))
    story.append(Spacer(1, 4))
    
    # Projects
    add_section_header("Projects")
    
    # Project 1
    story.append(Paragraph("<b>Food Ordering System</b> | <i>Python | Django | Supabase (PostgreSQL) | React.js | Google Assistant API | 2026</i>", body_style))
    p1_bullets = [
        "• Built a full-stack food ordering platform with a Django REST backend and React.js frontend, covering menu browsing, cart management, order placement, and order tracking.",
        "• Integrated the Google Assistant API to enable voice-based ordering, mapping recognized voice commands to backend order-creation endpoints.",
        "• Implemented a recommendation feature using rule-based logic to suggest items based on user order history and platform-wide popularity.",
        "• Designed the Supabase (PostgreSQL) database schema and validated all REST API endpoints using Postman.",
        "<i>Key Features: Menu browsing & cart management • Voice-based ordering (Google Assistant API) • Rule-based item recommendations • Role-based access (customer/admin) • Real-time order status tracking</i>"
    ]
    for b in p1_bullets:
        story.append(Paragraph(b, bullet_style))
        story.append(Spacer(1, 1))
    story.append(Spacer(1, 3))
    
    # Project 2
    story.append(Paragraph("<b>Employee Management System</b> | <i>Spring Boot | Oracle DB | REST API | 2026</i>", body_style))
    p2_bullets = [
        "• Designed and developed an Employee Management System in Java (Spring Boot, Oracle DB) with RESTful CRUD modules, applying OOP principles and data structures to build secure, maintainable code.",
        "• Performed unit and integration testing of all API endpoints using Postman, documented test results, and used Spring Data JPA to reduce boilerplate SQL code by 60%.",
        "<i>Key Features: Employee CRUD operations • RESTful API endpoints • Oracle DB integration via Spring Data JPA • Postman-tested endpoints • Reduced boilerplate SQL by 60%</i>",
        "<i>GitHub: github.com/nidigondashivani-code/Spring_Employee_Mangement</i>"
    ]
    for b in p2_bullets:
        story.append(Paragraph(b, bullet_style))
        story.append(Spacer(1, 1))
    story.append(Spacer(1, 3))
    
    # Project 3
    story.append(Paragraph("<b>Asset Management System</b> | <i>Spring Boot | Hibernate | Redis | React.js | MySQL | 2025</i>", body_style))
    p3_bullets = [
        "• Independently designed and developed the backend covering asset registration, allocation, maintenance, and retirement workflows, using Git for version control throughout.",
        "• Researched and evaluated Redis caching to improve API performance, debugged bottlenecks, and developed a React.js frontend for real-time tracking and dashboards.",
        "• Used MySQL and SQL for persistent storage and wrote test cases to verify data consistency through optimized schema design and indexed queries.",
        "<i>Key Features: Asset registration, allocation & retirement workflows • Real-time tracking dashboard • Redis caching for performance • Optimized, indexed MySQL queries • Automated data consistency tests</i>",
        "<i>Live Demo: steady-meerkat-d66589.netlify.app</i>"
    ]
    for b in p3_bullets:
        story.append(Paragraph(b, bullet_style))
        story.append(Spacer(1, 1))
    story.append(Spacer(1, 3))
    
    # Project 4
    story.append(Paragraph("<b>Contact Management System</b> | <i>FastAPI | Python | 2026</i>", body_style))
    p4_bullets = [
        "• Developed a RESTful Contact Management System using FastAPI, enabling create, read, update, and delete operations for contact records with input validation via Pydantic models.",
        "• Designed clean, modular API endpoints following REST principles and documented them using FastAPI's auto-generated OpenAPI/Swagger interface.",
        "<i>Key Features: Contact CRUD operations • Pydantic-based input validation • Auto-generated Swagger/OpenAPI docs • Structured error handling • Modular API design</i>",
        "<i>GitHub: github.com/nidigondashivani-code/contacts_management</i>"
    ]
    for b in p4_bullets:
        story.append(Paragraph(b, bullet_style))
        story.append(Spacer(1, 1))
    story.append(Spacer(1, 4))
    
    # Education
    add_section_header("Education")
    story.append(Paragraph("<b>B.Tech in Computer Science Engineering</b> — <b>Christu Jyothi Institute of Technology and Science</b>", body_style))
    story.append(Paragraph("JNTUH Affiliated | Telangana, India | CGPA: 8.5/10 | 2022 – 2026", body_style))
    story.append(Spacer(1, 4))
    
    # Certifications
    add_section_header("Certifications")
    certs = [
        "• Java Full Stack Development – Industry Certification",
        "• Responsive Web Development Design – Certified",
        "• Python Full Stack Development – (In Progress / Proficient)"
    ]
    for c in certs:
        story.append(Paragraph(c, bullet_style))
        story.append(Spacer(1, 1))
        
    doc.build(story)
    print("PDF generated successfully at:", pdf_path)

if __name__ == "__main__":
    generate_pdf()
