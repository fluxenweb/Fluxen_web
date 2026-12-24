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
    links: {
      pricing: 'All prices and what drives them',
      faq: 'Frequently asked questions',
      services: 'Other services',
    },
    items: {
      corporate: {
        meta: {
          title: 'Corporate Website Development | FluxenWeb',
          description:
            'A corporate website from structure and design to development and launch: fast, polished and built to earn trust. From 4,990,000 UZS. Tell us about your project.',
        },
        name: 'Corporate website',
        title: ['Corporate', 'website', 'development'],
        lede: 'A fast, polished site that builds trust and brings in new clients.',
        forWhom: [
          'Companies that need a real website, not just a social media page',
          'Businesses whose old site is outdated, slow or not bringing in clients',
          'Teams entering a new market that want to look serious',
        ],
        includes: [
          'Sitemap and content plan',
          'Custom design and visual concept',
          'Responsive layout for phones, tablets and desktops',
          'CMS integration so you can update the site yourself',
          'Performance optimisation and accessibility checks',
          'Launch and support after release',
        ],
        timeline: '1–4 weeks',
      },
      ecommerce: {
        meta: {
          title: 'Online Store Development | FluxenWeb',
          description:
            'An online store with a clear catalogue, secure payments and simple order management. Design, development and launch. From 7,990,000 UZS. Let’s talk.',
        },
        name: 'Online store',
        title: ['Online', 'store', 'development'],
        lede: 'A clear catalogue, secure payments and simple order management.',
        forWhom: [
          'Shops that want to sell online, not only through social media',
          'Brands that want their own store instead of a marketplace',
          'Businesses that have outgrown an off-the-shelf store template',
        ],
        includes: [
          'Store and product page design',
          'Catalogue, cart and checkout',
          'Online payments: Click, Payme, Uzum, Rahmat and others on request',
          'Product and order management',
          'Checkout optimisation',
          'Launch and support after release',
        ],
        timeline: '3–8 weeks',
      },
      mobile: {
        meta: {
          title: 'Mobile App Development for iOS & Android | FluxenWeb',
          description:
            'Mobile apps for iOS and Android with well-thought-out features and UX, from first idea and design to store release. From 12,999,000 UZS. Tell us about your app.',
        },
        name: 'Mobile app',
        title: ['Mobile app', 'development'],
        lede: 'Cross-platform iOS and Android apps built with React Native: one codebase, well-thought-out features and UX.',
        forWhom: [
          'Services customers use every day',
          'Businesses that want to live on the customer’s phone, not only in a browser',
          'Startups launching a new product',
        ],
        includes: [
          'Prototypes and user flows',
          'Interface design for iOS and Android',
          'App development',
          'Integration with your website, CRM or server',
          'Publishing to Google Play and the App Store (App Store at extra cost)',
          'Support after release',
        ],
        timeline: '4–10 weeks',
      },
      crm: {
        meta: {
          title: 'Custom CRM Development & Automation | FluxenWeb',
          description:
            'CRM systems, admin panels and sales automation built around how your business works. Designed, developed and rolled out. From 20,000,000 UZS. Let’s talk.',
        },
        name: 'CRM & automation',
        title: ['Custom CRM', 'and business', 'automation'],
        lede: 'Sales, workflows and client communication automated around how your business works.',
        forWhom: [
          'Companies tracking clients and orders in spreadsheets and messengers',
          'Teams that off-the-shelf CRMs don’t fit',
          'Businesses that want sales and workflows on one screen',
        ],
        includes: [
          'Process review and system design',
          'CRM and admin panel interfaces',
          'Dashboards and data visualisation',
          'Automation of routine tasks',
          'Integrations with your website, server and Telegram',
          'Rollout and support after release',
        ],
        timeline: '3–10 weeks',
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
