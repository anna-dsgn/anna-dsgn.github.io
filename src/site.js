// Все тексты и ссылки первой страницы. Меняй здесь, код трогать не нужно.
// Апостроф внутри текста ставь такой: ’
export const site = {
  title: 'Anna Kuzmina, product and visual designer',
  description: 'Product and visual designer in San Francisco.',

  // Имя стоит первым: при наведении на него появляется аватарка.
  name: 'Anna Kuzmina',
  role: 'is a creative technologist.',
  intro: 'One designer for the interface, the 3D and the code.',

  // Три карточки на первом экране
  cards: [
    { title: 'Interface', text: 'KLM concept', image: 'interface', at: '0 0', href: '#work' },
    { title: '3D', text: 'Cinema 4D', image: 'model', href: '#experiments' },
  ],
  code: {
    title: 'Code',
    text: 'This sky, live',
    href: '#tools',
    skies: [
      { label: 'Dawn', colors: ['#7787af', '#8ea2bf', '#cecdde', '#dad9e2'] },
      { label: 'Day', colors: ['#4f86c6', '#7eabdb', '#bcd5ec', '#dce8f3'] },
      { label: 'Dusk', colors: ['#3d4674', '#75699a', '#d3a3a5', '#ecd0c2'] },
    ],
  },

  menu: [
    { label: 'Work', href: '#work' },
    { label: 'About me', href: '#about' },
    { label: 'Resume', href: 'https://docs.google.com/document/d/1lcOKFo0PDwLjGtasAr1CClBFpIPAajvd/edit?usp=sharing' },
  ],

  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ana-kuzmina-ux/' },
    { label: 'GitHub', href: 'https://github.com/anna-dsgn' },
  ],
  email: { label: 'Email me', href: 'mailto:annakuzminadesign@gmail.com' },

  work: {
    title: 'Selected work',
    items: [
      {
        title: 'Design system',
        text: 'Interface and component library for an AR photo product, built from scratch.',
        image: 'design-system',
        href: 'https://ana-dsgn.framer.ai/design-system',
      },
      {
        title: 'Click',
        text: 'Managing utility bills in a payment app. 30% fewer late payments.',
        image: 'click',
        href: 'https://ana-dsgn.framer.ai/utility-management',
      },
      {
        title: 'KLM',
        text: 'Ticket purchase flow for an airline. A personal redesign concept.',
        image: 'klm',
        href: 'https://ana-dsgn.framer.ai/airline',
      },
    ],
  },

  experiments: {
    title: 'Visual experiments',
    subtitle: 'Cinema 4D, for work and for fun, 2023–2025',
    // shape: tall занимает два ряда, wide занимает половину ширины, big и то и другое
    items: [
      { title: 'Bank card', image: 'bank-card', shape: 'tall' },
      { title: 'Cat and yarn', image: 'cat' },
      { title: 'Success', image: 'success' },
      { title: 'Cocktail', image: 'glass' },
      { title: 'AppsFlyer identity', image: 'appsflyer', href: 'https://www.behance.net/gallery/232850131/Appsflyer-brand-identity-AI' },
      { title: 'Room', image: 'room', shape: 'big', href: 'https://www.behance.net/gallery/184521745/3D-isometric-room' },
      { title: 'The Netherlands', image: 'netherlands', shape: 'wide', href: 'https://www.behance.net/gallery/187515981/The-Netherlands-poster' },
      { title: 'Coins', image: 'coins', shape: 'wide' },
    ],
  },

  tools: {
    title: 'How I work',
    subtitle: 'From a first sketch to a live page',
    items: [
      { title: 'Design', text: 'Figma, Photoshop, Illustrator' },
      { title: 'Build', text: 'Claude Code, Webflow, Framer, HTML and CSS' },
      { title: 'Generate', text: 'Midjourney, Krea, Kling, Weave' },
      { title: 'Model', text: 'Cinema 4D' },
      { title: 'Animate', text: 'After Effects, Rive' },
    ],
    note: 'This site is built with Astro and Claude Code.',
    noteLink: { label: 'See the source', href: 'https://github.com/anna-dsgn/anna-dsgn.github.io' },
  },

  contact: {
    text: 'The quickest way to reach me is email.',
    link: { label: 'annakuzminadesign@gmail.com', href: 'mailto:annakuzminadesign@gmail.com' },
  },

  facts: [
    {
      title: 'Now',
      text: 'Visual and product designer at OpusClip, an AI video company.',
    },
    {
      title: 'Before',
      text: 'Seven years in marketing at Air France KLM, then product design for retail, banking and AR.',
    },
  ],
};
