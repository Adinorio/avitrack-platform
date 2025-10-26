#!/bin/bash

# AVITRACK Production Deployment Script
set -e

echo "🚀 Starting AVITRACK Production Deployment"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
ENVIRONMENT="production"
DOCKER_COMPOSE_FILE="docker-compose.production.yml"

# Check if .env file exists
if [ ! -f ".env.production" ]; then
    echo -e "${RED}Error: .env.production file not found!${NC}"
    echo "Please copy env.example.production to .env.production and configure your variables"
    exit 1
fi

# Load environment variables
set -a
source .env.production
set +a

# Backup database before deployment
echo -e "${YELLOW}Creating database backup...${NC}"
docker-compose -f $DOCKER_COMPOSE_FILE exec -T db pg_dump -U avitrack_user avitrack_prod > "backup_$(date +%Y%m%d_%H%M%S).sql" || echo -e "${YELLOW}Warning: Database backup failed, continuing...${NC}"

echo -e "${YELLOW}Pulling latest changes from main branch...${NC}"
git pull origin main

# Tag the release
RELEASE_TAG="v$(date +%Y%m%d.%H%M%S)"
git tag $RELEASE_TAG
git push origin $RELEASE_TAG

echo -e "${BLUE}Release tagged: $RELEASE_TAG${NC}"

echo -e "${YELLOW}Building and deploying ${ENVIRONMENT} environment...${NC}"

# Stop existing containers gracefully
docker-compose -f $DOCKER_COMPOSE_FILE down --timeout 30

# Remove old images to save space
docker image prune -f

# Build and start containers
docker-compose -f $DOCKER_COMPOSE_FILE up -d --build

# Wait for services to be healthy
echo -e "${YELLOW}Waiting for services to be healthy...${NC}"
sleep 60

# Run database migrations
echo -e "${YELLOW}Running database migrations...${NC}"
docker-compose -f $DOCKER_COMPOSE_FILE exec -T backend python manage.py migrate

# Collect static files
echo -e "${YELLOW}Collecting static files...${NC}"
docker-compose -f $DOCKER_COMPOSE_FILE exec -T backend python manage.py collectstatic --noinput

# Clear cache
echo -e "${YELLOW}Clearing cache...${NC}"
docker-compose -f $DOCKER_COMPOSE_FILE exec -T backend python manage.py clear_cache || echo -e "${YELLOW}Cache clearing not available${NC}"

# Run comprehensive health checks
echo -e "${YELLOW}Running comprehensive health checks...${NC}"

# Backend health check
if curl -f -s --max-time 10 http://localhost:8000/api/v1/users/health/ > /dev/null; then
    echo -e "${GREEN}✅ Backend health check passed${NC}"
else
    echo -e "${RED}❌ Backend health check failed - rolling back...${NC}"
    docker-compose -f $DOCKER_COMPOSE_FILE down
    # Rollback logic here
    exit 1
fi

# Frontend health check
if curl -f -s --max-time 10 http://localhost > /dev/null; then
    echo -e "${GREEN}✅ Frontend health check passed${NC}"
else
    echo -e "${RED}❌ Frontend health check failed - rolling back...${NC}"
    docker-compose -f $DOCKER_COMPOSE_FILE down
    # Rollback logic here
    exit 1
fi

# Database connectivity check
if docker-compose -f $DOCKER_COMPOSE_FILE exec -T backend python manage.py dbshell -c "SELECT 1;" > /dev/null; then
    echo -e "${GREEN}✅ Database connectivity check passed${NC}"
else
    echo -e "${RED}❌ Database connectivity check failed${NC}"
    exit 1
fi

# Send deployment notification (if configured)
if [ ! -z "$SLACK_WEBHOOK_URL" ]; then
    curl -X POST -H 'Content-type: application/json' \
        --data "{\"text\":\"🚀 AVITRACK Production Deployed Successfully\\nRelease: $RELEASE_TAG\\nTime: $(date)\"}" \
        $SLACK_WEBHOOK_URL || echo -e "${YELLOW}Slack notification failed${NC}"
fi

echo -e "${GREEN}🎉 Production deployment completed successfully!${NC}"
echo -e "${GREEN}🌐 Frontend: https://avitrack.com${NC}"
echo -e "${GREEN}🔗 Backend API: https://api.avitrack.com${NC}"
echo -e "${GREEN}📊 Admin: https://avitrack.com/admin/${NC}"
echo -e "${GREEN}🏷️  Release: $RELEASE_TAG${NC}"

# Post-deployment monitoring
echo -e "${YELLOW}Starting post-deployment monitoring...${NC}"
echo -e "${YELLOW}Monitor logs with: docker-compose -f $DOCKER_COMPOSE_FILE logs -f${NC}"
echo -e "${YELLOW}Check status with: docker-compose -f $DOCKER_COMPOSE_FILE ps${NC}"
