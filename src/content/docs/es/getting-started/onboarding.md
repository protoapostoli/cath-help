---
title: Asistente de incorporación y migración de la parroquia
description: Guía paso a paso para importar los datos del calendario, las salas y los ministerios de la parroquia a CatholicOffice.
---

El **Asistente de incorporación y migración de la parroquia** (`/onboarding`) ayuda a los administradores de la parroquia a migrar eventos históricos y próximos, reservas de salas y listas de ministerios desde un sistema de gestión parroquial anterior a CatholicOffice.

---

## Cómo abrir el asistente

:::note[Solo administradores]
El asistente está limitado a los **propietarios del equipo parroquial** y a los **administradores de la parroquia** que tienen permiso para gestionar la configuración de la parroquia.
:::

1. Inicia sesión con una cuenta de administrador.
2. En el menú de navegación, o escribiendo la dirección directamente, ve a `/onboarding`.

---

## Proceso paso a paso

El asistente te guía por cinco fases automáticas.

### Fase 1: zona horaria y sistema de origen
1. **Confirma la zona horaria de la parroquia**: elige la zona horaria local (por ejemplo, `America/Chicago`, `America/New_York` o `America/Los_Angeles`).
2. **Elige el preajuste de migración del sistema de origen**:
   CatholicOffice incluye preajustes de asignación de columnas para plataformas populares:
   - **ParishSoft**
   - **Planning Center**
   - **Google Calendar (exportación CSV)**
   - **Microsoft Outlook / Office 365**
   - **Gabriel Software**
   - **iCal / datos de calendario ICS**
   - **CSV genérico** (para hojas de cálculo personalizadas)

---

### Fase 2: subida del archivo y asignación de columnas
1. Sube el archivo `.csv` exportado.
2. El asistente analiza la fila de encabezados y asigna automáticamente los campos estándar:
   - **Nombre o título del evento** *(obligatorio)*
   - **Fecha y hora de inicio** *(obligatorio)*
   - **Fecha y hora de fin** *(obligatorio)*
   - **Sala o lugar**
   - **Ministerio o grupo**
   - **Descripción y notas internas**
   - **Nombre y correo electrónico del solicitante o contacto**
3. Revisa y ajusta las columnas sin asignar con los menús desplegables.

---

### Fase 3: detección automática de salas y ministerios
El asistente revisa el archivo para identificar todas las salas y ministerios mencionados:
- **Asignación automática**: relaciona los nombres importados con las salas o ministerios que ya existen en CatholicOffice.
- **Creación automática**: crea directamente desde los datos importados las salas nuevas (por ejemplo, *Salón parroquial*, *Cuarto de la novia*, *Sala de jóvenes*) y los ministerios nuevos.

---

### Fase 4: auditoría de la importación y control de duplicados
Configura cómo CatholicOffice maneja los datos históricos y los posibles duplicados:
- **Acción con duplicados**:
  - **Omitir duplicados**: ignora los eventos que coinciden con un título, fecha y hora existentes.
  - **Actualizar existentes**: sobrescribe los eventos existentes con los datos importados.
  - **Crear copias**: importa todos los elementos como entradas nuevas.
- **Filtro de fecha de corte**:
  - **Solo eventos futuros**: importa solo los eventos posteriores a hoy.
  - **Fecha de corte personalizada**: importa los eventos posteriores a una fecha específica (por ejemplo, el inicio del año fiscal).
  - **Todos los eventos históricos**: importa todo el historial del calendario.
- **Estado predeterminado**: elige si los eventos importados entran como **Aprobados** (activos de inmediato) o **Pendientes** (para revisión).

---

### Fase 5: procesamiento por lotes e informe resumen
1. Haz clic en **Iniciar migración** (*Start Migration*).
2. Una barra de progreso en vivo procesa tus registros en lotes optimizados.
3. Al terminar, revisa el **Informe resumen de la importación**:
   - **Total de registros procesados**
   - **Eventos importados correctamente**
   - **Registros actualizados**
   - **Duplicados y eventos fuera de la fecha de corte omitidos**
   - **Errores por fila** (con registro descargable)

---

## Próximos pasos después de la incorporación

Cuando termines la migración:
1. Abre el **[Calendario maestro de la parroquia](/es/guides/master_calendar/aoverview/)** para verificar las reservas importadas.
2. Visita **[Permisos de usuario y roles](/es/guides/accounts/permissions/)** para invitar al personal de la parroquia y asignar a los responsables de los ministerios.
3. Configura el **[Horario de presidentes](/es/guides/liturgy/presider_schedule/)** y las **[Plantillas de tarifas](/es/guides/finance/fee_templates/)**.
