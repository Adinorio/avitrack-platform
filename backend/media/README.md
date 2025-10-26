# Media Files Directory

This directory is used for storing uploaded files, images, and media content for the AVITRACK system.

## Directory Structure

```
media/
├── images/      # Species profile images and site photos
├── uploads/     # Temporary uploads (before AI processing)
└── processed/   # AI-processed images with detection results
```

## Important Notes

- **Folder structure is tracked in git** (`.gitkeep` files)
- **Media files themselves are ignored** (see `.gitignore`)
- For production, configure proper file storage (AWS S3, etc.)
- Clean up temporary uploads regularly
- Respect privacy and data protection policies

## Development

Media files are served via Django's development server at:
- URL: `http://localhost:8000/media/`
- Example: `http://localhost:8000/media/images/species/egret_001.jpg`

## Production

For production deployment:
1. Configure external storage (AWS S3, Azure Blob, etc.)
2. Update `MEDIA_ROOT` in `settings.py`
3. Set up appropriate CORS policies
4. Implement file size limits
5. Add virus scanning for uploads

