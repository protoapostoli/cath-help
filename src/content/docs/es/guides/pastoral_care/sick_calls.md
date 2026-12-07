---
title: Llamadas urgentes y triaje de emergencia
description: Atención de llamadas urgentes, envío de visitas sacerdotales, asignación de EMHC y tarjetas imprimibles de emergencia.
---

El módulo de **Llamadas urgentes** (`/pastoral-care/sick-calls`) asegura que las solicitudes urgentes de unción, las visitas a hospitales y los llamados para el Viático se registren, clasifiquen y asignen sin demora.

---

## Registrar una nueva llamada urgente

1. En la barra de navegación, haz clic en **Atención pastoral** > **Llamadas urgentes** (`/pastoral-care/sick-calls`).
2. Haz clic en **+ Nueva solicitud de llamada urgente** (*+ New Sick Call Request*) (`/pastoral-care/sick-calls/create`).
3. Completa el formulario de admisión:
   - **Nivel de prioridad**:
     - **Urgente / peligro inminente de muerte**: activa notificaciones de emergencia inmediatas al clero disponible.
     - **Estándar / visita de rutina**: visita pastoral programada.
   - **Datos del enfermo**: nombre completo, condición católica, si está bautizado e idioma preferido.
   - **Datos del solicitante**: nombre, teléfono y relación con el enfermo (cónyuge, hijo, enfermero, capellán).
   - **Datos del lugar**:
     - *Casa particular o residencia*: dirección, códigos de acceso e indicaciones.
     - *Centro de atención u hospital*: selecciona del directorio de **Centros de atención** de tu parroquia, el número de habitación o de cama y el teléfono de la unidad.
   - **Sacramentos solicitados**: unción de los enfermos, confesión o reconciliación, Sagrada Comunión (Viático).
   - **Notas e instrucciones**: instrucciones médicas especiales (por ejemplo, UCI, aislamiento, cuidados paliativos, oxígeno).
4. Haz clic en **Crear solicitud de llamada urgente** (*Create Sick Call Request*).

---

## Flujo de triaje y estados

Cada llamada urgente pasa por un ciclo de vida estructurado:
- **Pendiente / sin asignar**: esperando que un sacerdote o un EMHC la tome.
- **Asignada / en curso**: un sacerdote específico o un ministro extraordinario la aceptó.
- **Completada**: la visita se realizó y se administraron los sacramentos.
- **Cancelada / no fue posible visitar**: con el motivo documentado.

---

## Tarjetas imprimibles de emergencia para llamadas urgentes

Los sacerdotes que salen a visitar hospitales o casas pueden imprimir con un solo clic una **tarjeta de emergencia para llamadas urgentes** con formato (`/pastoral-care/sick-calls/{id}/print`):
- Contiene el nombre del enfermo, la dirección, indicaciones aptas para GPS, el número de habitación, los códigos de acceso, los teléfonos de contacto y el historial sacramental.
- Tiene un tamaño práctico para llevarla en el maletín de llamadas urgentes o en el cuaderno ritual.

---

## Notificaciones automáticas y envío a Slack

Cuando se registra una llamada urgente:
- El clero designado y el personal de atención pastoral reciben alertas inmediatas por SMS o correo electrónico, según la configuración de notificaciones del equipo.
- Si la **integración con Slack** está activada, se publica de inmediato una tarjeta urgente en el canal de Slack del clero de la parroquia.
