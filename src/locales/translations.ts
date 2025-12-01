import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

export type Language = "ru" | "en" | "de";

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  languageSwitcher: {
    label: string;
    ariaLabel: string;
  };
  hero: {
    greeting: string;
    highlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: string[];
  };
  services: {
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  portfolio: {
    title: string;
    subtitle: string;
    projects: Array<{
      title: string;
      description: string;
      image: string;
    }>;
  };
  about: {
    badge: string;
    title: string;
    paragraphs: string[];
    technologiesTitle: string;
    technologiesNote: string;
  };
  process: {
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: Array<{
      name: string;
      role: string;
      text: string;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    button: string;
    sendingLabel: string;
    toastErrorTitle: string;
    toastErrorDescription: string;
    toastSuccessTitle: string;
    toastSuccessDescription: string;
    toastSendErrorTitle: string;
    toastSendErrorDescription: string;
    telegramHint: string;
    telegramHandle: string;
    telegramLink: string;
  };
  footer: {
    rights: string;
    services: string;
  };
  navigation: {
    home: string;
    services: string;
    portfolio: string;
    about: string;
    contact: string;
  };
  notFound: {
    heading: string;
    description: string;
    cta: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  ru: {
    meta: {
      title: "Анатолий — Веб-разработчик | Создание сайтов под ключ",
      description:
        "Веб-разработчик с 3+ годами опыта. Создаю понятные, аккуратные и быстрые сайты для бизнеса и личных брендов. 20+ успешных проектов.",
      ogTitle: "Анатолий — Веб-разработчик | Создание сайтов под ключ",
      ogDescription: "Создаю понятные, аккуратные и быстрые сайты для бизнеса и личных брендов",
    },
    languageSwitcher: {
      label: "Язык",
      ariaLabel: "Выбор языка сайта",
    },
    navigation: {
      home: "Главная",
      services: "Услуги",
      portfolio: "Портфолио",
      about: "Обо мне",
      contact: "Контакты",
    },
    hero: {
      greeting: "Привет! Я Анатолий —",
      highlight: "веб-разработчик",
      subtitle: "Создаю понятные, аккуратные и быстрые сайты для бизнеса и личных брендов",
      primaryCta: "Обсудить проект",
      secondaryCta: "Посмотреть работы",
      stats: ["3+ лет опыта", "20+ проектов", "Работаю по дедлайнам"],
    },
    services: {
      title: "Мои услуги",
      subtitle: "Помогаю бизнесам и экспертам создавать эффективные веб-решения",
      items: [
        {
          title: "Лендинги под ключ",
          description:
            "Продающие одностраничные сайты для продуктов, услуг и мероприятий. Быстрая разработка, высокая конверсия.",
        },
        {
          title: "Сайты для экспертов и бизнеса",
          description:
            "Многостраничные сайты-визитки, корпоративные порталы и сайты для личного бренда с современным дизайном.",
        },
        {
          title: "Техническая поддержка и доработка",
          description:
            "Доработка существующих сайтов, исправление ошибок, добавление нового функционала и оптимизация.",
        },
        {
          title: "Консультации по структуре",
          description:
            "Помогу спланировать структуру сайта, подобрать технологии и улучшить пользовательский опыт.",
        },
      ],
    },
    portfolio: {
      title: "Мои проекты",
      subtitle: "Примеры работ, которые принесли результат клиентам",
      projects: [
        {
          title: "Интернет-магазин электроники",
          description:
            "Задача: Создать современный магазин с удобным каталогом. Реализовал: адаптивный дизайн, фильтрацию товаров, корзину. Результат: рост конверсии на 45%.",
          image: project1,
        },
        {
          title: "Корпоративный сайт юридической компании",
          description:
            "Задача: Повысить доверие клиентов. Реализовал: строгий дизайн, раздел с кейсами, форму консультаций. Результат: +60% заявок за 3 месяца.",
          image: project2,
        },
        {
          title: "Блог-портфолио для контент-мейкера",
          description:
            "Задача: Создать площадку для публикаций и привлечения клиентов. Реализовал: удобную навигацию, SEO-оптимизацию. Результат: 10K посетителей/месяц.",
          image: project3,
        },
      ],
    },
    about: {
      badge: "Обо мне",
      title: "Создаю сайты, которые работают",
      paragraphs: [
        "Меня зовут Анатолий. Я занимаюсь веб-разработкой более 3 лет. Помогаю бизнесам и экспертам запускать сайты, которые реально работают: привлекают клиентов, повышают доверие и выглядят профессионально.",
        "Мой подход — чёткое понимание задачи, прозрачная коммуникация и работа по дедлайнам. Каждый проект делаю так, будто это мой собственный бизнес.",
        "Работаю на современных технологиях, которые обеспечивают быструю загрузку, безопасность и удобство в поддержке.",
      ],
      technologiesTitle: "Технологии и инструменты",
      technologiesNote:
        "Постоянно изучаю новые технологии и подходы, чтобы предлагать современные решения для ваших задач",
    },
    process: {
      title: "Процесс работы",
      subtitle: "Прозрачный и структурированный подход от идеи до результата",
      steps: [
        {
          number: "01",
          title: "Бриф",
          description: "Обсуждаем задачи, цели, целевую аудиторию и собираем требования к проекту",
        },
        {
          number: "02",
          title: "Прототип",
          description: "Создаю структуру и навигацию сайта, согласовываю расположение блоков",
        },
        {
          number: "03",
          title: "Дизайн",
          description: "Разрабатываю визуальную концепцию, подбираю цвета, шрифты и стиль",
        },
        {
          number: "04",
          title: "Разработка",
          description: "Верстаю и программирую сайт, подключаю необходимый функционал",
        },
        {
          number: "05",
          title: "Запуск и поддержка",
          description: "Публикую сайт, настраиваю аналитику и оказываю техническую поддержку",
        },
      ],
    },
    testimonials: {
      title: "Отзывы клиентов",
      subtitle: "Что говорят о работе со мной",
      items: [
        {
          name: "Елена Соколова",
          role: "Владелец интернет-магазина",
          text: "Анатолий создал для меня магазин с нуля. Работал быстро, всё объяснял понятно. Сайт получился удобным и красивым. Продажи выросли уже в первый месяц!",
        },
        {
          name: "Дмитрий Орлов",
          role: "Юрист",
          text: "Нужен был сайт-визитка для юридических услуг. Анатолий сделал всё профессионально и в срок. Теперь клиенты находят меня через сайт. Рекомендую!",
        },
        {
          name: "Мария Ковалева",
          role: "Контент-мейкер",
          text: "Хотела блог для публикаций и портфолио. Получилось стильно и функционально. Анатолий учёл все пожелания и предложил улучшения. Очень довольна результатом!",
        },
      ],
    },
    contact: {
      title: "Свяжитесь со мной",
      subtitle: "Готов обсудить ваш проект. Напишите мне — отвечу лично",
      nameLabel: "Ваше имя",
      namePlaceholder: "Как к вам обращаться?",
      emailLabel: "Email",
      emailPlaceholder: "you@email.com",
      messageLabel: "Сообщение",
      messagePlaceholder: "Расскажите о вашем проекте...",
      button: "Отправить заявку",
      sendingLabel: "Отправка...",
      toastErrorTitle: "Ошибка",
      toastErrorDescription: "Пожалуйста, заполните все поля",
      toastSuccessTitle: "Заявка отправлена!",
      toastSuccessDescription: "Спасибо за обращение. Я свяжусь с вами в ближайшее время.",
      toastSendErrorTitle: "Не удалось отправить",
      toastSendErrorDescription: "Попробуйте снова или напишите напрямую в Telegram.",
      telegramHint: "Или напишите мне в Telegram",
      telegramHandle: "@anatoliiyastrebov",
      telegramLink: "https://t.me/anatoliiyastrebov",
    },
    footer: {
      rights: "© 2024 Анатолий. Все права защищены.",
      services: "Веб-разработка · Создание сайтов · Техническая поддержка",
    },
    notFound: {
      heading: "Страница не найдена",
      description: "Кажется, вы попали на несуществующую страницу.",
      cta: "Вернуться на главную",
    },
  },
  en: {
    meta: {
      title: "Anatoliy — Web Developer | Bespoke Websites",
      description:
        "Web developer with 3+ years of experience. I build clear, polished and fast websites for businesses and creators.",
      ogTitle: "Anatoliy — Web Developer | Bespoke Websites",
      ogDescription: "I craft fast, reliable and elegant websites for growing brands.",
    },
    languageSwitcher: {
      label: "Language",
      ariaLabel: "Choose site language",
    },
    navigation: {
      home: "Home",
      services: "Services",
      portfolio: "Portfolio",
      about: "About",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi! I'm Anatoliy —",
      highlight: "web developer",
      subtitle: "I build clear, polished and fast websites for businesses and personal brands.",
      primaryCta: "Discuss a project",
      secondaryCta: "See my work",
      stats: ["3+ years of experience", "20+ shipped projects", "Deadline-focused"],
    },
    services: {
      title: "Services",
      subtitle: "Helping founders and experts launch effective web experiences",
      items: [
        {
          title: "Conversion landing pages",
          description:
            "High-converting single-page websites for products, services and events. Fast delivery, measurable results.",
        },
        {
          title: "Business & personal sites",
          description:
            "Multi-page corporate sites and personal brand hubs with modern design and clear messaging.",
        },
        {
          title: "Support & feature work",
          description:
            "Extending existing websites, fixing issues, improving performance and adding new functionality.",
        },
        {
          title: "UX & structure consulting",
          description:
            "Planning website structure, choosing the right tools and improving the overall user journey.",
        },
      ],
    },
    portfolio: {
      title: "Selected projects",
      subtitle: "Work that delivered tangible results",
      projects: [
        {
          title: "Electronics eCommerce platform",
          description:
            "Goal: launch a modern store with a frictionless catalog. Built responsive UI, product filters and checkout. Result: +45% conversion.",
          image: project1,
        },
        {
          title: "Law firm corporate website",
          description:
            "Goal: increase trust and inbound leads. Delivered a strict visual style, case studies and intake form. Result: +60% leads in 3 months.",
          image: project2,
        },
        {
          title: "Creator blog & portfolio",
          description:
            "Goal: publish work and attract clients. Built intuitive navigation and SEO-ready structure. Result: 10K monthly visitors.",
          image: project3,
        },
      ],
    },
    about: {
      badge: "About me",
      title: "I build websites that work",
      paragraphs: [
        "I'm Anatoliy, a web developer with 3+ years of hands-on experience. I help businesses and experts launch websites that actually perform: attract clients, build trust and look professional.",
        "My workflow is built on clarity, transparent communication and reliable delivery. I treat every project like my own product.",
        "I rely on modern technologies that guarantee speed, security and pain-free maintenance.",
      ],
      technologiesTitle: "Tech stack & tools",
      technologiesNote: "I keep learning new approaches to suggest the best solution for every brief.",
    },
    process: {
      title: "Process",
      subtitle: "A transparent, structured path from idea to launch",
      steps: [
        {
          number: "01",
          title: "Briefing",
          description: "We define goals, audience and success metrics, collecting all requirements.",
        },
        {
          number: "02",
          title: "Prototype",
          description: "I map the structure and flows, aligning the layout of key sections.",
        },
        {
          number: "03",
          title: "Design",
          description: "Visual concept, color palette, typography and UI accents come together.",
        },
        {
          number: "04",
          title: "Development",
          description: "I implement the layout, integrate functionality and connect services.",
        },
        {
          number: "05",
          title: "Launch & care",
          description: "Deployment, analytics setup and ongoing technical support.",
        },
      ],
    },
    testimonials: {
      title: "Client feedback",
      subtitle: "What it's like to work with me",
      items: [
        {
          name: "Elena Sokolova",
          role: "Online store owner",
          text: "Anatoliy built our shop from scratch. Clear communication, fast delivery and a super intuitive UI. Sales grew in the very first month.",
        },
        {
          name: "Dmitry Orlov",
          role: "Attorney",
          text: "I needed a website to promote my legal services. Anatoliy shipped everything on time and advised on structure. New clients now come through the site.",
        },
        {
          name: "Maria Kovaleva",
          role: "Content creator",
          text: "I wanted a blog-like portfolio. The result is stylish, fast and easy to update. Anatoliy suggested several improvements I didn't think about.",
        },
      ],
    },
    contact: {
      title: "Let's talk",
      subtitle: "Ready to discuss your project. Drop me a line and I'll reply personally.",
      nameLabel: "Your name",
      namePlaceholder: "How should I address you?",
      emailLabel: "Email",
      emailPlaceholder: "you@email.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project...",
      button: "Send request",
      sendingLabel: "Sending...",
      toastErrorTitle: "Error",
      toastErrorDescription: "Please fill in every field.",
      toastSuccessTitle: "Message sent!",
      toastSuccessDescription: "Thanks for reaching out — I'll get back to you shortly.",
      toastSendErrorTitle: "Couldn't send",
      toastSendErrorDescription: "Please try again or ping me on Telegram directly.",
      telegramHint: "Prefer messengers? Write to me on Telegram",
      telegramHandle: "@anatoliiyastrebov",
      telegramLink: "https://t.me/anatoliiyastrebov",
    },
    footer: {
      rights: "© 2024 Anatoliy. All rights reserved.",
      services: "Web development · Websites · Technical support",
    },
    notFound: {
      heading: "Page not found",
      description: "Looks like this page doesn't exist.",
      cta: "Back to home",
    },
  },
  de: {
    meta: {
      title: "Anatoliy — Webentwickler | Individuelle Websites",
      description:
        "Webentwickler mit über 3 Jahren Erfahrung. Ich erstelle klare, schnelle und überzeugende Websites für Unternehmen und Experten.",
      ogTitle: "Anatoliy — Webentwickler | Individuelle Websites",
      ogDescription: "Ich entwickle moderne, zuverlässige Websites für Marken und Selbstständige.",
    },
    languageSwitcher: {
      label: "Sprache",
      ariaLabel: "Seitensprache wählen",
    },
    navigation: {
      home: "Startseite",
      services: "Leistungen",
      portfolio: "Portfolio",
      about: "Über mich",
      contact: "Kontakt",
    },
    hero: {
      greeting: "Hallo! Ich bin Anatoliy —",
      highlight: "Webentwickler",
      subtitle:
        "Ich entwickle übersichtliche, schnelle und hochwertige Websites für Unternehmen und Personal Brands.",
      primaryCta: "Projekt besprechen",
      secondaryCta: "Projekte ansehen",
      stats: ["3+ Jahre Erfahrung", "20+ abgeschlossene Projekte", "Termintreue Umsetzung"],
    },
    services: {
      title: "Leistungen",
      subtitle: "Ich helfe Unternehmen und Experten bei überzeugenden Webauftritten",
      items: [
        {
          title: "Landingpages",
          description:
            "Verkaufsstarke Onepager für Produkte, Dienstleistungen und Events. Schnelle Umsetzung, messbare Ergebnisse.",
        },
        {
          title: "Business- & Personal-Websites",
          description:
            "Mehrseitige Corporate- oder Personal-Brand-Seiten mit modernem Design und klarer Struktur.",
        },
        {
          title: "Support & Weiterentwicklung",
          description:
            "Bestehende Websites optimieren, Fehler beheben, Performance steigern und neue Features ergänzen.",
        },
        {
          title: "Beratung zu Struktur & UX",
          description:
            "Strukturplanung, Technologieauswahl und Verbesserung der Nutzerführung für bessere Ergebnisse.",
        },
      ],
    },
    portfolio: {
      title: "Ausgewählte Projekte",
      subtitle: "Arbeiten mit messbaren Resultaten",
      projects: [
        {
          title: "Elektronik E-Commerce",
          description:
            "Ziel: moderner Shop mit komfortablem Katalog. Ergebnis: responsives UI, Filter, Warenkorb und +45% Conversion.",
          image: project1,
        },
        {
          title: "Corporate Site für Kanzlei",
          description:
            "Ziel: Vertrauen stärken. Ergebnis: seriöses Design, Case-Bereich und Beratungsformular, +60% Anfragen in 3 Monaten.",
          image: project2,
        },
        {
          title: "Blog & Portfolio für Creator",
          description:
            "Ziel: Inhalte publizieren und Kunden anziehen. Ergebnis: klare Navigation, SEO-Struktur, 10K Besucher pro Monat.",
          image: project3,
        },
      ],
    },
    about: {
      badge: "Über mich",
      title: "Ich baue Websites, die wirken",
      paragraphs: [
        "Ich bin Anatoliy und arbeite seit über 3 Jahren als Webentwickler. Ich helfe Unternehmen und Experten dabei, Websites zu launchen, die Kunden anziehen, Vertrauen schaffen und professionell aussehen.",
        "Mein Ansatz basiert auf klaren Abläufen, transparenter Kommunikation und verlässlichen Deadlines. Jedes Projekt behandle ich wie mein eigenes.",
        "Ich nutze moderne Technologien für schnelle Ladezeiten, Sicherheit und einfache Wartung.",
      ],
      technologiesTitle: "Technologien & Tools",
      technologiesNote:
        "Ich bilde mich ständig weiter, um für jede Aufgabe die passendste Lösung anzubieten.",
    },
    process: {
      title: "Arbeitsablauf",
      subtitle: "Strukturierter Weg von der Idee bis zum Launch",
      steps: [
        {
          number: "01",
          title: "Briefing",
          description: "Wir definieren Ziele, Zielgruppe und Anforderungen an das Projekt.",
        },
        {
          number: "02",
          title: "Prototyp",
          description: "Ich erstelle Struktur und Navigation und stimme die Anordnung der Bereiche ab.",
        },
        {
          number: "03",
          title: "Design",
          description: "Visuelle Konzeption, Farben, Typografie und Stil entstehen.",
        },
        {
          number: "04",
          title: "Entwicklung",
          description: "Ich setze das Layout um, programmiere Funktionen und integriere Services.",
        },
        {
          number: "05",
          title: "Launch & Support",
          description: "Deployment, Analyse-Setup und laufende technische Betreuung.",
        },
      ],
    },
    testimonials: {
      title: "Kundenstimmen",
      subtitle: "So läuft die Zusammenarbeit",
      items: [
        {
          name: "Elena Sokolova",
          role: "Shop-Inhaberin",
          text: "Anatoliy hat unseren Shop komplett aufgebaut. Schnelle Umsetzung und klare Kommunikation. Die Verkäufe stiegen gleich im ersten Monat.",
        },
        {
          name: "Dmitry Orlov",
          role: "Rechtsanwalt",
          text: "Für meine Kanzlei brauchte ich eine Website. Anatoliy lieferte pünktlich und half bei der Struktur. Neue Mandanten kommen jetzt über die Seite.",
        },
        {
          name: "Maria Kovaleva",
          role: "Content Creator",
          text: "Ich wollte ein Portfolio mit Blog. Das Ergebnis ist modern, schnell und leicht zu pflegen. Die zusätzlichen Ideen waren besonders hilfreich.",
        },
      ],
    },
    contact: {
      title: "Kontakt",
      subtitle: "Bereit für Ihr Projekt? Schreiben Sie mir – ich antworte persönlich.",
      nameLabel: "Ihr Name",
      namePlaceholder: "Wie darf ich Sie ansprechen?",
      emailLabel: "E-Mail",
      emailPlaceholder: "you@email.com",
      messageLabel: "Nachricht",
      messagePlaceholder: "Erzählen Sie von Ihrem Projekt...",
      button: "Anfrage senden",
      sendingLabel: "Senden...",
      toastErrorTitle: "Fehler",
      toastErrorDescription: "Bitte füllen Sie alle Felder aus.",
      toastSuccessTitle: "Nachricht gesendet!",
      toastSuccessDescription: "Danke für Ihre Anfrage – ich melde mich zeitnah zurück.",
      toastSendErrorTitle: "Senden fehlgeschlagen",
      toastSendErrorDescription: "Versuchen Sie es erneut oder schreiben Sie mir direkt auf Telegram.",
      telegramHint: "Oder schreiben Sie mir auf Telegram",
      telegramHandle: "@anatoliiyastrebov",
      telegramLink: "https://t.me/anatoliiyastrebov",
    },
    footer: {
      rights: "© 2024 Anatoliy. Alle Rechte vorbehalten.",
      services: "Webentwicklung · Websites · Technischer Support",
    },
    notFound: {
      heading: "Seite nicht gefunden",
      description: "Diese Seite existiert leider nicht.",
      cta: "Zur Startseite",
    },
  },
};

export const languageOptions: Array<{ value: Language; label: string }> = [
  { value: "ru", label: "Русский" },
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" },
];

