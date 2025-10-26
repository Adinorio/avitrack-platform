@echo off
REM AVITRACK Development Runner (Windows Batch)
REM This script sets up the development environment and runs Django commands

set DJANGO_ENV=development
echo 🚀 Starting AVITRACK Development Environment
echo Environment: %DJANGO_ENV%

REM Activate virtual environment
call venv\Scripts\activate

REM Run the command passed as arguments
if "%1"=="" (
    REM Default to runserver if no arguments
    echo Starting Django development server...
    python manage.py runserver --settings=avitrack.settings.development
) else (
    REM Run the specified command
    echo Running: python manage.py %* --settings=avitrack.settings.development
    python manage.py %* --settings=avitrack.settings.development
)
