import type { Language } from './artworks'

export const languages: { id: Language; short: string; label: string }[] = [
  { id: 'en', short: 'EN', label: 'English' },
  { id: 'sk', short: 'SK', label: 'Slovenčina' },
  { id: 'ru', short: 'RU', label: 'Русский' },
]

export const translations = {
  en: {
    meta: {
      title: 'Rina Art — Original Acrylic Paintings by Marina Kaliukanova',
      description:
        'Explore original acrylic paintings by Marina Kaliukanova: portraits, animals, still lifes and atmospheric places. Available on Etsy and by commission.',
    },
    nav: {
      works: 'Works',
      collections: 'Collections',
      about: 'About',
      commission: 'Commission',
      contact: 'Contact',
      menu: 'Open menu',
      closeMenu: 'Close menu',
      skip: 'Skip to content',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Still have questions?',
      label: 'Contact links',
    },
    hero: {
      eyebrow: 'Marina Kaliukanova · Original acrylic paintings',
      titleLines: ['Everyday stories,', 'painted by hand.'],
      body: 'Original acrylic paintings inspired by people, nature and the quiet character of old towns.',
      primary: 'Explore works',
      secondary: 'Commission a painting',
      note: 'Original artworks · Purchase via Etsy',
      view: 'View painting',
    },
    intro: {
      statement:
        'A face, a place, a small moment. Each painting starts with something worth noticing.',
      label: 'Etsy shop statistics',
      works: 'original paintings',
      sales: 'Etsy sales',
      rating: 'Etsy rating · 53 reviews',
    },
    works: {
      eyebrow: 'The portfolio',
      title: 'Selected works',
      description:
        'Portraits, animals, still lifes and places — browse by collection or open a painting for details.',
      all: 'All selected',
      countOne: 'work',
      countFew: 'works',
      countMany: 'works',
      open: 'Open',
    },
    collections: {
      eyebrow: 'Browse by collection',
      title: 'Five ways into the gallery.',
      description:
        'Choose a theme to browse the complete catalog, one collection at a time.',
      explore: 'Explore collection',
      showing: 'Showing',
      of: 'of',
      loadMore: 'Show more',
      remaining: 'remaining',
    },
    about: {
      eyebrow: 'About the artist',
      title: 'From hobby to passion.',
      quote:
        'Drawing and making things by hand have always been part of Marina’s life.',
      paragraphs: [
        'Marina Kaliukanova creates original acrylic paintings inspired by nature, everyday stories and the atmosphere of old towns. A few years ago, she returned to art materials and a familiar hobby, which gradually grew into an ongoing artistic practice.',
        'Today, her work moves between expressive portraits, animals, food and architecture, held together by colour and a fondness for everyday character.',
      ],
      facts: ['On Etsy since 2023', 'Original acrylic paintings', 'Nature, people & old towns'],
    },
    reviews: {
      eyebrow: 'Collector notes',
      title: 'Kind words, lived with.',
      description: 'Feedback shared by buyers on Etsy.',
      paraphrase: 'Paraphrased from a review',
      items: [
        {
          quote: '“Beautiful little painting! Very happy with the purchase.”',
          name: 'Lany',
          date: '3 December 2026',
          paraphrase: false,
        },
        {
          quote:
            '“Quality painting. Fast delivery. Super extra gift. I highly recommend this talented artist.”',
          name: 'Lany',
          date: '11 November 2026',
          paraphrase: false,
        },
        {
          quote:
            'Nancy already has four paintings by Rina. She highlights the variety of subjects and the artist’s ability to capture the character of people, nature and places.',
          name: 'Nancy',
          date: '21 May 2026',
          paraphrase: true,
        },
      ],
    },
    commission: {
      eyebrow: 'Custom artwork',
      title: 'A painting, made for your story.',
      description:
        'Have a person, place or small moment in mind? Shape the first draft of a commission request here.',
      note:
        'No message is sent from this page. Copy the draft and send it to Marina using the email in the contact section.',
      form: {
        type: 'What would you like painted?',
        typePlaceholder: 'Choose a subject',
        types: ['Portrait', 'Nature or animal', 'Still life or food', 'Place or architecture', 'Something else'],
        size: 'Preferred size',
        sizePlaceholder: 'For example, 40 × 50 cm or “not sure yet”',
        idea: 'Your idea',
        ideaPlaceholder: 'Tell Marina about the subject, mood, colours or any details that matter to you.',
        timeline: 'Desired timing',
        timelinePlaceholder: 'For example, by September or “flexible”',
        name: 'Your name',
        namePlaceholder: 'How should Marina address you?',
        submit: 'Create request draft',
        required: 'Required',
        errors: {
          type: 'Choose a subject.',
          size: 'Add a preferred size or write “not sure yet”.',
          idea: 'Describe your idea in at least 20 characters.',
          timeline: 'Add a date or write “flexible”.',
          name: 'Add your name.',
        },
      },
      draft: {
        title: 'Your request draft',
        description: 'Review the text, copy it and send it to rinaart.contact@gmail.com.',
        copy: 'Copy request',
        copied: 'Copied',
        copyError: 'Could not copy automatically. Select the text and copy it manually.',
        greeting: 'Hello Marina,',
        intro: 'I would like to ask about a custom painting.',
        labels: {
          type: 'Subject',
          size: 'Preferred size',
          idea: 'Idea',
          timeline: 'Desired timing',
          name: 'Name',
        },
        closing: 'Please let me know what is possible and what the next steps would be.',
      },
    },
    modal: {
      close: 'Close artwork',
      previous: 'Previous artwork',
      next: 'Next artwork',
      original: 'Original acrylic painting',
      details: 'Size and details on Etsy',
      collection: 'Collection',
      dimensions: 'Dimensions',
      etsy: 'View on Etsy',
      etsyNote: 'Availability, pricing and shipping are managed on Etsy.',
    },
    footer: {
      tagline: 'Original acrylic paintings by Marina Kaliukanova.',
      etsy: 'Etsy shop',
      back: 'Back to top',
    },
  },
  sk: {
    meta: {
      title: 'Rina Art — Originálne akrylové obrazy Mariny Kaliukanovej',
      description:
        'Objavte originálne akrylové obrazy Mariny Kaliukanovej: portréty, zvieratá, zátišia a atmosféru starých miest. Obrazy na Etsy a na objednávku.',
    },
    nav: {
      works: 'Obrazy',
      collections: 'Kolekcie',
      about: 'O umelkyni',
      commission: 'Na objednávku',
      contact: 'Kontakt',
      menu: 'Otvoriť menu',
      closeMenu: 'Zavrieť menu',
      skip: 'Preskočiť na obsah',
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Máte ešte nejaké otázky?',
      label: 'Kontaktné odkazy',
    },
    hero: {
      eyebrow: 'Marina Kaliukanova · Originálne akrylové obrazy',
      titleLines: ['Každodenné príbehy,', 'maľované rukou.'],
      body: 'Originálne akrylové obrazy inšpirované ľuďmi, prírodou a tichou atmosférou starých miest.',
      primary: 'Preskúmať obrazy',
      secondary: 'Objednať obraz',
      note: 'Originálne diela · Nákup cez Etsy',
      view: 'Zobraziť obraz',
    },
    intro: {
      statement:
        'Tvár, miesto, malý okamih. Každý obraz začína niečím, čo stojí za povšimnutie.',
      label: 'Štatistika obchodu na Etsy',
      works: 'originálne maľby',
      sales: 'predajov na Etsy',
      rating: 'hodnotenie Etsy · 53 recenzií',
    },
    works: {
      eyebrow: 'Portfólio',
      title: 'Vybrané obrazy',
      description:
        'Portréty, zvieratá, zátišia a miesta — prechádzajte podľa kolekcie alebo otvorte obraz a pozrite si podrobnosti.',
      all: 'Všetky vybrané',
      countOne: 'obraz',
      countFew: 'obrazy',
      countMany: 'obrazov',
      open: 'Otvoriť',
    },
    collections: {
      eyebrow: 'Prechádzajte podľa kolekcie',
      title: 'Päť ciest do galérie.',
      description:
        'Vyberte tému a prechádzajte kompletný katalóg po jednotlivých kolekciách.',
      explore: 'Preskúmať kolekciu',
      showing: 'Zobrazené',
      of: 'z',
      loadMore: 'Zobraziť ďalšie',
      remaining: 'zostáva',
    },
    about: {
      eyebrow: 'O umelkyni',
      title: 'Od koníčka k vášni.',
      quote:
        'Kreslenie a tvorenie vlastnými rukami boli vždy súčasťou Marininho života.',
      paragraphs: [
        'Marina Kaliukanova tvorí originálne akrylové obrazy inšpirované prírodou, každodennými príbehmi a atmosférou starých miest. Pred niekoľkými rokmi sa vrátila k výtvarným potrebám a známemu koníčku, ktorý sa postupne zmenil na trvalú umeleckú tvorbu.',
        'Dnes sa jej tvorba pohybuje medzi expresívnymi portrétmi, zvieratami, jedlom a architektúrou. Spája ju farba a cit pre každodenné príbehy.',
      ],
      facts: ['Na Etsy od roku 2023', 'Originálne akrylové obrazy', 'Príroda, ľudia a staré mestá'],
    },
    reviews: {
      eyebrow: 'Ohlasy zberateľov',
      title: 'Milé slová, ktoré zostávajú.',
      description: 'Spätná väzba kupujúcich na Etsy.',
      paraphrase: 'Parafráza recenzie',
      items: [
        {
          quote: '„Krásny malý obraz! Nákup ma veľmi potešil.“',
          name: 'Lany',
          date: '3. decembra 2026',
          paraphrase: false,
        },
        {
          quote:
            '„Kvalitný obraz. Rýchle doručenie. Skvelý darček navyše. Túto talentovanú umelkyňu vrelo odporúčam.“',
          name: 'Lany',
          date: '11. novembra 2026',
          paraphrase: false,
        },
        {
          quote:
            'Nancy už má štyri obrazy od Riny. Oceňuje rozmanitosť tém aj schopnosť umelkyne vystihnúť charakter ľudí, prírody a miest.',
          name: 'Nancy',
          date: '21. mája 2026',
          paraphrase: true,
        },
      ],
    },
    commission: {
      eyebrow: 'Obraz na objednávku',
      title: 'Obraz pre váš príbeh.',
      description:
        'Máte v mysli človeka, miesto alebo malý okamih? Pripravte si tu prvý návrh dopytu na obraz.',
      note:
        'Táto stránka neodosiela žiadnu správu. Skopírujte návrh a pošlite ho Marine na e-mail v kontaktnej sekcii.',
      form: {
        type: 'Čo chcete nechať namaľovať?',
        typePlaceholder: 'Vyberte tému',
        types: ['Portrét', 'Príroda alebo zviera', 'Zátišie alebo jedlo', 'Miesto alebo architektúra', 'Niečo iné'],
        size: 'Preferovaný rozmer',
        sizePlaceholder: 'Napríklad 40 × 50 cm alebo „zatiaľ neviem“',
        idea: 'Vaša predstava',
        ideaPlaceholder: 'Opíšte Marine tému, atmosféru, farby alebo detaily, na ktorých vám záleží.',
        timeline: 'Požadovaný termín',
        timelinePlaceholder: 'Napríklad do septembra alebo „som flexibilný/á“',
        name: 'Vaše meno',
        namePlaceholder: 'Ako vás má Marina osloviť?',
        submit: 'Vytvoriť návrh dopytu',
        required: 'Povinné',
        errors: {
          type: 'Vyberte tému.',
          size: 'Uveďte preferovaný rozmer alebo napíšte „zatiaľ neviem“.',
          idea: 'Opíšte svoju predstavu aspoň v 20 znakoch.',
          timeline: 'Uveďte termín alebo napíšte „som flexibilný/á“.',
          name: 'Uveďte svoje meno.',
        },
      },
      draft: {
        title: 'Váš návrh dopytu',
        description: 'Skontrolujte text, skopírujte ho a pošlite na rinaart.contact@gmail.com.',
        copy: 'Kopírovať dopyt',
        copied: 'Skopírované',
        copyError: 'Automatické kopírovanie sa nepodarilo. Označte text a skopírujte ho ručne.',
        greeting: 'Dobrý deň, Marina,',
        intro: 'chcem sa opýtať na obraz na objednávku.',
        labels: {
          type: 'Téma',
          size: 'Preferovaný rozmer',
          idea: 'Predstava',
          timeline: 'Požadovaný termín',
          name: 'Meno',
        },
        closing: 'Dajte mi, prosím, vedieť, čo je možné a aké by boli ďalšie kroky.',
      },
    },
    modal: {
      close: 'Zavrieť obraz',
      previous: 'Predchádzajúci obraz',
      next: 'Nasledujúci obraz',
      original: 'Originálny akrylový obraz',
      details: 'Rozmer a podrobnosti na Etsy',
      collection: 'Kolekcia',
      dimensions: 'Rozmer',
      etsy: 'Zobraziť na Etsy',
      etsyNote: 'Dostupnosť, cenu a doručenie spravuje Etsy.',
    },
    footer: {
      tagline: 'Originálne akrylové obrazy Mariny Kaliukanovej.',
      etsy: 'Obchod na Etsy',
      back: 'Späť hore',
    },
  },
  ru: {
    meta: {
      title: 'Rina Art — оригинальные картины Марины Калюкановой',
      description:
        'Оригинальные картины акрилом Марины Калюкановой: портреты, животные, натюрморты и атмосфера старых городов. Работы на Etsy и под заказ.',
    },
    nav: {
      works: 'Работы',
      collections: 'Коллекции',
      about: 'О художнике',
      commission: 'Заказать картину',
      contact: 'Контакты',
      menu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      skip: 'Перейти к содержимому',
    },
    contact: {
      eyebrow: 'Контакты',
      title: 'Остались вопросы?',
      label: 'Контактные ссылки',
    },
    hero: {
      eyebrow: 'Марина Калюканова · Оригинальные картины акрилом',
      titleLines: ['Истории рядом,', 'написанные вручную.'],
      body: 'Оригинальные картины акрилом, вдохновлённые людьми, природой и тихим характером старых городов.',
      primary: 'Смотреть работы',
      secondary: 'Заказать картину',
      note: 'Оригинальные работы · Покупка на Etsy',
      view: 'Открыть картину',
    },
    intro: {
      statement:
        'Лицо, место, небольшой момент. Каждая картина начинается с того, что хочется заметить.',
      label: 'Статистика магазина на Etsy',
      works: 'оригинальные картины',
      sales: 'продаж на Etsy',
      rating: 'рейтинг Etsy · 53 отзыва',
    },
    works: {
      eyebrow: 'Портфолио',
      title: 'Избранные работы',
      description:
        'Портреты, животные, натюрморты и места — выберите коллекцию или откройте картину, чтобы узнать подробности.',
      all: 'Все избранные',
      countOne: 'работа',
      countFew: 'работы',
      countMany: 'работ',
      open: 'Открыть',
    },
    collections: {
      eyebrow: 'По коллекциям',
      title: 'Пять взглядов на галерею.',
      description:
        'Выберите тему и просматривайте полный каталог по одной коллекции.',
      explore: 'Смотреть коллекцию',
      showing: 'Показано',
      of: 'из',
      loadMore: 'Показать ещё',
      remaining: 'осталось',
    },
    about: {
      eyebrow: 'О художнике',
      title: 'От увлечения к призванию.',
      quote:
        'Рисование и работа руками всегда были частью жизни Марины.',
      paragraphs: [
        'Марина Калюканова создаёт оригинальные картины акрилом, вдохновляясь природой, повседневными историями и атмосферой старых городов. Несколько лет назад она вернулась к художественным материалам и знакомому увлечению, которое постепенно выросло в постоянную творческую практику.',
        'Сегодня в её работах соседствуют выразительные портреты, животные, еда и архитектура. Их объединяют цвет и внимание к характеру простых, живых сюжетов.',
      ],
      facts: ['На Etsy с 2023 года', 'Оригинальные картины акрилом', 'Природа, люди и старые города'],
    },
    reviews: {
      eyebrow: 'Отзывы коллекционеров',
      title: 'Тёплые слова, которые остаются.',
      description: 'Отзывы покупателей на Etsy.',
      paraphrase: 'Пересказ отзыва',
      items: [
        {
          quote: '«Прекрасная небольшая картина! Покупке очень рада».',
          name: 'Lany',
          date: '3 декабря 2026',
          paraphrase: false,
        },
        {
          quote:
            '«Качественная картина. Быстрая доставка. Отличный дополнительный подарок. Очень рекомендую эту талантливую художницу».',
          name: 'Lany',
          date: '11 ноября 2026',
          paraphrase: false,
        },
        {
          quote:
            'У Нэнси уже четыре работы Рины. Она отмечает разнообразие сюжетов и умение художницы передавать характер людей, природы и мест.',
          name: 'Nancy',
          date: '21 мая 2026',
          paraphrase: true,
        },
      ],
    },
    commission: {
      eyebrow: 'Картина на заказ',
      title: 'Картина для вашей истории.',
      description:
        'Хотите запечатлеть человека, место или небольшой момент? Подготовьте здесь первый черновик заявки.',
      note:
        'Эта страница ничего не отправляет. Скопируйте черновик и отправьте его Марине на email в разделе контактов.',
      form: {
        type: 'Что вы хотите заказать?',
        typePlaceholder: 'Выберите сюжет',
        types: ['Портрет', 'Природа или животное', 'Натюрморт или еда', 'Место или архитектура', 'Другой сюжет'],
        size: 'Желаемый размер',
        sizePlaceholder: 'Например, 40 × 50 см или «ещё не знаю»',
        idea: 'Ваша идея',
        ideaPlaceholder: 'Расскажите Марине о сюжете, настроении, цветах и деталях, которые для вас важны.',
        timeline: 'Желаемые сроки',
        timelinePlaceholder: 'Например, к сентябрю или «сроки гибкие»',
        name: 'Ваше имя',
        namePlaceholder: 'Как к вам обращаться?',
        submit: 'Собрать черновик заявки',
        required: 'Обязательно',
        errors: {
          type: 'Выберите сюжет.',
          size: 'Укажите размер или напишите «ещё не знаю».',
          idea: 'Опишите идею хотя бы в 20 символах.',
          timeline: 'Укажите срок или напишите «сроки гибкие».',
          name: 'Укажите своё имя.',
        },
      },
      draft: {
        title: 'Черновик вашей заявки',
        description: 'Проверьте и скопируйте текст, затем отправьте его на rinaart.contact@gmail.com.',
        copy: 'Скопировать заявку',
        copied: 'Скопировано',
        copyError: 'Не удалось скопировать автоматически. Выделите текст и скопируйте его вручную.',
        greeting: 'Здравствуйте, Марина!',
        intro: 'Я хочу узнать о возможности заказать картину.',
        labels: {
          type: 'Сюжет',
          size: 'Желаемый размер',
          idea: 'Идея',
          timeline: 'Желаемые сроки',
          name: 'Имя',
        },
        closing: 'Пожалуйста, напишите, что возможно и какие будут следующие шаги.',
      },
    },
    modal: {
      close: 'Закрыть картину',
      previous: 'Предыдущая работа',
      next: 'Следующая работа',
      original: 'Оригинальная картина акрилом',
      details: 'Размер и подробности на Etsy',
      collection: 'Коллекция',
      dimensions: 'Размер',
      etsy: 'Смотреть на Etsy',
      etsyNote: 'Наличие, цена и доставка указаны на Etsy.',
    },
    footer: {
      tagline: 'Оригинальные картины акрилом Марины Калюкановой.',
      etsy: 'Магазин на Etsy',
      back: 'Наверх',
    },
  },
}
