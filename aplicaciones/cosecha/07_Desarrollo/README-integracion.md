# Integración de COSECHA v1.4
1. Abrir demo-portada-autocontenida.html para revisar el prototipo; index.html carga los recursos separados.
2. Integrar logotipo original sobre cabecera blanca 72/64 px, ancho útil 1280 px, márgenes laterales 24/16 px.
3. Banner amplio: mínimo 470 px en escritorio, dos columnas; fondo decorativo assets/fondo-banner-web.svg y gráfico aislado assets/ilustracion-banner.svg (máximo 580 px × 390 px, object-fit: contain). La franja de estadísticas va debajo del banner; después, el buscador sobre blanco, botón separado del campo. La incorporación de repositorios sigue al buscador como franja menta con icono y enlace secundario, sin botón azul ni enlace duplicado.
4. Integrar buscador real, filtros avanzados y paginación con los servicios existentes. Mantener los indicadores reales; no reemplazar error por cero.
5. Implementar navegación pública y sesión federada según ESPECIFICACION_FUNCIONAL_V1.4.md. Validar autorización en servidor. El prototipo es local y no pide credenciales reales.
6. Usar footer común de Reduniv desde el layout global. RedunivFooter.tsx importa reduniv-footer.css; colocar el logo oficial en /reduniv/logo-oficial.png bajo public. En la demo HTML el logo se referencia desde assets/reduniv.png. Respetar texto exacto, enlaces y paleta. En producción, año dinámico y destinos institucionales verificados.
7. Verificar accesibilidad, navegación por teclado, foco, tamaños responsivos y no solapamiento. No crear una identidad distinta por pantalla.
8. Ejecutar `node test-prototipo.cjs` para pruebas de lógica de la maqueta. Probar manualmente los flujos de registro, corrección, aprobación, publicación y cierre de sesión en navegador. Las vistas PNG son maquetas de composición, no un resultado de navegador.
