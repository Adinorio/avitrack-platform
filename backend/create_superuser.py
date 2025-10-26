import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'avitrack.settings')
django.setup()

from users.models import User

# Create superuser if it doesn't exist
if not User.objects.filter(employee_id='010101').exists():
    user = User.objects.create_superuser(
        employee_id='010101',
        email='admin@avitrack.com',
        password='Avitrack123!',
        first_name='Super',
        last_name='Admin',
        role='SUPERADMIN'
    )
    print(f"[SUCCESS] Superuser created: {user.employee_id}")
else:
    print("[INFO] Superuser already exists")
