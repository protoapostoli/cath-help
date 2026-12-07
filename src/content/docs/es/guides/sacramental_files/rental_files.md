---
title: Expedientes de alquiler de instalaciones
description: Gestión de reservas del salón parroquial, contratos de espacios para eventos, requisitos de seguro y depósitos de seguridad.
---

El módulo de **Expedientes de alquiler de instalaciones** (`/rental-files`) registra las reservas no litúrgicas de los salones sociales, gimnasios, salas de reunión y espacios al aire libre de la parroquia.

---

## Crear un expediente de alquiler

1. Ve a **Expedientes de alquiler** (`/rental-files`) y haz clic en **+ Nuevo expediente de alquiler** (*+ New Rental File*) (`/rental-files/create`).
2. Escribe los datos del evento:
   - **Nombre del arrendatario o de la organización**: persona de contacto, teléfono, correo electrónico y dirección.
   - **Tipo de evento**: recepción, aniversario, reunión, recaudación de fondos, evento comunitario.
   - **Instalación solicitada**: salón parroquial, cocina, pabellón, salas de reunión.
   - **Fecha y hora del evento**: inicio de la preparación, inicio y fin del evento, término de la limpieza.
3. Haz clic en **Crear expediente de alquiler** (*Create Rental File*).

---

## Gestionar el cumplimiento y los detalles del alquiler

Dentro del expediente de alquiler (`/rental-files/{id}`):

### 1. Requisitos y lista de cumplimiento
- **Contrato o acuerdo de alquiler firmado**: sube el acuerdo firmado escaneado.
- **Seguro diocesano de eventos especiales**: certificado de seguro de responsabilidad civil o póliza diocesana de eventos.
- **Política de alcohol y permisos**: requisitos de oficial de seguridad, licencia o permisos de licor (si se sirve alcohol).
- **Montaje y plano**: distribución de las salas, cantidad de mesas y sillas, condiciones de uso de la cocina.

### 2. Libro financiero y depósitos de seguridad
- **Tarifa de alquiler**: cargo por el uso de la instalación según las horas o el paquete.
- **Depósito de seguridad o limpieza reembolsable**: registra el depósito recibido y da seguimiento a su devolución o a las deducciones después del evento.
- **Tarifas de limpieza y de técnico de sonido**: detalla los cargos por personal.
- Registra los pagos e imprime recibos oficiales y estados de saldo.

---

## Personalizar los requisitos de alquiler

Configura los requisitos predeterminados de alquiler en:
- **Configuración** > **Requisitos de alquiler** (`/settings/rental-requirements`).
