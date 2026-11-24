/**
 * src/i18n/translations.ts
 * Centralized, professional translations for Nuhavi Health.
 * Supported languages:
 * - en: English (Original reference)
 * - ru: Russian (Русский, LTR)
 * - ar: Arabic (العربية, RTL)
 *
 * Strict Medical & Coordination Rules:
 * - Natural, fluent medical coordination terminology.
 * - Zero invented clinical claims or changes to meaning.
 * - Brand name "Nuhavi Health" and certified abbreviations (NABH, JCI) preserved.
 */

export type SupportedLang = 'en' | 'ru' | 'ar' | 'fr' | 'bn';

export interface SiteTranslations {
  nav: {
    treatments: string;
    specialties: string;
    hospitals: string;
    doctors: string;
    cost: string;
    howItWorks: string;
    countries: string;
    stories: string;
    resources: string;
    videos: string;
    about: string;
    contact: string;
    requestOpinion: string;
    menu: string;
    close: string;
    language: string;
    treatmentsMenuAria: string;
    specialtiesMenuAria: string;
    acceptingGroupLabel: string;
    onRequestGroupLabel: string;
    viewAllTreatments: string;
  };
  footer: {
    roleDescription: string;
    disclaimerCallout: string;
    coordinationHeading: string;
    aboutHeading: string;
    legalHeading: string;
    privacyPolicy: string;
    termsConditions: string;
    disclaimer: string;
    copyright: (year: number) => string;
  };
  chatWidget: {
    title: string;
    subtitle: string;
    telegramStatus: string;
    whatsappStatus: string;
    emailTitle: string;
    emailStatus: string;
    warningNote: string;
    buttonLabel: string;
    buttonAriaLabel: string;
  };
}

export const translations: Record<SupportedLang, SiteTranslations> = {
  en: {
    nav: {
      treatments: 'Treatments',
      specialties: 'Specialties',
      hospitals: 'Hospitals',
      doctors: 'Doctors',
      cost: 'Cost',
      howItWorks: 'How it works',
      countries: 'Countries',
      stories: 'Stories',
      resources: 'Knowledge Centre',
      videos: 'Videos',
      about: 'About',
      contact: 'Contact',
      requestOpinion: 'Request a medical opinion',
      menu: 'Menu',
      close: 'Close',
      language: 'Language',
      treatmentsMenuAria: 'Treatments and specialties menu',
      specialtiesMenuAria: 'Specialties menu',
      acceptingGroupLabel: 'Accepting enquiries (2)',
      onRequestGroupLabel: 'Available on request (8)',
      viewAllTreatments: 'View all treatments overview',
    },
    footer: {
      roleDescription:
        'Nuhavi Health is an independent medical travel coordination service. We assist international patients by coordinating requests, travel logistics, and communication with independent healthcare providers.',
      disclaimerCallout:
        'Notice: Nuhavi Health facilitates coordination and communication between patients and healthcare providers. We are not a hospital, clinic, or medical provider and do not provide medical diagnosis, treatment, or clinical evaluations.',
      coordinationHeading: 'Coordination',
      aboutHeading: 'About Nuhavi Health',
      legalHeading: 'Legal',
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms and Conditions',
      disclaimer: 'Disclaimer',
      copyright: (year: number) => `© ${year} Nuhavi Health. All rights reserved.`,
    },
    chatWidget: {
      title: 'Talk to a care coordinator',
      subtitle: 'A coordinator replies during office hours — Monday to Saturday.',
      telegramStatus: 'Number coming soon — use the contact page',
      whatsappStatus: 'Number coming soon — use the contact page',
      emailTitle: 'Email',
      emailStatus: 'General enquiry — use the contact page',
      warningNote:
        'Please do not send medical reports through chat or email. After your enquiry we email you a private, secure upload link.',
      buttonLabel: 'Chat with us',
      buttonAriaLabel: 'Talk to a care coordinator',
    },
  },

  ru: {
    nav: {
      treatments: 'Лечение',
      specialties: 'Специальности',
      hospitals: 'Больницы',
      doctors: 'Врачи',
      cost: 'Стоимость',
      howItWorks: 'Как это работает',
      countries: 'Страны',
      stories: 'Истории пациентов',
      resources: 'База знаний',
      videos: 'Видео',
      about: 'О нас',
      contact: 'Контакты',
      requestOpinion: 'Запросить медицинское заключение',
      menu: 'Меню',
      close: 'Закрыть',
      language: 'Язык',
      treatmentsMenuAria: 'Меню медицинских направлений',
      specialtiesMenuAria: 'Меню медицинских специальностей',
      acceptingGroupLabel: 'Прием обращений открыт (2)',
      onRequestGroupLabel: 'Доступно по запросу (8)',
      viewAllTreatments: 'Все направления лечения',
    },
    footer: {
      roleDescription:
        'Nuhavi Health — независимая служба координации медицинских поездок. Мы помогаем иностранным пациентам, организуя медицинские запросы, логистику поездки и взаимодействие с ведущими независимыми клиниками.',
      disclaimerCallout:
        'Внимание: Nuhavi Health содействует координации и общению между пациентами и медицинскими учреждениями. Мы не являемся клиникой или медицинским учреждением и не осуществляем самостоятельную диагностику, назначение или проведение лечения.',
      coordinationHeading: 'Координация',
      aboutHeading: 'О Nuhavi Health',
      legalHeading: 'Юридическая информация',
      privacyPolicy: 'Политика конфиденциальности',
      termsConditions: 'Условия использования',
      disclaimer: 'Отказ от ответственности',
      copyright: (year: number) => `© ${year} Nuhavi Health. Все права защищены.`,
    },
    chatWidget: {
      title: 'Свяжитесь с координатором',
      subtitle: 'Координатор отвечает в рабочее время — с понедельника по субботу.',
      telegramStatus: 'Номер скоро появится — используйте страницу контактов',
      whatsappStatus: 'Номер скоро появится — используйте страницу контактов',
      emailTitle: 'Эл. почта',
      emailStatus: 'Общие вопросы — используйте страницу контактов',
      warningNote:
        'Пожалуйста, не отправляйте медицинские документы через чат или эл. почту. После обращения мы вышлем вам защищенную ссылку для приватной загрузки.',
      buttonLabel: 'Связаться с нами',
      buttonAriaLabel: 'Связаться с медицинским координатором',
    },
  },

  ar: {
    nav: {
      treatments: 'العلاجات',
      specialties: 'التخصصات',
      hospitals: 'المستشفيات',
      doctors: 'الأطباء',
      cost: 'التكلفة',
      howItWorks: 'كيف نعمل',
      countries: 'الدول',
      stories: 'تجارب المرضى',
      resources: 'مركز المعرفة',
      videos: 'فيديوهات',
      about: 'عن نوهـافي',
      contact: 'اتصل بنا',
      requestOpinion: 'طلب رأي طبي',
      menu: 'القائمة',
      close: 'إغلاق',
      language: 'اللغة',
      treatmentsMenuAria: 'قائمة التخصصات الطبية والعلاجات',
      specialtiesMenuAria: 'قائمة التخصصات الطبية',
      acceptingGroupLabel: 'استقبال الطلبات متاح (2)',
      onRequestGroupLabel: 'متاح حسب الطلب (8)',
      viewAllTreatments: 'عرض جميع التخصصات الطبية',
    },
    footer: {
      roleDescription:
        'نوهـافي هيلث (Nuhavi Health) هي خدمة مستقلة لتنسيق السفر الطبي. نحن نساعد المرضى الدوليين من خلال تنسيق الطلبات الطبية والترتيبات اللوجستية والتواصل مع مقدمي الرعاية الصحية المستقلين.',
      disclaimerCallout:
        'تنويه: تُيسّر نوهـافي هيلث التنسيق والتواصل بين المرضى ومقدمي الرعاية الصحية. نحن لسنا مستشفى أو عيادة أو جهة علاجية، ولا نقدم تشخيصاً طبياً أو علاجاً أو تقييماً سريرياً.',
      coordinationHeading: 'خدمات التنسيق',
      aboutHeading: 'عن نوهـافي هيلث',
      legalHeading: 'معلومات قانونية',
      privacyPolicy: 'سياسة الخصوصية',
      termsConditions: 'الشروط والأحكام',
      disclaimer: 'إخلاء المسؤولية',
      copyright: (year: number) => `© ${year} نوهـافي هيلث. جميع الحقوق محفوظة.`,
    },
    chatWidget: {
      title: 'تحدث مع منسق الرعاية',
      subtitle: 'يجيب المنسق خلال ساعات العمل — من الاثنين إلى السبت.',
      telegramStatus: 'الرقم قريباً — استخدم صفحة التواصل',
      whatsappStatus: 'الرقم قريباً — استخدم صفحة التواصل',
      emailTitle: 'البريد الإلكتروني',
      emailStatus: 'استفسارات عامة — استخدم صفحة التواصل',
      warningNote:
        'يرجى عدم إرسال التقارير الطبية عبر المحادثة أو البريد الإلكتروني. بعد استفسارك، سنرسل إليك رابطاً آمناً وخاصاً لتحميل الملفات.',
      buttonLabel: 'محادثة معنا',
      buttonAriaLabel: 'تحدث مع منسق الرعاية الطبية',
    },
  },

  fr: {
    nav: {
      treatments: 'Traitements',
      specialties: 'Spécialités',
      hospitals: 'Hôpitaux',
      doctors: 'Médecins',
      cost: 'Coûts',
      howItWorks: 'Comment ça marche',
      countries: 'Pays',
      stories: 'Témoignages',
      resources: 'Centre de connaissances',
      videos: 'Vidéos',
      about: 'À propos',
      contact: 'Contact',
      requestOpinion: 'Demander un avis médical',
      menu: 'Menu',
      close: 'Fermer',
      language: 'Langue',
      treatmentsMenuAria: 'Menu des traitements et spécialités',
      specialtiesMenuAria: 'Menu des spécialités médicales',
      acceptingGroupLabel: 'Demandes acceptées (2)',
      onRequestGroupLabel: 'Disponible sur demande (8)',
      viewAllTreatments: 'Voir tous les traitements',
    },
    footer: {
      roleDescription:
        'Nuhavi Health est un service indépendant de coordination de voyages médicaux. Nous accompagnons les patients internationaux en coordonnant les demandes, la logistique de voyage et la communication avec des prestataires de santé indépendants.',
      disclaimerCallout:
        'Avis : Nuhavi Health facilite la coordination et la communication entre patients et prestataires de santé. Nous ne sommes pas un hôpital, une clinique ou un établissement médical et ne fournissons aucun diagnostic, traitement ou évaluation clinique.',
      coordinationHeading: 'Coordination',
      aboutHeading: 'À propos de Nuhavi Health',
      legalHeading: 'Mentions légales',
      privacyPolicy: 'Politique de confidentialité',
      termsConditions: 'Conditions générales',
      disclaimer: 'Avertissement',
      copyright: (year: number) => `© ${year} Nuhavi Health. Tous droits réservés.`,
    },
    chatWidget: {
      title: 'Parler à un coordinateur de soins',
      subtitle: 'Un coordinateur répond pendant les heures de bureau — du lundi au samedi.',
      telegramStatus: 'Numéro bientôt disponible — utilisez la page de contact',
      whatsappStatus: 'Numéro bientôt disponible — utilisez la page de contact',
      emailTitle: 'E-mail',
      emailStatus: 'Demande générale — utilisez la page de contact',
      warningNote:
        'Veuillez ne pas envoyer de dossiers médicaux par chat ou e-mail. Après votre demande, nous vous envoyons un lien de téléversement privé et sécurisé.',
      buttonLabel: 'Discuter avec nous',
      buttonAriaLabel: 'Parler à un coordinateur de soins',
    },
  },

  bn: {
    nav: {
      treatments: 'চিকিৎসা',
      specialties: 'বিশেষজ্ঞ বিভাগ',
      hospitals: 'হাসপাতাল',
      doctors: 'চিকিৎসকবৃন্দ',
      cost: 'খরচ',
      howItWorks: 'কীভাবে কাজ করে',
      countries: 'দেশসমূহ',
      stories: 'রোগীর অভিজ্ঞতা',
      resources: 'নলেজ সেন্টার',
      videos: 'ভিডিও',
      about: 'আমাদের সম্পর্কে',
      contact: 'যোগাযোগ',
      requestOpinion: 'মেডিকেল মতামত নিন',
      menu: 'মেনু',
      close: 'বন্ধ করুন',
      language: 'ভাষা',
      treatmentsMenuAria: 'চিকিৎসা ও বিশেষজ্ঞ মেনু',
      specialtiesMenuAria: 'বিশেষজ্ঞ মেনু',
      acceptingGroupLabel: 'আবেদন গ্রহণ চলছে (২)',
      onRequestGroupLabel: 'অনুরোধে উপলব্ধ (৮)',
      viewAllTreatments: 'সকল চিকিৎসার বিবরণ দেখুন',
    },
    footer: {
      roleDescription:
        'নুহাভি হেলথ একটি স্বাধীন মেডিকেল ট্রাভেল সমন্বয় পরিষেবা। আমরা আন্তর্জাতিক রোগীদের আবেদন, ভ্রমণ লজিস্টিকস এবং স্বাধীন স্বাস্থ্যসেবা প্রদানকারীদের সাথে যোগাযোগের সমন্বয় করে সহায়তা করি।',
      disclaimerCallout:
        'বিজ্ঞপ্তি: নুহাভি হেলথ রোগী এবং স্বাস্থ্যসেবা প্রদানকারীদের মধ্যে সমন্বয় ও যোগাযোগ সহজ করে। আমরা কোনো হাসপাতাল বা ক্লিনিক নই এবং কোনো চিকিৎসা নির্ণয় বা প্রেসক্রিপশন প্রদান করি না।',
      coordinationHeading: 'সমন্বয় সেবা',
      aboutHeading: 'নুহাভি হেলথ সম্পর্কে',
      legalHeading: 'আইনি তথ্য',
      privacyPolicy: 'গোপনীয়তা নীতি',
      termsConditions: 'শর্তাবলী',
      disclaimer: 'দায়মুক্তি',
      copyright: (year: number) => `© ${year} নুহাভি হেলথ। সর্বস্বত্ব সংরক্ষিত।`,
    },
    chatWidget: {
      title: 'কেয়ার কোঅর্ডিনেটরের সাথে কথা বলুন',
      subtitle: 'একজন কোঅর্ডিনেটর কার্যদিবসে উত্তর দেবেন — সোমবার থেকে শনিবার।',
      telegramStatus: 'নম্বর শীঘ্রই আসছে — যোগাযোগ পাতা ব্যবহার করুন',
      whatsappStatus: 'নম্বর শীঘ্রই আসছে — যোগাযোগ পাতা ব্যবহার করুন',
      emailTitle: 'ইমেইল',
      emailStatus: 'সাধারণ অনুসন্ধান — যোগাযোগ পাতা ব্যবহার করুন',
      warningNote:
        'অনুগ্রহ করে চ্যাট বা ইমেলের মাধ্যমে মেডিকেল রিপোর্ট পাঠাবেন না। আপনার অনুসন্ধানের পরে আমরা আপনাকে একটি নিরাপদ আপলোড লিঙ্ক পাঠাব।',
      buttonLabel: 'আমাদের সাথে চ্যাট করুন',
      buttonAriaLabel: 'কেয়ার কোঅর্ডিনেটরের সাথে কথা বলুন',
    },
  },
};

export function getLangFromUrl(url: URL): SupportedLang {
  const pathname = url.pathname;
  if (pathname.startsWith('/ar')) return 'ar';
  if (pathname.startsWith('/ru')) return 'ru';
  if (pathname.startsWith('/fr')) return 'fr';
  if (pathname.startsWith('/bn')) return 'bn';
  return 'en';
}

