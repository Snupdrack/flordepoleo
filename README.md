# 🌸 Flor de Poleo
**WhatsApp Orders System** | Fullstack Next.js Application

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![Prisma](https://img.shields.io/badge/Prisma-6.x-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io)
[![SQLite/PostgreSQL](https://img.shields.io/badge/Database-SQLite%20%7C%20PostgreSQL-003B57?style=flat-square&logo=sqlite)](https://www.sqlite.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)

---

## Descripción

Sistema de pedidos integrado con WhatsApp para **Flor de Poleo**, restaurante de comida oaxaqueña en Tlacolula de Matamoros. Aplicación fullstack que permite:

- **Catálogo dinámico** con fotos, ingredientes customizables y precios
- **Carrito persistente** con estado en cliente (Zustand)
- **Integración WhatsApp** - pedidos directos sin intermediarios
- **Panel administrativo** con edición de productos, precios y categorías en tiempo real
- **Subida de fotos** directa desde mobile
- **Gestión de reservaciones**
- **Múltiples opciones de despliegue** (Vercel, VPS, Railway)

---

## Stack Tecnológico

| Layer | Tecnología |
|-------|-----------|
| **Frontend** | React 19 + Next.js 16 (App Router) |
| **Styling** | Tailwind CSS 4.x + shadcn/ui |
| **State** | Zustand (cart management) |
| **Backend** | Next.js API Routes |
| **ORM** | Prisma 6.x |
| **Database** | SQLite (dev) / PostgreSQL (prod) |
| **Icons** | lucide-react |
| **Deployment** | Vercel / VPS (Nginx) / Railway |

---

## 🚀 Quick Start

### Requisitos
- Node.js 18+
- npm/bun
- Git

### Instalación

```bash
# Clonar
git clone https://github.com/TU-USUARIO/flor-de-poleo.git
cd flor-de-poleo

# Instalar dependencias
npm install

# Configurar DB
npx prisma db push
npx tsx prisma/seed.ts

# Iniciar
npm run dev
# Abre http://localhost:3000
```

---

## Estructura del Proyecto

```
flor-de-poleo/
├── prisma/
│   ├── schema.prisma          # Esquema DB (Productos, Categorías, Settings)
│   └── seed.ts               # Datos iniciales del menú
├── src/
│   ├── app/
│   │   ├── layout.tsx        # SEO + meta tags
│   │   ├── page.tsx          # SPA completa (menu + carrito + admin)
│   │   ├── globals.css       # Tailwind + custom styles
│   │   └── api/
│   │       ├── categories/
│   │       ├── products/
│   │       ├── settings/
│   │       ├── reservations/
│   │       └── admin/        # Rutas protegidas admin
│   ├── components/ui/        # shadcn/ui components
│   ├── store/cart-store.ts   # Zustand cart state
│   ├── hooks/               # Custom React hooks
│   └── lib/
│       ├── db.ts           # Prisma client
│       └── utils.ts        # Helpers
├── public/uploads/          # Fotos de productos (CDN ready)
└── package.json
```

---

## Características Principales

### 🛒 Carrito Inteligente
- Estado persistente con Zustand
- Edición inline de cantidades e ingredientes
- Cálculo automático de precios con extras

### 📱 Admin Panel (Protegido)
Acceso con contraseña. Funcionalidades:

| Feature | Descripción |
|---------|-----------|
| **Productos** | Activar/desactivar, editar precios, subir fotos (JPG/PNG/WebP), etiquetas |
| **Categorías** | Gestión dinámica del menú |
| **Ingredientes** | Gestionar disponibilidad y precios extra |
| **Reservaciones** | Ver y responder pedidos recibidos |
| **Fotos** | Upload directo desde celular o URL (Unsplash, Imgur) |

### ⚙️ Configuración Flexible
Editable via `npx prisma studio`:
- Número WhatsApp
- Nombre del restaurante
- Moneda
- Dirección y coordenadas (Google Maps)
- Teléfono

### 📍 Integración Geográfica
- Embed de Google Maps en el app
- Zonas de entrega configurables

---

## Despliegue

### Option A: Vercel (Recomendado - GRATIS)
```bash
# Push a GitHub
git push origin main

# En https://vercel.com
# → Add New Project → Selecciona repo → Deploy
```
**Nota**: SQLite en Vercel es ephemeral. Para persistencia usar PostgreSQL (ver Option C).

### Option B: VPS (DigitalOcean, Linode - $4-5/mes)
```bash
# En el servidor
ssh root@TU-IP
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo bash
sudo apt-get install -y nodejs git nginx

# Clonar y setup
cd /var/www
git clone https://github.com/TU-USUARIO/flor-de-poleo.git
cd flor-de-poleo
npm install && npm run build

# Gestionar con PM2
npm install -g pm2
pm2 start npm --name "flor-de-poleo" -- start

# Nginx proxy reverso
sudo nano /etc/nginx/sites-available/flor-de-poleo
# (Ver guía para config completa con SSL)
```

### Option C: Railway
- Conecta GitHub repo
- Railway detecta Next.js automáticamente
- Agrega PostgreSQL service
- Setup DATABASE_URL y deploy

---

## Migración a PostgreSQL (Producción)

Para bases de datos persistentes en producción:

```bash
# Instalar driver PostgreSQL
npm install @prisma/client pg

# Actualizar schema
# datasource db {
#   provider = "postgresql"
#   url = env("DATABASE_URL")
# }

# Migrar
npx prisma migrate dev --name init-postgres
```

---

## Personalización

### Cambiar Número WhatsApp
```bash
# Via Prisma Studio
npx prisma studio
# Editar la clave "whatsapp_number" (formato: 529511234567)

# O en código
# src/app/page.tsx → buscar y reemplazar 529511234567
```

### Cambiar Contraseña Admin
```typescript
// src/app/page.tsx
if (adminPassword === 'flor2024') {
  // Cambiar 'flor2024' por tu contraseña
}
```

### Agregar Productos/Categorías
```bash
# Via Prisma Studio
npx prisma studio

# O via API
curl -X POST http://localhost:3000/api/admin/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Mole Negro","price":120,"category":"Comidas"}'
```

---

## Menú Actual (7 categorías)

| Categoría | Ítems | Ejemplos |
|-----------|-------|----------|
| Desayunos | 7 | Chilaquiles, Tamales, Entomatadas, Molotes |
| Comidas | 8 | Mole Negro, Tlayuda, Pozole, Chapulines |
| Bebidas | 7 | Tejate, Horchata, Mezcal |
| Postres | 3 | Nicuatole, Pay de Limón, Helado de Mezcal |
| Hamburguesas | 10 | Chapulín, BBQ, Pollo Buffalo |
| Sándwiches | 5 | Jamón, Quesos, Salchicha |
| Focaccia | 3 | Pollo, Jamón, Carnes Frías |

---

## 🛠 Comandos Útiles

```bash
npm run dev               # Desarrollo (puerto 3000)
npm run build            # Build para producción
npm run start            # Producción

npx prisma studio       # UI visual para la DB
npx prisma db push      # Sincronizar schema
npx tsx prisma/seed.ts  # Cargar datos iniciales
npx prisma migrate reset # Reset completo (⚠️ borra todo)
```

---

## Troubleshooting

| Problema | Solución |
|----------|----------|
| **DB sin datos** | `npx prisma db push && npx tsx prisma/seed.ts` |
| **Error uploading fotos** | `mkdir -p public/uploads && chmod 755 public/uploads` |
| **Puerto 3000 ocupado** | `npm run dev -- -p 3001` |
| **SQLite en Vercel no persiste** | Migrar a PostgreSQL (ver sección 5.4) |

---

## Lecciones Técnicas

Este proyecto demuestra:

✅ **Fullstack Next.js** - Frontend + Backend API routes en un repo  
✅ **ORM Pattern** - Prisma para abstracción de datos flexible (SQLite → PostgreSQL)  
✅ **State Management** - Zustand para carrito con persistencia local  
✅ **Admin Patterns** - Panel protegido con edición inline y file uploads  
✅ **Deployment Flexibility** - Múltiples opciones (serverless, VPS, managed)  
✅ **Localization** - Configuración dinámica sin hardcoding  

---

## Licencia

Este proyecto fue desarrollado como solución personalizada para Flor de Poleo, Tlacolula de Matamoros, Oaxaca.

---

**Desarrollado por:** [JC Rios Garcia](https://github.com/Snupdrack) @ Synkdata Technologies  
**Localización:** Oaxaca, México  
**Versión:** 1.0 - Mayo 2026
