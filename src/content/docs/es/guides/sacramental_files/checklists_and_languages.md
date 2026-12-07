---
title: Configurar listas de verificación e idiomas compatibles
description: Cómo personalizar las plantillas de listas de requisitos, la asignación de roles, los documentos adjuntos y el soporte multilingüe.
---

CatholicOffice da a los administradores de la parroquia control total sobre las listas de requisitos y los idiomas compatibles de todos los expedientes sacramentales y de eventos (matrimonio, bautismo, quinceañera, funeral y alquileres de instalaciones).

---

## 1. Cómo funcionan las listas de requisitos

Cada tipo de expediente sacramental o de evento mantiene una lista de **plantillas de requisitos**. Cuando se crea un expediente nuevo, CatholicOffice genera automáticamente la lista completa a partir de estas plantillas.

### Configurar las listas predeterminadas (solo administradores)

Para configurar los elementos predeterminados de cada tipo de expediente, ve a la página de configuración correspondiente:

| Tipo de expediente | Ruta de configuración | Opciones de asignación de rol |
| :--- | :--- | :--- |
| **Preparación para el matrimonio** | `/settings/marriage-requirements` | `Novia`, `Novio`, `Conjunto` |
| **Preparación para el bautismo** | `/settings/baptism-requirements` | `Niño`, `Madre`, `Padre`, `Madrina`, `Padrino`, `Conjunto` |
| **Bendición de quinceañera** | `/settings/quinceanera-requirements` | `Candidata`, `Padres`, `Conjunto` |
| **Liturgia fúnebre** | `/settings/funeral-requirements` | `Difunto`, `Familia`, `Funeraria`, `Conjunto` |
| **Alquiler de instalaciones o salón** | `/settings/rental-requirements` | `Arrendatario`, `Instalación`, `Conjunto` |

---

### Agregar un nuevo elemento de requisito

1. Ve a la página de configuración correspondiente (por ejemplo, **Configuración** > **Requisitos de matrimonio**).
2. Escribe el **nombre del requisito** (por ejemplo, *Certificado de bautismo con anotaciones*, *Inventario FOCCUS*, *Licencia de matrimonio civil*, *Seguro de eventos diocesano*).
3. Selecciona el **rol asignado**:
   - En los matrimonios: asígnalo a *Novia*, *Novio* o *Conjunto*.
   - En los bautismos: asígnalo a *Niño*, *Madre*, *Padre*, *Madrina*, *Padrino* o *Conjunto*.
4. Haz clic en **Agregar requisito** (*Add Requirement*).
5. Los casos nuevos incluirán automáticamente este requisito.

---

### Gestionar las listas dentro de un expediente individual

Dentro de cualquier expediente (por ejemplo, `/marriage-files/{id}` o `/baptism-files/{id}`):

1. **Actualizar el estado**: haz clic en cualquier requisito para marcarlo como **Pendiente**, **En curso**, **Completado** o **Dispensado** (*Waived*).
2. **Subir documentos**: haz clic en el icono de carga para adjuntar directamente al requisito certificados PDF escaneados, licencias estatales o contratos firmados.
3. **Requisitos personalizados puntuales**: el personal puede agregar requisitos específicos a un expediente individual sin modificar la plantilla general de la parroquia.
4. **Notas y @menciones**: agrega notas internas o etiqueta a tus compañeros (por ejemplo, `@PadrePablo Dispensa concedida por la Cancillería el 12/8`).

---

## 2. Gestionar los idiomas compatibles

Muchas parroquias atienden a comunidades diversas y multiculturales. CatholicOffice te permite definir los **idiomas compatibles** de tu parroquia y establecer un **idioma predeterminado**.

### Dónde gestionar los idiomas:
El administrador de idiomas está en la parte superior de cualquier página de configuración de requisitos (por ejemplo, `/settings/marriage-requirements` o `/settings/baptism-requirements`). Los cambios que hagas aquí se aplican a todos los módulos sacramentales y de eventos de la parroquia.

---

### Agregar idiomas compatibles

1. Ve a cualquier página de configuración de requisitos.
2. En la tarjeta **Idiomas compatibles** (*Supported Languages*), escribe el nombre del idioma en el campo **Agregar nuevo idioma** (*Add New Language*) (por ejemplo, `Español`, `Vietnamita`, `Portugués`, `Francés`, `Tagalo`, `Polaco`, `Latín`, `Bilingüe`).
3. Haz clic en **Agregar idioma** (*Add Language*).
4. El nuevo idioma queda disponible de inmediato en los menús desplegables de idioma de todos los expedientes.

---

### Establecer el idioma predeterminado de la parroquia

1. En la lista de **Idiomas compatibles**, busca tu idioma principal preferido.
2. Haz clic en **Establecer como predeterminado** (*Set as Default*).
3. Todos los expedientes sacramentales nuevos y los formularios públicos de inscripción tendrán este idioma por defecto.

---

### Eliminar un idioma

- Haz clic en **Quitar** (*Remove*) junto a cualquier idioma personalizado.
- *(Nota: `Inglés` es el idioma base del sistema y no se puede eliminar, aunque no tiene que ser tu idioma predeterminado).*

### Seleccionar el idioma en los expedientes y en los formularios públicos

- **Admisión del caso**: cuando el personal crea o edita un expediente, puede seleccionar el idioma preferido de la familia de la lista de la parroquia.
- **Inscripción pública de bautismo en línea**: los padres que completan el formulario público pueden indicar su idioma preferido para las clases de preparación bautismal y las liturgias de la ceremonia.
