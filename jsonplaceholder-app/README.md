# 🌐 JSONPlaceholder Explorer WDFRT1

Aplicación web desarrollada en **React + Vite** que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/) para explorar usuarios, administrar publicaciones (crear, editar y eliminar) y filtrar publicaciones por usuario.

Proyecto desarrollado por **Erick Trigueros** para el **Bootcamp de Desarrollador Web Front-End 1**.

---

## 📋 Características y Vistas

1. **Inicio (`/`)**
   - Presentación general del proyecto con tarjetas ilustradas y accesos directos hacia **Usuarios**, **Publicaciones** y **Detalle por Usuario**.
2. **Usuarios (`/usuarios`)**
   - Consumo de `GET /users`.
   - Muestra ícono de perfil, nombre, nombre de usuario, correo electrónico y empresa.
   - Botón directo para consultar las publicaciones de cada usuario.
3. **Publicaciones (`/publicaciones`)**
   - Consumo de `GET /posts` y `GET /users`.
   - Formulario reutilizable para **crear** (`POST /posts`) y **editar** (`PUT /posts/:id`) publicaciones.
   - Validación de campos para impedir envíos vacíos.
   - Opción para **eliminar** (`DELETE /posts/:id`) publicaciones.
   - Mensajes claros con íconos oficiales de Bootstrap para creación, edición, eliminación, errores o falta de datos.
4. **Detalle por Usuario (`/usuarios/:id/publicaciones`)**
   - Consumo de `GET /posts?userId={id}`.
   - Selector rápido para cambiar entre usuarios disponibles.
   - Mensaje amigable cuando un usuario no tiene publicaciones disponibles.

---

## 🛠️ Tecnologías Utilizadas

- **React 18+** (Hooks: `useState`, `useEffect`)
- **Vite** (Entorno de desarrollo y empaquetado)
- **React Router DOM** (Navegación SPA entre vistas y rutas dinámicas)
- **Fetch API** (Consumo de servicios REST)
- **Bootstrap 5 & Bootstrap Icons** (Diseño responsivo, tarjetas, formularios, alertas e íconos)

---

## 📁 Estructura del Proyecto

```text
jsonplaceholder-app/
├─ index.html
├─ package.json
├─ vite.config.js
└─ src/
   ├─ main.jsx
   ├─ index.css
   ├─ App.jsx
   ├─ components/
   │  ├─ Navbar.jsx
   │  ├─ MensajeEstado.jsx
   │  └─ FormularioPublicacion.jsx
   └─ pages/
      ├─ Inicio.jsx
      ├─ Usuarios.jsx
      ├─ Publicaciones.jsx
      └─ DetalleUsuario.jsx
```

---

## 🚀 Instalación y Ejecución Local

1. **Clonar o descargar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd jsonplaceholder-app
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```
   *(Si se instala desde cero, asegurarse de contar con `react-router-dom`, `bootstrap` y `bootstrap-icons`)*.

3. **Levantar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   Ingresa a la dirección indicada en la terminal (por defecto `http://localhost:5173/`).

---

## 📌 Notas sobre la API

- **JSONPlaceholder** es una API REST de prueba: las peticiones `POST`, `PUT` y `DELETE` devuelven respuestas exitosas simuladas (`200` / `201`), por lo que la aplicación actualiza el estado local en React para reflejar los cambios en tiempo real.
- Para probar el mensaje cuando no existen publicaciones en **Detalle por Usuario**, puedes navegar manualmente a una ruta como `/usuarios/999/publicaciones`.

---

## 👤 Autor

- **Erick Trigueros** — Bootcamp Desarrollador Web Front-End 1
