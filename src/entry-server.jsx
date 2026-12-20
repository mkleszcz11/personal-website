// Server entry used only at build time by scripts/prerender.js.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { config } from './data/config'
import { professional, education } from './data/experience'

const escapeAttr = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// <head> tags for search engines, link previews and AI tools, built only from site data.
function renderHead() {
  const url = config.siteUrl
  const image = new URL('/images/avatar.jpg', url).href
  const currentJob = professional.find((job) => /present/i.test(job.dates))
  const degrees = education.filter((entry) => /^(BEng|BSc|MEng|MSc|PhD)\b/.test(entry.title))

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: config.name,
    url,
    image,
    description: config.description,
    email: `mailto:${config.email}`,
    sameAs: [config.linkedin],
    ...(currentJob && {
      jobTitle: currentJob.title,
      worksFor: { '@type': 'Organization', name: currentJob.company },
    }),
    alumniOf: degrees.map((entry) => ({ '@type': 'CollegeOrUniversity', name: entry.company })),
  }

  const meta = [
    ['name', 'description', config.description],
    ['property', 'og:type', 'website'],
    ['property', 'og:site_name', config.name],
    ['property', 'og:title', config.name],
    ['property', 'og:description', config.description],
    ['property', 'og:url', url],
    ['property', 'og:image', image],
    ['property', 'og:image:alt', config.name],
    ['name', 'twitter:card', 'summary'],
    ['name', 'twitter:title', config.name],
    ['name', 'twitter:description', config.description],
    ['name', 'twitter:image', image],
    ['name', 'twitter:image:alt', config.name],
  ]

  return [
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
    ...meta.map(([key, name, content]) => `<meta ${key}="${name}" content="${escapeAttr(content)}" />`),
    `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

export function render() {
  return {
    html: renderToString(
      <StrictMode>
        <App />
      </StrictMode>,
    ),
    head: renderHead(),
  }
}
