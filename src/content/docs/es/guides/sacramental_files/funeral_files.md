---
title: Expedientes de funeral
description: Gestión de las liturgias fúnebres católicas, las vigilias, la coordinación con las funerarias y el seguimiento del duelo.
---

El módulo de **Expedientes de funeral** (`/funeral-files`) ayuda al personal de la parroquia, a los ministros del duelo y a los sacerdotes a organizar las liturgias según el Ritual de las Exequias con sensibilidad y eficiencia.

---

## Crear un expediente de funeral

1. Ve a **Expedientes de funeral** y haz clic en **+ Nuevo expediente de funeral** (*+ New Funeral File*) (`/funeral-files/create`).
2. Escribe los datos iniciales:
   - **Datos del difunto**: nombre completo, fecha de nacimiento, fecha de fallecimiento, condición de feligrés.
   - **Contacto principal de la familia (familiar más cercano)**: nombre, parentesco con el difunto, teléfono y correo electrónico.
   - **Funeraria**: nombre de la funeraria, persona de contacto y teléfono. La aplicación sugiere las funerarias que tu parroquia ya ha usado (consulta [Funerarias y sus coordinadores](#funerarias-y-sus-coordinadores)).
   - **Cementerio o lugar de sepultura**: ubicación del rito de la sepultura junto a la tumba.
3. Haz clic en **Crear expediente de funeral** (*Create Funeral File*).

---

## Funerarias y sus coordinadores

Catholic Office recuerda las funerarias con las que trabaja tu parroquia y los coordinadores de cada una, para que no tengas que buscar los mismos teléfonos cada vez.

- **Elegir una funeraria**: Empieza a escribir en **Funeraria** (*Funeral home*) y aparece una lista de las funerarias que tu parroquia ya ha usado. Haz clic en una, o usa las flechas del teclado y presiona Enter.
- **Elegir al coordinador**: Si esa funeraria tiene un solo coordinador, se llenan su nombre y su teléfono. Si tiene más de uno, el cuadro **Persona de contacto** (*Contact person*) los muestra a todos con sus teléfonos, para que elijas quién atiende este funeral.
- **No se borra nada**: Si ya escribiste una persona de contacto o un teléfono, elegir una funeraria los deja como están.
- **Agregar un coordinador nuevo**: Escribe su nombre y su teléfono. Una nota debajo de los cuadros indica que se agregará a la lista de esa funeraria al guardar. Para agregarlo de inmediato, haz clic en **Agregar a esta funeraria ahora** (*Add to this funeral home now*).
- **Quitar a alguien de la lista**: En la lista de **Persona de contacto**, haz clic en **Quitar de la lista** (*Remove from list*) junto al coordinador que ya no trabaja allí. Los expedientes que ya guardaste conservan el nombre y el teléfono que tenían. Si vuelves a escribir a esa persona en un funeral futuro, regresa a la lista.
- **Quitar una funeraria de la lista**: En las sugerencias de **Funeraria**, haz clic en **Quitar de la lista** (*Remove from list*) junto a una funeraria que tu parroquia ya no usa. También se quitan sus coordinadores. Los expedientes guardados conservan el nombre que tenían.

La lista la comparten todas las personas de tu parroquia que trabajan con expedientes de funeral, y otras parroquias nunca la ven. Puedes usar los mismos cuadros al editar la funeraria de un expediente existente.

:::tip
La lista guarda los nombres tal como se escribieron. Si ves la misma funeraria escrita de dos maneras, haz clic en **Quitar de la lista** (*Remove from list*) junto a la forma que no quieras.
:::

---

## Coordinar los servicios fúnebres

Dentro del expediente de funeral (`/funeral-files/{id}`), puedes coordinar las tres etapas del rito católico de exequias:

### 1. Programación de la liturgia en varias etapas
- **Velorio, rosario o vigilia**: Agrega uno o más encuentros antes del funeral. Para cada uno, elige el tipo (**Velorio** (*Viewing*), **Rosario** (*Rosary*), **Vigilia** (*Vigil Service*) u **Otro** (*Other*)) y escribe la fecha, la hora, el lugar y quién lo dirige. El velorio suele ser una o dos horas antes del funeral.
- **Misa exequial / liturgia**: fecha, hora, lugar en la iglesia y celebrante principal, concelebrantes y diáconos.
- **Rito de sepultura**: fecha, hora, lugar del cementerio y presidente del rito.
- **Recepción**: coordinación de la reserva del salón para la recepción parroquial posterior al funeral.

### Poner los servicios en el calendario parroquial

Abre la pestaña **Calendario** (*Calendar*) del expediente para ver qué servicios ya están en el calendario parroquial.

- **Botones para programar**: Cada velorio, rosario, vigilia o sepultura que tiene fecha y hora pero aún no está en el calendario tiene su propio botón, como **Programar velorio** (*Schedule Viewing*) o **Programar rosario** (*Schedule Rosary*). El programador se abre con la fecha, la hora y un título como "Viewing: Andy Anderson" ya escritos.
- **Este evento es** (*This event is the*): Cada evento vinculado muestra qué parte del funeral es: **Misa exequial / liturgia** (*Funeral Mass / Liturgy*), **Velorio / visitación** (*Viewing / Visitation*), **Vigilia / rosario** (*Vigil / Rosary*), **Sepultura** (*Committal / Graveside*) o **Recepción** (*Funeral Reception*). Cámbialo si no es correcto.
- **Cambiar título en el calendario** (*Rename on calendar*): Haz clic aquí en un evento vinculado para cambiar su título en el calendario parroquial. El cuadro sugiere un título que corresponde al tipo de evento, como "Rosary: Andy Anderson" en lugar de "Funeral: Andy Anderson". Cuando cambias **Este evento es**, la aplicación ofrece el título correspondiente, y puedes hacer clic en **Usar este título** (*Use this title*) o conservar el actual. Solo ves este botón si tienes permiso para cambiar ese evento.

### 2. Planificación litúrgica y selecciones de la familia
- **Lecturas de la Escritura**: primera lectura (Antiguo Testamento), salmo responsorial, segunda lectura (Nuevo Testamento), evangelio.
- **Música y cantos**: canto de entrada, ofertorio, comunión, canto de despedida y canto de salida.
- **Ministros litúrgicos**: lectores de la familia, portadores de ofrendas, portadores del féretro y monaguillos.
- **Palabras de recuerdo**: nombre del orador y cumplimiento de las pautas de la parroquia.

### 3. Lista de requisitos
- Dar seguimiento a la lista de tarifas fúnebres diocesanas, los documentos de autorización para la cremación (si aplica) y los borradores del boletín o programa conmemorativo.

### 4. Libro financiero
- Gestionar las tarifas de la iglesia, los honorarios del organista y del cantor, y los estipendios de los monaguillos.
- Registrar los pagos realizados directamente por la familia o facturados a la funeraria.

---

## Personalizar los requisitos de funeral

Configura los elementos predeterminados de la lista de verificación en:
- **Configuración** > **Requisitos de funeral** (`/settings/funeral-requirements`).
