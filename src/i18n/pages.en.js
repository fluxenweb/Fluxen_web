/**
 * Copy for the inner pages (/services, /pricing, /faq, /about, /contact).
 * Mirrors pages.ru.js. Facts come only from what the site already states;
 * anything still to supply is marked [TO FILL: …], claims to check — [TO CONFIRM: …].
 */
const pages = {
  common: {
    home: 'Home',
    breadcrumbs: 'Breadcrumbs',
    services: 'Services',
    from: 'from',
    currency: 'UZS',
    price: 'Price',
    timeline: 'Timeline',
    format: 'Format',
    formatValue: 'Remote, worldwide',
    formatNote: 'The studio is based in Samarkand. You can order from Tashkent, any other city in Uzbekistan or abroad.',
    discuss: 'Discuss a project',
    telegram: 'Message us on Telegram',
    more: 'Learn more',
    related: 'See also',
  },

  services: {
    meta: {
      title: 'Services: Websites, Stores, Apps & CRM | FluxenWeb',
      description:
        'Custom corporate websites, online stores, mobile apps and CRM systems, built in Uzbekistan for clients worldwide. Prices from 4,990,000 UZS. Pick a service.',
    },
    kicker: 'Services',
    title: ['Website and', 'digital product', 'development'],
    lede: 'We take on the whole project: idea, design, development, launch and support after release. Pick what your business needs — or start with a conversation.',
    listTitle: 'What we build',
  },

  service: {
    forWhom: 'Who it’s for',
    includes: 'What’s included',
    examples: 'From our portfolio',
    questions: 'Questions about this service',
    links: {
      pricing: 'All prices and what drives them',
      faq: 'Frequently asked questions',
      services: 'Other services',
      portfolio: 'All work',
    },
    items: {
      corporate: {
        meta: {
          title: 'Business Website Development | FluxenWeb',
          description:
            'Website development for businesses in Samarkand, Tashkent, across Uzbekistan and abroad. Design, build and launch in 1–4 weeks. From 4,990,000 UZS.',
        },
        name: 'Corporate website',
        title: ['Business', 'website', 'development'],
        lede: 'We build corporate websites for companies in Uzbekistan and abroad: we plan the structure, design the pages, develop and launch. The site loads fast, works well on a phone and earns new clients’ trust.',
        forWhom: [
          'Companies that need a website of their own, not just a social media page',
          'Businesses whose old site is outdated, slow or not bringing in clients',
          'Teams entering a new market that want to look serious',
        ],
        includes: [
          'Site structure and content plan: which pages you need and what they cover',
          'Custom design and visual concept',
          'Responsive layout for phones, tablets and desktops',
          'CMS integration so you can change texts and photos yourself',
          'Performance optimisation and accessibility checks',
          'Launch and support: a month of free bug fixes and a 6-month warranty on serious bugs',
        ],
        timeline: '1–4 weeks',
        priceTitle: 'How much a business website costs',
        priceFactors: [
          ['Pages', 'More sections and languages mean more design and development.'],
          ['Features', 'A request form is simpler than a catalogue, online booking, a calculator or user accounts.'],
          ['Integrations', 'Connecting a CRM, messengers, payments and other services.'],
          ['Texts and photos', 'Ready materials speed things up. If they need preparing, we include that in the price.'],
        ],
        examples: [
          { id: 'lumaSite', text: 'A garment workshop’s website for wholesale buyers: model catalogue, wholesale terms, a look at production and batch requests.' },
          { id: 'ikrom', text: 'A grill house website in Uzbek and Russian: searchable menu, cart, table booking, the restaurant’s story and contacts.' },
        ],
        questions: [
          {
            q: 'How is a corporate website different from a landing page?',
            a: 'A landing page is a single page for a single offer, such as an ad campaign for one product. A corporate website covers the whole company: services, prices, work and contacts, with a page for each topic. That makes it easier to find through different searches. We build both.',
          },
          {
            q: 'What do you need to start?',
            a: 'A short brief: what the company does, who the site is for, your deadline and budget. We give you a price within one business day. Then we sign a contract, you make a 10–20% prepayment and pay the rest after delivery.',
          },
          {
            q: 'Can I update the site myself?',
            a: 'Yes. We connect a CMS, a content management system, so you can change texts and photos without a developer.',
          },
          {
            q: 'Do you do search promotion (SEO)?',
            a: 'Yes, at extra cost. Promotion is not part of the website price; we quote it separately.',
          },
          {
            q: 'I need a cart and online payments. Is this the right service?',
            a: 'To sell products, it’s better to start with an online store: a catalogue, cart, online payments and order management are already part of it.',
            link: { href: '/services/online-store', label: 'Online store development' },
          },
        ],
      },
      ecommerce: {
        meta: {
          title: 'Online Store Development | FluxenWeb',
          description:
            'Online stores for businesses in Samarkand, Tashkent and across Uzbekistan: catalogue, cart, payments through Click, Payme and Uzum. From 7,990,000 UZS.',
        },
        name: 'Online store',
        title: ['Online', 'store', 'development'],
        lede: 'We build complete online stores for businesses in Uzbekistan: a clear catalogue, cart, online payments through Click, Payme and Uzum, and simple order management.',
        forWhom: [
          'Shops that want to sell through a website, not only on social media',
          'Brands that want their own store, not just a spot on a marketplace',
          'Businesses that have outgrown an off-the-shelf store template',
        ],
        includes: [
          'Store and product page design',
          'Catalogue, cart and checkout',
          'Online payments: Click, Payme, Uzum, Rahmat and others on request',
          'Product and order management',
          'Checkout optimisation: fewer steps from cart to payment',
          'Launch and support: a month of free bug fixes and a 6-month warranty on serious bugs',
        ],
        timeline: '3–8 weeks',
        priceTitle: 'How much an online store costs',
        priceFactors: [
          ['Catalogue', 'How many categories, filters and product options: sizes, colours, bundles.'],
          ['Payment and delivery', 'How many payment systems to connect and how delivery is calculated.'],
          ['Integrations', 'Links to a CRM, stock, messengers and other systems.'],
          ['Design', 'How complex the product pages, motion and visual style are.'],
          ['Products', 'Whether photos and descriptions are ready or need to be prepared.'],
        ],
        examples: [
          { id: 'ikrom', text: 'A grill house website with online ordering: a menu with categories and search, a cart and table booking.' },
          { id: 'lumaSite', text: 'A garment workshop’s catalogue for wholesale buyers: models and batch requests straight from the site.' },
        ],
        questions: [
          {
            q: 'Which payment methods can you connect?',
            a: 'Click, Payme, Uzum, Rahmat and other systems on request. We connect payments to the site; your company signs the contract with the payment system, because the money for orders goes to you.',
          },
          {
            q: 'Which is better: my own online store or a marketplace?',
            a: 'A marketplace already has buyers, but it also has its own rules and fees, and competitors’ products sit next to yours. In your own store you decide how the catalogue looks and how checkout works. You can combine the two.',
          },
          {
            q: 'Can I add products and change prices myself?',
            a: 'Yes. Product and order management is part of the work: you add products, change prices and process orders yourself.',
          },
          {
            q: 'What should I prepare?',
            a: 'A product list with prices, photos, descriptions, and delivery and payment terms. You can start without all of it: structure and design can go in parallel.',
          },
        ],
      },
      mobile: {
        meta: {
          title: 'Mobile App Development for iOS & Android | FluxenWeb',
          description:
            'Custom mobile app development for iOS and Android: design, build and store release. From 12,999,000 UZS, ready in 4–10 weeks. Tell us about your app idea.',
        },
        name: 'Mobile app',
        title: ['Mobile app', 'development'],
        lede: 'We build custom mobile apps for businesses in Uzbekistan and abroad. We use React Native: one build for both iOS and Android, with well-thought-out features and UX.',
        forWhom: [
          'Services customers use often: ordering, booking, delivery, learning',
          'Businesses that want to live on the customer’s phone, not only in a browser',
          'Startups launching a new product',
        ],
        includes: [
          'Prototypes and user flows',
          'Interface design for iOS and Android',
          'App development',
          'Integration with your website, CRM or server',
          'Publishing to Google Play and the App Store (App Store at extra cost)',
          'Support after release: a month of free bug fixes and a 6-month warranty on serious bugs',
        ],
        timeline: '4–10 weeks',
        priceTitle: 'How much a mobile app costs',
        priceFactors: [
          ['Screens', 'How many screens and user flows need to be designed and built.'],
          ['Features', 'Phone number sign-in, payments, maps, chat and notifications add work.'],
          ['Server', 'Whether you already have a server and database or they need to be built.'],
          ['Integrations', 'Links to a website, CRM, payment and other systems.'],
        ],
        examples: [],
        questions: [
          {
            q: 'Will the app work on both iPhone and Android?',
            a: 'Yes. With React Native we write one codebase for iOS and Android, so you don’t have to order two separate apps.',
          },
          {
            q: 'Will you publish the app to the App Store and Google Play?',
            a: 'Yes. Publishing to Google Play is included; the App Store costs extra. We tell you the amount up front, together with the total price.',
          },
          {
            q: 'What should come first: a website or an app?',
            a: 'If clients are only just discovering you, start with a website: people find it in search and open it without installing anything. An app makes sense when people use your service regularly and want it on their phone.',
            link: { href: '/services/corporate-website', label: 'Business website development' },
          },
          {
            q: 'I only have an idea. Where do I start?',
            a: 'Tell us what the app should do and who it’s for. We start with a prototype: it shows how everything works, and the logic can still change before development.',
          },
        ],
      },
      crm: {
        meta: {
          title: 'Custom CRM Development | FluxenWeb',
          description:
            'Custom CRM development in Uzbekistan and worldwide: clients, orders, reports, links to your website and Telegram. From 20,000,000 UZS, ready in 3–10 weeks.',
        },
        name: 'CRM & automation',
        title: ['Custom CRM', 'development'],
        lede: 'We build CRM systems for businesses in Uzbekistan and abroad: clients, orders and reports in one place. We automate sales and routine tasks around how your company already works.',
        forWhom: [
          'Small and mid-sized businesses tracking clients and orders in spreadsheets and messengers',
          'Training centres, clinics, salons and car services where bookings and client history matter',
          'Shops and manufacturers that need to see orders and stock together',
          'Teams that off-the-shelf CRMs don’t fit',
        ],
        includes: [
          'Process review and system design',
          'CRM and admin panel interfaces',
          'Dashboards and reports: sales and workflows on one screen',
          'Automation of routine tasks',
          'Integrations on request: your website, server, Telegram',
          'Rollout and support: a month of free bug fixes and a 6-month warranty on serious bugs',
        ],
        timeline: '3–10 weeks',
        priceTitle: 'How much a custom CRM costs',
        priceFactors: [
          ['Sections', 'Only clients and orders, or stock, production and finance as well.'],
          ['Staff', 'How many roles there are and what each one sees: sales, management, warehouse.'],
          ['Automation', 'What the system does by itself: reminders, statuses, calculations.'],
          ['Integrations', 'Links to your website, Telegram and the software you already use.'],
        ],
        examples: [
          { id: 'lumaCrm', text: 'A garment workshop’s CRM: clients, orders, stock and production. It is connected to the workshop’s website, and data flows both ways.' },
        ],
        questions: [
          {
            q: 'What is a CRM in simple terms?',
            a: 'It’s software that keeps all your clients, orders and agreements in one place. You can see who got in touch, what stage an order is at and who is handling it. Nothing gets lost in chats and spreadsheets.',
          },
          {
            q: 'Off-the-shelf or custom CRM: which should I choose?',
            a: 'An off-the-shelf CRM such as amoCRM or Bitrix24 is quicker to launch and works if your sales process is standard. A custom one makes sense when you would have to reshape your work around a ready product, need your own sections such as production, or want a close link with your website.',
          },
          {
            q: 'Can the CRM be connected to a website and Telegram?',
            a: 'Yes, if you need it. For example, we can set it up so that a request from the website appears in the CRM right away and a team member gets a Telegram message. Mention it when we discuss the project and we’ll include it in the price.',
          },
          {
            q: 'Can you move our data from Excel into the CRM?',
            a: 'Yes, at extra cost. It depends on how many spreadsheets you have and how tidy they are, so we give you a price once we’ve seen the files.',
          },
          {
            q: 'How does the rollout work?',
            a: 'First we look at how you work now and show you a prototype. Then we build the system, connect your website and other services, and put it into use.',
          },
        ],
      },
    },
  },

  pricing: {
    meta: {
      title: 'How Much Does a Website Cost? Pricing | FluxenWeb',
      description:
        'Prices for websites, online stores, mobile apps and CRM systems, from 4,990,000 UZS. What drives the cost and how we estimate it within one business day.',
    },
    kicker: 'Pricing',
    title: ['How much does', 'a website', 'cost?'],
    lede: 'Here are starting prices for all our services. We work out the exact cost from your brief within one day — no commitment.',
    factorsTitle: 'What drives the price',
    factors: [
      ['Scope', 'How many pages, screens and user flows need to be designed and built.'],
      ['Features', 'A simple catalogue or accounts, payments, calculations and user roles.'],
      ['Integrations', 'Connecting payments, CRM, messengers and other services.'],
      ['Design', 'How rich the motion, interactivity and visual system are.'],
      ['Content', 'Whether texts and photos are ready or need to be prepared.'],
    ],
    howTitle: 'How we estimate',
    how: [
      ['01', 'You send a brief through the form or message us on Telegram.'],
      ['02', 'Within one business day we assess the scope and give you a price.'],
      ['03', 'We put scope, timeline and payment in a contract. A 10–20% prepayment covers kick-off, domain and server; the rest is paid after delivery.'],
    ],
  },

  faq: {
    meta: {
      title: 'Website Development FAQ | FluxenWeb',
      description:
        'Where to order a website, what development costs, how long it takes and what you need to start. Short answers from FluxenWeb to the questions clients ask most.',
    },
    kicker: 'Questions & answers',
    title: ['Frequently asked', 'questions'],
    lede: 'Short answers to what we get asked most. Can’t find yours? Just write to us.',
    items: [
      {
        q: 'Where can I order a website?',
        a: 'At FluxenWeb, an independent studio building websites, online stores, mobile apps and CRM systems. We take on the whole project, from idea and design to launch and support. Message us on Telegram or by email — we reply within one business day.',
        link: { href: '/services', label: 'All services' },
      },
      {
        q: 'How much does website development cost?',
        a: 'A corporate website starts at 4,990,000 UZS, an online store at 7,990,000 UZS, a mobile app at 12,999,000 UZS and a CRM at 20,000,000 UZS. The final price depends on scope and complexity. We’ll give you an exact figure from your brief within one day.',
        link: { href: '/pricing', label: 'Prices and what drives them' },
      },
      {
        q: 'How long does it take to build a website?',
        a: 'It depends on scope: a corporate website takes 1–4 weeks, an online store 3–8 weeks, a CRM 3–10 weeks and a mobile app 4–10 weeks. We give you an exact timeline after the brief and agree it before work starts.',
      },
      {
        q: 'How do I choose a web design studio?',
        a: 'Look at the studio’s work and ask who exactly will build your project, how the process works and what happens after launch. With us you talk directly to the people who design and build your project — no middlemen.',
        link: { href: '/portfolio', label: 'Our work' },
      },
      {
        q: 'What do you need from me to get started?',
        a: 'A short brief: what the project is, who it’s for, your deadline and budget. You can fill it in on the site or just message us on Telegram. Next comes a contract and a 10–20% prepayment for kick-off, domain and server; you pay the rest after delivery.',
        link: { href: '/contact', label: 'Fill in a brief' },
      },
      {
        q: 'Do you offer support after launch?',
        a: 'Yes. For the first month after launch we fix any bugs free of charge, and serious bugs are covered by a 6-month warranty.',
      },
      {
        q: 'Can I order only design or only development?',
        a: 'Yes. You can pick a single discipline, such as design or development, or the whole cycle. Every project is shaped around what it actually needs.',
        link: { href: '/services', label: 'Services' },
      },
      {
        q: 'How does a project work?',
        a: 'In four stages: discover, define, develop and refine. It’s one continuous conversation with no hand-offs between vendors, and you see a working prototype early on.',
        link: { href: '/about', label: 'About the studio' },
      },
      {
        q: 'Do you work with clients from other countries?',
        a: 'Yes. We work remotely with startups and companies worldwide.',
      },
      {
        q: 'Do you build mobile apps?',
        a: 'Yes. We build cross-platform iOS and Android apps with React Native, from 12,999,000 UZS. We also build CRM systems and business automation, from 20,000,000 UZS.',
        link: { href: '/services/mobile-app', label: 'Mobile apps' },
      },
    ],
  },

  portfolio: {
    meta: {
      title: 'Portfolio: Websites & CRM by FluxenWeb',
      description:
        'Work by FluxenWeb: a website for the IKROM SHASHLIK grill house, and a website plus CRM for the Luma Kids garment workshop. What we built, with live links.',
    },
    kicker: 'Work',
    title: ['Our', 'work'],
    lede: 'Projects we designed, built and launched for our clients.',
    client: 'Client',
    built: 'What we built',
    site: 'Website',
    items: {
      ikrom: {
        name: 'IKROM SHASHLIK',
        short: 'A grill house website: searchable menu, cart and table booking.',
        client: 'IKROM SHASHLIK, a grill house making shashlik since 1993 and open around the clock.',
        built: 'A website in Uzbek and Russian: a menu with categories and search, a cart for orders, table booking, the restaurant’s story and contacts.',
        alt: 'Hero of the IKROM SHASHLIK website',
      },
      lumaSite: {
        name: 'Luma Kids — website',
        short: 'A garment workshop’s site for wholesale buyers: model catalogue and batch requests.',
        client: 'Luma Kids, a garment workshop in Uzbekistan making knitwear for children aged 2–12 for shops, brands and wholesale partners.',
        built: 'A website for wholesale buyers: a model catalogue, batch requests straight from the site, wholesale terms and a look at production. The site is connected to the workshop’s CRM.',
        alt: 'Hero of the Luma Kids website: “Children’s clothing wholesale”',
      },
      lumaCrm: {
        name: 'Luma Kids — CRM',
        short: 'The same workshop’s internal system, connected to the website.',
        client: 'The same Luma Kids workshop.',
        built: 'The workshop’s internal CRM. It is connected to the website: data flows between the CRM and the site in both directions.',
        access: 'Private system for staff',
        alt: 'Luma Kids CRM dashboard: section menu (clients, orders, stock, production) and a server connection check',
      },
    },
  },

  about: {
    meta: {
      title: 'About FluxenWeb — Website Design & Development Studio',
      description:
        'FluxenWeb is an independent studio where strategy, design and development of websites and web products stay in one team. You talk to the people who build.',
    },
    kicker: 'About',
    title: ['About', 'FluxenWeb'],
    lede: 'FluxenWeb is a design-driven digital studio. We make websites and web products for companies that see their digital presence as part of the product, not an afterthought.',
    factsTitle: 'At a glance',
    facts: [
      ['Format', 'Remote, with startups and companies worldwide'],
      ['City', 'Samarkand, Uzbekistan'],
      ['Founded', '2026'],
      ['Team', '3 people'],
    ],
  },

  privacy: {
    meta: {
      title: 'Personal Data Processing — FluxenWeb',
      description:
        'How FluxenWeb handles the data you send through the request form: what we receive, why, where it is stored and how to delete it. Email: info@fluxenweb.org.',
    },
    kicker: 'Personal data',
    title: ['Personal data', 'processing'],
    lede: 'What happens to the data you leave in the request form on this site.',
    operator: {
      title: 'Who processes the data',
      who: 'Operator',
      whoValue: 'FluxenWeb studio, Samarkand, Uzbekistan',
      contact: 'Contact',
      contactNote: 'For any question about your data',
    },
    sections: [
      {
        id: 'data',
        title: 'What we receive',
        list: [
          'Your name and at least one contact — phone, Telegram or email — required so we can reply.',
          'Company, project type and budget — if you add them.',
          'The project description you write in the form.',
          'The address of the page the request was sent from, and what brought you to the site: another site or an ad label in the link.',
        ],
        note: 'The site sets no advertising or analytics cookies. Vercel Web Analytics counts visits anonymously: page, where you came from, country and city, device and browser. The site’s host (Vercel) keeps technical request data, such as IP address and time, in its service logs.',
      },
      {
        id: 'purpose',
        title: 'Why',
        list: [
          'To reply to your request.',
          'To discuss the project, estimate the cost and prepare a contract.',
        ],
        note: 'We don’t use this data for mailings and don’t pass it to third parties for advertising.',
      },
      {
        id: 'where',
        title: 'Where the request goes',
        facts: [
          ['Telegram', 'A message to the studio’s work chat'],
          ['Email', 'A copy to info@fluxenweb.org via the Resend service'],
          ['Hosting', 'Vercel — the form is sent through it'],
        ],
        note: 'These services may store data on servers outside Uzbekistan. Only the studio team can see requests.',
      },
      {
        id: 'keep',
        title: 'How long we keep it',
        note: 'As long as we need it for our conversation and the project. Ask us and we’ll delete it sooner.',
      },
    ],
    rights: {
      title: 'Your rights',
      list: [
        'Find out what data we hold about you.',
        'Ask us to correct or delete it.',
        'Withdraw your consent to processing.',
      ],
      before: 'To do so, write to ',
      after: '.',
    },
    updated: {
      title: 'Updated',
      text: '24 December 2026. If these rules change, we’ll update this page.',
    },
  },
  contact: {
    meta: {
      title: 'Contact FluxenWeb — Order a Website',
      description:
        'Message FluxenWeb on Telegram or email info@fluxenweb.org to order a website, store or app. We reply within a business day and estimate the cost in one day.',
    },
    kicker: 'Contact',
    title: ['Contact'],
    lede: 'Tell us about your project — we reply within one business day and estimate the cost within one day. No commitment.',
    channelsTitle: 'How to reach us',
    email: 'Email',
    emailAlt: 'Also: ',
    telegram: 'Telegram',
    phone: 'Phone',
    socials: 'Social',
    response: 'We reply within one business day',
  },
  notFound: {
    meta: {
      title: 'Page not found | FluxenWeb',
      description: 'There is no such page on the FluxenWeb site. Go to the home page, services, work or contact.',
    },
    kicker: 'Page not found',
    title: ['Page', 'not found'],
    lede: 'The address may have a typo, or the page has moved.',
    linksTitle: 'Where to go',
  },
};

export default pages;
