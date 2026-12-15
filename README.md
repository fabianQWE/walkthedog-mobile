# WalkTheDog Mobile — Prototipo Híbrido iOS / Android / Web

## Descripción del proyecto

WalkTheDog Chile es una plataforma orientada al cuidado canino, cuyo objetivo es facilitar la búsqueda de paseadores, la gestión de paseos y la participación comunitaria, incorporando mecanismos de confianza y verificación documental.

Este repositorio contiene el Producto Mínimo Viable (MVP) híbrido desarrollado para la asignatura APTC106 — Taller de Desarrollo Web, Semana 11, Sumativa 4, de la Universidad Andrés Bello.

## Integrantes

- Fabián Lanyon Aguilera.
- Álvaro Vergara Véliz.

## Acceso a la aplicación

- Aplicación desplegada: https://walkthedog-mobile.vercel.app/
- Repositorio móvil: https://github.com/fabianQWE/walkthedog-mobile
- Repositorio administrativo: https://github.com/fabianQWE/walkthedog-web

### Credenciales de prueba

- Correo: camila@correo.cl
- Contraseña: 123456

Estas credenciales corresponden exclusivamente al entorno académico de demostración.

## Tecnologías utilizadas

- Ionic Framework 8.
- React 18.
- TypeScript.
- Capacitor 6.
- Vite.
- HTML5 y CSS3.
- localStorage.
- Git y GitHub.
- Vercel Cloud.

## Funcionalidades del MVP

### 1. Autenticación y registro

- Validación de formularios de acceso.
- Selección de roles de usuario.
- Visualización y ocultamiento de contraseña.
- Registro e inicio de sesión simulados.
- Persistencia local de sesión.

### 2. Inicio y mapa interactivo

- Búsqueda de paseadores por comuna y nombre.
- Filtros por verificación, evaluación y cercanía.
- Mapa vectorial con marcadores interactivos.
- Visualización de tarifas y disponibilidad mediante datos de prueba.

### 3. Ficha del paseador y reserva

- Visualización del perfil del paseador.
- Estado demostrativo de verificación documental.
- Selección de servicios de 30 o 60 minutos.
- Visualización del precio.
- Inicio de una sesión de paseo.

### 4. Paseo activo

- Cronómetro dinámico.
- Obtención inicial de coordenadas mediante Capacitor Geolocation.
- Coordenadas alternativas cuando no existe acceso al GPS.
- Representación ilustrativa del recorrido.
- Registro simulado de reportes fotográficos.
- Finalización del paseo y actualización del historial.

### 5. Comunidad

- Muro de mascotas perdidas y encontradas.
- Formulario de publicación de avisos.
- Foro de reputación y reseñas.
- Actualización inmediata de la interfaz.
- Persistencia local mediante localStorage.

### 6. Perfil de usuario

- Visualización de información del usuario.
- Estado demostrativo de verificación documental.
- Registro de mascotas.
- Historial dinámico de paseos.
- Conmutación visual entre iOS y Android.
- Cierre de sesión.

## Integración de mejoras de la etapa anterior

El prototipo materializa las propuestas de diseño desarrolladas durante la Semana 9.

| Mejora propuesta | Implementación actual | Estado |
|---|---|---|
| Mockups navegables | Interfaces desarrolladas en Ionic | Implementado |
| Desarrollo multiplataforma | Ionic, React y Capacitor | Implementado |
| Corrección de Safe Area | Ajustes CSS mediante env() | Implementado |
| Diseño responsivo | Ajuste de altura 100dvh | Implementado |
| Distribución web/mobile | Despliegue HTTPS en Vercel | Implementado |
| Geolocalización | Capacitor Geolocation | Parcial |
| Persistencia de información | localStorage | Parcial |
| Integración móvil/web | Arquitectura desacoplada | Pendiente |
| Almacenamiento cifrado Cloud | Propuesta futura | Pendiente |

## Arquitectura del proyecto

La aplicación utiliza una arquitectura modular basada en componentes React y servicios de Capacitor.

El cliente móvil opera de manera independiente del portal administrativo Django, utilizando datos de prueba y persistencia local durante la etapa de prototipado.

## Estructura del repositorio

```text
walkthedog-mobile/
├── public/
│   ├── manifest.json
│   └── paw-icon.svg
├── src/
│   ├── components/
│   │   └── InteractiveMap.tsx
│   ├── data/
│   │   └── mockData.ts
│   ├── pages/
│   │   ├── LoginView.tsx
│   │   ├── HomeView.tsx
│   │   ├── ActiveWalkView.tsx
│   │   ├── CommunityView.tsx
│   │   └── ProfileView.tsx
│   ├── theme/
│   │   └── variables.css
│   ├── App.tsx
│   └── main.tsx
├── capacitor.config.ts
├── ionic.config.json
├── package.json
├── vercel.json
└── README.md
```

## Instalación y ejecución local

### Requisitos

- Node.js 18 o superior, preferentemente una versión LTS con soporte vigente.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/fabianQWE/walkthedog-mobile.git
cd walkthedog-mobile
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar la aplicación

```bash
npm run dev
```

Acceder desde el navegador a:

http://localhost:5173

### Compilar para producción

```bash
npm run build
```

### Previsualizar la compilación

```bash
npm run preview
```

## Preparación para plataformas nativas

Capacitor permite extender el proyecto hacia aplicaciones nativas Android e iOS.

Para Android:

```bash
npm install @capacitor/android@6
npm run build
npx cap add android
npx cap sync android
```

Para iOS, desde macOS con Xcode:

```bash
npm install @capacitor/ios@6
npm run build
npx cap add ios
npx cap sync ios
```

Estas instrucciones corresponden a una preparación futura. La entrega actual se encuentra desplegada como aplicación web móvil.

## Despliegue Cloud

La aplicación está desplegada en Vercel mediante integración con GitHub.

- Rama principal: main.
- Framework de compilación: Vite.
- Comando de compilación: npm run build.
- Directorio de salida: dist.
- Protocolo de acceso: HTTPS.
- Despliegue automático ante nuevos commits.

## Alcance y limitaciones

El proyecto corresponde a un MVP académico y no a un sistema productivo.

Actualmente, la autenticación y la verificación documental utilizan datos de demostración. La persistencia se realiza localmente en el navegador y todavía no existe sincronización con el backend Django.

La geolocalización corresponde a una lectura inicial de coordenadas, con un mecanismo alternativo para entornos sin permisos de ubicación.

## Mejoras futuras

- Integración con una API REST.
- Autenticación mediante JWT.
- Seguimiento GPS continuo.
- Captura de fotografías reales.
- Sincronización de información entre usuarios.
- Migración de datos a PostgreSQL.
- Almacenamiento seguro de documentación.
- Generación de aplicaciones nativas distribuibles.

## Contexto académico

Universidad Andrés Bello.

Asignatura: APTC106 — Taller de Desarrollo Web.

Semana 11 — Sumativa 4: Propuesta de Solución.

Diciembre de 2026.
