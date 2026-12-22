# Guía de configuración — Google Sheets, Google Drive y Cloudflare Pages

Esta aplicación opera en modo **solo lectura**, sin backend propio ni base de datos tradicional. Los datos del inventario viven en **Google Sheets**, las fotografías en **Google Drive** y la comunicación comercial se realiza por **WhatsApp (`wa.me`)**.

## 1. Crear Google Sheets (`CatalogoMotos`)

Crea dos pestañas con estos encabezados exactos en la fila 1:

### Pestaña `Motos`
| Columna | Descripción | Valores permitidos |
|---|---|---|
| `id` | Identificador único | `MOTO-001`, `MOTO-002`… |
| `slug` | Identificador legible para URL | `suzuki-gn-125-2024` |
| `marca` | Fabricante | Texto |
| `modelo` | Modelo | Texto |
| `año` | Año de fabricación | Número |
| `cilindrada` | Cilindrada en cc | Número |
| `precio` | Valor numérico | Número |
| `moneda` | Código de moneda | `USD`, `MXN`, `EUR`, etc. |
| `condicion` | Estado físico | `nueva` o `usada` |
| `estado` | Disponibilidad comercial | `disponible`, `reservada` o `vendida` |
| `descripcion` | Descripción comercial | Texto |
| `destacado` | Aparece en inicio | `TRUE` o `FALSE` |
| `fecha_publicacion` | Fecha | `YYYY-MM-DD` |

### Pestaña `Fotos`
| Columna | Descripción |
|---|---|
| `id` | Identificador único (`IMG-001`) |
| `moto_id` | Relación 1:N con `Motos.id` |
| `url` | Enlace público de Google Drive o CDN |
| `orden` | Posición en la galería (`1`, `2`, `3`…) |
| `principal` | `TRUE` para la foto de portada |
| `alt` | Descripción accesible de la imagen |

## 2. Organizar Google Drive

```text
CatalogoMotos/
├── MOTO-001/
│   ├── frontal.jpg
│   ├── lateral.jpg
│   ├── trasera.jpg
│   └── motor.jpg
└── MOTO-002/
    ├── frontal.jpg
    └── lateral.jpg
```

Configura cada carpeta o imagen con acceso **Cualquier persona con el enlace — Lector**. El servicio `normalizeImageUrl()` en `src/services/google-sheets.service.ts` transforma automáticamente enlaces de Google Drive para su visualización directa y mantiene la lógica desacoplada para migrar a Cloudinary en el futuro.

## 3. Publicar Google Apps Script

1. En `CatalogoMotos`, abre **Extensiones → Apps Script**.
2. Copia el contenido de `google-apps-script/Code.gs`.
3. Haz clic en **Implementar → Nueva implementación → Aplicación web**.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier usuario**.
4. Copia la URL `/exec` generada y asígnala a `VITE_APPS_SCRIPT_URL`.

## 4. Variables de entorno (`.env` y Cloudflare Pages)

```env
VITE_APPS_SCRIPT_URL="https://script.google.com/macros/s/TU_ID/exec"
VITE_WHATSAPP_NUMBER="5215512345678"
VITE_BUSINESS_NAME="MotoRuta"
VITE_CONTACT_EMAIL="contacto@tudominio.com"
VITE_CONTACT_CITY="Tu ciudad"
VITE_SITE_URL="https://tudominio.com"
```

## 5. Despliegue en Cloudflare Pages

- Conecta el repositorio de GitHub en Cloudflare Pages.
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- Agrega las variables `VITE_*` en **Settings → Environment variables**.
- Agrega una regla de `_redirects` (`/* /index.html 200`) si deseas soporte directo de recarga en rutas `/motos/[slug]`.
