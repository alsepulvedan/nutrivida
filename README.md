🌿 NutriVida — Frontend (React)

Tienda online de la Clínica Nutricional NutriVida: catálogo de suplementos, carrito, checkout, panel de administración y sesión de usuario segura. Este frontend se conecta mediante API REST al backend Spring Boot del proyecto.

Backend: https://github.com/Ismael-Duocuc/nutrivida-backend-main.git
🚀 Stack tecnológico
Área	Tecnología
UI	React 19 + Vite 8
Navegación	React Router DOM 7
Estilos	Bootstrap 5, Bootstrap Icons, CSS propio
Estado global	React Context API (DataContext, CartContext)
Comunicación con backend	fetch centralizado en src/services/api.js
Autenticación	JWT (access token + refresh token) emitido por el backend
✨ Funcionalidades
Tienda (público)
Home, Productos, Detalle, Categorías y Ofertas: catálogo obtenido desde GET /api/productos y GET /api/categorias.
Precios en formato chileno, precio de oferta calculado por el backend y alertas de stock crítico.
Carrito persistente en el navegador.
Nosotros, Blog y Contacto.
Usuarios
Registro (POST /api/auth/registro): el usuario queda logueado al registrarse. Siempre se crea con rol CLIENTE.
Login (POST /api/auth/login): recibe access token y refresh token.
Sesión persistente: al recargar la página se restaura con GET /api/auth/me.
Renovación automática del token: si el access token vence, api.js usa el refresh token sin que el usuario lo note.
Cliente (requiere sesión)
Checkout (POST /api/pedidos): el frontend envía solo producto y cantidad; el backend valida stock, calcula precios y total y descuenta inventario.
Mis pedidos (GET /api/pedidos/mis-pedidos): historial propio con estado del pedido.
Administrador (rol ADMIN)
Panel /admin: resumen y alerta de stock crítico.
CRUD de productos (POST, PUT, DELETE /api/productos).
Gestión de pedidos: listado completo y cambio de estado (PENDIENTE → PAGADO → ENVIADO → ENTREGADO / CANCELADO).
Listado de usuarios (sin contraseñas).
🔐 Seguridad
No se guardan contraseñas en el navegador. En localStorage solo quedan nutrivida_token, nutrivida_refresh y nutrivida_user (id, nombre, email y rol).
El rol que usa la interfaz viene de GET /api/auth/me (token firmado por el backend), no del localStorage. Editar el localStorage no otorga permisos.
Rutas protegidas con el componente ProtectedRoute:
/checkout y /mis-pedidos → requieren sesión.
/admin → requiere rol ADMIN.
Las restricciones del frontend controlan la interfaz; la seguridad real la aplica el backend (responde 401/403).
🔑 Cuentas de prueba
Rol	Correo	Contraseña
Administrador	admin@nutrivida.cl	admin123
Cliente	pedro.hacker20@example.com	password123

Las cuentas las crea el backend al iniciar.

🛠️ Instalación y ejecución local

Requisitos: Node.js y el backend corriendo (ver su README).

Clonar el repositorio:
bash
git clone https://github.com/alsepulvedan/nutrivida.git
cd nutrivida
Instalar dependencias:
bash
npm install
Crear el archivo .env en la raíz (puedes copiar .env.example):
VITE_API_URL=http://localhost:8080

Para usar el backend desplegado en AWS, cambia la URL por la del servidor. 4. Levantar el servidor de desarrollo:

bash
npm run dev
Abrir http://localhost:5173.

El backend debe permitir el origen del frontend en su configuración CORS (http://localhost:5173 por defecto).

📁 Estructura principal
src/
├── services/
│   ├── api.js              # Cliente HTTP: URL base, token JWT, refresh y manejo de errores
│   ├── authService.js      # Login, registro, perfil (/api/auth)
│   ├── catalogoService.js  # Productos y categorías (+ adaptadores de formato)
│   ├── pedidoService.js    # Crear pedidos, mis pedidos, gestión admin
│   └── usuarioService.js   # Listado de usuarios (admin)
├── context/
│   ├── DataContext.jsx     # Estado global: catálogo, sesión, acciones
│   └── CartContext.jsx     # Carrito
├── components/
│   ├── ProtectedRoute.jsx  # Restricción de rutas por sesión y rol
│   ├── admin/              # AdminPedidos, AdminUsuarios
│   ├── Header.jsx, Footer.jsx, ProductCard.jsx
└── pages/                  # Home, Productos, Checkout, Login, Registro, Admin, MisPedidos, etc.
🔄 Flujo de integración (resumen)
Página (React) → DataContext → servicio (*.service.js) → api.js
   → HTTP + "Authorization: Bearer <token>" → Backend Spring Boot
   ← JSON → adaptador → estado global → la interfaz se actualiza
## Pruebas unitarias (Jasmine + Karma)

```bash
npm install
npm test            # ejecuta las pruebas en Chrome Headless y genera la cobertura
npm run test:watch  # modo observación
```

- Pruebas en `tests/` (`*.spec.js` / `*.spec.jsx`).
- Reporte de cobertura: `coverage/html/index.html`.
- Documento de cobertura: [`docs/cobertura-testing.md`](docs/cobertura-testing.md).
- Si Karma no encuentra Chrome, define la variable `CHROME_BIN` con la ruta del navegador (Chrome, Chromium o Edge).
