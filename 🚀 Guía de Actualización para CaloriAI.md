🚀 Guía de Actualización para CaloriAI
Este documento es un recordatorio del proceso para lanzar una nueva versión de la aplicación. Seguir estos pasos asegura que las actualizaciones lleguen correctamente a todos los usuarios y que la Progressive Web App (PWA) se mantenga estable.

## Pasos para Actualizar la Aplicación
Sigue este checklist cada vez que hayas terminado de desarrollar una nueva función o de arreglar un error.

### ✅ 1. Actualiza la Versión de la Aplicación
Este es tu control de versiones público. Te ayuda a ti y a tus usuarios a saber qué ha cambiado.

Acción: Si tienes un indicador visual de la versión en tu app (ej: un texto "v1.0.4" en el pie de página), actualízalo a la nueva versión (ej: "v1.0.5").

### ✅ 2. Incrementa la Versión del Service Worker (Paso Crítico)
Este es el paso más importante para que los usuarios reciban la actualización. Este cambio le ordena al navegador que borre el caché antiguo y guarde los archivos nuevos.

Acción: Abre el archivo service-worker.js.

Modifica la constante CACHE_NAME, incrementando el número de versión.

Ejemplo:
Si el código actual es:

JavaScript

const CACHE_NAME = 'caloriai-cache-v1.0.4';
Cámbialo a:

JavaScript

const CACHE_NAME = 'caloriai-cache-v1.0.5';
Nota: Es una excelente práctica mantener esta versión sincronizada con la versión pública de tu aplicación para facilitar el seguimiento.

### ✅ 3. Sube los Archivos al Servidor
Ahora que el código está listo, súbelo a tu hosting (Cloudflare Pages, GitHub Pages, etc.).

Acción: Sube todos los archivos modificados. Asegúrate de incluir:

index.html (si lo modificaste)

service-worker.js (¡siempre lo modificarás!)

Cualquier otro archivo nuevo o cambiado (CSS, imágenes, etc.).

### ✅ 4. Verifica la Actualización (Opcional pero Recomendado)
Antes de anunciarlo, es bueno confirmar que la actualización se ha desplegado correctamente.

Acción:

Abre la aplicación en un navegador de escritorio (como Chrome).

Abre las Herramientas de Desarrollador (F12 o Cmd+Opt+I).

Ve a la pestaña Application -> Service Workers.

Asegúrate de que el nuevo Service Worker esté activado y corriendo.

Haz un "Hard Refresh" (Ctrl+Shift+R o Cmd+Shift+R) para forzar la carga de los archivos nuevos.

🤔 ¿Qué pasa si un usuario no recibe la actualización?
Si un usuario reporta que no ve los cambios, la causa casi siempre es un caché "atascado".

Solución Rápida para el Usuario: Pídele que cierre completamente la PWA y la vuelva a abrir, o en casos más extremos, que borre el historial y los datos del sitio desde la configuración de su navegador.

¡Eso es todo! Siguiendo estos 3 pasos principales, tus actualizaciones se desplegarán de forma fluida y profesional.