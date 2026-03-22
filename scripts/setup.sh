#!/bin/bash
# Setup script for AI Calling Agent

echo "Setting up AI Calling Agent project..."

# Backend setup
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Frontend setup
cd ../frontend
npm install

echo "Setup complete! Run 'python backend/main.py' to start backend and 'npm start' in frontend to start dashboard."