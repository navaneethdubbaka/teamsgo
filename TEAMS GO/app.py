from flask import Flask, render_template, request, redirect, url_for, flash, jsonify
from flask_login import login_user, login_required, logout_user, current_user
from werkzeug.security import generate_password_hash, check_password_hash
import os
from datetime import datetime
from sqlalchemy.orm import aliased
from extensions import db, migrate, login_manager
from models import User, Team, Project, Proposal, Message, Skill, Notification

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'your-secret-key-here')
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', 'sqlite:///teamlancing.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize extensions
db.init_app(app)
migrate.init_app(app, db)
login_manager.init_app(app)

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# Context processor to add current datetime to all templates
@app.context_processor
def inject_now():
    return {'now': datetime.utcnow()}

# -------- Authentication Routes --------

@app.route('/login', methods=['GET', 'POST'])
def login():
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))

    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')
        user = User.query.filter_by(email=email).first()

        if user and user.check_password(password):
            login_user(user)
            return redirect(url_for('dashboard'))
        else:
            flash('Invalid email or password', 'danger')
    return render_template('auth/login.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))

    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')
        name = request.form.get('name')
        role = request.form.get('role')

        if User.query.filter_by(email=email).first():
            flash('Email already registered', 'warning')
            return redirect(url_for('register'))

        user = User(email=email, name=name, role=role)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()
        login_user(user)
        return redirect(url_for('dashboard'))
    return render_template('auth/register.html')

@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('home'))

# -------- Project Routes --------

@app.route('/projects', methods=['GET'])
@login_required
def projects():
    if current_user.role == 'client':
        projects = Project.query.filter_by(owner_id=current_user.id).all()
    else:
        team_ids = [team.id for team in current_user.teams]
        projects = Project.query.all()
    return render_template('projects/projects.html', projects=projects)

@app.route('/projects/new', methods=['GET', 'POST'])
@login_required
def create_project():
    if current_user.role != 'client':
        flash('Only clients can create projects', 'danger')
        return redirect(url_for('dashboard'))

    if request.method == 'POST':
        title = request.form.get('title')
        description = request.form.get('description')
        budget = request.form.get('budget')
        deadline_str = request.form.get('deadline')
        skill_ids = request.form.getlist('skills')

        try:
            budget = float(budget)
            deadline = datetime.strptime(deadline_str, '%Y-%m-%d')
        except ValueError:
            flash('Invalid budget or deadline format', 'danger')
            return redirect(url_for('create_project'))

        project = Project(
            title=title,
            description=description,
            budget=budget,
            deadline=deadline,
            owner_id=current_user.id
        )

        skills = Skill.query.filter(Skill.id.in_(skill_ids)).all()
        project.skills.extend(skills)

        db.session.add(project)
        db.session.commit()
        flash('Project created successfully', 'success')
        return redirect(url_for('projects'))

    skills = Skill.query.all()
    return render_template('projects/create_project.html', skills=skills)

@app.route('/projects/<int:project_id>', methods=['GET'])
@login_required
def view_project(project_id):
    project = Project.query.get_or_404(project_id)
    proposals = Proposal.query.filter_by(project_id=project_id).all()
    return render_template('projects/view_project.html', project=project, proposals=proposals)

@app.route('/projects/<int:project_id>/edit', methods=['GET', 'POST'])
@login_required
def edit_project(project_id):
    project = Project.query.get_or_404(project_id)
    if project.owner_id != current_user.id:
        flash('You do not have permission to edit this project', 'danger')
        return redirect(url_for('projects'))

    if request.method == 'POST':
        project.title = request.form.get('title')
        project.description = request.form.get('description')
        try:
            project.budget = float(request.form.get('budget'))
            project.deadline = datetime.strptime(request.form.get('deadline'), '%Y-%m-%d')
        except ValueError:
            flash('Invalid budget or deadline format', 'danger')
            return redirect(url_for('edit_project', project_id=project_id))

        skill_ids = request.form.getlist('skills')
        skills = Skill.query.filter(Skill.id.in_(skill_ids)).all()
        project.skills = skills

        db.session.commit()
        flash('Project updated successfully', 'success')
        return redirect(url_for('view_project', project_id=project_id))

    skills = Skill.query.all()
    return render_template('projects/edit_project.html', project=project, skills=skills)

# -------- Team Routes --------

@app.route('/teams', methods=['GET'])
@login_required
def teams():
    if current_user.role == 'client':
        teams = Team.query.filter_by(owner_id=current_user.id).all()
    else:
        teams = current_user.teams
    return render_template('teams/teams.html', teams=teams)

@app.route('/teams/new', methods=['GET', 'POST'])
@login_required
def create_team():
    if request.method == 'POST':
        name = request.form.get('name')
        description = request.form.get('description')

        team = Team(
            name=name,
            description=description,
            owner_id=current_user.id
        )
        db.session.add(team)
        team.members.append(current_user)
        db.session.commit()
        flash('Team created successfully', 'success')
        return redirect(url_for('teams'))
    return render_template('teams/create_team.html')

@app.route('/teams/<int:team_id>', methods=['GET'])
@login_required
def view_team(team_id):
    team = Team.query.get_or_404(team_id)
    return render_template('teams/view_team.html', team=team)

@app.route('/teams/<int:team_id>/edit', methods=['GET', 'POST'])
@login_required
def edit_team(team_id):
    team = Team.query.get_or_404(team_id)
    if team.owner_id != current_user.id:
        flash('You do not have permission to edit this team', 'danger')
        return redirect(url_for('teams'))

    if request.method == 'POST':
        team.name = request.form.get('name')
        team.description = request.form.get('description')
        db.session.commit()
        flash('Team updated successfully', 'success')
        return redirect(url_for('view_team', team_id=team_id))
    return render_template('teams/edit_team.html', team=team)

# -------- Message Routes --------

@app.route('/messages')
@login_required
def messages():
    received_messages = Message.query.filter_by(recipient_id=current_user.id).order_by(Message.created_at.desc()).all()
    sent_messages = Message.query.filter_by(sender_id=current_user.id).order_by(Message.created_at.desc()).all()
    return render_template('messages/messages.html', received_messages=received_messages, sent_messages=sent_messages)

@app.route('/messages/new', methods=['GET', 'POST'])
@login_required
def send_message():
    if request.method == 'POST':
        recipient_id = request.form.get('recipient_id')
        content = request.form.get('content')

        # Validate recipient exists
        recipient = User.query.get(recipient_id)
        if not recipient:
            flash('Invalid recipient selected', 'danger')
            return redirect(url_for('send_message'))

        message = Message(
            sender_id=current_user.id,
            recipient_id=recipient_id,
            content=content
        )
        db.session.add(message)

        notification = Notification(
            user_id=recipient_id,
            title='New Message',
            content=f'You have a new message from {current_user.name}',
            type='message'
        )
        db.session.add(notification)

        db.session.commit()
        flash('Message sent successfully', 'success')
        return redirect(url_for('messages'))

    users = User.query.filter(User.id != current_user.id).all()
    return render_template('messages/send_message.html', users=users)

# -------- Proposal Routes --------

@app.route('/projects/<int:project_id>/proposals/new', methods=['GET', 'POST'])
@login_required
def submit_proposal(project_id):
    project = Project.query.get_or_404(project_id)

    if current_user.role != 'freelancer':
        flash('Only freelancers can submit proposals', 'danger')
        return redirect(url_for('view_project', project_id=project_id))

    if request.method == 'POST':
        team_id = request.form.get('team_id')
        description = request.form.get('description')
        price_str = request.form.get('price')

        try:
            price = float(price_str)
        except (ValueError, TypeError):
            flash('Invalid price value', 'danger')
            return redirect(url_for('submit_proposal', project_id=project_id))

        proposal = Proposal(
            project_id=project_id,
            team_id=team_id,
            description=description,
            price=price,
            status='pending'
        )
        db.session.add(proposal)

        notification = Notification(
            user_id=project.owner_id,
            title='New Proposal',
            content=f'You have a new proposal for project {project.title}',
            type='proposal'
        )
        db.session.add(notification)

        db.session.commit()
        flash('Proposal submitted successfully', 'success')
        return redirect(url_for('view_project', project_id=project_id))

    # User's teams eligible to submit proposal
    teams = current_user.teams
    return render_template('projects/submit_proposal.html', project=project, teams=teams)

# -------- Notification Routes --------

@app.route('/notifications')
@login_required
def notifications():
    notifications = Notification.query.filter_by(user_id=current_user.id).order_by(Notification.created_at.desc()).all()
    return render_template('notifications/notifications.html', notifications=notifications)

@app.route('/notifications/<int:notification_id>/read', methods=['POST'])
@login_required
def mark_notification_read(notification_id):
    notification = Notification.query.get_or_404(notification_id)
    if notification.user_id != current_user.id:
        flash('Permission denied', 'danger')
        return redirect(url_for('notifications'))
    notification.is_read = True
    db.session.commit()
    return jsonify({'success': True})

# -------- Home and Dashboard --------

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/dashboard')
@login_required
def dashboard():
    context = {
        'notifications_count': Notification.query.filter_by(user_id=current_user.id).count()
    }

    if current_user.role == 'client':
        context.update({
            'projects': Project.query.filter_by(owner_id=current_user.id).order_by(Project.created_at.desc()).limit(5).all(),
            'teams': Team.query.filter_by(owner_id=current_user.id).all(), # Note: Old version fetched all teams for client, might be an oversight or intentional
            'pending_proposals_count': Proposal.query.join(Project).filter(
                Project.owner_id == current_user.id,
                Proposal.status == 'pending'
            ).count()
        })
        # You'll need to create/ensure these templates exist:
        return render_template('dashboard/client_dashboard.html', **context)
    else: # Freelancer or other roles
        team_ids = [team.id for team in current_user.teams]
        context.update({
            'teams': current_user.teams,
            'active_projects': Project.query.filter(
                Project.team_id.in_(team_ids),
                Project.status == 'in_progress'
            ).all(),
            'available_projects': Project.query.filter_by(status='open').order_by(Project.created_at.desc()).limit(5).all()
        })
        # You'll need to create/ensure these templates exist:
        return render_template('dashboard/freelancer_dashboard.html', **context)

@app.route('/settings', methods=['GET', 'POST'])
@login_required
def settings():
    if request.method == 'POST':
        form_type = request.form.get('form_type')

        if form_type == 'profile':
            # Update profile info
            current_user.name = request.form.get('name')
            current_user.email = request.form.get('email')
            current_user.bio = request.form.get('bio')
            db.session.commit()
            flash('Profile updated successfully', 'success')

        elif form_type == 'password':
            current_password = request.form.get('current_password')
            new_password = request.form.get('new_password')
            confirm_password = request.form.get('confirm_password')

            if not current_user.check_password(current_password):
                flash('Current password is incorrect', 'danger')
            elif new_password != confirm_password:
                flash('New passwords do not match', 'danger')
            else:
                current_user.set_password(new_password)
                db.session.commit()
                flash('Password updated successfully', 'success')

        elif form_type == 'notifications':
            current_user.email_notifications = bool(request.form.get('email_notifications'))
            current_user.marketing_emails = bool(request.form.get('marketing_emails'))
            db.session.commit()
            flash('Notification preferences updated', 'success')

        else:
            flash('Unknown settings form submitted', 'warning')

        return redirect(url_for('settings'))

    return render_template('settings.html')

if __name__ == '__main__':
    app.run(debug=True)
