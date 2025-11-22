#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}🎓 Starting LMS Application...${NC}\n"

# Check if MongoDB is running
echo -e "${YELLOW}Checking MongoDB...${NC}"
if brew services list | grep -q "mongodb-community@7.0.*started"; then
    echo -e "${GREEN}✓ MongoDB is running${NC}"
else
    echo -e "${YELLOW}Starting MongoDB...${NC}"
    brew services start mongodb-community@7.0
    sleep 2
    echo -e "${GREEN}✓ MongoDB started${NC}"
fi

# Kill any existing node processes
echo -e "\n${YELLOW}Cleaning up old processes...${NC}"
pkill -f "node.*backend/index.js" 2>/dev/null || true
pkill -f "ng serve" 2>/dev/null || true
sleep 1

# Start Backend Server
echo -e "\n${YELLOW}Starting Backend Server (Port 3232)...${NC}"
cd "$(dirname "$0")/backend"
node index.js > /tmp/lms-backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}✓ Backend started (PID: $BACKEND_PID)${NC}"

# Wait for backend to be ready
sleep 3

# Verify backend is running
if curl -s http://localhost:3232/api/health > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Backend is responding at http://localhost:3232${NC}"
else
    echo -e "${RED}✗ Backend failed to start. Check /tmp/lms-backend.log${NC}"
    exit 1
fi

# Start Frontend Server
echo -e "\n${YELLOW}Starting Frontend Server (Port 4321)...${NC}"
cd "$(dirname "$0")"
npx ng serve --port 4321 > /tmp/lms-frontend.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend started (PID: $FRONTEND_PID)${NC}"

# Wait for frontend to compile
echo -e "\n${YELLOW}Waiting for Angular to compile...${NC}"
sleep 8

echo -e "\n${GREEN}═══════════════════════════════════════${NC}"
echo -e "${GREEN}  🎉 LMS Application Started Successfully!${NC}"
echo -e "${GREEN}═══════════════════════════════════════${NC}"
echo -e ""
echo -e "${BLUE}📱 Frontend:${NC} http://localhost:4321"
echo -e "${BLUE}🔧 Backend API:${NC} http://localhost:3232/api"
echo -e "${BLUE}🗄️  Database:${NC} MongoDB on localhost:27017/lms"
echo -e ""
echo -e "${YELLOW}📋 Logs:${NC}"
echo -e "   Backend:  tail -f /tmp/lms-backend.log"
echo -e "   Frontend: tail -f /tmp/lms-frontend.log"
echo -e ""
echo -e "${YELLOW}🛑 To stop servers:${NC}"
echo -e "   pkill -f 'node.*backend/index.js'"
echo -e "   pkill -f 'ng serve'"
echo -e ""
echo -e "${BLUE}Press Ctrl+C to view logs (servers will continue running)${NC}"
echo -e ""

# Show real-time logs
tail -f /tmp/lms-backend.log /tmp/lms-frontend.log

