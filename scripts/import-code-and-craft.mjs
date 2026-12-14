#!/usr/bin/env node
/**
 * Import Code & Craft Login + Navigation demos into Pattern Lab.
 * Source: https://github.com/code-and-craft-dev
 */
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const loginsDir = path.join(root, 'public', 'premium-logins')
const navsDir = path.join(root, 'public', 'craft-navs')

const logins = [
  {
    slug: '12-liquid-glass',
    repo: 'Login-Page-1',
    file: 'index.html',
    title: 'Craft Login · Liquid Glass',
    blurb: 'Code & Craft — frosted liquid glass dual-panel auth, staggered entrance, Linear-style inputs.',
    tags: ['login', 'glass', 'slide', 'code-and-craft'],
    stars: 4,
  },
  {
    slug: '13-coastal-teal',
    repo: 'Login-Page-2',
    file: 'index.html',
    title: 'Craft Login · Coastal Teal',
    blurb: 'Code & Craft — dual-theme coastal teal ↔ sky blue split portal with organic cloud waves.',
    tags: ['login', 'teal', 'waves', 'code-and-craft'],
    stars: 4,
  },
  {
    slug: '14-imperial-emerald',
    repo: 'Login-Page-3',
    file: 'index.html',
    title: 'Craft Login · Imperial Emerald',
    blurb: 'Code & Craft — alabaster / imperial emerald / champagne gold curtain auth portal.',
    tags: ['login', 'emerald', 'gold', 'code-and-craft'],
    stars: 5,
  },
  {
    slug: '15-midnight-archive',
    repo: 'Login-Page-4',
    file: 'index.html',
    title: 'Craft Login · Midnight Archive',
    blurb: 'Code & Craft — editorial wine/ivory archival auth with brass accents and literary serif.',
    tags: ['login', 'editorial', 'wine', 'code-and-craft'],
    stars: 5,
  },
  {
    slug: '16-matte-plum',
    repo: 'Login-Page-5',
    file: 'index.html',
    title: 'Craft Login · Matte Plum',
    blurb: 'Code & Craft — matte plum kinetic portal with GPU diagonal curtain sweep (580ms).',
    tags: ['login', 'plum', 'curtain', 'code-and-craft'],
    stars: 6,
  },
  {
    slug: '17-atelier-member',
    repo: 'Login-Page-6',
    file: 'atelier_member_entry.html',
    title: 'Craft Login · Atelier Member',
    blurb: 'Code & Craft — atelier member entry auth experience (Login-Page-6).',
    tags: ['login', 'atelier', 'code-and-craft'],
    stars: 5,
  },
  {
    slug: '18-afterglow',
    repo: 'Login-Page-8',
    file: 'index.html',
    title: 'Craft Login · The Afterglow',
    blurb: 'Code & Craft — editorial plum/amber afterglow auth with ambient lighting.',
    tags: ['login', 'plum', 'amber', 'code-and-craft'],
    stars: 3,
  },
  {
    slug: '19-monolith',
    repo: 'Login-Page-9',
    file: 'index.html',
    title: 'Craft Login · Monolith',
    blurb: 'Code & Craft — architectural three-column monolith sign-in with overhanging hero panel.',
    tags: ['login', 'architecture', 'monolith', 'code-and-craft'],
    stars: 3,
  },
  {
    slug: '20-shattered-neoglass',
    repo: 'Login-Page-10',
    file: 'index.html',
    title: 'Craft Login · Shattered Neoglass',
    blurb: 'Code & Craft — fractured-glass sculpture auth with pointer lighting and dual themes.',
    tags: ['login', 'glass', 'neoglass', 'code-and-craft'],
    stars: 1,
  },
]

const navs = [
  {
    slug: '02-spotlight',
    repo: 'Navigation-Bar-2',
    file: 'index.html',
    title: 'Craft Nav · Spotlight',
    blurb: 'Code & Craft — floating frosted navbar with conical spotlight glow and spring physics.',
    tags: ['navbar', 'spotlight', 'glass', 'code-and-craft'],
    stars: 4,
  },
  {
    slug: '03-nav',
    repo: 'Navigation-Bar-3',
    file: 'index.html',
    title: 'Craft Nav · Bar 3',
    blurb: 'Code & Craft Navigation-Bar-3 — production navbar micro-interaction demo.',
    tags: ['navbar', 'code-and-craft'],
    stars: 3,
  },
  {
    slug: '04-nav',
    repo: 'Navigation-Bar-4',
    file: 'index.html',
    title: 'Craft Nav · Bar 4',
    blurb: 'Code & Craft Navigation-Bar-4 — production navbar micro-interaction demo.',
    tags: ['navbar', 'code-and-craft'],
    stars: 3,
  },
  {
    slug: '05-nav',
    repo: 'Navigation-Bar-5',
    file: 'index.html',
    title: 'Craft Nav · Bar 5',
    blurb: 'Code & Craft Navigation-Bar-5 — production navbar micro-interaction demo.',
    tags: ['navbar', 'code-and-craft'],
    stars: 3,
  },
  {
    slug: '06-nav',
    repo: 'Navigation-Bar-6',
    file: 'index.html',
    title: 'Craft Nav · Bar 6',
    blurb: 'Code & Craft Navigation-Bar-6 — production navbar micro-interaction demo.',
    tags: ['navbar', 'code-and-craft'],
    stars: 3,
  },
  {
    slug: '07-nav',
    repo: 'Navigation-Bar-7',
    file: 'index.html',
    title: 'Craft Nav · Bar 7',
    blurb: 'Code & Craft Navigation-Bar-7 — production navbar micro-interaction demo.',
    tags: ['navbar', 'code-and-craft'],
    stars: 3,
  },
  {
    slug: '08-gooey',
    repo: 'Navigation-Bar-8',
    file: 'index.html',
    title: 'Craft Nav · GooeyNav',
    blurb: 'Code & Craft — WebGL2 liquid SDF gooey navbar with spring pill transitions and themes.',
    tags: ['navbar', 'gooey', 'webgl', 'code-and-craft'],
    stars: 2,
  },
]

async function download(repo, file) {
  const url = `https://raw.githubusercontent.com/code-and-craft-dev/${repo}/main/${file}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`)
  return await res.text()
}

function reactHint(title, source) {
  return `// ${title}
// Kaynak: ${source}
// React/Next uyarlama iskeleti — canlı demoyu iframe'de incele, stilleri kendi markana map et.
export function CraftDemo() {
  return null
}
`
}

async function enrichNavTitles() {
  for (const n of navs) {
    try {
      const md = await download(n.repo, 'README.md')
      const m = md.match(/^#\s+(.+)$/m)
      if (m) {
        const clean = m[1].replace(/[#💡✨]/gu, '').trim()
        if (clean && !n.slug.endsWith('-spotlight') && !n.slug.endsWith('-gooey')) {
          n.title = `Craft Nav · ${clean}`
        } else if (clean && n.slug.endsWith('-spotlight')) {
          n.title = `Craft Nav · ${clean}`
        } else if (clean && n.slug.endsWith('-gooey')) {
          n.title = `Craft Nav · ${clean}`
        }
        const firstPara = md
          .split('\n')
          .map((l) => l.trim())
          .find((l) => l && !l.startsWith('#') && !l.startsWith('!') && !l.startsWith('[') && !l.startsWith('-') && !l.startsWith('*'))
        if (firstPara && firstPara.length > 20) {
          n.blurb = `Code & Craft — ${firstPara.slice(0, 160)}`
        }
      }
    } catch {
      /* keep defaults */
    }
  }
}

async function main() {
  await enrichNavTitles()
  fs.mkdirSync(loginsDir, { recursive: true })
  fs.mkdirSync(navsDir, { recursive: true })

  const loginItems = []
  for (const d of logins) {
    const dir = path.join(loginsDir, d.slug)
    fs.mkdirSync(dir, { recursive: true })
    const html = await download(d.repo, d.file)
    fs.writeFileSync(path.join(dir, 'index.html'), html)
    const source = `https://github.com/code-and-craft-dev/${d.repo}`
    fs.writeFileSync(path.join(dir, 'react-adapt.tsx'), reactHint(d.title, source))
    loginItems.push({
      id: `premium-login-${d.slug}`,
      kind: 'local',
      group: 'premium-logins',
      groupLabel: 'Premium · Logins (React/Next)',
      groupOrder: 1.5,
      stack: 'react/next',
      category: 'Logins',
      title: d.title,
      blurb: d.blurb,
      preview: `/premium-logins/${d.slug}/index.html`,
      previewMode: 'iframe',
      liveUrl: `/premium-logins/${d.slug}/index.html`,
      source,
      stars: d.stars,
      tags: d.tags,
      files: {
        html: `/premium-logins/${d.slug}/index.html`,
        css: null,
        js: `/premium-logins/${d.slug}/react-adapt.tsx`,
        allCss: [],
        allJs: [`/premium-logins/${d.slug}/react-adapt.tsx`],
      },
    })
    console.log('login', d.slug, html.length, 'bytes')
  }

  const navItems = []
  for (const d of navs) {
    const dir = path.join(navsDir, d.slug)
    fs.mkdirSync(dir, { recursive: true })
    const html = await download(d.repo, d.file)
    fs.writeFileSync(path.join(dir, 'index.html'), html)
    const source = `https://github.com/code-and-craft-dev/${d.repo}`
    fs.writeFileSync(path.join(dir, 'react-adapt.tsx'), reactHint(d.title, source))
    navItems.push({
      id: `craft-nav-${d.slug}`,
      kind: 'local',
      group: 'craft-navs',
      groupLabel: 'Code & Craft · Navbars',
      groupOrder: 1.6,
      stack: 'html/css/js',
      category: 'navbars',
      title: d.title,
      blurb: d.blurb,
      preview: `/craft-navs/${d.slug}/index.html`,
      previewMode: 'iframe',
      liveUrl: `/craft-navs/${d.slug}/index.html`,
      source,
      stars: d.stars,
      tags: d.tags,
      files: {
        html: `/craft-navs/${d.slug}/index.html`,
        css: null,
        js: `/craft-navs/${d.slug}/react-adapt.tsx`,
        allCss: [],
        allJs: [`/craft-navs/${d.slug}/react-adapt.tsx`],
      },
    })
    console.log('nav', d.slug, html.length, 'bytes')
  }

  const catalogPath = path.join(root, 'public', 'catalog.json')
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
  const dropIds = new Set([...loginItems, ...navItems].map((i) => i.id))
  // also drop any previous craft-nav / craft login duplicates by prefix
  catalog.items = catalog.items.filter(
    (i) =>
      !dropIds.has(i.id) &&
      !String(i.id).startsWith('craft-nav-') &&
      !String(i.id).match(/^premium-login-(12|13|14|15|16|17|18|19|20)-/),
  )
  catalog.items.push(...loginItems, ...navItems)
  catalog.meta = {
    ...(catalog.meta || {}),
    premiumLogins: catalog.items.filter((i) => String(i.id).startsWith('premium-login-')).length,
    craftNavs: navItems.length,
    craftNavsPath: '/craft-navs/',
  }
  fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n')

  const manifestPath = path.join(root, 'public', 'manifest.json')
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  if (!manifest.groups.some((g) => g.id === 'craft-navs')) {
    manifest.groups.push({
      id: 'craft-navs',
      label: 'Code & Craft · Navbars',
      order: 1.6,
    })
    manifest.groups.sort((a, b) => a.order - b.order)
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
  }

  console.log('Done. Logins:', loginItems.length, 'Navs:', navItems.length, 'Catalog:', catalog.items.length)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
