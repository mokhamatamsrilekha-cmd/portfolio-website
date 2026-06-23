# Build stage: copy static website files
FROM nginx:alpine AS builder
WORKDIR /app
COPY . .

# Production stage: serve from Nginx HTML root
FROM nginx:alpine
COPY --from=builder /app /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
