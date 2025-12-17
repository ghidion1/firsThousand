import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      common: {
        next: "Next",
        back: "Back",
        save: "Save",
        cancel: "Cancel",
        saved: "Saved",
        saving: "Saving...",
        loading: "Loading...",
        getStarted: "Start your journey",
        learnMore: "Learn more",
        progress: "Progress",
        completed: "Completed",
        locked: "Locked",
        current: "Current",
      },
      nav: {
        dashboard: "Dashboard",
        cvBuilder: "CV Builder",
        interview: "Interview Prep",
        skills: "Skill Hub",
        settings: "Settings",
        logout: "Logout",
      },
      landing: {
        hero: {
          title: "Your first real step toward online income",
          subtitle: "A practical, structured tool for people starting from zero. No hype. No shortcuts. Just clarity.",
        },
        steps: {
          step1: {
            title: "Understand your starting point",
            description: "Answer a few simple questions so we can personalize your path forward.",
          },
          step2: {
            title: "Build your foundation",
            description: "Create a professional CV, prepare for interviews, and develop essential skills.",
          },
          step3: {
            title: "Take action with confidence",
            description: "Follow your personalized roadmap with clear, achievable milestones toward your first income.",
          },
        },
        cta: "Start your journey",
      },
      onboarding: {
        progress: "Step {{current}} of {{total}}",
        questions: {
          situation: {
            title: "What best describes your current situation?",
            options: {
              student: "Student looking for first job",
              unemployed: "Currently unemployed",
              career_change: "Wanting to change careers",
              immigrant: "Recently moved to a new country",
              freelance: "Exploring freelance work",
            },
          },
          goal: {
            title: "What is your main goal right now?",
            options: {
              first_job: "Get my first job",
              better_job: "Find a better job",
              remote_work: "Work remotely",
              side_income: "Start a side income",
              new_skills: "Learn new skills",
            },
          },
          time: {
            title: "How much time can you dedicate per week?",
            options: {
              few_hours: "A few hours (1-5)",
              part_time: "Part-time (5-20 hours)",
              full_time: "Full-time (20+ hours)",
            },
          },
          experience: {
            title: "What is your experience level?",
            options: {
              beginner: "Complete beginner",
              some_experience: "Some experience",
              experienced: "Experienced professional",
            },
          },
        },
        complete: {
          title: "You're all set!",
          subtitle: "We've created a personalized roadmap just for you. Let's get started.",
          cta: "Go to Dashboard",
        },
      },
      dashboard: {
        welcome: "Welcome back",
        progressTitle: "Your Progress",
        progressSubtitle: "toward your first milestone",
        nextAction: {
          title: "Your next step",
          cta: "Continue",
        },
        roadmap: {
          title: "Your Roadmap",
          subtitle: "Complete each step to reach your goal",
        },
      },
      cv: {
        title: "CV Builder",
        subtitle: "Create a professional CV that stands out",
        sections: {
          personal: "Personal Information",
          experience: "Work Experience",
          education: "Education",
          skills: "Skills",
          languages: "Languages",
        },
        fields: {
          fullName: "Full Name",
          email: "Email",
          phone: "Phone",
          location: "Location",
          summary: "Professional Summary",
          company: "Company",
          position: "Position",
          startDate: "Start Date",
          endDate: "End Date",
          current: "I currently work here",
          description: "Description",
          institution: "Institution",
          degree: "Degree",
          field: "Field of Study",
          language: "Language",
          level: "Proficiency Level",
        },
        actions: {
          addExperience: "Add Experience",
          addEducation: "Add Education",
          addSkill: "Add Skill",
          addLanguage: "Add Language",
          remove: "Remove",
        },
        preview: "Preview",
        autoSaved: "Auto-saved",
      },
      interview: {
        title: "Interview Preparation",
        subtitle: "Get ready for your next interview",
        topics: {
          behavioral: {
            title: "Behavioral Questions",
            description: "Learn to answer questions about your past experiences",
          },
          technical: {
            title: "Technical Preparation",
            description: "Prepare for role-specific technical questions",
          },
          company: {
            title: "Company Research",
            description: "How to research and understand potential employers",
          },
          presentation: {
            title: "Self-Presentation",
            description: "Master your personal pitch and body language",
          },
        },
      },
      skills: {
        title: "Skill Hub",
        subtitle: "Develop the skills you need to succeed",
        categories: {
          essential: "Essential Skills",
          professional: "Professional Skills",
          technical: "Technical Skills",
        },
        modules: {
          communication: {
            title: "Communication Basics",
            description: "Learn to communicate clearly and professionally",
          },
          email: {
            title: "Professional Email Writing",
            description: "Write effective emails that get responses",
          },
          linkedin: {
            title: "LinkedIn Profile",
            description: "Create a LinkedIn profile that attracts opportunities",
          },
          timeManagement: {
            title: "Time Management",
            description: "Organize your time for maximum productivity",
          },
          networking: {
            title: "Networking Fundamentals",
            description: "Build meaningful professional connections",
          },
          remoteWork: {
            title: "Remote Work Skills",
            description: "Succeed in remote and hybrid work environments",
          },
        },
        lessons: "lessons",
        startModule: "Start Module",
        continueModule: "Continue",
        completed: "Completed",
      },
    },
  },
  ro: {
    translation: {
      common: {
        next: "Urmatorul",
        back: "Inapoi",
        save: "Salveaza",
        cancel: "Anuleaza",
        saved: "Salvat",
        saving: "Se salveaza...",
        loading: "Se incarca...",
        getStarted: "Incepe calatoria",
        learnMore: "Afla mai mult",
        progress: "Progres",
        completed: "Finalizat",
        locked: "Blocat",
        current: "Curent",
      },
      nav: {
        dashboard: "Panou",
        cvBuilder: "Creator CV",
        interview: "Pregatire Interviu",
        skills: "Hub Competente",
        settings: "Setari",
        logout: "Deconectare",
      },
      landing: {
        hero: {
          title: "Primul tau pas real catre venit online",
          subtitle: "Un instrument practic si structurat pentru cei care incep de la zero. Fara exagerari. Fara scurtaturi. Doar claritate.",
        },
        steps: {
          step1: {
            title: "Intelege punctul tau de plecare",
            description: "Raspunde la cateva intrebari simple pentru a-ti personaliza drumul.",
          },
          step2: {
            title: "Construieste-ti fundatia",
            description: "Creeaza un CV profesional, pregateste-te pentru interviuri si dezvolta competente esentiale.",
          },
          step3: {
            title: "Actioneaza cu incredere",
            description: "Urmeaza foaia de parcurs personalizata cu etape clare catre primul tau venit.",
          },
        },
        cta: "Incepe calatoria",
      },
      onboarding: {
        progress: "Pasul {{current}} din {{total}}",
        questions: {
          situation: {
            title: "Ce descrie cel mai bine situatia ta actuala?",
            options: {
              student: "Student in cautarea primului job",
              unemployed: "In prezent fara loc de munca",
              career_change: "Vreau sa schimb cariera",
              immigrant: "M-am mutat recent intr-o alta tara",
              freelance: "Explorez munca freelance",
            },
          },
          goal: {
            title: "Care este obiectivul tau principal acum?",
            options: {
              first_job: "Sa obtin primul job",
              better_job: "Sa gasesc un job mai bun",
              remote_work: "Sa lucrez remote",
              side_income: "Sa incep un venit suplimentar",
              new_skills: "Sa invat competente noi",
            },
          },
          time: {
            title: "Cat timp poti dedica pe saptamana?",
            options: {
              few_hours: "Cateva ore (1-5)",
              part_time: "Part-time (5-20 ore)",
              full_time: "Full-time (20+ ore)",
            },
          },
          experience: {
            title: "Care este nivelul tau de experienta?",
            options: {
              beginner: "Incepator complet",
              some_experience: "Ceva experienta",
              experienced: "Profesionist cu experienta",
            },
          },
        },
        complete: {
          title: "Esti pregatit!",
          subtitle: "Am creat o foaie de parcurs personalizata pentru tine. Hai sa incepem.",
          cta: "Mergi la Panou",
        },
      },
      dashboard: {
        welcome: "Bine ai revenit",
        progressTitle: "Progresul Tau",
        progressSubtitle: "catre prima ta etapa",
        nextAction: {
          title: "Urmatorul pas",
          cta: "Continua",
        },
        roadmap: {
          title: "Foaia Ta de Parcurs",
          subtitle: "Completeaza fiecare pas pentru a-ti atinge obiectivul",
        },
      },
      cv: {
        title: "Creator CV",
        subtitle: "Creeaza un CV profesional care iese in evidenta",
        sections: {
          personal: "Informatii Personale",
          experience: "Experienta Profesionala",
          education: "Educatie",
          skills: "Competente",
          languages: "Limbi",
        },
        fields: {
          fullName: "Nume Complet",
          email: "Email",
          phone: "Telefon",
          location: "Locatie",
          summary: "Rezumat Profesional",
          company: "Companie",
          position: "Pozitie",
          startDate: "Data Inceput",
          endDate: "Data Sfarsit",
          current: "Lucrez aici in prezent",
          description: "Descriere",
          institution: "Institutie",
          degree: "Diploma",
          field: "Domeniu de Studiu",
          language: "Limba",
          level: "Nivel",
        },
        actions: {
          addExperience: "Adauga Experienta",
          addEducation: "Adauga Educatie",
          addSkill: "Adauga Competenta",
          addLanguage: "Adauga Limba",
          remove: "Sterge",
        },
        preview: "Previzualizare",
        autoSaved: "Salvat automat",
      },
      interview: {
        title: "Pregatire Interviu",
        subtitle: "Fii pregatit pentru urmatorul interviu",
        topics: {
          behavioral: {
            title: "Intrebari Comportamentale",
            description: "Invata sa raspunzi la intrebari despre experientele tale",
          },
          technical: {
            title: "Pregatire Tehnica",
            description: "Pregateste-te pentru intrebari tehnice specifice rolului",
          },
          company: {
            title: "Cercetare Companie",
            description: "Cum sa cercetezi si sa intelegi potentialii angajatori",
          },
          presentation: {
            title: "Auto-Prezentare",
            description: "Stapaneste pitch-ul personal si limbajul corpului",
          },
        },
      },
      skills: {
        title: "Hub Competente",
        subtitle: "Dezvolta competentele de care ai nevoie",
        categories: {
          essential: "Competente Esentiale",
          professional: "Competente Profesionale",
          technical: "Competente Tehnice",
        },
        modules: {
          communication: {
            title: "Bazele Comunicarii",
            description: "Invata sa comunici clar si profesional",
          },
          email: {
            title: "Scriere Email Profesional",
            description: "Scrie emailuri eficiente care primesc raspuns",
          },
          linkedin: {
            title: "Profil LinkedIn",
            description: "Creeaza un profil LinkedIn care atrage oportunitati",
          },
          timeManagement: {
            title: "Gestionarea Timpului",
            description: "Organizeaza-ti timpul pentru productivitate maxima",
          },
          networking: {
            title: "Fundamentele Networking-ului",
            description: "Construieste conexiuni profesionale semnificative",
          },
          remoteWork: {
            title: "Competente Munca Remote",
            description: "Reuseste in medii de lucru remote si hibride",
          },
        },
        lessons: "lectii",
        startModule: "Incepe Modulul",
        continueModule: "Continua",
        completed: "Finalizat",
      },
    },
  },
  ru: {
    translation: {
      common: {
        next: "Далее",
        back: "Назад",
        save: "Сохранить",
        cancel: "Отмена",
        saved: "Сохранено",
        saving: "Сохранение...",
        loading: "Загрузка...",
        getStarted: "Начать путь",
        learnMore: "Узнать больше",
        progress: "Прогресс",
        completed: "Завершено",
        locked: "Заблокировано",
        current: "Текущий",
      },
      nav: {
        dashboard: "Панель",
        cvBuilder: "Создать CV",
        interview: "Подготовка к интервью",
        skills: "Центр навыков",
        settings: "Настройки",
        logout: "Выход",
      },
      landing: {
        hero: {
          title: "Ваш первый реальный шаг к онлайн-доходу",
          subtitle: "Практичный структурированный инструмент для начинающих с нуля. Без хайпа. Без сокращений. Только ясность.",
        },
        steps: {
          step1: {
            title: "Поймите свою отправную точку",
            description: "Ответьте на несколько простых вопросов, чтобы мы могли персонализировать ваш путь.",
          },
          step2: {
            title: "Создайте свой фундамент",
            description: "Создайте профессиональное CV, подготовьтесь к интервью и развивайте необходимые навыки.",
          },
          step3: {
            title: "Действуйте уверенно",
            description: "Следуйте персонализированной дорожной карте с четкими достижимыми этапами к первому доходу.",
          },
        },
        cta: "Начать путь",
      },
      onboarding: {
        progress: "Шаг {{current}} из {{total}}",
        questions: {
          situation: {
            title: "Что лучше всего описывает вашу текущую ситуацию?",
            options: {
              student: "Студент в поисках первой работы",
              unemployed: "Сейчас без работы",
              career_change: "Хочу сменить карьеру",
              immigrant: "Недавно переехал в новую страну",
              freelance: "Исследую фриланс",
            },
          },
          goal: {
            title: "Какова ваша главная цель сейчас?",
            options: {
              first_job: "Получить первую работу",
              better_job: "Найти лучшую работу",
              remote_work: "Работать удаленно",
              side_income: "Начать дополнительный доход",
              new_skills: "Изучить новые навыки",
            },
          },
          time: {
            title: "Сколько времени вы можете посвящать в неделю?",
            options: {
              few_hours: "Несколько часов (1-5)",
              part_time: "Частичная занятость (5-20 часов)",
              full_time: "Полная занятость (20+ часов)",
            },
          },
          experience: {
            title: "Каков ваш уровень опыта?",
            options: {
              beginner: "Полный новичок",
              some_experience: "Есть некоторый опыт",
              experienced: "Опытный профессионал",
            },
          },
        },
        complete: {
          title: "Всё готово!",
          subtitle: "Мы создали персонализированную дорожную карту для вас. Давайте начнем.",
          cta: "Перейти к панели",
        },
      },
      dashboard: {
        welcome: "С возвращением",
        progressTitle: "Ваш Прогресс",
        progressSubtitle: "к первому этапу",
        nextAction: {
          title: "Ваш следующий шаг",
          cta: "Продолжить",
        },
        roadmap: {
          title: "Ваша Дорожная Карта",
          subtitle: "Завершите каждый шаг для достижения цели",
        },
      },
      cv: {
        title: "Создать CV",
        subtitle: "Создайте профессиональное CV, которое выделяется",
        sections: {
          personal: "Личная Информация",
          experience: "Опыт Работы",
          education: "Образование",
          skills: "Навыки",
          languages: "Языки",
        },
        fields: {
          fullName: "Полное Имя",
          email: "Email",
          phone: "Телефон",
          location: "Местоположение",
          summary: "Профессиональное Резюме",
          company: "Компания",
          position: "Должность",
          startDate: "Дата Начала",
          endDate: "Дата Окончания",
          current: "Работаю здесь сейчас",
          description: "Описание",
          institution: "Учебное Заведение",
          degree: "Степень",
          field: "Область Изучения",
          language: "Язык",
          level: "Уровень Владения",
        },
        actions: {
          addExperience: "Добавить Опыт",
          addEducation: "Добавить Образование",
          addSkill: "Добавить Навык",
          addLanguage: "Добавить Язык",
          remove: "Удалить",
        },
        preview: "Предпросмотр",
        autoSaved: "Автосохранено",
      },
      interview: {
        title: "Подготовка к Интервью",
        subtitle: "Будьте готовы к следующему интервью",
        topics: {
          behavioral: {
            title: "Поведенческие Вопросы",
            description: "Научитесь отвечать на вопросы о вашем опыте",
          },
          technical: {
            title: "Техническая Подготовка",
            description: "Подготовьтесь к техническим вопросам по специальности",
          },
          company: {
            title: "Исследование Компании",
            description: "Как исследовать и понимать потенциальных работодателей",
          },
          presentation: {
            title: "Самопрезентация",
            description: "Освойте личную презентацию и язык тела",
          },
        },
      },
      skills: {
        title: "Центр Навыков",
        subtitle: "Развивайте навыки, необходимые для успеха",
        categories: {
          essential: "Основные Навыки",
          professional: "Профессиональные Навыки",
          technical: "Технические Навыки",
        },
        modules: {
          communication: {
            title: "Основы Коммуникации",
            description: "Научитесь общаться ясно и профессионально",
          },
          email: {
            title: "Профессиональная Переписка",
            description: "Пишите эффективные письма, на которые отвечают",
          },
          linkedin: {
            title: "Профиль LinkedIn",
            description: "Создайте профиль LinkedIn, привлекающий возможности",
          },
          timeManagement: {
            title: "Управление Временем",
            description: "Организуйте время для максимальной продуктивности",
          },
          networking: {
            title: "Основы Нетворкинга",
            description: "Стройте значимые профессиональные связи",
          },
          remoteWork: {
            title: "Навыки Удаленной Работы",
            description: "Преуспевайте в удаленных и гибридных рабочих средах",
          },
        },
        lessons: "уроков",
        startModule: "Начать Модуль",
        continueModule: "Продолжить",
        completed: "Завершено",
      },
    },
  },
  de: {
    translation: {
      common: {
        next: "Weiter",
        back: "Zuruck",
        save: "Speichern",
        cancel: "Abbrechen",
        saved: "Gespeichert",
        saving: "Speichern...",
        loading: "Laden...",
        getStarted: "Reise starten",
        learnMore: "Mehr erfahren",
        progress: "Fortschritt",
        completed: "Abgeschlossen",
        locked: "Gesperrt",
        current: "Aktuell",
      },
      nav: {
        dashboard: "Dashboard",
        cvBuilder: "CV-Ersteller",
        interview: "Interview-Vorbereitung",
        skills: "Kompetenz-Hub",
        settings: "Einstellungen",
        logout: "Abmelden",
      },
      landing: {
        hero: {
          title: "Ihr erster echter Schritt zum Online-Einkommen",
          subtitle: "Ein praktisches, strukturiertes Werkzeug fur Menschen, die bei null anfangen. Kein Hype. Keine Abkurzungen. Nur Klarheit.",
        },
        steps: {
          step1: {
            title: "Verstehen Sie Ihren Ausgangspunkt",
            description: "Beantworten Sie einige einfache Fragen, damit wir Ihren Weg personalisieren konnen.",
          },
          step2: {
            title: "Bauen Sie Ihr Fundament",
            description: "Erstellen Sie einen professionellen Lebenslauf, bereiten Sie sich auf Interviews vor und entwickeln Sie wichtige Fahigkeiten.",
          },
          step3: {
            title: "Handeln Sie mit Zuversicht",
            description: "Folgen Sie Ihrer personalisierten Roadmap mit klaren, erreichbaren Meilensteinen zum ersten Einkommen.",
          },
        },
        cta: "Reise starten",
      },
      onboarding: {
        progress: "Schritt {{current}} von {{total}}",
        questions: {
          situation: {
            title: "Was beschreibt Ihre aktuelle Situation am besten?",
            options: {
              student: "Student auf der Suche nach erstem Job",
              unemployed: "Derzeit arbeitslos",
              career_change: "Mochte die Karriere wechseln",
              immigrant: "Kurzlich in ein neues Land gezogen",
              freelance: "Erkunde freiberufliche Arbeit",
            },
          },
          goal: {
            title: "Was ist Ihr Hauptziel gerade?",
            options: {
              first_job: "Meinen ersten Job bekommen",
              better_job: "Einen besseren Job finden",
              remote_work: "Remote arbeiten",
              side_income: "Ein Nebeneinkommen starten",
              new_skills: "Neue Fahigkeiten erlernen",
            },
          },
          time: {
            title: "Wie viel Zeit konnen Sie pro Woche investieren?",
            options: {
              few_hours: "Ein paar Stunden (1-5)",
              part_time: "Teilzeit (5-20 Stunden)",
              full_time: "Vollzeit (20+ Stunden)",
            },
          },
          experience: {
            title: "Wie ist Ihr Erfahrungsniveau?",
            options: {
              beginner: "Kompletter Anfanger",
              some_experience: "Etwas Erfahrung",
              experienced: "Erfahrener Profi",
            },
          },
        },
        complete: {
          title: "Alles bereit!",
          subtitle: "Wir haben eine personalisierte Roadmap fur Sie erstellt. Lassen Sie uns beginnen.",
          cta: "Zum Dashboard",
        },
      },
      dashboard: {
        welcome: "Willkommen zuruck",
        progressTitle: "Ihr Fortschritt",
        progressSubtitle: "zu Ihrem ersten Meilenstein",
        nextAction: {
          title: "Ihr nachster Schritt",
          cta: "Fortfahren",
        },
        roadmap: {
          title: "Ihre Roadmap",
          subtitle: "Schliessen Sie jeden Schritt ab, um Ihr Ziel zu erreichen",
        },
      },
      cv: {
        title: "CV-Ersteller",
        subtitle: "Erstellen Sie einen professionellen Lebenslauf, der hervorsticht",
        sections: {
          personal: "Personliche Informationen",
          experience: "Berufserfahrung",
          education: "Ausbildung",
          skills: "Fahigkeiten",
          languages: "Sprachen",
        },
        fields: {
          fullName: "Vollstandiger Name",
          email: "E-Mail",
          phone: "Telefon",
          location: "Standort",
          summary: "Berufliches Profil",
          company: "Unternehmen",
          position: "Position",
          startDate: "Startdatum",
          endDate: "Enddatum",
          current: "Ich arbeite hier aktuell",
          description: "Beschreibung",
          institution: "Institution",
          degree: "Abschluss",
          field: "Fachgebiet",
          language: "Sprache",
          level: "Sprachniveau",
        },
        actions: {
          addExperience: "Erfahrung hinzufugen",
          addEducation: "Ausbildung hinzufugen",
          addSkill: "Fahigkeit hinzufugen",
          addLanguage: "Sprache hinzufugen",
          remove: "Entfernen",
        },
        preview: "Vorschau",
        autoSaved: "Automatisch gespeichert",
      },
      interview: {
        title: "Interview-Vorbereitung",
        subtitle: "Seien Sie bereit fur Ihr nachstes Interview",
        topics: {
          behavioral: {
            title: "Verhaltensfragen",
            description: "Lernen Sie, Fragen zu Ihren Erfahrungen zu beantworten",
          },
          technical: {
            title: "Technische Vorbereitung",
            description: "Bereiten Sie sich auf rollenspezifische technische Fragen vor",
          },
          company: {
            title: "Unternehmensrecherche",
            description: "Wie man potenzielle Arbeitgeber recherchiert und versteht",
          },
          presentation: {
            title: "Selbstprasentation",
            description: "Meistern Sie Ihren personlichen Pitch und Korpersprache",
          },
        },
      },
      skills: {
        title: "Kompetenz-Hub",
        subtitle: "Entwickeln Sie die Fahigkeiten, die Sie fur Erfolg brauchen",
        categories: {
          essential: "Grundlegende Fahigkeiten",
          professional: "Berufliche Fahigkeiten",
          technical: "Technische Fahigkeiten",
        },
        modules: {
          communication: {
            title: "Kommunikationsgrundlagen",
            description: "Lernen Sie klar und professionell zu kommunizieren",
          },
          email: {
            title: "Professionelles E-Mail-Schreiben",
            description: "Schreiben Sie effektive E-Mails, die Antworten erhalten",
          },
          linkedin: {
            title: "LinkedIn-Profil",
            description: "Erstellen Sie ein LinkedIn-Profil, das Chancen anzieht",
          },
          timeManagement: {
            title: "Zeitmanagement",
            description: "Organisieren Sie Ihre Zeit fur maximale Produktivitat",
          },
          networking: {
            title: "Networking-Grundlagen",
            description: "Bauen Sie bedeutsame berufliche Verbindungen auf",
          },
          remoteWork: {
            title: "Remote-Arbeit-Fahigkeiten",
            description: "Erfolgreich in Remote- und Hybrid-Arbeitsumgebungen",
          },
        },
        lessons: "Lektionen",
        startModule: "Modul starten",
        continueModule: "Fortfahren",
        completed: "Abgeschlossen",
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
