/**
 * Portfolio (/portfolio). Real client projects only; copy lives in
 * src/i18n/pages.*.js under portfolio.items[id]. `image` sits in public/portfolio
 * (1200x750 unless width/height say otherwise) together with an 800 px wide copy
 * named <image>-800.jpg for phones; a project without one shows text only.
 * The home page shows them all (components/Work.jsx), the first one largest.
 */
export const projects = [
  { id: 'ikrom', url: 'https://www.ikromshashlik.uz/', image: '/portfolio/ikrom.jpg' },
  { id: 'lumaSite', url: 'https://luma-kids.uz/', image: '/portfolio/luma-kids.jpg' },
  // Internal system: no public link; the API address on the screenshot is blurred.
  { id: 'lumaCrm', image: '/portfolio/luma-crm.jpg', width: 1200, height: 680 },
];
