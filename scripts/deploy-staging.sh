#!/bin/bash

# AVITRACK Staging Deployment Script
set -e

echo "🚀 Starting AVITRACK Staging Deployment"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
ENVIRONMENT="staging"
DOCKER_COMPOSE_FILE="docker-compose.staging.yml"

# Check if .env file exists
if [ ! -f ".env.staging" ]; then
    echo -e "${RED}Error: .env.staging file not found!${NC}"
    echo "Please copy env.example.staging to .env.staging and configure your variables"
    exit 1
fi

# Load environment variables
set -a
source .env.staging
set +a

echo -e "${YELLOW}Pulling latest changes...${NC}"
git pull origin main

echo -e "${YELLOW}Building and deploying ${ENVIRONMENT} environment...${NC}"

# Stop existing containers
docker-compose -f $DOCKER_COMPOSE_FILE down

# Build and start containers
docker-compose -f $DOCKER_COMPOSE_FILE up -d --build

# Wait for services to be healthy
echo -e "${YELLOW}Waiting for services to be healthy...${NC}"
sleep 30

# Run database migrations
echo -e "${YELLOW}Running database migrations...${NC}"
docker-compose -f $DOCKER_COMPOSE_FILE exec -T backend python manage.py migrate

# Collect static files
echo -e "${YELLOW}Collecting static files...${NC}"
docker-compose -f $DOCKER_COMPOSE_FILE exec -T backend python manage.py collectstatic --noinput

# Create superuser if it doesn't exist
echo -e "${YELLOW}Ensuring superuser exists...${NC}"
docker-compose -f $DOCKER_COMPOSE_FILE exec -T backend python manage.py create_superuser --noinput || true

# Run health checks
echo -e "${YELLOW}Running health checks...${NC}"

# Backend health check
if curl -f -s http://localhost:8000/api/v1/users/health/ > /dev/null; then
    echo -e "${GREEN}✅ Backend health check passed${NC}"
else
    echo -e "${RED}❌ Backend health check failed${NC}"
    exit 1
fi

# Frontend health check
if curl -f -s http://localhost > /dev/null; then
    echo -e "${GREEN}✅ Frontend health check passed${NC}"
else
    echo -e "${RED}❌ Frontend health check failed${NC}"
    exit 1
fi

echo -e "${GREEN}🎉 Staging deployment completed successfully!${NC}"
echo -e "${GREEN}🌐 Frontend: http://staging.avitrack.com${NC}"
echo -e "${GREEN}🔗 Backend API: http://staging-api.avitrack.com${NC}"
echo -e "${GREEN}📊 Admin: http://staging.avitrack.com/admin/${NC}"
