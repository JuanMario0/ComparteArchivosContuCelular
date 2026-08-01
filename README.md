# QuickShare

Comparte archivos entre tu PC y tu celular de forma rápida y sencilla, sin cables, sin configuraciones y sin internet. Interfaz moderna hecha con **Angular** + backend en **Python**.

## Características

- **Subida/descarga bidireccional**: del celular a la PC y de la PC al celular
- **Interfaz Angular**: moderna, responsive y optimizada para móviles
- **Código QR**: escanea y conéctate desde el celular automáticamente
- **Funciona en tu red local**: sin internet, sin registros, sin login
- **Historial de subidas**: últimos 5 archivos con descarga y eliminación

## Requisitos

- **Node.js** (para ejecutar la interfaz Angular)
- **Python 3.7+** (para el backend)

## Instalación

```bash
git clone <repositorio-url>
cd ServerComparteArchivos

# Instalar dependencias de Angular
npm install
```

## Cómo ejecutar

> **Importante:** `ng serve` **no** incluye el backend. El `proxy.conf.json` solo redirige las llamadas `/api/*`, `/upload`, `/delete`, `/reset-history` al backend Python, así que **ambos procesos deben estar corriendo a la vez** (en dos terminales, o con `run.bat` para el backend).

### Terminal 1 — Backend (API y archivos)

```powershell
python ServerComparteArchivos.py
```

> Alternativa: doble clic en `run.bat` (hace exactamente esto).

### Terminal 2 — Interfaz Angular

```powershell
ng serve --proxy-config proxy.conf.json
```

### Conectarse

Abre en tu PC: `http://localhost:4200`

Para usarlo desde el celular, **levanta Angular expuesto a la red**:

```powershell
ng serve --host 0.0.0.0 --proxy-config proxy.conf.json
```

Y en tu PC entra con tu IP local (ej. `http://192.168.1.159:4200`) para que el QR se genere con esa IP. Escanéalo desde el celular y listo.

### Opción más simple (producción local)

Compila Angular y deja que Python sirva todo desde un solo puerto:

```powershell
ng build
python ServerComparteArchivos.py --port 8000
```

Abre `http://<IP_DE_TU_PC>:8000` - la interfaz Angular + API + archivos, todo en un mismo puerto. Escanea el QR desde el celular.

## Cómo funciona

| Ruta | Método | Función |
|---|---|---|
| `/` | GET | Sirve la interfaz Angular |
| `/api/uploaded-files` | GET | Lista el historial de archivos subidos |
| `/upload` | POST | Sube un archivo (header `X-Filename`) |
| `/delete?file=<nombre>` | DELETE | Elimina un archivo del historial |
| `/reset-history` | POST | Limpia todo el historial |
| `/<archivo>` | GET | Descarga un archivo |

## Estructura

```
ServerComparteArchivos/
├── ServerComparteArchivos.py   # Backend Python (stdlib)
├── angular.json                # Config de Angular
├── proxy.conf.json             # Proxy dev (Angular -> Python)
├── src/                        # Código fuente Angular
│   ├── index.html
│   ├── main.ts
│   └── app/app.component.ts    # Componente principal
└── dist/                       # Build de Angular (ng build)
```

## Seguridad

- Solo dispositivos en la misma red WiFi pueden acceder
- Sin autenticación (intencionalmente simple)
- Sin logging ni registro de usuarios

## Solución de problemas

**No puedo entrar desde el celular**
Verifica que PC y celular estén en la misma red. Usa `--host 0.0.0.0` en `ng serve`.

**El QR no escanea**
Abre la interfaz desde tu PC usando la IP local (no `localhost`) para que el QR contenga esa IP.

**Error al subir archivos**
Verifica que el backend Python esté corriendo y que el puerto 8000 no esté ocupado.

**Puerto 8000 ocupado**
Usa otro puerto: `python ServerComparteArchivos.py --port 8080` y actualiza `proxy.conf.json`.
