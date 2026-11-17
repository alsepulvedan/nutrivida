# 🌿 NutriVida - Clínica Nutricional y Tienda Online

Aplicación web de página única (**SPA**) desarrollada en **React** para la gestión y venta online de suplementos deportivos, vitaminas y productos nutricionales de la Clínica Nutricional **NutriVida**.

- **Asignatura:** Desarrollo Full Stack II (DSY1104) — Duoc UC
- **Evaluación:** Evaluación Parcial 2 (Frontend React + Persistencia + Pruebas Unitarias)
- **Integrantes:**
  - Michelle Serrano
  - Ismael Sánchez
  - Álvaro Sepúlveda

---

## 🚀 Stack Tecnológico

- **Frontend:** React 19 + Vite 8
- **Enrutamiento:** React Router DOM 7
- **Estilos y Diseño Responsivo:** Bootstrap 5, Bootstrap Icons y CSS3 personalizado
- **Gestión de Estado y Persistencia:** React Context API (`DataContext`, `CartContext`) + `localStorage` (CRUD completo simulado en JavaScript)
- **Pruebas Unitarias:** Jasmine & Karma

---

## ✨ Funcionalidades Principales

### 🛒 Vistas Públicas de la Tienda
- **Home (`/`):** Banner principal y catálogo de productos destacados.
- **Categorías (`/categorias`):** Filtrado dinámico por categoría (`Proteínas / Recuperación`, `Fuerza / Rendimiento`, `Salud / Bienestar`, `Salud Cardiovascular`).
- **Ofertas (`/ofertas`):** Sección dedicada a productos con descuentos activos.
- **Catálogo y Detalle (`/productos`, `/productos/:id`):** Visualización de precios en formato chileno (`$CLP`), control de stock, alertas de stock crítico y selector de cantidades.
- **Carrito de Compras (`/carrito`):** Persistencia automática en `localStorage`, actualización en tiempo real de subtotales, vaciado y contador global en el encabezado.
- **Proceso de Checkout (`/checkout`):**
  - Autocompletado automático de datos y dirección de despacho si el usuario tiene sesión iniciada.
  - Simulación de pasarela de pago con vistas dedicadas para **Compra Exitosa (`/compra-exitosa`)** con generación de boleta/orden e impresión PDF, y **Pago Rechazado (`/compra-error`)** con opción de reintento.
- **Nosotros (`/nosotros`), Blog (`/blogs`, `/blogs/:id`) y Contacto (`/contacto`):** Información institucional, artículos nutricionales y formulario con validación de dominios (`@duoc.cl`, `@profesor.duoc.cl`, `@gmail.com`).
- **Autenticación (`/login`, `/registro`):** Registro con validación de contraseñas, región y comuna, e inicio de sesión con control de roles (`admin` / `cliente`).

---

## 🔑 Cuentas de Prueba

| Rol | Correo Electrónico | Contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin@nutrivida.cl` | `admin` |
| **Cliente** | `pedro.hacker20@example.com` | `password123` |

---

## 🛠️ Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/alsepulvedan/nutrivida.git](https://github.com/alsepulvedan/nutrivida.git)
   cd nutrivida
