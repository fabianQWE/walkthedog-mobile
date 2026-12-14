# WalkTheDog Mobile — Prototipo Híbrido iOS / Android / Web

Prototipo funcional simplificado de la aplicación móvil de **WalkTheDog Chile**, desarrollado con **Ionic Framework 8 + React 18 + TypeScript + Capacitor 6** como complemento móvil del portal administrativo web (`walkthedog-web` en Django 6).

## Funcionalidades del MVP

1. **Autenticación y Registro (`LoginView`):** Inicio de sesión con validación inline, selector de rol (*Dueño/a de mascota* / *Paseador verificado*), visibilidad de contraseña y creación de cuentas de prueba.
2. **Inicio y Mapa Interactivo (`HomeView`):** Buscador por comuna (sincronizado conceptualmente con `Categories` de WalkTheDog Admin), chips de filtro (*Todos*, *Verificados*, *Mejor evaluados*, *Cerca de mí*) y mapa vectorial con pines clickeables.
3. **Ficha de Paseador y Paseo Activo GPS (`ActiveWalkView`):** Detalle de validación documental, reserva de servicio (30/60 min), cronómetro en vivo, obtención de ubicación vía `@capacitor/geolocation` (con *fallback* web en Providencia), envío de reportes fotográficos y cierre con registro automático en historial.
4. **Comunidad (`CommunityView`):** Muro interactivo de *Mascotas perdidas* (con modal funcional `+ Reportar` y persistencia en `localStorage`) y *Foro de reputación* con publicación de reseñas.
5. **Perfil y Estado Documental (`ProfileView`):** Tarjeta de verificación documental (*Identidad / Domicilio / Teléfono*), gestión de mascotas (`+ Agregar`), historial dinámico de paseos y conmutador de vista híbrida **Modo iOS / Modo Android** (*Adaptive Styling*).

## Ejecución local

Requisitos: Node.js 18+ y npm.

```powershell
npm install
npm run dev
```

Abrir `http://localhost:5173`. Credenciales precargadas de prueba: `camila@correo.cl` / `123456`.

## Compilación híbrida con Capacitor (Android / iOS)

```powershell
npm run build
npx cap add android
npx cap sync
```

## Despliegue Cloud en Vercel

1. Subir este repositorio a GitHub (ej. `walkthedog-mobile`).
2. Importar el repositorio en [vercel.com](https://vercel.com) (detecta automáticamente `Vite` y `vercel.json`).
3. Hacer clic en **Deploy** para obtener la URL pública HTTPS instalable como PWA en iOS y Android.
