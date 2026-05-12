# Stage 1: Build
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm i

# Copy source and build
COPY . .
RUN npm run build -- --configuration production

# Stage 2: Serve
FROM nginx:alpine
# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built Angular app to Nginx html directory
# O caminho dist/front é o padrão desse projeto no Angular.
COPY --from=build /app/dist/front /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
