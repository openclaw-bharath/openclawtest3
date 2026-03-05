#!/bin/bash

# Todo MERN Stack Application Startup Script
# This script starts both backend and frontend servers

echo ""
echo "========================================"
echo "  Todo MERN Stack Application"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed."
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Node.js is installed: "
node --version
echo ""

# Get the directory where this script is located
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Start Backend Server
echo "Starting Backend Server..."
echo ""
cd "$DIR/backend"
npm run dev &
BACKEND_PID=$!
echo "Backend is starting on http://localhost:5000"
sleep 2

# Start Frontend Server
clear
echo "Starting Frontend Server..."
echo ""
cd "$DIR/frontend"
npm run dev &
FRONTEND_PID=$!
echo "Frontend is starting on http://localhost:3000"
echo ""

echo ""
echo "========================================"
echo "Both servers are now running!"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo "API Docs: http://localhost:5000/api/health"
echo ""
echo "Press Ctrl+C to stop the servers."
echo "========================================"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
