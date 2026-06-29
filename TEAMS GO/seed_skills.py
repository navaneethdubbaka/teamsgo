from app import app, db
from models import Skill

def seed_skills():
    # List of common skills with their categories
    skills_data = [
        # Web Development
        {"name": "Python", "category": "Backend Development"},
        {"name": "JavaScript", "category": "Frontend Development"},
        {"name": "React", "category": "Frontend Development"},
        {"name": "Node.js", "category": "Backend Development"},
        {"name": "Django", "category": "Backend Development"},
        {"name": "Flask", "category": "Backend Development"},
        {"name": "HTML", "category": "Frontend Development"},
        {"name": "CSS", "category": "Frontend Development"},
        
        # Mobile Development
        {"name": "iOS Development", "category": "Mobile Development"},
        {"name": "Android Development", "category": "Mobile Development"},
        {"name": "React Native", "category": "Mobile Development"},
        {"name": "Flutter", "category": "Mobile Development"},
        
        # Design
        {"name": "UI Design", "category": "Design"},
        {"name": "UX Design", "category": "Design"},
        {"name": "Graphic Design", "category": "Design"},
        {"name": "Logo Design", "category": "Design"},
        
        # Database
        {"name": "PostgreSQL", "category": "Database"},
        {"name": "MySQL", "category": "Database"},
        {"name": "MongoDB", "category": "Database"},
        
        # DevOps
        {"name": "Docker", "category": "DevOps"},
        {"name": "Kubernetes", "category": "DevOps"},
        {"name": "AWS", "category": "DevOps"},
        {"name": "CI/CD", "category": "DevOps"},
        
        # Project Management
        {"name": "Agile", "category": "Project Management"},
        {"name": "Scrum", "category": "Project Management"},
        {"name": "Project Planning", "category": "Project Management"},
        
        # Other
        {"name": "Machine Learning", "category": "AI/ML"},
        {"name": "Data Analysis", "category": "Data Science"},
        {"name": "Technical Writing", "category": "Content"},
        {"name": "SEO", "category": "Digital Marketing"}
    ]

    with app.app_context():
        # Clear existing skills
        Skill.query.delete()
        
        # Add new skills
        for skill_data in skills_data:
            skill = Skill(name=skill_data["name"], category=skill_data["category"])
            db.session.add(skill)
        
        # Commit the changes
        db.session.commit()
        print("Skills seeded successfully!")

if __name__ == "__main__":
    seed_skills() 