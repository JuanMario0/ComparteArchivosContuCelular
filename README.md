# QuickShare

Comparte archivos entre tu PC y tu celular de forma rápida y sencilla, sin cables, sin configuraciones y sin internet. Interfaz moderna hecha con **Angular** + backend en **Python**.

## Características

- **Subida/descarga bidireccional**: del celular a la PC y de la PC al celular
- **Interfaz Angular**: moderna, responsive y optimizada para móviles
- **Código QR**: escanea y conéctate desde el celular automáticamente
- **Funciona en tu red local**: sin internet, sin registros, sin login
- **Historial de subidas**: últimos 5 archivos con descarga y eliminación

## Requisitos

- **Python 3.7+**
- **Node.js** (solo para desarrollo, si querés editar la interfaz Angular)

## Instalación

```bash
git clone <repositorio-url>
cd ServerComparteArchivos
```

> El repositorio ya incluye el build de Angular compilado en `dist/`, así que **no necesitás Node.js para usarlo**.

## Cómo ejecutar

Un solo comando:

```powershell
python ServerComparteArchivos.py
```

Se abre el navegador con `http://<IP_DE_TU_PC>:8000`. Escanea el QR con tu celular (misma red WiFi) y listo.

> Alternativa: doble clic en `run.bat`.

### Opciones

```powershell
# Puerto personalizado
python ServerComparteArchivos.py --port 8080

# Compartir otra carpeta
python ServerComparteArchivos.py --dir "C:\ruta\compartida"
```

### Desarrollo (editar la interfaz Angular)

Si querés cambiar la interfaz, necesitás Node.js. Levantás el backend y Angular por separado:

```powershell
# Terminal 1 - backend (API y archivos)
python ServerComparteArchivos.py

# Terminal 2 - Angular en modo desarrollo (proxy a localhost:8000)
ng serve --proxy-config proxy.conf.json
```

Cuando termines, compilás la interfaz para que Python la sirva:

```powershell
ng build
```

## Cómo funciona

| Ruta | Método | Función |
|---|---|---|
| `/` | GET | Sirve la interfaz Angular |
| `/api/local-ip` | GET | Devuelve la IP local para el QR |
| `/api/uploaded-files` | GET | Lista el historial de archivos subidos |
| `/upload` | POST | Sube un archivo (header `X-Filename`) |
| `/delete?file=<nombre>` | DELETE | Elimina un archivo del historial |
| `/reset-history` | POST | Limpia todo el historial |
| `/<archivo>` | GET | Descarga un archivo |

## Estructura

```
ServerComparteArchivos/
├── ServerComparteArchivos.py   # Backend Python (stdlib) + sirve la interfaz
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
Verifica que PC y celular estén en la misma red WiFi.

**El QR no escanea**
Abre la interfaz desde tu PC usando la IP local (no `localhost`).

**Puerto 8000 ocupado**
Usa otro puerto: `python ServerComparteArchivos.py --port 8080`.
