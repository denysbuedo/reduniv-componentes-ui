# Footer institucional común · Reduniv

Propuesta v1.0 para CONECTA, CONVOCA, APRENDE, EXPLORA, COSECHA, CATALOGA,
DECIDE, PARTICIPA, evidencIA, COMPARTE y las futuras aplicaciones.

## Reglas de identidad
- Fondo institucional #0C1D30, sin variantes por producto.
- Logotipo oficial original, siempre sobre soporte blanco; no recolorearlo.
- Texto obligatorio literal, en dos niveles de lectura.
- Mismo contenedor horizontal que el encabezado, con ancho útil por defecto
  de 1280 px y márgenes internos de 24 px (16 px en móvil).
- Sin logotipos adicionales de las aplicaciones ni menús duplicados.
- Los enlaces institucionales son comunes. Ayuda, contacto o políticas son
  opcionales solo si cada aplicación dispone de páginas reales.
- No fijar el footer a la pantalla ni usar overlays.
- Revisar que los destinos institucionales coincidan con las URL oficiales
  vigentes antes del despliegue.

## Next.js / React / TypeScript
1. Copiar `public/reduniv/logo-oficial.png` al mismo directorio público de la app.
2. Copiar `components/RedunivFooter.tsx` y `components/reduniv-footer.css` a sus componentes.
3. Importar en el layout raíz de la aplicación y renderizar después de main.
   Si la configuración exige importar CSS global en el layout, mover allí
   la importación del CSS. No es necesario un componente de cliente.
4. Si se desea, configurar enlaces existentes usando la propiedad `links`.
5. Definir `--reduniv-container-width` en el contenedor general si el encabezado
   usa un ancho diferente. Uniformar ese token en todas las aplicaciones.
6. Si se desea llevar el pie al borde inferior en páginas cortas, aplicar
   al layout general `display:flex; flex-direction:column; min-height:100dvh;`
   y a `main` `flex:1`. No usar posicionamiento absoluto.

Ejemplo:
```tsx
import RedunivFooter from "@/components/RedunivFooter";
// dentro del layout:
<RedunivFooter />
```

## HTML
Usar el fragmento `html/footer.html` y la hoja CSS de components.
Colocar el logo en /reduniv/logo-oficial.png según la raíz pública.
Actualizar el año automáticamente al adaptar el fragmento al framework.

## Vista previa
Abrir Footer_Reduniv_Vista_Previa.html; es autocontenido y no requiere Internet
para mostrar el diseño. La vista se adapta a escritorio y móvil mediante CSS responsive.
