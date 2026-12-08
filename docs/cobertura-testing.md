# Documento de cobertura del testing — NutriVida

**Asignatura:** Desarrollo Full Stack II (DSY1104) · **Integrantes:** Michelle Serrano, Ismael Sánchez, Álvaro Sepúlveda

## 1. Propuesta de pruebas

| Tipo de prueba (pauta) | Qué se verifica | Archivos de prueba |
|---|---|---|
| Renderizado correcto | El componente muestra los elementos esperados | `ProductCard.spec.jsx`, `VideoEmbebido.spec.jsx`, `Productos.spec.jsx` |
| Renderizado condicional | Muestra u oculta partes según props / estado / rol | `ProductCard` (badge de oferta, botón), `ProtectedRoute` (cargando, sin sesión, rol sin permiso, admin), `Login` (sesión activa, botón admin), `Productos` (sin resultados) |
| Props | El componente usa correctamente los datos recibidos | `ProductCard`, `VideoEmbebido`, `BuscadorProductos` (`productos`, `onBuscar`), `CampoCorreo` |
| Estado (state) | Cambios de estado actualizan la interfaz | `CartContext` (agregar, cantidad, eliminar, vaciar, totales, localStorage), `Registro` (comuna depende de la región), `CampoCorreo` (sugerencias) |
| Eventos | Clics, escritura y envío de formularios | `BuscadorProductos` (clic en sugerencia), `Contacto`, `Registro`, `Login` (submit válido / inválido), `CartContext` (botones) |
| Lógica / validaciones | Reglas de negocio sin interfaz | `validaciones.spec.js` (correo, dominios, largo de campos, contraseñas, región/comuna, filtro de búsqueda), `dataService.spec.js` (CRUD), `servicios.spec.js` (adaptadores del backend, tokens) |

## 2. Entorno

- **Jasmine** (framework de pruebas) + **Karma** (ejecutor) en **Chrome Headless**.
- Karma usa **webpack + Babel** para transformar JSX; **babel-plugin-istanbul** mide la cobertura.
- Los componentes se montan en un DOM real con `react-dom/client` y `act()` (helpers en `tests/helpers.js`).
- El backend no se llama en las pruebas: `tests/mockData.jsx` entrega un `DataContext` simulado con espías de Jasmine (`login`, `register`, `logout`).

Comandos:

```bash
npm test             # una ejecución + reporte de cobertura
npm run test:watch   # modo observación
```

Reportes: `coverage/html/index.html` (navegable) y `coverage/coverage.txt`.

## 3. Resultados

**13 archivos de prueba · 81 casos · 81 exitosos · 0 fallidos.**

| Archivo de prueba | Casos |
|---|---|
| validaciones.spec.js | 28 |
| CartContext.spec.jsx | 8 |
| Registro.spec.jsx | 6 |
| dataService.spec.js | 6 |
| servicios.spec.js | 6 |
| Login.spec.jsx | 5 |
| ProductCard.spec.jsx | 4 |
| BuscadorProductos.spec.jsx | 4 |
| ProtectedRoute.spec.jsx | 4 |
| Productos.spec.jsx | 3 |
| Contacto.spec.jsx | 3 |
| CampoCorreo.spec.jsx | 2 |
| VideoEmbebido.spec.jsx | 2 |

### Cobertura (Istanbul)

| Carpeta / archivo | Sentencias | Ramas | Funciones | Líneas |
|---|---|---|---|---|
| **Total** | **61,98 %** | **68,94 %** | **59,88 %** | **60,53 %** |
| components/ | 91,42 % | 100 % | 78,57 % | 93,93 % |
| pages/ (Contacto, Login, Productos, Registro) | 97,53 % | 94,44 % | 94,11 % | 98,73 % |
| context/CartContext.jsx | 95,23 % | 88,23 % | 100 % | 94,59 % |
| context/DataContext.jsx | 3,77 % | 16,66 % | 3,57 % | 3,92 % |
| utils/validaciones.js | 100 % | 92,06 % | 100 % | 100 % |
| data/ | 100 % | 100 % | 100 % | 100 % |
| services/dataService.js | 71,33 % | 50 % | 74,5 % | 69,23 % |
| services/api.js, authService, catalogoService, pedidoService | 18–50 % | — | — | — |

## 4. Análisis

- **Lo más crítico está cubierto casi al 100 %:** las validaciones de formularios, el carrito (estado + persistencia en localStorage), la protección de rutas por rol y los componentes reutilizables.
- **Baja cobertura en `DataContext` y servicios HTTP** (`api.js`, `authService`, `catalogoService`, `pedidoService`): llaman al backend con `fetch`. En las pruebas se reemplazan por un contexto simulado para que los tests sean rápidos y no dependan del servidor. Se probaron sus funciones puras (adaptadores, `tokenStorage`, `colorEstado`).
- **La cobertura se calcula sobre los archivos que cargan las pruebas.** Páginas como `Admin`, `Checkout`, `Carrito`, `MisPedidos`, `Blogs` y `Header` aún no tienen pruebas y no aparecen en el reporte.

### Próximos pasos

1. Simular `fetch` con `spyOn(window, 'fetch')` para probar `api.js` (renovación de token, errores 401/403).
2. Probar `Carrito` y `Checkout` (cálculo de totales en pantalla y creación de pedido).
3. Probar el panel `Admin` (formulario de producto nuevo / editar).
