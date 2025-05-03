# Use an official Node.js runtime as a parent image
FROM node:14-alpine AS base

# Set the working directory
WORKDIR /app

# Copy package.json and pnpm-lock.yaml
COPY package.json pnpm-lock.yaml ./

# Install pnpm
RUN npm install -g pnpm

# Install dependencies
RUN pnpm install

# Copy the rest of the application code
COPY . .

# Build the application
RUN pnpm run build

# Use a smaller image for the final build
FROM node:14-alpine AS final

# Set the working directory
WORKDIR /app

# Copy the built application from the previous stage
COPY --from=base /app .

# Expose the application port
EXPOSE 3000

# Start the application
CMD ["pnpm", "start"]
