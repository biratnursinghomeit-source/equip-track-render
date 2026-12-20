# EquipTrack — GitHub & Render Deployment Guide

## 1. Push to GitHub
```bash
unzip equip-track-render.zip
cd equip-track-render
git init
git add .
git commit -m "Initial EquipTrack deployment for Render"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## 2. Deploy on Render (Blueprint)
1. In Render Dashboard, click **New -> Blueprint**.
2. Connect your GitHub repository containing `render.yaml`.
3. Render provisions:
   - `equiptrack-db` (PostgreSQL)
   - `equiptrack-api` (Node.js/Express + Prisma REST API)
   - `equiptrack-ui` (React + Vite + Tailwind frontend)
4. Set environment variables:
   - `equiptrack-api`: `APP_PUBLIC_URL=https://equiptrack-ui.onrender.com`
   - `equiptrack-ui`: `VITE_API_URL=https://equiptrack-api.onrender.com/api`

## 3. Seed Initial Data (Optional)
In Render Shell for `equiptrack-api`:
```bash
npx prisma db seed
```
Default demo logins:
- Super Admin: `admin@acme.local` / `Admin@2026!`
- Technician: `tech@acme.local` / `Admin@2026!`
