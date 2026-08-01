# QuickShare

QuickShare es un servidor HTTP local mínimo y rápido para compartir archivos entre tu PC y dispositivos móviles (celulares/tabllets) de forma rápida y sencilla. Perfecto para transferir fotos, vídeos y documentos sin necesidad de cables ni complejas configuraciones.

## Características

- **Subida/DESCARGA bidireccional**: Tanto descargar archivos desde la PC hacia el celular como subir archivos desde el celular hacia la PC
- **Interfaz web moderna**: Una sola página, responsive y optimizada para dispositivos móviles
- **Escaneado QR integration**: Genera un QR code automáticamente para conectar desde el celular
- **Interfaz limpia**: Simple y fácil de usar - sin login, sin configuración, sin complicaciones
- **Funciona en tu red local**: Acceso directo sin necesidad de internet
- **Sin dependencias externas**: Construido solo con Python estándar

## Usos

- Transferir fotos desde tu celular hacia la PC después de una fiesta
- Subir archivos desde la PC hacia el celular durante reuniones
- Compartir documentos y archivos rápidamente
- Transferir vídeos directamente entre dispositivos

## Installation y Uso

### Requisitos

- Python 3.7+

### Pasos Rápidos

1. **Clona este repositorio**
   ```bash
   git clone <repositorio-url>
   cd ServerComparteArchivos
   ```

2. **Instala dependencias** (solo stdlib de Python, no se necesitan paquetes externos)
   ```bash
   # No hay necesidad de pip install - QuickShare usa solo la stdlib de Python
   ```

3. **Ejecuta el servidor**
   ```bash
   python ServerComparteArchivos.py
   ```

4. **Conecta desde tu celular**
   - Abre un navegador en tu celular
   - Ve a `http://<IP_DE_TU_PC>:8000`
   - Escanea el QR code o ingresa la URL manualmente
   - ¡Empieza a compartir!

### Opciones de Línea de Comandos

```bash
# Especificar puerto personalizado
python ServerComparteArchivos.py --port 8080

# Compartir una carpeta específica
python ServerComparteArchivos.py --dir "C:\\ruta\\compartida"
```

## Interfaz web

La interfaz se abre automáticamente en tu navegador predeterminado cuando inicias el servidor. Ofrece:

### Zona de Subida
- **Drag & Drop**: Arrastra archivos directamente desde tu celular o computadora
- **Selección de archivo**: Haz clic para seleccionar archivos usando el selector de archivos nativo
- **Barra de progreso**: Seguimiento visual del estado de subida

### Explorador de Archivos
- **Lista de archivos**: Muestra todos los archivos en la carpeta compartida con tamaño y fecha de modificación
- **Botones de acción**:
  - <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
  </svg> 
    <span> **Descargar** archivos
  - <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
  </svg>
    <span> **Eliminar** archivos

### Conexión QR
- **Código QR**: Escanea con la cámara de tu celular para conectar automáticamente
- **URL de conexión**: Copia y pega la URL si el escaneo no funciona

## Uso Móvil

### Transferir Archivos desde Celular hacia PC (lo más común)

1. **Abre la interfaz web** en tu celular via navegador
2. **Presiona** el botón "o haz clic para seleccionar" o arrastra archivos desde tu galería
3. **Selecciona** uno o más archivos
4. **Sube** - los archivos se transferirán instantáneamente a la PC
5. **Tu PC mostrará** los archivos recién subidos en la lista

### Transferir Archivos desde PC hacia Celular

1. **Arrastra y suelta** archivos en la zona de subida desde tu computadora
2. **O usa** el selector de archivo para navegar y seleccionar archivos
3. **Usa los botones de descargar** en la lista de archivos para descargar directamente

## Seguridad y Privacidad

- **Solo funciona en tu red local**: Solo devices conectados a la misma red WiFi pueden acceder
- **Sin autenticación**: Intencionalmente simple - para transferencia rápida
- **Sin registro**: No requiere cuentas ni credenciales
- **Sin logging**: Sin seguimiento de usuarios o accesos

## Desarollo

### Modo mantenimiento rápido (`ponytail`)

QuickShare está diseñado con un enfoque minimalista y eficiente:

- **una sola página HTML**: Interfaz moderna sin frameworks adicionales
- **Estilo Tailwind CSS**: Desde CDN - no necesita instalación
- **Solo stdlib de Python**: Sin dependencias externas
- **API RESTful simple**: Endpoints `/upload`, `/api/files` y `/delete`

### Como funciona el servidor

1. **HTTP GET /**: Sirve la interfaz web (`index.html`)
2. **HTTP GET /api/files**: Devuelve JSON con lista de archivos compartidos
3. **HTTP POST /upload**: Recibe archivos con header `X-Filename`
4. **HTTP DELETE /delete**: Elimina archivos de la carpeta compartida
5. **HTTP GET /<archivo>**: Sirve archivos estáticos (descargas)

## Resolución de Problemas

### Errores comunes

**Problema**: "Error al cargar archivos"
- **Solución**: Asegúrate de que el servidor esté funcionando (ejecuta `python ServerComparteArchivos.py`)

**Problema**: La subida parece colgarse
- **Solución**: Intenta con archivos más pequeños primero (menos de 10MB)

**Problema**: No se puede acceder desde el celular
- **Solución**: Verifica que tanto la PC y el celular están en la misma red WiFi/IPv4

**Problema**: QR code no escanea
- **Solución**: Verifica que la URL del QR code sea accesible desde el celular

### Preguntas Frecuentes

**¿Puedo usar esto para transferir archivos grandes?**
Sí, pero para archivos muy grandes (GB), considera hacerlo en múltiples subidas más pequeñas.

**¿Funciona en redes WiFi públicas?**
Funciona técnicamente, pero para mejor seguridad y rendimiento, úsalo en tu red local.

**¿Es necesario instalar algo en el celular?**
No - solo necesitas un navegador web estándar (Chrome, Safari, Firefox, etc.).

**¿Puedo usarlo sin interface gráfica?**
¡Claro! Puedes ejecutarlo desde línea de comandos: `python ServerComparteArchivos.py` y conectar desde cualquier dispositivo móvil.

## License

Propósito personal, código mínimo sin complicaciones.

## Contacto

Para errores o sugerencias: reporta en el repositorio.

---

**QuickShare: Comparte archivos, simplifica tu vida!**