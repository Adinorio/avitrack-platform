#!/bin/bash

# AVITRACK Development Runner (Shell Script)
# This script sets up the development environment and runs Django commands

export DJANGO_ENV=development
echo "🚀 Starting AVITRACK Development Environment"
echo "Environment: $DJANGO_ENV"

# Activate virtual environment
source venv/bin/activate

# Run the command passed as arguments
if [ $# -eq 0 ]; then
    # Default to runserver if no arguments
    echo "Starting Django development server..."
    python manage.py runserver --settings=avitrack.settings.development
else
    # Run the specified command
    echo "Running: python manage.py $@ --settings=avitrack.settings.development"
    python manage.py "$@" --settings=avitrack.settings.development
fi
