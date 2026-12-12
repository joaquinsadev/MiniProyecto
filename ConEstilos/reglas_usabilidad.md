# Reglas de Usabilidad

> **Instrucciones**
> Aplica estas reglas de diseño, arquitectura visual y usabilidad a los componentes de React del proyecto utilizando Tailwind CSS. Elige tú mismo las clases de utilidad más adecuadas en cada componente para cumplir fielmente con esta reglas. **Respeta intacta toda la lógica, estados, props y funcionalidad actual.**

---

## 1. Tipografía y Jerarquía Visual
1. **Prioriza tipografías del sistema:** Configura la fuente principal para que utilice las fuentes nativas del sistema operativo (estilo San Francisco / Helvetica Neue) con suavizado de bordes activado.
2. **Titulares Hero de gran impacto:** Los encabezados principales deben ser muy grandes, seminegritas y con un espaciado entre letras ligeramente comprimido (tracking negativo).
3. **Subtítulos limpios y equilibrados:** Debajo de cada título principal debe haber un subtítulo de tamaño medio con peso regular que complemente la idea sin competir visualmente.
4. **Cuerpo de texto cómodo:** Mantén los párrafos generales en un tamaño ligeramente superior al estándar web tradicional, con un interlineado holgado que facilite el escaneo rápido.
5. **Textos secundarios discretos:** Las notas legales, aclaraciones, fechas o metadatos deben mostrarse en tamaño pequeño y tono gris neutro.
6. **Jerarquía sin líneas divisorias:** Diferencia los niveles de importancia usando contraste de tamaño, peso tipográfico y tonalidad de gris en lugar de colocar bordes o líneas separadoras.
7. **Alineación centrada en cabeceras:** Los títulos y descripciones introductorias de cada sección deben ir centrados y limitados a un ancho de lectura corto.

## 2. Paleta de Colores y Superficies
8. **Alternancia de fondos claros:** Divide visualmente la página alternando secciones de fondo blanco puro con secciones de fondo gris perla muy suave.
9. **Evita el negro absoluto en textos:** Para el texto principal sobre fondos claros, utiliza un gris carbón muy oscuro en lugar de negro puro para reducir la fatiga visual.
10. **Gris neutro para información secundaria:** Usa un gris medio suave para etiquetas, placeholders, iconos inactivos y textos de apoyo.
11. **Color de acento único y reservado:** Utiliza un azul vibrante característico exclusivamente para botones de acción principal, enlaces interactivos y estados activos.
12. **Módulos oscuros de alto contraste:** Si necesitas destacar una sección especial, hero o tarjeta crítica, invierte el esquema usando fondo negro puro con tipografía en blanco roto.
13. **Bordes casi imperceptibles:** Cuando sea estrictamente necesario delimitar un elemento, usa bordes ultra finos en gris muy claro o con baja opacidad.

## 3. Espaciado, Ritmo y Estructura (Layout)
14. **Aire y respiración vertical:** Separa las distintas secciones de la aplicación con márgenes y rellenos verticales muy generosos; evita que los elementos se sientan apretados.
15. **Contenedores de ancho controlado:** Nunca extiendas el contenido de extremo a extremo en pantallas grandes; encierra los bloques en contenedores centrados con márgenes laterales cómodos.
16. **Relleno interno amplio en tarjetas:** Todo contenedor o tarjeta debe tener un padding interno generoso para que el contenido respire respecto a sus bordes.
17. **Distribución tipo Bento Grid:** Organiza grupos de características, tarjetas o métricas en cuadrículas asimétricas o simétricas de 2 a 3 columnas en escritorio, colapsando a 1 columna en móvil.
18. **Simetría y alineación estricta:** Asegura que los elementos dentro de una misma fila o rejilla mantengan exactamente las mismas alturas y alineaciones.

## 4. Botones y Llamadas a la Acción (CTA)
19. **Botones completamente redondeados:** Todos los botones deben tener forma de píldora (bordes totalmente circulares en los extremos).
20. **Jerarquía clara entre botones:** Distingue la acción principal (fondo azul sólido y texto blanco) de la acción secundaria (borde azul fino, fondo transparente y texto azul, rellenándose al pasar el ratón).
21. **Enlaces de texto con indicador direccional:** Los enlaces secundarios dentro del contenido deben ser azules, subrayarse únicamente al pasar el ratón e incluir una pequeña flecha o chevrón hacia la derecha (`>`).
22. **Área táctil cómoda:** Garantiza que todos los botones, enlaces e iconos interactivos tengan suficiente altura y área de clic para usarse sin error en pantallas táctiles.

## 5. Navegación y Cabecera
23. **Barra superior fija con efecto cristal:** La cabecera debe permanecer fija en la parte superior al hacer scroll, con fondo semitransparente y desenfoque del contenido que pasa por debajo.
24. **Navegación minimalista y compacta:** Mantén la barra superior con una altura reducida, pocos enlaces esenciales en tamaño pequeño y sin elementos distractores.
25. **Menú móvil limpio y expansivo:** En dispositivos móviles, oculta los enlaces secundarios detrás de un botón minimalista que despliegue un menú limpio con transición suave.

## 6. Tarjetas y Contenedores Visuales
26. **Esquinas muy redondeadas:** Aplica radios de borde amplios y suaves a todas las tarjetas, imágenes destacadas y bloques de contenido.
27. **Profundidad por contraste, no por sombras:** Evita sombras paralelas pesadas o marcadas; genera separación visual colocando tarjetas gris claro sobre fondo blanco (o viceversa), usando como máximo sombras muy difusas y sutiles.
28. **Micro-interacción sutil al pasar el cursor:** Las tarjetas clicables deben reaccionar suavemente al hover con una leve elevación o un escalado mínimo, sin movimientos bruscos.
29. **Contenido multimedia bien enmarcado:** Las imágenes y gráficos dentro de tarjetas deben adaptarse limpiamente al contenedor respetando siempre el redondeo de las esquinas.

## 7. Formularios e Inputs
30. **Campos de texto suaves y amplios:** Los inputs deben tener esquinas redondeadas moderadas, altura cómoda y un borde gris sutil sobre fondo blanco.
31. **Resaltado claro al enfocar:** Al hacer clic o escribir en un campo, el borde debe cambiar al azul de acento acompañado de un halo o anillo suave del mismo color.
32. **Etiquetas siempre visibles:** No dependas únicamente del placeholder; coloca etiquetas descriptivas claras y pequeñas justo encima de cada campo.
33. **Validación de errores limpia:** Si un campo tiene un error, tiñe su borde de rojo suave y muestra un mensaje breve explicativo justo debajo, sin romper el diseño del formulario.
34. **Feedback visual en elementos deshabilitados:** Los botones o campos inactivos deben reducir su opacidad notablemente y mostrar el cursor de bloqueo.

## 8. Modales, Feedback y Estados de la Aplicación
35. **Modales centrados con fondo difuminado:** Las ventanas emergentes deben oscurecer y desenfocar ligeramente el fondo de la pantalla, centrando una tarjeta blanca con esquinas muy redondeadas.
36. **Botón de cierre discreto:** Incluye en la esquina superior de los modales un botón circular pequeño en gris claro con una "X" minimalista.
37. **Transiciones fluidas y naturales:** Todo cambio de estado (hover, apertura de menús, acordeones, pestañas) debe animarse con transiciones suaves de duración media.
38. **Estados vacíos amigables:** Cuando una lista o sección no tenga datos, muestra un bloque centrado con fondo gris suave, un icono minimalista, un mensaje claro y un botón píldora para crear el primer registro.
39. **Estados de carga elegantes:** Evita spinners estridentes; usa esqueletos de carga con pulso suave en tonos gris claro o indicadores minimalistas.

## 9. Accesibilidad, Iconografía y Responsiveness
40. **Contraste de lectura garantizado:** Asegura en todo momento una relación de contraste alta entre el texto y su fondo, tanto en modo claro como en bloques oscuros.
41. **Navegación por teclado visible:** Mantén siempre un anillo de enfoque visible de color azul cuando el usuario navegue usando la tecla Tab.
42. **Diseño adaptable sin desbordamientos:** Toda la interfaz debe fluir de forma natural desde móvil hasta pantallas anchas, garantizando que nunca aparezca scroll horizontal.
43. **Iconografía de trazo fino:** Utiliza iconos vectoriales minimalistas con grosor de línea fino y tamaño proporcional al texto al que acompañan.
44. **Consistencia en bordes y radios:** Mantén coherencia visual haciendo que los elementos internos tengan un radio de esquina ligeramente menor que su contenedor padre.
45. **Simplicidad y reducción del ruido visual:** Elimina cualquier decoración innecesaria, insignias llamativas o textos redundantes; cada elemento en pantalla debe tener un propósito funcional claro.