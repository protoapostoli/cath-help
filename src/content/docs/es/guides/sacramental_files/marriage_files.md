---
title: Expedientes de matrimonio
description: Guía completa para gestionar la preparación de los matrimonios, los formularios canónicos y los expedientes de boda.
---

El módulo de **Expedientes de matrimonio** (`/marriage-files`) permite al personal de la parroquia y al clero gestionar a las parejas que se preparan para el sacramento del matrimonio, desde la primera consulta hasta la liturgia de la boda y el registro en el libro sacramental.

---

## Acceder a los expedientes de matrimonio

- En la barra superior de navegación, haz clic en **Sacramentos** (o **Expedientes**) y selecciona **Expedientes de matrimonio**.
- El directorio principal muestra todos los casos activos, completados y archivados, con los nombres de la pareja, las fechas de la boda, los presidentes y los porcentajes de cumplimiento de la lista de verificación.

---

## Crear un expediente de matrimonio nuevo

1. Ve a **Expedientes de matrimonio** y haz clic en **+ Nuevo expediente de matrimonio** (*+ New Marriage File*), o visita `/marriage-files/create`.
2. Escribe la información inicial:
   - **Nombres de la novia y del novio**: nombres y apellidos.
   - **Datos de contacto**: correos electrónicos, teléfonos y direcciones particulares.
   - **Fecha y hora tentativas de la boda**: fecha y lugar de la ceremonia solicitados (iglesia principal, capilla, etc.).
   - **Tipo de liturgia**: misa o ceremonia fuera de la misa.
   - **Idioma**: español, inglés, bilingüe, etc.
3. Haz clic en **Crear expediente de matrimonio** (*Create Marriage File*).

---

## Gestionar el expediente de matrimonio

Haz clic en cualquier pareja del índice para abrir su expediente (`/marriage-files/{id}`).

### 1. Datos de la pareja y del caso
- Actualiza los datos personales de la novia y del novio, las fechas de nacimiento y la condición de feligreses.
- Asigna al **celebrante** (sacerdote o diácono) y a los concelebrantes.
- Programa la fecha y la hora del **ensayo de la boda**.

### 2. Requisitos y lista canónica de verificación
El expediente registra toda la documentación que exigen el derecho canónico y la diócesis:
- **Certificados de bautismo** con anotaciones recientes (emitidos en los últimos 6 meses).
- **Cuestionario prenupcial (Formulario A)** y declaraciones de los testigos (Formulario B).
- Certificado del **Pre-Cana / retiro de preparación para el matrimonio**.
- Finalización del **inventario FOCCUS / Prepare-Enrich**.
- Verificación de la **licencia de matrimonio civil**.
- **Dispensas o permisos canónicos** (por ejemplo, disparidad de culto, religión mixta, forma canónica).

:::tip[Marcar los requisitos]
Haz clic en cualquier requisito para cambiar su estado a **Completado**, subir un PDF o una imagen escaneada, o agregar una nota explicativa.
:::

### 3. Libro financiero y pagos
- Gestiona las tarifas de la parroquia (donación a la iglesia, estipendio del sacerdote, cantor, organista, técnico de sonido).
- Registra los depósitos entrantes y los pagos finales del saldo.
- Imprime un **estado financiero de la boda** detallado o un recibo para la pareja.

### 4. Planificación de la liturgia y las lecturas
- Planifica las lecturas litúrgicas (primera lectura, salmo responsorial, segunda lectura, evangelio).
- Registra la selección musical, las tradiciones de la vela de unidad, el lazo o las arras, y los datos del cortejo nupcial.

### 5. Notas y @menciones
- Mantén un historial cronológico continuo de las comunicaciones, reuniones y observaciones pastorales.
- Etiqueta a los miembros del personal (por ejemplo, `@PadreJuan Revisar con la Cancillería el estado de la dispensa`) para enviarles alertas instantáneas en la aplicación.

---

## Personalizar los requisitos de matrimonio

Los administradores de la parroquia pueden configurar las plantillas predeterminadas de requisitos:
1. Ve a **Configuración** > **Requisitos de matrimonio** (`/settings/marriage-requirements`).
2. Agrega, reordena o elimina los elementos estándar de la lista de verificación que se aplicarán automáticamente a todos los expedientes de matrimonio nuevos.
