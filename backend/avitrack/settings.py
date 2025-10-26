"""
Django settings for avitrack project.

Environment-based configuration using settings modules.
"""
import os
from pathlib import Path

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# Get environment from DJANGO_ENV environment variable
# Defaults to 'development' if not set
ENVIRONMENT = os.getenv('DJANGO_ENV', 'development')

# Import environment-specific settings
if ENVIRONMENT == 'production':
    from .settings.production import *
elif ENVIRONMENT == 'staging':
    from .settings.staging import *
else:
    from .settings.development import *
