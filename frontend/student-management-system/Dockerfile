# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
# Declare build-time env variables for Vite
ARG VITE_API_URL=http://localhost:8080/api/v1
ENV VITE_API_URL=${VITE_API_URL}
ARG VITE_API_BASE_URL=http://localhost:8080/api/v1
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
COPY . .
RUN npm run build

# Serve stage
FROM nginx:alpine
# Copy built assets to Nginx
COPY --from=build /app/dist /usr/share/nginx/html
# Copy standard custom nginx config for SPA
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Expose port (Nginx default is 80)
EXPOSE 80
# Run Nginx
CMD ["nginx", "-g", "daemon off;"]
