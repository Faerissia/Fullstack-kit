# ---- Build stage ----
FROM node:22-alpine AS build
WORKDIR /app

# ติดตั้ง dependencies (ใช้ cache เมื่อ package.json ไม่เปลี่ยน)
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund

# โค้ดทั้งหมด + build (ผลลัพธ์ออกใน out/)
COPY . .

# (ไม่บังคับ) ตั้งค่ารหัสผ่านเข้าเว็บ + URL ซิงค์เข้า Google Sheet
#   docker compose build --build-arg NEXT_PUBLIC_SITE_PASSWORD="รหัสใหม่" \
#                        --build-arg NEXT_PUBLIC_SHEET_ENDPOINT="https://script.google.com/macros/s/.../exec"
ARG NEXT_PUBLIC_SITE_PASSWORD=""
ENV NEXT_PUBLIC_SITE_PASSWORD=$NEXT_PUBLIC_SITE_PASSWORD
ARG NEXT_PUBLIC_SHEET_ENDPOINT=""
ENV NEXT_PUBLIC_SHEET_ENDPOINT=$NEXT_PUBLIC_SHEET_ENDPOINT

RUN npm run build

# ---- Serve stage (nginx สำหรับ static files) ----
FROM nginx:alpine AS serve

# ใช้คอนฟิก nginx ของเรา
COPY nginx.conf /etc/nginx/conf.d/default.conf

# เอาผลลัพธ์ static จาก stage build มาเสิร์ฟ
COPY --from=build /app/out /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
