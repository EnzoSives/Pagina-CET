# pie-de-pagina Specification

## Purpose

Define qué información presenta el pie de página del sitio público del CET, cómo se mantiene coherente con la navegación del encabezado y con el sistema de diseño del sitio, y qué garantías de accesibilidad, de comportamiento responsivo y de preservación de destinos debe cumplir en todas las páginas.

## Requirements

### Requirement: Presentación visual alineada al sistema de diseño

El pie de página SHALL presentarse con el lenguaje visual definido en `src/css/app.scss`: fondo slate profundo `#0f172a`, familia tipográfica Inter, radios y espaciados tomados de las variables del sistema y color de acento para los estados de interacción. El pie MUST NOT presentarse como una tarjeta con elevación ni depender de las clases tipográficas por defecto del framework.

#### Scenario: El pie usa el fondo y la tipografía del sistema

- **WHEN** un visitante abre cualquier página del sitio y se desplaza hasta el final
- **THEN** el pie de página se muestra con el fondo slate profundo `#0f172a` y con la familia tipográfica Inter heredada del documento

#### Scenario: El pie no se presenta como tarjeta elevada

- **WHEN** se inspecciona el pie de página renderizado
- **THEN** su contenedor es un elemento semántico de pie de página a ancho completo, sin sombra de tarjeta ni esquinas redondeadas en su borde exterior

#### Scenario: Los estados de interacción usan el color de acento

- **WHEN** el visitante posa el puntero sobre un enlace del pie de página
- **THEN** el enlace cambia al color de acento del sistema de diseño y el cambio es perceptible sin desplazar el texto circundante

### Requirement: Estructura e información del pie de página

El pie de página SHALL organizar su contenido en bloques diferenciados de identidad del club, navegación del sitio, deportes y actividades, contacto y ubicación, y SHALL cerrar con una barra inferior separada que muestre el aviso de derechos reservados con el año en curso calculado en tiempo de ejecución.

#### Scenario: Bloques visibles en pantalla de escritorio

- **WHEN** un visitante observa el pie de página en una ventana de 1280 px de ancho
- **THEN** se distinguen los bloques de identidad del club, navegación del sitio, deportes y actividades, y contacto, además del bloque de ubicación con el mapa

#### Scenario: Barra inferior con el año en curso

- **WHEN** se renderiza el pie de página
- **THEN** una barra inferior separada del resto del contenido muestra el aviso de derechos reservados con el año en curso obtenido del reloj del sistema, y ese aviso no aparece duplicado en ningún otro bloque del pie

### Requirement: Navegación del pie derivada del encabezado

La columna de navegación del pie de página SHALL derivarse de la misma fuente de datos de navegación que usa el encabezado del sitio, de modo que ambos no puedan divergir. Cada enlace SHALL conducir al mismo destino que su equivalente del encabezado, y los destinos externos SHALL abrirse en una pestaña nueva.

#### Scenario: El pie lista los mismos destinos que el encabezado

- **WHEN** se comparan los enlaces de navegación del pie de página con los del encabezado
- **THEN** el pie presenta un enlace por cada entrada de navegación del encabezado, con la misma etiqueta y el mismo destino

#### Scenario: Un enlace interno navega sin recargar la página

- **WHEN** el visitante hace clic en un enlace de navegación interno del pie de página
- **THEN** la aplicación navega a esa ruta sin recargar el documento y la página queda posicionada al inicio del contenido

#### Scenario: El acceso a la tienda abre una pestaña nueva

- **WHEN** el visitante hace clic en el acceso a la tienda desde el pie de página
- **THEN** la tienda externa se abre en una pestaña nueva y el sitio permanece abierto en la pestaña original

#### Scenario: Un destino agregado al encabezado aparece en el pie

- **WHEN** se agrega una entrada nueva a la fuente de datos de navegación del encabezado
- **THEN** esa entrada aparece también en la columna de navegación del pie de página sin editar el pie

### Requirement: Deportes y actividades en el pie de página

El pie de página SHALL listar los deportes y actividades a partir de la misma lista que alimenta el menú de deportes del encabezado, incluida la entrada de colonia y campus deportivo. Las actividades excluidas de esa lista MUST NOT aparecer en el pie.

#### Scenario: Cada deporte navega a su página

- **WHEN** el visitante hace clic en un deporte listado en el pie de página
- **THEN** la aplicación navega a la página de ese deporte con el mismo identificador que usa el menú del encabezado

#### Scenario: Las actividades pausadas no se listan

- **WHEN** una actividad está excluida de la lista de deportes que usa el encabezado
- **THEN** esa actividad tampoco aparece entre los deportes del pie de página

#### Scenario: La colonia y el campus deportivo están accesibles

- **WHEN** el visitante observa el bloque de deportes y actividades del pie de página
- **THEN** encuentra la entrada de colonia y campus deportivo con la misma etiqueta que el encabezado, y al activarla navega a la página de colonia

### Requirement: Accesos de contacto preservados y legibles

El pie de página SHALL conservar todos los accesos de contacto existentes con sus destinos actuales: Facebook, Instagram, WhatsApp, correo electrónico y chat del agente. Además SHALL presentar el correo electrónico y el teléfono como texto seleccionable. Cada control accionable por icono SHALL exponer un nombre accesible.

#### Scenario: Los destinos de contacto no cambian

- **WHEN** el visitante activa cualquiera de los accesos de contacto del pie de página
- **THEN** se abre exactamente el mismo destino que antes del rediseño para ese acceso

#### Scenario: El chat del agente sigue disponible desde el pie

- **WHEN** el visitante activa el acceso al chat desde el pie de página
- **THEN** se abre el chat del agente de atención

#### Scenario: Correo y teléfono se pueden copiar como texto

- **WHEN** el visitante selecciona el correo o el teléfono mostrados en el bloque de contacto
- **THEN** puede copiarlos como texto, y activarlos inicia respectivamente un correo nuevo y una conversación de WhatsApp

#### Scenario: Cada acceso por icono tiene nombre accesible

- **WHEN** un lector de pantalla recorre los accesos de contacto del pie de página
- **THEN** anuncia un nombre descriptivo para cada acceso, sin controles sin etiqueta

### Requirement: Bloque de ubicación operativo

El pie de página SHALL mantener el mapa de ubicación del club con su marcador en las coordenadas actuales y el acceso directo a indicaciones de cómo llegar. El mapa SHALL renderizarse con un contenedor de altura efectiva y MUST NOT presentarse con un recuadro blanco que lo separe del resto del pie.

#### Scenario: El mapa se renderiza al cargar cualquier página

- **WHEN** un visitante carga cualquier página del sitio y llega al pie de página
- **THEN** el mapa se muestra con el marcador del club en las mismas coordenadas que antes del rediseño, sin áreas en blanco por altura nula

#### Scenario: El acceso a indicaciones se conserva

- **WHEN** el visitante activa el acceso de cómo llegar
- **THEN** se abre el mismo servicio de mapas externo que antes del rediseño, en una pestaña nueva

#### Scenario: El mapa se integra sin recuadro blanco

- **WHEN** se observa el bloque de ubicación del pie de página
- **THEN** el mapa aparece integrado al fondo del pie, sin un borde blanco que lo recuadre

### Requirement: Comportamiento responsivo del pie de página

El pie de página SHALL adaptarse a los anchos de pantalla usados por el resto del sitio, reorganizando sus bloques en menos columnas a medida que el ancho disminuye, sin desbordes horizontales ni texto recortado.

#### Scenario: Sin desborde horizontal en ningún ancho de referencia

- **WHEN** se observa el pie de página en ventanas de 1280 px, 980 px, 620 px y 390 px de ancho
- **THEN** en ningún caso aparece barra de desplazamiento horizontal ni contenido recortado fuera del área visible

#### Scenario: Los bloques se apilan en pantallas angostas

- **WHEN** el ancho de la ventana es de 620 px o menos
- **THEN** los bloques del pie se apilan en una sola columna, conservando su orden de lectura y manteniendo los accesos de contacto accionables

#### Scenario: El mapa conserva su proporción al reducir el ancho

- **WHEN** se reduce el ancho de la ventana hasta 390 px
- **THEN** el bloque de ubicación ocupa el ancho disponible y el mapa conserva una altura legible, sin deformarse ni desaparecer

### Requirement: Contraste y accesibilidad del pie oscuro

Los textos del pie de página SHALL alcanzar una relación de contraste de al menos 4.5:1 contra el fondo del pie, tanto en el texto principal como en el secundario. Los elementos accionables SHALL ser alcanzables por teclado con un foco visible.

#### Scenario: Contraste suficiente en texto principal y secundario

- **WHEN** se mide la relación de contraste de los textos del pie contra su fondo
- **THEN** el texto principal y el texto secundario alcanzan al menos 4.5:1

#### Scenario: Los enlaces del pie son alcanzables por teclado

- **WHEN** el visitante recorre el pie de página con la tecla de tabulación
- **THEN** cada enlace y cada acceso de contacto recibe el foco en orden de lectura y muestra un indicador de foco visible sobre el fondo oscuro
