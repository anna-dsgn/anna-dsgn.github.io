// Все тексты и ссылки первой страницы. Меняй здесь, код трогать не нужно.
// Апостроф внутри текста ставь такой: ’
export const site = {
  title: 'Anna Kuzmina, product and visual designer',
  description: 'Product and visual designer in San Francisco.',

  name: 'Anna Kuzmina',
  // Временная нейтральная строка, пока не придумали настоящий питч.
  role: 'Product and visual designer in San Francisco',

  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ana-kuzmina-ux/' },
    { label: 'GitHub', href: 'https://github.com/anna-dsgn' },
  ],
  email: { label: 'Email me', href: 'mailto:annakuzminadesign@gmail.com' },

  work: {
    title: 'Selected work',
    subtitle: 'Older projects, new ones are on their way',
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
      {
        title: 'Resourcia',
        text: 'Website for a B2B software company.',
        image: 'resourcia',
        href: 'https://ana-dsgn.framer.ai/recourcify',
      },
    ],
  },

  experiments: {
    title: 'Visual experiments',
    subtitle: 'For work and for the joy of it',
    // wide: true растягивает картинку на две колонки
    items: [
      { title: 'The Netherlands', year: 2023, image: 'netherlands', wide: true, href: 'https://www.behance.net/gallery/187515981/The-Netherlands-poster' },
      { title: 'Cat and yarn', year: 2025, image: 'cat' },
      { title: 'Success', image: 'success' },
      { title: 'Room', image: 'room', href: 'https://www.behance.net/gallery/184521745/3D-isometric-room' },
      { title: 'Cocktail', year: 2025, image: 'glass' },
      { title: 'Travel card', year: 2025, image: 'travel' },
      { title: 'Strange flowers', year: 2025, image: 'flowers' },
      { title: 'Coins', year: 2025, image: 'coins' },
      { title: 'AppsFlyer identity', year: 2025, image: 'appsflyer', href: 'https://www.behance.net/gallery/232850131/Appsflyer-brand-identity-AI' },
      { title: 'Hairy donut', year: 2024, image: 'donut' },
      { title: 'Bubbles', image: 'bubbles' },
    ],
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
    {
      title: 'Contact',
      text: 'The quickest way to reach me is email.',
      link: { label: 'annakuzminadesign@gmail.com', href: 'mailto:annakuzminadesign@gmail.com' },
    },
  ],
};
