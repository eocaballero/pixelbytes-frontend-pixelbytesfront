import { useLanguage } from "./language";

const translations = {
  es: {
    // Navigation
    nav_home: "Inicio",
    nav_apps: "Aplicaciones",
    nav_websites: "Webs",
    nav_contact: "Contacto",

    // Theme Switcher
    theme_light: "Claro",
    theme_dark: "Oscuro",
    theme_auto: "Auto",
    theme_label: "Tema",
    theme_aria: (mode: string) => `Tema actual: ${mode}. Clic para cambiar tema`,

    // Language Switcher
    lang_es: "Español",
    lang_en: "Inglés",
    lang_it: "Italiano",
    lang_label: "Idioma",
    lang_aria: (lang: string) => `Idioma actual: ${lang}. Clic para cambiar idioma`,

    // Footer
    footer_contact: "Contacto",
    footer_phone: "Teléfono",

    // 404 Page
    notfound_title: "Página No Encontrada",
    notfound_button: "Volver al inicio",

    // Home Page
    home_hero_title: "¿Quiénes somos?",
    home_hero_text1: "Somos una empresa que brinda servicios integrales de desarrollo y diseño de aplicaciones y sitios web. Nuestro objetivo es ofrecer soluciones digitales que se adapten a las necesidades específicas de cada cliente, utilizando las últimas tecnologías y herramientas disponibles en el mercado.",
    home_hero_text2: "Contamos con un equipo de profesionales altamente capacitados y con amplia experiencia en el desarrollo de aplicaciones móviles, aplicaciones web y sitios web corporativos, institucionales y de comercio electrónico. Nuestro enfoque se basa en la innovación, la calidad y el compromiso con la satisfacción del cliente.",
    home_services_title: "Servicios",
    home_service1: "Desarrollo de Aplicaciones",
    home_service2: "Desarrollo de Sitios Web",
    home_service3: "Diseño de Interfaces de Usuario",
    home_service4: "Consultoría en Tecnología",
    home_service5: "Mantenimiento y Soporte Técnico",
    home_service6: "Desarrollo de Comercio Electrónico",
    home_service7: "Optimización SEO",
    home_miweb_title: "Mi Web",
    home_miweb_description: "Ofrecemos soluciones completas para tu presencia en línea, desde el diseño hasta la implementación de sitios web profesionales que reflejan la identidad de tu negocio y conectan con tu audiencia.",
    home_satisfaction: "Garantía de Satisfacción",
    home_satisfaction_percentage: "100%",

    // Contact Page
    contact_title: "Contacto",
    contact_subtitle: "¿Tienes un proyecto en mente? Contáctanos",
    contact_name_label: "Nombre",
    contact_name_placeholder: "Tu nombre",
    contact_email_label: "Email",
    contact_email_placeholder: "tu@email.com",
    contact_subject_label: "Asunto",
    contact_subject_placeholder: "¿En qué podemos ayudarte?",
    contact_message_label: "Mensaje",
    contact_message_placeholder: "Cuéntanos sobre tu proyecto...",
    contact_submit: "Enviar mensaje",
    contact_sending: "Enviando...",
    contact_success: "¡Mensaje enviado correctamente!",
    contact_error: "Error al enviar el mensaje. Por favor, intenta nuevamente.",
    contact_name_required: "El nombre es requerido",
    contact_email_required: "El email es requerido",
    contact_email_invalid: "Email inválido",
    contact_subject_required: "El asunto es requerido",
    contact_message_required: "El mensaje es requerido",
  },
  en: {
    // Navigation
    nav_home: "Home",
    nav_apps: "Apps",
    nav_websites: "Websites",
    nav_contact: "Contact",

    // Theme Switcher
    theme_light: "Light",
    theme_dark: "Dark",
    theme_auto: "Auto",
    theme_label: "Theme",
    theme_aria: (mode: string) => `Current theme: ${mode}. Click to change theme`,

    // Language Switcher
    lang_es: "Spanish",
    lang_en: "English",
    lang_it: "Italian",
    lang_label: "Language",
    lang_aria: (lang: string) => `Current language: ${lang}. Click to change language`,

    // Footer
    footer_contact: "Contact",
    footer_phone: "Phone",

    // 404 Page
    notfound_title: "Page Not Found",
    notfound_button: "Back to home",

    // Home Page
    home_hero_title: "Who are we?",
    home_hero_text1: "We are a company that provides comprehensive development and design services for applications and websites. Our goal is to offer digital solutions that adapt to the specific needs of each client, using the latest technologies and tools available in the market.",
    home_hero_text2: "We have a team of highly trained professionals with extensive experience in developing mobile applications, web applications, and corporate, institutional, and e-commerce websites. Our approach is based on innovation, quality, and commitment to customer satisfaction.",
    home_services_title: "Services",
    home_service1: "Application Development",
    home_service2: "Website Development",
    home_service3: "User Interface Design",
    home_service4: "Technology Consulting",
    home_service5: "Maintenance and Technical Support",
    home_service6: "E-Commerce Development",
    home_service7: "SEO Optimization",
    home_miweb_title: "My Website",
    home_miweb_description: "We offer complete solutions for your online presence, from design to implementation of professional websites that reflect your business identity and connect with your audience.",
    home_satisfaction: "Satisfaction Guarantee",
    home_satisfaction_percentage: "100%",

    // Contact Page
    contact_title: "Contact",
    contact_subtitle: "Have a project in mind? Contact us",
    contact_name_label: "Name",
    contact_name_placeholder: "Your name",
    contact_email_label: "Email",
    contact_email_placeholder: "your@email.com",
    contact_subject_label: "Subject",
    contact_subject_placeholder: "How can we help you?",
    contact_message_label: "Message",
    contact_message_placeholder: "Tell us about your project...",
    contact_submit: "Send message",
    contact_sending: "Sending...",
    contact_success: "Message sent successfully!",
    contact_error: "Error sending message. Please try again.",
    contact_name_required: "Name is required",
    contact_email_required: "Email is required",
    contact_email_invalid: "Invalid email",
    contact_subject_required: "Subject is required",
    contact_message_required: "Message is required",
  },
  it: {
    // Navigation
    nav_home: "Inizio",
    nav_apps: "Applicazioni",
    nav_websites: "Siti Web",
    nav_contact: "Contatto",

    // Theme Switcher
    theme_light: "Chiaro",
    theme_dark: "Scuro",
    theme_auto: "Auto",
    theme_label: "Tema",
    theme_aria: (mode: string) => `Tema attuale: ${mode}. Clicca per cambiare tema`,

    // Language Switcher
    lang_es: "Spagnolo",
    lang_en: "Inglese",
    lang_it: "Italiano",
    lang_label: "Lingua",
    lang_aria: (lang: string) => `Lingua attuale: ${lang}. Clicca per cambiare lingua`,

    // Footer
    footer_contact: "Contatto",
    footer_phone: "Telefono",

    // 404 Page
    notfound_title: "Pagina Non Trovata",
    notfound_button: "Torna alla home",

    // Home Page
    home_hero_title: "Chi siamo?",
    home_hero_text1: "Siamo un'azienda che fornisce servizi completi di sviluppo e progettazione per applicazioni e siti web. Il nostro obiettivo è offrire soluzioni digitali che si adattano alle esigenze specifiche di ogni cliente, utilizzando le ultime tecnologie e strumenti disponibili sul mercato.",
    home_hero_text2: "Abbiamo un team di professionisti altamente qualificati con una vasta esperienza nello sviluppo di applicazioni mobili, applicazioni web e siti web aziendali, istituzionali e di e-commerce. Il nostro approccio si basa sull'innovazione, sulla qualità e sull'impegno per la soddisfazione del cliente.",
    home_services_title: "Servizi",
    home_service1: "Sviluppo di Applicazioni",
    home_service2: "Sviluppo di Siti Web",
    home_service3: "Progettazione di Interfacce Utente",
    home_service4: "Consulenza Tecnologica",
    home_service5: "Manutenzione e Supporto Tecnico",
    home_service6: "Sviluppo di E-Commerce",
    home_service7: "Ottimizzazione SEO",
    home_miweb_title: "Il Mio Sito",
    home_miweb_description: "Offriamo soluzioni complete per la tua presenza online, dalla progettazione all'implementazione di siti web professionali che riflettono l'identità della tua attività e si connettono con il tuo pubblico.",
    home_satisfaction: "Garanzia di Soddisfazione",
    home_satisfaction_percentage: "100%",

    // Contact Page
    contact_title: "Contatto",
    contact_subtitle: "Hai un progetto in mente? Contattaci",
    contact_name_label: "Nome",
    contact_name_placeholder: "Il tuo nome",
    contact_email_label: "Email",
    contact_email_placeholder: "tua@email.com",
    contact_subject_label: "Oggetto",
    contact_subject_placeholder: "Come possiamo aiutarti?",
    contact_message_label: "Messaggio",
    contact_message_placeholder: "Parlaci del tuo progetto...",
    contact_submit: "Invia messaggio",
    contact_sending: "Invio in corso...",
    contact_success: "Messaggio inviato con successo!",
    contact_error: "Errore nell'invio del messaggio. Riprova.",
    contact_name_required: "Il nome è obbligatorio",
    contact_email_required: "L'email è obbligatoria",
    contact_email_invalid: "Email non valida",
    contact_subject_required: "L'oggetto è obbligatorio",
    contact_message_required: "Il messaggio è obbligatorio",
  },
};

export type TranslationKeys = keyof (typeof translations)["es"];

/**
 * A React hook that provides the translation object for the current language.
 * @returns The translations for the currently selected language.
 */
export function useTranslation() {
  const [language] = useLanguage();
  return translations[language];
}