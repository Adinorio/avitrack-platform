# AVITRACK Development Runner (PowerShell)
# This script sets up the development environment and runs Django commands

$env:DJANGO_ENV = 'development'
Write-Host "🚀 Starting AVITRACK Development Environment" -ForegroundColor Green
Write-Host "Environment: $env:DJANGO_ENV" -ForegroundColor Cyan

# Activate virtual environment
& "venv\Scripts\activate"

# Run the command passed as arguments
if ($args.Count -eq 0) {
    # Default to runserver if no arguments
    Write-Host "Starting Django development server..." -ForegroundColor Yellow
    python manage.py runserver --settings=avitrack.settings.development
} else {
    # Run the specified command
    $command = "python manage.py " + ($args -join " ") + " --settings=avitrack.settings.development"
    Write-Host "Running: $command" -ForegroundColor Yellow
    Invoke-Expression $command
}
