# 1. Node image bilan build
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

COPY . .
RUN npm run build

# 2. Nginx bilan serve qilish
FROM nginx:alpine

# Build fayllarini nginx html papkasiga ko‘chirish
COPY --from=build /app/dist /usr/share/nginx/html

# ✅ Custom nginx configni nusxalash
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
