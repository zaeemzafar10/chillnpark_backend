#!/bin/bash
set -e  # exit if any command fails

function run() {
  echo -e "\n📌 $2"
  eval "$1"
}

echo "🚀 Starting deployment..."

chmod +x deploy.sh
echo "Made deploy.sh executable"

run "git restore ." "Restoring working directory..."
run "git clean -f" "Cleaning untracked files..."
run "git pull origin main" "Pulling latest changes from GitLab..."
run "npm install" "Installing dependencies..."
run "tsc" "Building the project..."
run "pm2 resurrect" "Resurrecting PM2 processes..."
run "pm2 restart chillnpark" "Restarting the Node.js app..."
run "pm2 log chillnpark" "Tailing PM2 logs..."

echo "✅ Deployment complete!"
