/* =====================================================
   SHEHAB ACADEMY — js/modules/i18n.js  v5.0
   =====================================================
   FINAL FIX - ROOT CAUSE:
   
   الترجمة كانت مش شغالة لأن:
   1. file:// protocol يحجب fetch() requests
   2. MyMemory API مش متاح بدون HTTP server
   
   الحل النهائي:
   ✅ ترجمات مدمجة داخل الكود مباشرة
   ✅ تشتغل على file:// و http:// بدون أي API
   ✅ فورية — بدون انتظار
   ✅ 6 لغات كاملة
   ✅ RTL/LTR تلقائي
   ✅ Cairo font للعربي
   ✅ localStorage persistence
   ===================================================== */

const I18N = (() => {

  const LANGUAGES = [
    { code: 'ar', name: 'العربية',  flag: '🇸🇦', dir: 'rtl', label: 'ع'  },
    { code: 'en', name: 'English',  flag: '🇬🇧', dir: 'ltr', label: 'EN' },
    { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr', label: 'FR' },
    { code: 'de', name: 'Deutsch',  flag: '🇩🇪', dir: 'ltr', label: 'DE' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹', dir: 'ltr', label: 'IT' },
    { code: 'zh', name: '中文',     flag: '🇨🇳', dir: 'ltr', label: '中'  },
  ];

  /* =====================================================
     EMBEDDED TRANSLATIONS — تشتغل بدون إنترنت
     ===================================================== */
  const TRANSLATIONS = {

    /* ── NAV ── */
    nav_home: {
      ar:'الرئيسية', en:'Home', fr:'Accueil', de:'Startseite', it:'Home', zh:'首页'
    },
    nav_courses: {
      ar:'الكورسات', en:'Courses', fr:'Cours', de:'Kurse', it:'Corsi', zh:'课程'
    },
    nav_blog: {
      ar:'المدونة', en:'Blog', fr:'Blog', de:'Blog', it:'Blog', zh:'博客'
    },
    nav_pricing: {
      ar:'الأسعار', en:'Pricing', fr:'Tarifs', de:'Preise', it:'Prezzi', zh:'价格'
    },
    nav_about: {
      ar:'عن المنصة', en:'About', fr:'À propos', de:'Über uns', it:'Chi siamo', zh:'关于'
    },
    nav_contact: {
      ar:'تواصل معنا', en:'Contact', fr:'Contact', de:'Kontakt', it:'Contatti', zh:'联系我们'
    },
    nav_dashboard: {
      ar:'لوحة التحكم', en:'Dashboard', fr:'Tableau de bord', de:'Dashboard', it:'Dashboard', zh:'仪表板'
    },
    nav_pricing: {
      ar:'الأسعار', en:'Pricing', fr:'Tarifs', de:'Preise', it:'Prezzi', zh:'价格'
    },
    nav_reviews: {
      ar:'آراء الطلاب', en:'Reviews', fr:'Avis', de:'Bewertungen', it:'Recensioni', zh:'评价'
    },
    nav_docs: {
      ar:'التوثيق', en:'Docs', fr:'Docs', de:'Docs', it:'Docs', zh:'文档'
    },

    /* ── HERO ── */
    hero_title: {
      ar:'تعلّم تقنيات المستقبل',
      en:'Learn The Future Of Technology',
      fr:'Apprenez les Technologies du Futur',
      de:'Lerne die Technologien der Zukunft',
      it:'Impara le Tecnologie del Futuro',
      zh:'学习未来科技'
    },
    hero_text: {
      ar:'استكشف البرمجة، الذكاء الاصطناعي، تطوير الويب، والأمن السيبراني.',
      en:'Explore programming, AI, web development, and cybersecurity.',
      fr:'Explorez la programmation, l\'IA, le développement web et la cybersécurité.',
      de:'Entdecke Programmierung, KI, Webentwicklung und Cybersicherheit.',
      it:'Esplora programmazione, AI, sviluppo web e cybersecurity.',
      zh:'探索编程、人工智能、Web开发和网络安全。'
    },
    hero_explore: {
      ar:'استكشف الكورسات', en:'Explore Courses', fr:'Explorer les Cours',
      de:'Kurse entdecken', it:'Esplora i Corsi', zh:'探索课程'
    },
    hero_who: {
      ar:'من نحن', en:'Who We Are', fr:'Qui sommes-nous',
      de:'Wer wir sind', it:'Chi siamo', zh:'关于我们'
    },

    /* ── SEARCH & FILTER ── */
    search_ph: {
      ar:'ابحث بالعنوان أو التخصص أو المستوى…',
      en:'Search by title, category or level…',
      fr:'Rechercher par titre, catégorie ou niveau…',
      de:'Suche nach Titel, Kategorie oder Level…',
      it:'Cerca per titolo, categoria o livello…',
      zh:'按标题、类别或级别搜索…'
    },
    filter_all: {
      ar:'الكل', en:'All', fr:'Tous', de:'Alle', it:'Tutti', zh:'全部'
    },

    /* ── SECTIONS ── */
    popular_title: {
      ar:'الكورسات الأكثر شعبية', en:'Popular Courses',
      fr:'Cours Populaires', de:'Beliebte Kurse', it:'Corsi Popolari', zh:'热门课程'
    },
    categories_title: {
      ar:'استكشف التخصصات', en:'Explore Categories',
      fr:'Explorer les Catégories', de:'Kategorien erkunden', it:'Esplora le Categorie', zh:'探索类别'
    },

    /* ── COURSE ── */
    start_learning: {
      ar:'ابدأ التعلم', en:'Start Learning', fr:'Commencer',
      de:'Lernen starten', it:'Inizia a imparare', zh:'开始学习'
    },
    enroll_now: {
      ar:'سجل الآن', en:'Enroll Now', fr:'S\'inscrire maintenant',
      de:'Jetzt einschreiben', it:'Iscriviti ora', zh:'立即报名'
    },
    course_chapters: {
      ar:'محتوى الكورس', en:'Course Chapters', fr:'Chapitres du Cours',
      de:'Kurskapitel', it:'Capitoli del Corso', zh:'课程章节'
    },
    course_includes: {
      ar:'يشمل الكورس', en:'Course Includes', fr:'Le Cours Comprend',
      de:'Kurs beinhaltet', it:'Il Corso Include', zh:'课程包含'
    },
    what_learn: {
      ar:'ماذا ستتعلم؟', en:'What You Will Learn', fr:'Ce que Vous Apprendrez',
      de:'Was Sie lernen werden', it:'Cosa Imparerai', zh:'你将学到什么'
    },
    requirements: {
      ar:'المتطلبات', en:'Requirements', fr:'Prérequis',
      de:'Voraussetzungen', it:'Requisiti', zh:'要求'
    },
    instructor: {
      ar:'المدرب', en:'Your Instructor', fr:'Votre Instructeur',
      de:'Ihr Dozent', it:'Il tuo Istruttore', zh:'您的讲师'
    },
    watch_video: {
      ar:'شاهد الدرس', en:'Watch Lesson', fr:'Voir la Leçon',
      de:'Lektion ansehen', it:'Guarda la Lezione', zh:'观看课程'
    },

    /* ── BLOG ── */
    blog_title: {
      ar:'مدونة الأكاديمية', en:'Academy Blog', fr:'Blog de l\'Académie',
      de:'Akademie-Blog', it:'Blog dell\'Accademia', zh:'学院博客'
    },
    blog_sub: {
      ar:'مقالات وأفكار من مدرسينا.', en:'Insights from our instructors.',
      fr:'Aperçus de nos instructeurs.', de:'Einblicke unserer Dozenten.',
      it:'Approfondimenti dai nostri istruttori.', zh:'来自讲师的见解。'
    },
    read_more: {
      ar:'اقرأ المقال', en:'Read Article', fr:'Lire l\'Article',
      de:'Artikel lesen', it:'Leggi l\'Articolo', zh:'阅读文章'
    },

    /* ── STATS ── */
    stats_students: {
      ar:'طالب نشط', en:'Active Students', fr:'Étudiants Actifs',
      de:'Aktive Studenten', it:'Studenti Attivi', zh:'活跃学员'
    },
    stats_courses: {
      ar:'كورس احترافي', en:'Professional Courses', fr:'Cours Professionnels',
      de:'Professionelle Kurse', it:'Corsi Professionali', zh:'专业课程'
    },
    stats_rating: {
      ar:'تقييم الطلاب', en:'Student Rating', fr:'Note des Étudiants',
      de:'Studentenbewertung', it:'Valutazione Studenti', zh:'学员评分'
    },
    stats_categories: {
      ar:'تخصص تعليمي', en:'Learning Categories', fr:'Catégories d\'Apprentissage',
      de:'Lernkategorien', it:'Categorie di Apprendimento', zh:'学习类别'
    },

    /* ── ABOUT ── */
    about_hero_title: {
      ar:'عن شهاب أكاديمي', en:'About Shehab Academy',
      fr:'À propos de Shehab Academy', de:'Über Shehab Academy',
      it:'Informazioni su Shehab Academy', zh:'关于Shehab学院'
    },
    about_hero_text: {
      ar:'نبني مستقبل التعليم الرقمي.', en:'Building the future of digital education.',
      fr:'Construire l\'avenir de l\'éducation numérique.',
      de:'Die Zukunft der digitalen Bildung gestalten.',
      it:'Costruire il futuro dell\'educazione digitale.', zh:'构建数字教育的未来。'
    },
    our_story: {
      ar:'قصتنا', en:'Our Story', fr:'Notre Histoire',
      de:'Unsere Geschichte', it:'La Nostra Storia', zh:'我们的故事'
    },
    our_mission: {
      ar:'مهمتنا', en:'Our Mission', fr:'Notre Mission',
      de:'Unsere Mission', it:'La Nostra Missione', zh:'我们的使命'
    },

    /* ── CONTACT ── */
    contact_title: {
      ar:'تواصل معنا', en:'Contact Us', fr:'Contactez-nous',
      de:'Kontaktieren Sie uns', it:'Contattaci', zh:'联系我们'
    },
    send_message: {
      ar:'إرسال الرسالة', en:'Send Message', fr:'Envoyer le message',
      de:'Nachricht senden', it:'Invia messaggio', zh:'发送消息'
    },

    /* ── PRICING ── */
    pricing_title: {
      ar:'اختر مسار تعلمك', en:'Choose Your Learning Path',
      fr:'Choisissez votre parcours', de:'Wählen Sie Ihren Lernpfad',
      it:'Scegli il tuo percorso', zh:'选择您的学习路径'
    },
    pricing_monthly: {
      ar:'شهري', en:'Monthly', fr:'Mensuel', de:'Monatlich', it:'Mensile', zh:'每月'
    },
    pricing_yearly: {
      ar:'سنوي', en:'Annual', fr:'Annuel', de:'Jährlich', it:'Annuale', zh:'每年'
    },

    /* ── DASHBOARD ── */
    dash_welcome: {
      ar:'صباح الخير', en:'Good morning', fr:'Bonjour',
      de:'Guten Morgen', it:'Buongiorno', zh:'早上好'
    },
    dash_enrolled: {
      ar:'الكورسات المسجلة', en:'Enrolled Courses', fr:'Cours inscrits',
      de:'Eingeschriebene Kurse', it:'Corsi iscritti', zh:'已报名课程'
    },
    dash_completed: {
      ar:'الكورسات المكتملة', en:'Completed Courses', fr:'Cours terminés',
      de:'Abgeschlossene Kurse', it:'Corsi completati', zh:'已完成课程'
    },
    dash_certs: {
      ar:'الشهادات', en:'Certificates Earned', fr:'Certificats obtenus',
      de:'Erworbene Zertifikate', it:'Certificati ottenuti', zh:'获得证书'
    },
    dash_hours: {
      ar:'ساعات التعلم', en:'Learning Hours', fr:'Heures d\'apprentissage',
      de:'Lernstunden', it:'Ore di apprendimento', zh:'学习时长'
    },
    dash_continue: {
      ar:'متابعة التعلم', en:'Continue Learning', fr:'Continuer à apprendre',
      de:'Weiter lernen', it:'Continua ad imparare', zh:'继续学习'
    },
    dash_upcoming: {
      ar:'الدروس القادمة', en:'Upcoming Lessons', fr:'Prochaines leçons',
      de:'Kommende Lektionen', it:'Lezioni imminenti', zh:'即将到来的课程'
    },

    /* ── CERTIFICATE ── */
    cert_presented: {
      ar:'هذه الشهادة تُمنح إلى', en:'This certificate is presented to',
      fr:'Ce certificat est remis à', de:'Dieses Zertifikat wird verliehen an',
      it:'Questo certificato è presentato a', zh:'此证书颁发给'
    },
    cert_completion: {
      ar:'لإتمام كورس', en:'for successful completion of',
      fr:'pour l\'achèvement réussi de', de:'für den erfolgreichen Abschluss von',
      it:'per il completamento con successo di', zh:'成功完成'
    },
    cert_download: {
      ar:'تحميل الشهادة', en:'Download Certificate', fr:'Télécharger le certificat',
      de:'Zertifikat herunterladen', it:'Scarica certificato', zh:'下载证书'
    },
    cert_verify: {
      ar:'تحقق من الشهادة', en:'Verify Certificate', fr:'Vérifier le certificat',
      de:'Zertifikat verifizieren', it:'Verifica certificato', zh:'验证证书'
    },

    /* ── TESTIMONIALS ── */
    testi_title: {
      ar:'نتائج حقيقية من طلاب حقيقيين', en:'Real Results From Real Students',
      fr:'Vrais résultats de vrais étudiants', de:'Echte Ergebnisse von echten Studenten',
      it:'Risultati reali da studenti reali', zh:'来自真实学员的真实成果'
    },

    /* ── DOCS ── */
    docs_title: {
      ar:'التوثيق', en:'Documentation', fr:'Documentation',
      de:'Dokumentation', it:'Documentazione', zh:'文档'
    },

    /* ── FOOTER ── */
    footer_tagline: {
      ar:'نبني مستقبل التعليم الرقمي — متعلم واحد في كل مرة.',
      en:'Building the future of digital education — one learner at a time.',
      fr:'Construire l\'avenir de l\'éducation numérique — un apprenant à la fois.',
      de:'Die Zukunft der digitalen Bildung — ein Lernender nach dem anderen.',
      it:'Costruire il futuro dell\'educazione digitale — un studente alla volta.',
      zh:'构建数字教育的未来——一次一位学员。'
    },
    footer_learn:    { ar:'تعلّم', en:'Learn', fr:'Apprendre', de:'Lernen', it:'Imparare', zh:'学习' },
    footer_platform: { ar:'المنصة', en:'Platform', fr:'Plateforme', de:'Plattform', it:'Piattaforma', zh:'平台' },
    footer_start:    { ar:'ابدأ الآن', en:'Get Started', fr:'Commencer', de:'Loslegen', it:'Inizia', zh:'开始' },
    footer_rights:   {
      ar:'جميع الحقوق محفوظة © 2025 شهاب أكاديمي.',
      en:'© 2025 Shehab Academy. All rights reserved.',
      fr:'© 2025 Shehab Academy. Tous droits réservés.',
      de:'© 2025 Shehab Academy. Alle Rechte vorbehalten.',
      it:'© 2025 Shehab Academy. Tutti i diritti riservati.',
      zh:'© 2025 Shehab Academy. 保留所有权利。'
    },
  };

  /* ─── State ─── */
  let _lang       = 'en';
  const STORAGE_KEY = 'sa_lang';

  /* ─── Get translated string ─── */
  function t(key) {
    const entry = TRANSLATIONS[key];
    if (!entry) return key;
    return entry[_lang] || entry['en'] || key;
  }

  /* ─── Detect language ─── */
  function _detect() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && LANGUAGES.find(l => l.code === saved)) return saved;
    const browser = (navigator.language || 'en').split('-')[0].toLowerCase();
    return LANGUAGES.find(l => l.code === browser) ? browser : 'en';
  }

  /* ─── Apply to DOM — instant, no API ─── */
  function applyDOM() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val && val !== key) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-nav]').forEach(el => {
      const key = el.getAttribute('data-i18n-nav');
      const val = t(key);
      if (val && val !== key) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      const val = t(key);
      if (val && val !== key) el.placeholder = val;
    });

    /* RTL/LTR */
    const langData = LANGUAGES.find(l => l.code === _lang);
    const dir = langData ? langData.dir : 'ltr';
    document.documentElement.setAttribute('lang', _lang);
    document.documentElement.setAttribute('dir', dir);

    /* Arabic font */
    if (_lang === 'ar') {
      if (!document.getElementById('arabic-font')) {
        const link  = document.createElement('link');
        link.id     = 'arabic-font';
        link.rel    = 'stylesheet';
        link.href   = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap';
        document.head.appendChild(link);
      }
      document.documentElement.style.setProperty('--font', "'Cairo', sans-serif");
    } else {
      document.documentElement.style.removeProperty('--font');
    }

    /* active button */
    document.querySelectorAll('.lang-option').forEach(o => {
      o.classList.toggle('active', o.dataset.lang === _lang);
    });
  }

  /* ─── Set language — instant ─── */
  function setLang(lang) {
    if (!LANGUAGES.find(l => l.code === lang)) return;
    _lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyDOM();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  /* ─── Build globe ─── */
  function _buildGlobe() {
    const el = document.getElementById('lang-switcher');
    if (!el) return;

    el.innerHTML =
      '<div class="lang-globe-wrapper">' +
        '<button class="lang-globe" id="lang-globe-btn" aria-label="Select Language" title="Select Language">🌍</button>' +
        '<div class="lang-dropdown" id="lang-dropdown">' +
          LANGUAGES.map(l =>
            '<button class="lang-option ' + (l.code === _lang ? 'active' : '') +
            '" data-lang="' + l.code + '" title="' + l.name + '">' +
            '<span class="lang-flag">' + l.flag + '</span>' +
            '<span class="lang-name">' + l.name + '</span>' +
            '<span class="lang-code">' + l.label + '</span>' +
            '</button>'
          ).join('') +
        '</div>' +
      '</div>';

    const btn = document.getElementById('lang-globe-btn');
    const dd  = document.getElementById('lang-dropdown');

    btn.addEventListener('click', e => {
      e.stopPropagation();
      dd.classList.toggle('open');
    });
    document.addEventListener('click', () => dd.classList.remove('open'));
    dd.querySelectorAll('.lang-option').forEach(opt => {
      opt.addEventListener('click', () => {
        dd.classList.remove('open');
        setLang(opt.dataset.lang);
      });
    });
  }

  /* ─── Init — synchronous, no API needed ─── */
  function init() {
    _lang = _detect();
    _buildGlobe();
    applyDOM();
    /* Return resolved promise to keep async compatibility in main.js */
    return Promise.resolve();
  }

  function getLang()   { return _lang; }

  return { init, t, setLang, getLang, applyDOM, LANGUAGES };

})();
