/**
 * The product portfolio. The home page renders whatever is in this array —
 * to add a product (bugtrack, simpleauth, ...), append an entry here and drop
 * its logo into public/logos/.
 */
export type Product = {
  /** Stable slug, also used as the React key. */
  id: string
  name: string
  kinds: ('Open Source' | 'SaaS' | 'Chrome Extension')[]
  tagline: string
  description: string
  highlights: string[]
  /** Primary destination: product site for SaaS, GitHub repo for open source, or a page on this site ('/…'). */
  href: string
  linkLabel: string
  /** The product's actual brand mark, copied from its repo into public/logos/. */
  logo: string
  /** Tailwind hover-border class matching the logo's accent color. */
  hoverBorder: string
}

/** External destinations open in a new tab; pages on this site open in place. */
export function linkProps(href: string) {
  return href.startsWith('/') ? {} : { target: '_blank', rel: 'noopener' }
}

export const products: Product[] = [
  {
    id: 'kubeui',
    name: 'kubeui',
    kinds: ['Open Source'],
    tagline: 'Kubernetes monitoring without the ceremony',
    description:
      'A lightweight, local-first Kubernetes UI shipped as a single binary. Point it at your kubeconfig and get real-time visibility into every cluster — no agents, no install, no account.',
    highlights: [
      'Single binary, works off your existing kubeconfig',
      'Multi-cluster with live updates over WebSocket',
      '24+ resource types, YAML editing, log streaming',
    ],
    href: 'https://github.com/opengittr/kubeui',
    linkLabel: 'View on GitHub',
    logo: '/logos/kubeui.svg',
    hoverBorder: 'hover:border-blue-500/40',
  },
  {
    id: 'gostatic',
    name: 'gostatic',
    kinds: ['Open Source'],
    tagline: 'The static server that caches correctly',
    description:
      'A single-binary static file server for SPAs and prerendered sites, built on GoFr. Sensible cache headers by default, real SPA fallback, gzip, and runtime config injection — with Prometheus metrics and health checks built in. Self-host, or use it as a Docker base image.',
    highlights: [
      'Smart Cache-Control: immutable hashed assets, no-cache HTML',
      'Real SPA fallback + runtime config injection — build once, deploy anywhere',
      'gofr metrics & health built in — drops straight into Kubernetes',
    ],
    href: 'https://github.com/opengittr/gostatic',
    linkLabel: 'View on GitHub',
    logo: '/logos/gostatic.svg',
    hoverBorder: 'hover:border-teal-500/40',
  },
  {
    id: 'ogtr',
    name: 'ogtr',
    kinds: ['Open Source', 'SaaS'],
    tagline: 'The link smartener — shorten, target, measure',
    description:
      'A link shortener built for marketing teams: branded short links and QR codes with campaign analytics, device and city targeting, and mobile deep links. MIT open source at its core — use the hosted service at ogtr.in or self-host it free.',
    highlights: [
      'Custom domains, QR codes, UTM campaign analytics',
      'Device & city targeting with mobile app deep links',
      'MIT open source — self-host free, forever',
    ],
    href: 'https://ogtr.in',
    linkLabel: 'ogtr.in',
    logo: '/logos/ogtr.svg',
    hoverBorder: 'hover:border-indigo-500/40',
  },
  {
    id: 'issueboard',
    name: 'issueboard',
    kinds: ['SaaS'],
    tagline: 'Issue tracking for the whole team — not just the devs',
    description:
      'A minimal, fast tracker where support agents and product managers are first-class users. Viewers and reporters are free and unlimited; you only pay for editor seats.',
    highlights: [
      'Triage inbox with email, form, and chat intake',
      'GitHub integration: branch links, auto-close on merge',
      'Free unlimited viewers and reporters',
    ],
    href: 'https://issueboard.dev',
    linkLabel: 'issueboard.dev',
    logo: '/logos/issueboard.svg',
    hoverBorder: 'hover:border-orange-500/40',
  },
  {
    id: 'rhealth',
    name: 'rhealth',
    kinds: ['SaaS'],
    tagline: 'Know your systems are up — before your users tell you',
    description:
      'Uptime monitoring for websites, APIs, and services from 40+ global regions. HTTP, SSL expiry, keywords, heartbeats, and TCP ports — with alerts on every channel your team lives in.',
    highlights: [
      'Multi-region checks with response-time analytics',
      'Alerts via email, Slack, Teams, Discord, SMS, voice',
      'Branded public status pages',
    ],
    href: 'https://rhealth.dev',
    linkLabel: 'rhealth.dev',
    logo: '/logos/rhealth.svg',
    hoverBorder: 'hover:border-emerald-500/40',
  },
  {
    id: 'bugtrack',
    name: 'bugtrack',
    kinds: ['SaaS'],
    tagline: 'Catch production bugs and put them on your board',
    description:
      'Error capture that disappears into your existing workflow. The SDK captures, deduplicates, and enriches production errors — then files them as ready-to-triage issues on the board your team already uses.',
    highlights: [
      'Auto-captures exceptions, console errors, failed requests',
      'Smart grouping with occurrence and affected-user counts',
      'Files to GitHub, GitLab, Linear, or issueboard — two-way sync',
    ],
    href: 'https://bugtrack.dev',
    linkLabel: 'bugtrack.dev',
    logo: '/logos/bugtrack.svg',
    hoverBorder: 'hover:border-amber-500/40',
  },
  {
    id: 'analyser',
    name: 'analyser',
    kinds: ['SaaS'],
    tagline: 'Website speed, SEO and AI-search checks — then keep watching',
    description:
      'Scan any page for performance, technical SEO and AI-search readiness in one go, and see what to fix first. Then monitor it: scheduled scans with history, budgets and regression alerts, site crawls, and Search Console data alongside.',
    highlights: [
      'Lighthouse performance, ~30 SEO checks and GEO readiness in one scan',
      'Scheduled scans, budgets and alerts when a page regresses',
      'AI citation tracking across ChatGPT, Claude, Perplexity and Gemini',
    ],
    href: 'https://analyser.dev',
    linkLabel: 'analyser.dev',
    logo: '/logos/analyser.svg',
    hoverBorder: 'hover:border-sky-500/40',
  },
  {
    id: 'rtrace',
    name: 'rtrace',
    kinds: ['SaaS'],
    tagline: 'Hosted OpenTelemetry tracing — search any trace in seconds',
    description:
      'Point any OpenTelemetry SDK or Collector at rtrace with a per-service key and see every request end to end. Search by trace or span id, keep errors and slow traces with tail sampling, and force-store a single request with a header when you are debugging.',
    highlights: [
      'Standard OTLP over HTTP and gRPC — no proprietary agent',
      'Tail sampling keeps whole traces with errors or slow spans',
      'GoFr apps send traces with three config values, no code',
    ],
    href: 'https://rtrace.dev',
    linkLabel: 'rtrace.dev',
    logo: '/logos/rtrace.svg',
    hoverBorder: 'hover:border-violet-500/40',
  },
  {
    id: 'formatter',
    name: 'Formatter',
    kinds: ['Chrome Extension'],
    tagline: 'Raw JSON, Markdown, YAML and CSV, readable in your browser',
    description:
      'A free Chrome extension that turns raw JSON and YAML into a searchable, collapsible tree, renders Markdown the way GitHub does, and shows CSV as a sortable table. Your files never leave the browser.',
    highlights: [
      'Search JSON keys and values, even inside collapsed sections',
      'Click any value to copy its path, like $.data[0].email',
      'YAML anchors and merge keys resolved; CSV you can sort and filter',
    ],
    href: '/formatter',
    linkLabel: 'Learn more',
    logo: '/logos/formatter.svg',
    hoverBorder: 'hover:border-sky-500/40',
  },
]
