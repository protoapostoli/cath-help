import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://help.catholicoffice.com',
	server: {
		host: '0.0.0.0'
	},
	integrations: [
		starlight({
			title: 'Catholic Office',
			favicon: '/images/company.ico',
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				es: { label: 'Español', lang: 'es' },
			},
			logo: {
				src: './src/assets/logo_new.png',
			},
			sidebar: [
				{
					label: 'Getting Started',
					translations: { es: 'Primeros pasos' },
					autogenerate: { directory: 'getting-started' },
				},
				{
					label: 'Guides & How To\'s',
					translations: { es: 'Guías y tutoriales' },
					items: [
						{ label: 'Sacramental & Event Files', translations: { es: 'Expedientes sacramentales y de eventos' }, collapsed: false, autogenerate: { directory: 'guides/sacramental_files' } },
						{ label: 'Finance & Accounts Receivable', translations: { es: 'Finanzas y cuentas por cobrar' }, collapsed: true, autogenerate: { directory: 'guides/finance' } },
						{ label: 'Pastoral Care & Homebound', translations: { es: 'Pastoral y visitas a domicilio' }, collapsed: false, autogenerate: { directory: 'guides/pastoral_care' } },
						{ label: 'Liturgy & Mass Intentions', translations: { es: 'Liturgia e intenciones de misa' }, collapsed: true, autogenerate: { directory: 'guides/liturgy' } },
						{ label: 'Parish Tasks (Kanban)', translations: { es: 'Tareas parroquiales (Kanban)' }, collapsed: true, autogenerate: { directory: 'guides/tasks' } },
						{ label: 'Liturgy Planner', translations: { es: 'Planificador litúrgico' }, collapsed: false, autogenerate: { directory: 'guides/liturgy_planner' } },
						{ label: 'Liturgy Files (Shared Files)', translations: { es: 'Archivos litúrgicos (archivos compartidos)' }, collapsed: true, autogenerate: { directory: 'guides/shared_files' } },
						{ label: 'Sign-ups & Registrations', translations: { es: 'Inscripciones y registros' }, collapsed: true, autogenerate: { directory: 'guides/signups' } },
						{ label: 'Volunteers & Mass Schedule', translations: { es: 'Voluntarios y horario de misas' }, collapsed: true, autogenerate: { directory: 'guides/volunteers' } },
						{ label: 'VIRTUS Safe Environment', translations: { es: 'VIRTUS Ambiente Seguro' }, collapsed: true, autogenerate: { directory: 'guides/virtus' } },
						{ label: 'Certificate Requests', translations: { es: 'Solicitudes de certificados' }, collapsed: true, autogenerate: { directory: 'guides/certificates' } },
						{ label: 'Master Calendar', translations: { es: 'Calendario parroquial' }, collapsed: true, autogenerate: { directory: 'guides/master_calendar' } },
						{ label: 'Parish Closures & Holidays', translations: { es: 'Cierres parroquiales y días festivos' }, collapsed: true, autogenerate: { directory: 'guides/parish_closures' } },
						{ label: 'Front Desk & Reception', translations: { es: 'Recepción' }, collapsed: true, autogenerate: { directory: 'guides/reception' } },
						{ label: 'Invites & RSVPs', translations: { es: 'Invitaciones y confirmaciones (RSVP)' }, collapsed: true, autogenerate: { directory: 'guides/rsvp_invites' } },
						{ label: 'Key Log', translations: { es: 'Registro de llaves' }, collapsed: true, autogenerate: { directory: 'guides/keylog' } },
						{ label: 'Communication & Mentions', translations: { es: 'Comunicación y menciones' }, collapsed: true, autogenerate: { directory: 'guides/communication' } },
						{ label: 'User Accounts & Settings', translations: { es: 'Cuentas de usuario y configuración' }, collapsed: true, autogenerate: { directory: 'guides/accounts' } },
					],
				},
				{
					label: 'FAQs',
					translations: { es: 'Preguntas frecuentes' },
					collapsed: true,
					autogenerate: { directory: 'faqs' },
				},
				{
					label: 'Reference',
					translations: { es: 'Referencia' },
					collapsed: true,
					autogenerate: { directory: 'reference' },
				},
				{
					label: 'Back to the App',
					translations: { es: 'Volver a la aplicación' },
					link: 'https://app.catholicoffice.com/dashboard',
				},
			],
		}),
	],
});
