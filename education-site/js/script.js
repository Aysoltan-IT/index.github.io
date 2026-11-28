/* ==========================================================
   Образовательный сайт частного преподавателя
   Vanilla JS: переводы RU/TM, тема, меню, форма, анимации
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Настройки (легко менять) ---------- */
  var CONFIG = {
    whatsappNumber: '99362259553',          // номер для WhatsApp (без «+»)
    defaultLang: 'ru',
    // Когда появится фото преподавателя, положите файл в assets/images/
    // и укажите путь, например: 'assets/images/teacher.jpg'
    teacherPhoto: 'assets/images/teacher.jpg'
  };

  /* ---------- Переводы ---------- */
  var translations = {
    ru: {
      'meta.title': 'Частный преподаватель: математика 1–6 классы и компьютерная грамотность',
      'meta.description': 'Индивидуальные занятия: математика для школьников 1–6 классов и компьютерная грамотность с нуля. Записаться можно по телефону, в WhatsApp или по email.',
      'a11y.skip': 'Перейти к содержимому',
      'brand': 'Учимся легко',
      'nav.home': 'Главная',
      'nav.about': 'О преподавателе',
      'nav.courses': 'Направления обучения',
      'nav.why': 'Преимущества',
      'nav.contacts': 'Контакты',
      'nav.enroll': 'Записаться на занятия',
      'nav.menu': 'Открыть меню',
      'nav.close': 'Закрыть меню',
      'nav.label': 'Главное меню',
      'footer.nav': 'Меню в подвале',
      'theme.toggle': 'Переключить тему',
      'lang.label': 'Язык сайта',

      'hero.badge': 'Индивидуальный подход',
      'hero.title': 'Учиться легко, интересно и увлекательно!',
      'hero.subtitle': 'Математика для школьников 1–6 классов и компьютерная грамотность для начинающих.',
      'hero.cta1': 'Записаться на занятия',
      'hero.cta2': 'Посмотреть направления',
      'hero.chip1': 'Математика 1–6 классы',
      'hero.chip2': 'Компьютер с нуля',
      'hero.chip3': 'Простым языком',
      'hero.art': 'Иллюстрация: ноутбук, книги, карандаш и математические знаки',

      'about.eyebrow': 'Знакомство',
      'about.title': 'О преподавателе',
      'about.text': 'Здравствуйте! Я преподаватель, который помогает детям легко понимать математику, развивать логическое мышление и уверенно пользоваться современными компьютерами. Моя цель — сделать обучение интересным, понятным и эффективным для каждого ученика.',
      'about.p1': 'Математика 1–6 классов',
      'about.p2': 'Компьютерная грамотность',
      'about.p3': 'Индивидуальный подход к каждому ученику',
      'about.photo': 'Место для фото преподавателя',
      'about.photoAlt': 'Фото преподавателя',

      'courses.eyebrow': 'Чему я учу',
      'courses.title': 'Направления обучения',
      'courses.subtitle': 'Выберите подходящее направление — занятия подбираются под уровень и цели ученика.',
      'math.title': 'Математика',
      'math.tag': 'Для учеников 1–6 классов',
      'math.i1': 'Арифметика',
      'math.i2': 'Таблица умножения',
      'math.i3': 'Деление и умножение',
      'math.i4': 'Дроби',
      'math.i5': 'Геометрия',
      'math.i6': 'Решение задач',
      'math.i7': 'Подготовка к школьным проверочным работам',
      'math.cta': 'Записаться на математику',
      'comp.title': 'Компьютерная грамотность',
      'comp.tag': 'Для начинающих',
      'comp.i1': 'Основы работы с компьютером',
      'comp.i2': 'Windows',
      'comp.i3': 'Microsoft Word',
      'comp.i4': 'Microsoft Excel',
      'comp.i5': 'Microsoft PowerPoint',
      'comp.i6': 'Интернет и безопасность',
      'comp.i7': 'Практические компьютерные навыки',
      'comp.cta': 'Записаться на компьютер',

      'game.eyebrow': 'Попробуйте сами',
      'game.title': 'Математическая разминка',
      'game.text': 'Решите пример — это быстро и весело!',
      'game.streak': 'Верных ответов подряд:',
      'game.ph': 'Ваш ответ',
      'game.check': 'Проверить',
      'game.next': 'Другой пример',
      'game.ok': 'Верно! Отличная работа!',
      'game.bad': 'Почти! Попробуйте ещё раз.',
      'game.empty': 'Введите ответ',

      'why.eyebrow': 'Преимущества',
      'why.title': 'Почему выбирают мои занятия?',
      'why.subtitle': 'Всё для того, чтобы учиться было спокойно и интересно.',
      'why.c1.t': 'Простое и понятное объяснение',
      'why.c1.d': 'Сложные темы раскладываются на небольшие понятные шаги.',
      'why.c2.t': 'Индивидуальный подход',
      'why.c2.d': 'Темп и задания подбираются под конкретного ученика.',
      'why.c3.t': 'Практические задания',
      'why.c3.d': 'Каждая тема закрепляется примерами и упражнениями.',
      'why.c4.t': 'Дружелюбная атмосфера',
      'why.c4.d': 'Можно задавать вопросы и ошибаться — так и учатся.',
      'why.c5.t': 'От простого к сложному',
      'why.c5.d': 'Обучение идёт постепенно, без спешки и перегрузки.',
      'why.c6.t': 'Самостоятельность и уверенность',
      'why.c6.d': 'Ученик учится думать сам и не бояться новых задач.',

      'steps.eyebrow': '4 простых шага',
      'steps.title': 'Как проходят занятия?',
      'steps.s1.t': 'Знакомство с учеником',
      'steps.s1.d': 'Обсуждаем цели, интересы и пожелания.',
      'steps.s2.t': 'Определение уровня знаний',
      'steps.s2.d': 'Выясняем, что уже получается, а над чем стоит поработать.',
      'steps.s3.t': 'Индивидуальная программа обучения',
      'steps.s3.d': 'Составляем план занятий под конкретного ученика.',
      'steps.s4.t': 'Практика и постепенное развитие',
      'steps.s4.d': 'Закрепляем знания на практике и двигаемся шаг за шагом.',

      'enroll.eyebrow': 'Первый шаг',
      'enroll.title': 'Записаться на занятия',
      'enroll.text': 'Заполните форму — откроется WhatsApp с готовым сообщением. Преподаватель ответит и согласует детали.',
      'enroll.note': 'Данные не отправляются на сервер: сообщение создаётся прямо в вашем браузере и открывается в WhatsApp.',
      'form.name': 'Имя родителя или ученика',
      'form.name.ph': 'Например, Айгуль',
      'form.phone': 'Номер телефона',
      'form.direction': 'Направление',
      'form.direction.ph': 'Выберите направление',
      'form.math': 'Математика',
      'form.comp': 'Компьютерная грамотность',
      'form.grade': 'Класс ученика',
      'form.grade.ph': 'Выберите класс',
      'form.grade.1': '1 класс',
      'form.grade.2': '2 класс',
      'form.grade.3': '3 класс',
      'form.grade.4': '4 класс',
      'form.grade.5': '5 класс',
      'form.grade.6': '6 класс',
      'form.grade.na': 'Не применимо',
      'form.message': 'Сообщение',
      'form.message.ph': 'Расскажите, чему хотите научиться и когда удобно заниматься',
      'form.submit': 'Отправить заявку',
      'err.name': 'Введите имя (не менее 2 букв).',
      'err.phone': 'Введите корректный номер телефона, например +99362259553.',
      'err.direction': 'Выберите направление.',
      'err.grade': 'Выберите класс или «Не применимо».',
      'err.message': 'Сообщение слишком длинное (до 500 символов).',
      'toast.ok': 'Заявка подготовлена! Открываем WhatsApp…',
      'toast.fix': 'Проверьте, пожалуйста, выделенные поля.',
      'wa.intro': 'Здравствуйте! Хочу записаться на занятия.',
      'wa.name': 'Имя',
      'wa.phone': 'Телефон',
      'wa.direction': 'Направление',
      'wa.grade': 'Класс',
      'wa.message': 'Сообщение',

      'contacts.eyebrow': 'Давайте общаться',
      'contacts.title': 'Контакты',
      'contacts.text': 'Позвоните или напишите — отвечу на вопросы и подберу удобное время.',
      'contacts.phone': 'Телефон',
      'contacts.email': 'Email',
      'contacts.call': 'Позвонить',
      'contacts.wa': 'Написать в WhatsApp',
      'contacts.mail': 'Написать на Email',

      'footer.text': 'Математика для школьников 1–6 классов и компьютерная грамотность для начинающих.',
      'footer.rights': 'Все права защищены.',
      'top': 'Наверх',
      'fab.wa': 'Написать в WhatsApp'
    },

    tm: {
      'meta.title': 'Hususy mugallym: 1–6-njy synp matematikasy we kompýuter sowatlylygy',
      'meta.description': 'Aýratyn sapaklar: 1–6-njy synp okuwçylary üçin matematika we noldan kompýuter sowatlylygy. Telefon, WhatsApp ýa-da e-poçta arkaly ýazylyp bilersiňiz.',
      'a11y.skip': 'Mazmuna geçmek',
      'brand': 'Aňsat öwrenýäris',
      'nav.home': 'Baş sahypa',
      'nav.about': 'Mugallym barada',
      'nav.courses': 'Okuw ugurlary',
      'nav.why': 'Artykmaçlyklar',
      'nav.contacts': 'Habarlaşmak',
      'nav.enroll': 'Sapaga ýazylmak',
      'nav.menu': 'Menýuny açmak',
      'nav.close': 'Menýuny ýapmak',
      'nav.label': 'Esasy menýu',
      'footer.nav': 'Aşaky menýu',
      'theme.toggle': 'Temany çalyşmak',
      'lang.label': 'Sahypanyň dili',

      'hero.badge': 'Her okuwça aýratyn çemeleşme',
      'hero.title': 'Öwrenmek aňsat, gyzykly we höweslendiriji!',
      'hero.subtitle': '1–6-njy synp okuwçylary üçin matematika we başlaýanlar üçin kompýuter sowatlylygy.',
      'hero.cta1': 'Sapaga ýazylmak',
      'hero.cta2': 'Okuw ugurlaryna seretmek',
      'hero.chip1': 'Matematika, 1–6-njy synp',
      'hero.chip2': 'Kompýuter noldan',
      'hero.chip3': 'Ýönekeý dilde',
      'hero.art': 'Surat: noutbuk, kitaplar, galam we matematiki belgiler',

      'about.eyebrow': 'Tanyşalyň',
      'about.title': 'Mugallym barada',
      'about.text': 'Salam! Men çagalara matematikany aňsat düşünmäge, logiki pikirlenmäni ösdürmäge we häzirki zaman kompýuterlerini ynamly ulanmaga kömek edýän mugallym. Meniň maksadym — her bir okuwça okuwy gyzykly, düşnükli we netijeli etmek.',
      'about.p1': '1–6-njy synp matematikasy',
      'about.p2': 'Kompýuter sowatlylygy',
      'about.p3': 'Her bir okuwça aýratyn çemeleşme',
      'about.photo': 'Mugallymyň suraty üçin ýer',
      'about.photoAlt': 'Mugallymyň suraty',

      'courses.eyebrow': 'Men nämä öwredýärin',
      'courses.title': 'Okuw ugurlary',
      'courses.subtitle': 'Özüňize laýyk ugry saýlaň — sapaklar okuwçynyň derejesine we maksadyna görä guralýar.',
      'math.title': 'Matematika',
      'math.tag': '1–6-njy synp okuwçylary üçin',
      'math.i1': 'Arifmetika',
      'math.i2': 'Köpeltmek tablisasy',
      'math.i3': 'Bölmek we köpeltmek',
      'math.i4': 'Droblar',
      'math.i5': 'Geometriýa',
      'math.i6': 'Meseleleri çözmek',
      'math.i7': 'Mekdepdäki barlag işlerine taýýarlyk',
      'math.cta': 'Matematika ýazylmak',
      'comp.title': 'Kompýuter sowatlylygy',
      'comp.tag': 'Başlaýanlar üçin',
      'comp.i1': 'Kompýuter bilen işlemegiň esaslary',
      'comp.i2': 'Windows',
      'comp.i3': 'Microsoft Word',
      'comp.i4': 'Microsoft Excel',
      'comp.i5': 'Microsoft PowerPoint',
      'comp.i6': 'Internet we howpsuzlyk',
      'comp.i7': 'Amaly kompýuter başarnyklary',
      'comp.cta': 'Kompýuter ýazylmak',

      'game.eyebrow': 'Özüňiz synap görüň',
      'game.title': 'Matematiki maşk',
      'game.text': 'Mysaly çözüň — bu çalt we gyzykly!',
      'game.streak': 'Yzly-yzyna dogry jogaplar:',
      'game.ph': 'Jogabyňyz',
      'game.check': 'Barlamak',
      'game.next': 'Başga mysal',
      'game.ok': 'Dogry! Ajaýyp iş!',
      'game.bad': 'Az-owlak galdy! Ýene bir gezek synanyşyň.',
      'game.empty': 'Jogaby giriziň',

      'why.eyebrow': 'Artykmaçlyklar',
      'why.title': 'Näme üçin meniň sapaklarymy saýlaýarlar?',
      'why.subtitle': 'Okuwyň rahat we gyzykly bolmagy üçin ähli zat edilýär.',
      'why.c1.t': 'Ýönekeý we düşnükli düşündiriş',
      'why.c1.d': 'Çylşyrymly temalar kiçi we düşnükli ädimlere bölünýär.',
      'why.c2.t': 'Aýratyn çemeleşme',
      'why.c2.d': 'Depgin we tabşyryklar anyk okuwça görä saýlanýar.',
      'why.c3.t': 'Amaly tabşyryklar',
      'why.c3.d': 'Her tema mysallar we maşklar arkaly berkidilýär.',
      'why.c4.t': 'Dostlukly gurşaw',
      'why.c4.d': 'Sorag bermek we ýalňyşmak bolýar — öwrenmek şeýle geçýär.',
      'why.c5.t': 'Ýönekeýden çylşyrymla',
      'why.c5.d': 'Okuw howlukmaýan we aşa ýüklemeýän görnüşde, kem-kemden geçýär.',
      'why.c6.t': 'Özbaşdaklyk we ynam',
      'why.c6.d': 'Okuwçy özbaşdak pikirlenmegi we täze meselelerden gorkmazlygy öwrenýär.',

      'steps.eyebrow': '4 ýönekeý ädim',
      'steps.title': 'Sapaklar nähili geçýär?',
      'steps.s1.t': 'Okuwçy bilen tanyşmak',
      'steps.s1.d': 'Maksatlary, gyzyklanmalary we arzuwlary ara alyp maslahatlaşýarys.',
      'steps.s2.t': 'Bilim derejesini kesgitlemek',
      'steps.s2.d': 'Nämäniň eýýäm gowy çykýandygyny, nämä üstünde işlemelidigini anyklaýarys.',
      'steps.s3.t': 'Aýratyn okuw programmasy',
      'steps.s3.d': 'Anyk okuwça laýyk sapak meýilnamasyny düzýäris.',
      'steps.s4.t': 'Amaly we kem-kemden ösüş',
      'steps.s4.d': 'Bilimi amalda berkidýäris we ädimme-ädim öňe barýarys.',

      'enroll.eyebrow': 'Ilkinji ädim',
      'enroll.title': 'Sapaga ýazylmak',
      'enroll.text': 'Formany dolduryň — taýýar habar bilen WhatsApp açylar. Mugallym jogap berer we jikme-jiklikleri ylalaşar.',
      'enroll.note': 'Maglumatlar serwere iberilmeýär: habar brauzeriňizde döredilýär we WhatsApp-da açylýar.',
      'form.name': 'Ata-enäniň ýa-da okuwçynyň ady',
      'form.name.ph': 'Meselem, Aýgül',
      'form.phone': 'Telefon belgisi',
      'form.direction': 'Ugur',
      'form.direction.ph': 'Ugry saýlaň',
      'form.math': 'Matematika',
      'form.comp': 'Kompýuter sowatlylygy',
      'form.grade': 'Okuwçynyň synpy',
      'form.grade.ph': 'Synpy saýlaň',
      'form.grade.1': '1-nji synp',
      'form.grade.2': '2-nji synp',
      'form.grade.3': '3-nji synp',
      'form.grade.4': '4-nji synp',
      'form.grade.5': '5-nji synp',
      'form.grade.6': '6-njy synp',
      'form.grade.na': 'Ulanylmaýar',
      'form.message': 'Habar',
      'form.message.ph': 'Nämäni öwrenmek isleýändigiňizi we haýsy wagtyň amatlydygyny ýazyň',
      'form.submit': 'Arza ibermek',
      'err.name': 'Adyňyzy giriziň (iň az 2 harp).',
      'err.phone': 'Dogry telefon belgisini giriziň, meselem +99362259553.',
      'err.direction': 'Ugry saýlaň.',
      'err.grade': 'Synpy ýa-da «Ulanylmaýar» saýlaň.',
      'err.message': 'Habar gaty uzyn (500 belgä çenli).',
      'toast.ok': 'Arza taýýarlandy! WhatsApp açylýar…',
      'toast.fix': 'Bellenen meýdanlary barlap görüň.',
      'wa.intro': 'Salam! Sapaga ýazylmak isleýärin.',
      'wa.name': 'Ady',
      'wa.phone': 'Telefon',
      'wa.direction': 'Ugur',
      'wa.grade': 'Synp',
      'wa.message': 'Habar',

      'contacts.eyebrow': 'Gepleşeliň',
      'contacts.title': 'Habarlaşmak',
      'contacts.text': 'Jaň ediň ýa-da ýazyň — soraglaryňyza jogap bererin we amatly wagty bilelikde saýlarys.',
      'contacts.phone': 'Telefon',
      'contacts.email': 'E-poçta',
      'contacts.call': 'Jaň etmek',
      'contacts.wa': 'WhatsApp-da ýazmak',
      'contacts.mail': 'E-poçta ýazmak',

      'footer.text': '1–6-njy synp okuwçylary üçin matematika we başlaýanlar üçin kompýuter sowatlylygy.',
      'footer.rights': 'Ähli hukuklar goralan.',
      'top': 'Ýokary',
      'fab.wa': 'WhatsApp-da ýazmak'
    }
  };

  /* ---------- Утилиты ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function storageGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function storageSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }

  var state = { lang: CONFIG.defaultLang, gameFeedback: null };

  function t(key) {
    var dict = translations[state.lang] || {};
    if (dict[key] !== undefined) return dict[key];
    var fallback = translations[CONFIG.defaultLang] || {};
    return fallback[key] !== undefined ? fallback[key] : key;
  }

  /* ---------- Язык ---------- */
  function applyLang(lang, persist) {
    if (!translations[lang]) lang = CONFIG.defaultLang;
    state.lang = lang;
    document.documentElement.lang = lang === 'tm' ? 'tk' : 'ru';

    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-placeholder]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });

    document.title = t('meta.title');
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('meta.description'));
    var ogTitle = $('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('hero.title'));
    var ogDesc = $('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('hero.subtitle'));

    $$('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    // Логотип и «главная» для скринридеров
    $$('.logo').forEach(function (el) { el.setAttribute('aria-label', t('nav.home')); });

    refreshBurgerLabel();
    refreshErrors();
    refreshGameFeedback();
    refreshTeacherAlt();

    if (persist) storageSet('lang', lang);
  }

  function initLang() {
    var saved = storageGet('lang');
    applyLang(saved && translations[saved] ? saved : CONFIG.defaultLang, false);
    $$('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { applyLang(btn.getAttribute('data-lang'), true); });
    });
  }

  /* ---------- Тема ---------- */
  function initTheme() {
    var btn = $('#themeToggle');
    var meta = $('meta[name="theme-color"]');
    function sync() {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (meta) meta.setAttribute('content', dark ? '#0f1432' : '#3b5bfd');
    }
    sync();
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      storageSet('theme', next);
      sync();
    });
  }

  /* ---------- Мобильное меню ---------- */
  var header = $('#siteHeader');
  var burger = $('#burger');

  function refreshBurgerLabel() {
    if (!burger || !header) return;
    var open = header.classList.contains('nav-open');
    burger.setAttribute('aria-label', open ? t('nav.close') : t('nav.menu'));
  }
  function setMenu(open) {
    if (!header || !burger) return;
    header.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    refreshBurgerLabel();
  }
  function initMenu() {
    if (!burger || !header) return;
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      setMenu(!header.classList.contains('nav-open'));
    });
    $$('#mainNav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('click', function (e) {
      if (header.classList.contains('nav-open') && !header.contains(e.target)) setMenu(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1320) setMenu(false); });
  }

  /* ---------- Шапка, «наверх», подсветка меню ---------- */
  function initScroll() {
    var toTop = $('#toTop');
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (toTop) toTop.classList.toggle('is-visible', y > 600);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    if ('IntersectionObserver' in window) {
      var links = {};
      $$('#mainNav .nav-link').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          Object.keys(links).forEach(function (id) { links[id].classList.remove('is-active'); });
          if (links[entry.target.id]) links[entry.target.id].classList.add('is-active');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
    }
  }

  /* ---------- Анимации при прокрутке ---------- */
  function initReveal() {
    var items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('is-visible');
        io.unobserve(el);
        // После появления снимаем класс, чтобы hover-эффекты работали без задержки
        setTimeout(function () { el.classList.remove('reveal', 'is-visible'); }, 1400);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Фоновые математические символы ---------- */
  function initSymbols() {
    var glyphs = ['+', '−', '×', '÷', '=', 'π', '%', '√', '½', '7', '3', '9', '∞', '²'];
    var colors = ['c1', 'c2', 'c3', 'c4'];
    $$('.symbols').forEach(function (box) {
      var count = parseInt(box.getAttribute('data-count'), 10) || 10;
      var frag = document.createDocumentFragment();
      for (var i = 0; i < count; i++) {
        var s = document.createElement('span');
        s.className = 'symbol ' + colors[i % colors.length];
        s.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        s.style.left = (Math.random() * 94).toFixed(1) + '%';
        s.style.top = (Math.random() * 90).toFixed(1) + '%';
        s.style.fontSize = (22 + Math.random() * 42).toFixed(0) + 'px';
        s.style.setProperty('--dur', (8 + Math.random() * 9).toFixed(1) + 's');
        s.style.setProperty('--delay', (-Math.random() * 10).toFixed(1) + 's');
        s.style.setProperty('--r', (Math.random() * 40 - 20).toFixed(0) + 'deg');
        frag.appendChild(s);
      }
      box.appendChild(frag);
    });
  }

  /* ---------- Уведомления ---------- */
  var toastTimer = null;
  function showToast(key, type) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = t(key);
    el.className = 'toast show ' + (type ? 'is-' + type : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 4000);
  }

  /* ---------- Форма записи ---------- */
  var form = $('#enrollForm');

  function fieldEl(name) { return form ? $('[data-field="' + name + '"]', form) : null; }

  function setError(name, key) {
    var wrap = fieldEl(name);
    if (!wrap) return;
    var err = $('.field-error', wrap);
    var control = $('input, select, textarea', wrap);
    if (key) {
      wrap.classList.add('has-error');
      err.setAttribute('data-key', key);
      err.textContent = t(key);
      if (control) control.setAttribute('aria-invalid', 'true');
    } else {
      wrap.classList.remove('has-error');
      err.removeAttribute('data-key');
      err.textContent = '';
      if (control) control.removeAttribute('aria-invalid');
    }
  }

  function refreshErrors() {
    if (!form) return;
    $$('.field-error[data-key]', form).forEach(function (err) { err.textContent = t(err.getAttribute('data-key')); });
  }

  function normalizePhone(value) { return value.replace(/[\s\-().]/g, ''); }

  var validators = {
    name: function (v) { return v.trim().length >= 2 ? null : 'err.name'; },
    phone: function (v) { return /^\+?\d{8,15}$/.test(normalizePhone(v)) ? null : 'err.phone'; },
    direction: function (v) { return v ? null : 'err.direction'; },
    grade: function (v) {
      if (!v) return 'err.grade';
      if (v === 'na' && form.elements.direction.value === 'math') return 'err.grade';
      return null;
    },
    message: function (v) { return v.length <= 500 ? null : 'err.message'; }
  };

  function validateField(name) {
    var key = validators[name](form.elements[name].value);
    setError(name, key);
    return !key;
  }

  function optionLabel(select) {
    var opt = select.options[select.selectedIndex];
    return opt ? opt.textContent.trim() : '';
  }

  function buildMessage() {
    var f = form.elements;
    var lines = [
      t('wa.intro'),
      '',
      t('wa.name') + ': ' + f.name.value.trim(),
      t('wa.phone') + ': ' + f.phone.value.trim(),
      t('wa.direction') + ': ' + optionLabel(f.direction),
      t('wa.grade') + ': ' + optionLabel(f.grade)
    ];
    var msg = f.message.value.trim();
    if (msg) lines.push(t('wa.message') + ': ' + msg);
    return lines.join('\n');
  }

  function openWhatsApp(text) {
    var url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
    var a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function initForm() {
    if (!form) return;
    var touched = {};

    Object.keys(validators).forEach(function (name) {
      var el = form.elements[name];
      el.addEventListener('blur', function () { touched[name] = true; validateField(name); });
      el.addEventListener('input', function () { if (touched[name]) validateField(name); });
      el.addEventListener('change', function () { if (touched[name]) validateField(name); });
    });

    // Для компьютерной грамотности класс часто не нужен — подставляем «Не применимо»
    form.elements.direction.addEventListener('change', function () {
      var dir = form.elements.direction.value;
      var grade = form.elements.grade;
      if (dir === 'computer' && !grade.value) grade.value = 'na';
      if (dir === 'math' && grade.value === 'na') grade.value = '';
      if (touched.grade) validateField('grade');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      Object.keys(validators).forEach(function (name) {
        touched[name] = true;
        if (!validateField(name) && !firstInvalid) firstInvalid = form.elements[name];
      });
      if (firstInvalid) {
        firstInvalid.focus();
        showToast('toast.fix', 'error');
        return;
      }
      showToast('toast.ok', 'ok');
      openWhatsApp(buildMessage());
    });

    // Кнопки на карточках направлений выбирают направление в форме
    $$('[data-direction]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var dir = btn.getAttribute('data-direction');
        form.elements.direction.value = dir;
        form.elements.direction.dispatchEvent(new Event('change'));
        if (touched.direction) validateField('direction');
      });
    });
  }

  /* ---------- Математическая разминка ---------- */
  var game = { answer: 0, streak: 0, timer: null };

  function rnd(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  function newProblem() {
    clearTimeout(game.timer);
    var kind = rnd(0, 3), a, b, text;
    if (kind === 0) { a = rnd(10, 60); b = rnd(5, 40); game.answer = a + b; text = a + ' + ' + b; }
    else if (kind === 1) { a = rnd(20, 99); b = rnd(5, a - 1); game.answer = a - b; text = a + ' − ' + b; }
    else if (kind === 2) { a = rnd(2, 9); b = rnd(2, 9); game.answer = a * b; text = a + ' × ' + b; }
    else { b = rnd(2, 9); var q = rnd(2, 9); a = b * q; game.answer = q; text = a + ' ÷ ' + b; }
    $('#gameQuestion').textContent = text + ' = ?';
    var input = $('#gameAnswer');
    input.value = '';
    state.gameFeedback = null;
    refreshGameFeedback();
  }

  function refreshGameFeedback() {
    var fb = $('#gameFeedback');
    if (!fb) return;
    var map = { ok: 'game.ok', bad: 'game.bad', empty: 'game.empty' };
    fb.textContent = state.gameFeedback ? t(map[state.gameFeedback]) : '';
    fb.className = 'game-feedback' + (state.gameFeedback === 'ok' ? ' ok' : state.gameFeedback ? ' bad' : '');
  }

  function animateBoard(cls) {
    var board = $('.chalkboard');
    board.classList.remove('pop', 'shake');
    void board.offsetWidth;
    board.classList.add(cls);
  }

  function initGame() {
    var gameForm = $('#gameForm');
    if (!gameForm) return;
    newProblem();
    gameForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = $('#gameAnswer').value.trim();
      if (raw === '') { state.gameFeedback = 'empty'; refreshGameFeedback(); return; }
      if (Number(raw) === game.answer) {
        game.streak += 1;
        state.gameFeedback = 'ok';
        animateBoard('pop');
        clearTimeout(game.timer);
        game.timer = setTimeout(newProblem, 1600);
      } else {
        game.streak = 0;
        state.gameFeedback = 'bad';
        animateBoard('shake');
      }
      $('#gameStreak').textContent = game.streak;
      refreshGameFeedback();
    });
    $('#gameNext').addEventListener('click', newProblem);
  }

  /* ---------- Фото преподавателя (по желанию) ---------- */
  function refreshTeacherAlt() {
    var img = $('#teacherPhoto img');
    if (img) img.setAttribute('alt', t('about.photoAlt'));
  }
  function initTeacherPhoto() {
    if (!CONFIG.teacherPhoto) return;
    var frame = $('#teacherPhoto .teacher-frame');
    if (!frame) return;
    var img = new Image();
    img.onload = function () {
      var ph = $('.teacher-placeholder', frame);
      if (ph) ph.remove();
      img.alt = t('about.photoAlt');
      frame.appendChild(img);
    };
    img.src = CONFIG.teacherPhoto;
  }

  /* ---------- Запуск ---------- */
  function init() {
    var year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
    initSymbols();
    initLang();
    initTheme();
    initMenu();
    initScroll();
    initForm();
    initGame();
    initTeacherPhoto();
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
