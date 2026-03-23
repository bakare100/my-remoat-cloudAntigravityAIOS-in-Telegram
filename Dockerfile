FROM node:22-slim

# Install git for repository management
RUN apt-get update && apt-get install -y git && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy dependency files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy application files
COPY . .

# Create workspace directory
RUN mkdir -p /app/projects

# Standardize HOME to /home/node to avoid permission issues
ENV HOME=/home/node
RUN mkdir -p /home/node/.remoat && chown -R node:node /home/node /app

USER node

# Start the application
CMD ["npm", "start"]
