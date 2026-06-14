# Flor de Poleo - Sistema de Pedidos WhatsApp
## Despliegue y Configuración

### Requisitos
- Node.js 18+ o Bun
- Git

### Instalación Local
1. Descomprimir el proyecto
2. `npm install` (o `bun install`)
3. `cp env.production .env`
4. `npx prisma db push`
5. `npx prisma db seed` (requiere tsx: `npm i -g tsx`)
6. `npm run dev`
7. Abrir http://localhost:3000

### Panel Admin
- URL: http://localhost:3000 → clic en ⚙️
- Contraseña: flor2024
