# Especificación de UX e integración — COSECHA v1.4
## 1. Principios
- El buscador unificado es la razón de ser de COSECHA. Debe conservar la máxima jerarquía de acción; no requiere autenticación.
- Un único home público con encabezado dependiente de la sesión. Destacar búsqueda por título, autor y palabras clave. Ofrecer filtros avanzados por repositorio, tipología y rango de años. El banner de marca mantiene escala amplia; debajo se muestra la banda de indicadores y luego el buscador en sección blanca propia. Separar el botón Buscar del campo. Inmediatamente después va la franja de incorporación de repositorios, menta y con enlace secundario, sin duplicar la acción en el buscador. Ilustración independiente con object-fit: contain, sin recortes de nodos.
- Acciones de registro visibles para cualquier persona en home y directorio, y en el espacio privado.
- Conservar identidad aprobada: logo original, Inter, azul #102B46, profundo #0C1D30, menta #49DCCB, azul de acción #2776C9. Cabecera blanca de 72/64 px y ancho útil 1280 px (gutter común 24/16 px). Alinear exactamente header, contenidos y footer. Reutilizar el footer institucional.
- No crear una página inicial alternativa después de iniciar sesión.

## 2. Estadísticas: alcance y fuente
Revisión del portal público https://cosecha.reduniv.edu.cu/: se identificaron los rótulos Repositorios, Documentos, Por repositorio, Por tipo, Autores principales y Temáticas. No se pudieron verificar valores dinámicos ni disponibilidad efectiva de sus series, por lo que la maqueta deja números sin informar. Conectar a los servicios existentes tras verificar agregaciones, cobertura y permisos; no presentar ceros cuando el servicio no responda.

| Indicador | Home | Página estadísticas | Condición |
| --- | --- | --- | --- |
| Documentos cosechados | Total en banda compacta | Total | Contar registros visibles; aclarar deduplicación |
| Repositorios integrados | Total en banda compacta | Total | Contar repositorios publicados/integrados con criterio documentado |
| Documentos por repositorio | No (enlace a Estadísticas) | Completo | Mostrar cantidad, repositorio y período de referencia |
| Documentos por tipo | No (enlace a Estadísticas) | Completo | Normalizar categorías; mostrar sin clasificar |
| Autores principales | No | Sí | No confundir variantes de nombre con personas únicas; indicar criterio |
| Temáticas | No | Sí | Normalizar términos y especificar registros sin temática |
| Última actualización | Si disponible | Si disponible | Fecha de actualización del conjunto mostrado; validar en API |
| Instituciones, evolución por fecha, idiomas / áreas | No en primera entrega | Evolutivos | Solo después de confirmar datos y calidad de metadatos |

Estados necesarios: carga, disponible, sin resultados, error o servicio no disponible. Los datos de una consulta filtrada deben identificarse como tales. No usar conteos para clasificar calidad científica. En la implementación, añadir filtros compatibles con la API y gráficos accesibles con datos/tablas equivalentes y enlaces hacia búsqueda filtrada. No se simulan estadísticas en esta versión.

## 3. Rutas orientativas
| Pública | Privada |
| --- | --- |
| /, /explorar, /registros/:id, /repositorios, /estadisticas | /mi-perfil, /mis-repositorios, /mis-repositorios/:id, /registrar-repositorio, /solicitudes/:id/corregir, /notificaciones |
| Acceso público a metadatos y fuente original | /administracion y subrutas — solo con permisos correspondientes |

El prototipo usa fragmentos de URL para abrirse localmente sin servidor. Las rutas anteriores son recomendadas, no un contrato de la API existente.

## 4. Identidad
Usar Keycloak central y los directorios federados de Reduniv/MES; no crear usuarios humanos ni contraseñas en un almacén local de Keycloak o COSECHA. El alta, verificación y recuperación real deben ajustarse al servicio central de registro de personas. La página Mi perfil consulta la identidad central y permite configurar preferencias específicas de COSECHA. Usar identificador estable de sujeto (issuer + sub) y no el correo como clave. El acceso debe preservar el destino permitido mediante estado de retorno validado por servidor, sin redirecciones abiertas. Iniciar sesión directo retorna al contexto previsto; Registrar repositorio retorna al formulario luego de acceso o activación.

## 5. Solicitudes y repositorios
Entidades Usuario/referencia de identidad, Solicitud, Repositorio, Autorización de responsable, Observación, Evento de historial, Notificación y Ejecución de cosecha. Un usuario puede gestionar varias solicitudes y repositorios. Prever relación muchos-a-muchos de usuarios autorizados con roles por repositorio. Autorización en backend en cada operación, no solo por ocultación visual. Validar URLs del punto de acceso; el servicio cosechador debe bloquear destinos internos/no autorizados y aplicar límites de red y tiempo.

Transiciones administrativas:
Borrador → Enviada → En revisión → Aprobada / Rechazada / Requiere correcciones.
Requiere correcciones → Subsanada → En revisión.
Exigir observación para corrección/rechazo; registrar actor, fecha, estado anterior/nuevo y observación.
Publicación y cosecha son estados independientes de la solicitud. Aprobada no significa publicada. Una incidencia de cosecha no modifica la aprobación. La publicación exige aprobación y control de permisos. No mostrar estados técnicos privados a usuarios públicos.

Estados de publicación orientativos: No publicado, Publicado, Suspendido.
Estados técnicos orientativos: No iniciada, Pendiente, En ejecución, Operativa, Con incidencias, Error.
Validar la nomenclatura con el backend antes de implementarla.

## 6. Notificaciones
Activación de identidad (servicio central), recepción de solicitud, correcciones, aprobación/rechazo, publicación e incidencias técnicas. COSECHA registra eventos y relaciona notificación con solicitud/repositorio; reusar el servicio central de notificaciones si está disponible. No enviar secretos o detalles técnicos sensibles por correo. Ofrecer lectura/no leída y preferencias.

## 7. Priorización y aceptación
P0: login y perfil de cabecera, logout, flujo de registro y retorno, Mis repositorios, buscador público protagonista y reutilizar los dos indicadores existentes.
P1: Mi perfil, correcciones, notificaciones, desgloses públicos, footer común.
P2: historial detallado, indicadores técnicos por repositorio y filtros estadísticos ampliados (según datos).
Pruebas de aceptación:
- misma página de inicio con y sin sesión; búsqueda y detalle sin login;
- registro sin sesión conserva destino tras autenticación/activación;
- responsable con varios repositorios solo accede a propios; administrador autorizado accede al circuito de revisión;
- cuenta nueva muestra estado vacío y llamada a registro;
- correcciones y rechazo requieren explicación, envío corregido cambia a Subsanada;
- aprobación no publica automáticamente y estado técnico se mantiene independiente;
- usuario puede cerrar sesión desde cualquier página; navegación pública continúa;
- móviles: buscador con jerarquía clara, navegación y menú accesibles, formularios sin desbordamientos;
- fallos de API: mostrar indisponibilidad de datos, no cifras inventadas.
