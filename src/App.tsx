import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { en, ar } from './i18n'
import {
  ArrowRight,
  ArrowUp,
  ArrowsClockwise,
  Check,
  CheckCircle,
  CreditCard,
  Globe,
  List,
  ChartPieSlice,
  X,
} from '@phosphor-icons/react'

type Dict = typeof en
type Lang = 'en' | 'ar'
type Legal = 'privacy' | 'terms' | 'cookies' | null

const SLUG = '021-fintech-banking-app'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add('is-visible')
            io.disconnect()
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal min-w-0 ${className}`}>
      {children}
    </div>
  )
}

function Logo({ tone = 'ink' }: { tone?: 'ink' | 'light' }) {
  return (
    <span className="flex items-baseline gap-2">
      <span className={`font-display text-[21px] font-semibold tracking-[-0.02em] ${tone === 'light' ? 'text-ivory' : 'text-oxblood'}`}>
        Lumen
      </span>
      <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] rtl:tracking-normal ${tone === 'light' ? 'text-ivory/50' : 'text-mute'}`}>
        Bank
      </span>
    </span>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return (localStorage.getItem(`lang-${SLUG}`) as Lang) || 'en'
    } catch {
      return 'en'
    }
  })
  const t: Dict = (lang === 'ar' ? ar : en) as unknown as Dict
  const rtl = lang === 'ar'

  const [menuOpen, setMenuOpen] = useState(false)
  const [yearly, setYearly] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const [legal, setLegal] = useState<Legal>(null)
  const [cookie, setCookie] = useState<string | null>(() => {
    try {
      return localStorage.getItem(`cookie-${SLUG}`)
    } catch {
      return null
    }
  })

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    document.title = t.meta.title
    try {
      localStorage.setItem(`lang-${SLUG}`, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang, rtl, t.meta.title])

  const navLinks = [
    { href: '#features', label: t.nav.features },
    { href: '#how', label: t.nav.how },
    { href: '#cards', label: t.nav.cards },
    { href: '#pricing', label: t.nav.pricing },
    { href: '#faq', label: t.nav.faq },
  ]

  const categories = t.account.categories as unknown as { name: string; amount: string; pct: number }[]
  const transactions = t.account.transactions as unknown as { name: string; meta: string; amount: string }[]
  const stats = t.stats.items as unknown as { value: string; label: string }[]
  const features = t.features.items as unknown as { title: string; text: string }[]
  const howItems = t.how.items as unknown as { title: string; text: string }[]
  const cards = t.cards.items as unknown as { title: string; text: string; tag: string }[]
  const tiers = t.pricing.tiers as unknown as {
    name: string
    desc: string
    priceM: string
    priceY: string
    period: string
    features: string[]
    cta: string
  }[]
  const faqs = t.faq.items as unknown as { q: string; a: string }[]
  const featureIcons = [ChartPieSlice, ArrowsClockwise, CreditCard]

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: { name?: string; email?: string } = {}
    if (!name.trim()) next.name = t.form.errorName
    if (!EMAIL_RE.test(email.trim())) next.email = t.form.errorEmail
    setErrors(next)
    if (Object.keys(next).length === 0) setSubmitted(true)
  }

  const setCookieChoice = (v: string) => {
    try {
      localStorage.setItem(`cookie-${SLUG}`, v)
    } catch {
      /* storage unavailable */
    }
    setCookie(v)
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-ivory text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded focus:bg-oxblood focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
      >
        {t.nav.skip}
      </a>

      {/* ---------- Header ---------- */}
      <header className="sticky top-0 z-40 border-b border-line bg-ivory/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-6 px-5">
          <a href="#top" aria-label="Lumen Bank">
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-[12.5px] font-medium text-mute transition-colors hover:text-oxblood">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              aria-label={t.nav.language}
              className="flex items-center gap-1.5 border-b border-line pb-0.5 text-[11.5px] font-medium text-mute transition-colors hover:border-oxblood hover:text-oxblood"
            >
              <Globe size={12} aria-hidden="true" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <span className="hidden sm:block">
              <a href="#apply" className="btn btn-wine !px-4 !py-2 text-[12.5px]">
                {t.nav.cta}
              </a>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              className="grid h-8 w-8 place-items-center border border-line text-ink md:hidden"
            >
              {menuOpen ? <X size={15} aria-hidden="true" /> : <List size={15} aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-line px-5 py-3 md:hidden">
            <div className="flex flex-col">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-line py-3 text-[14px] text-mute"
                >
                  {l.label}
                </a>
              ))}
              <a href="#apply" onClick={() => setMenuOpen(false)} className="btn btn-wine mt-3">
                {t.nav.cta}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section id="top" className="px-5 pt-14 pb-10 sm:pt-20">
          <div className="mx-auto max-w-[1160px]">
            <Reveal className="mx-auto max-w-[46rem] text-center">
              <p className="label">{t.hero.eyebrow}</p>
              <h1 className="display mt-4 text-oxblood">{t.hero.title}</h1>
              <p className="lead mx-auto mt-5 max-w-[52ch]">{t.hero.subtitle}</p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a href="#apply" className="btn btn-wine">
                  {t.hero.cta}
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </a>
                <a href="#features" className="btn btn-outline">
                  {t.hero.secondary}
                </a>
              </div>
              <p className="mt-5 text-[11.5px] leading-relaxed text-mute">{t.hero.proof}</p>
            </Reveal>

            {/* passbook */}
            <Reveal className="mt-12">
              <div className="passbook mx-auto max-w-[980px] overflow-hidden shadow-[0_30px_60px_-50px_rgba(77,21,38,0.55)]">
                <div className="grid md:grid-cols-[1.05fr_0.95fr]">
                  <div className="border-b border-line p-6 md:border-b-0 md:border-e">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-mute rtl:tracking-normal">
                          {t.account.balanceLabel}
                        </p>
                        <p className="mt-2 flex items-baseline gap-2">
                          <span className="font-display text-[2.6rem] font-semibold leading-none tracking-[-0.02em]">
                            {t.account.balance}
                          </span>
                          <span className="text-[12px] font-medium text-mute">{t.account.currency}</span>
                        </p>
                        <p className="mt-1.5 text-[11.5px] font-medium text-[#2f6b45]">{t.account.change}</p>
                      </div>
                      <div className="hidden text-end sm:block">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-mute rtl:tracking-normal">
                          {t.account.label}
                        </p>
                        <p className="mt-1 text-[11.5px] text-mute">{t.account.holder}</p>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-line pt-4">
                      <div className="flex items-baseline justify-between">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-mute rtl:tracking-normal">
                          {t.account.spendLabel}
                        </p>
                        <p className="font-display text-[15px] font-semibold">
                          {t.account.spend} <span className="text-[10.5px] font-normal text-mute">{t.account.currency}</span>
                        </p>
                      </div>
                      <ul className="mt-3 space-y-2.5">
                        {categories.map((c) => (
                          <li key={c.name}>
                            <div className="flex items-baseline justify-between text-[11.5px]">
                              <span className="font-medium">{c.name}</span>
                              <span className="text-mute">{c.amount}</span>
                            </div>
                            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-ivory2">
                              <div
                                className={`h-full rounded-full ${c.pct > 90 ? 'bg-oxblood' : 'bg-gold'}`}
                                style={{ width: `${c.pct}%` }}
                              />
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-mute rtl:tracking-normal">
                      {t.account.txLabel}
                    </p>
                    <ul className="mt-3">
                      {transactions.map((tx) => (
                        <li key={tx.name} className="tx-row flex items-center justify-between gap-3 py-3 first:border-t-0 first:pt-0">
                          <div className="min-w-0">
                            <p className="truncate text-[12.5px] font-medium">{tx.name}</p>
                            <p className="truncate text-[10.5px] text-mute">{tx.meta}</p>
                          </div>
                          <span
                            className={`shrink-0 text-[12.5px] font-semibold tabular-nums ${
                              tx.amount.startsWith('+') ? 'text-[#2f6b45]' : 'text-ink'
                            }`}
                          >
                            {tx.amount}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 rounded-md bg-ivory2 p-3">
                      <p className="text-[11px] leading-relaxed text-mute">{t.account.caption}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Stats ---------- */}
        <section className="border-y border-line bg-ivory2/50 px-5 py-7">
          <div className="mx-auto max-w-[1160px]">
            <p className="label">{t.stats.label}</p>
            <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-[1.7rem] font-semibold leading-none tracking-[-0.02em]">{s.value}</dt>
                  <dd className="mt-1 text-[11.5px] leading-snug text-mute">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- Features ---------- */}
        <section id="features" className="scroll-mt-20 px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-[1160px]">
            <Reveal className="max-w-[52ch]">
              <p className="label">{t.features.eyebrow}</p>
              <h2 className="h-section mt-3">{t.features.title}</h2>
              <p className="lead mt-3">{t.features.subtitle}</p>
            </Reveal>
            <div className="mt-9 grid gap-x-10 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
              {features.map((f, i) => {
                const Icon = featureIcons[i % featureIcons.length]
                return (
                  <Reveal key={f.title}>
                    <article>
                      <div className="flex items-center gap-2.5">
                        <Icon size={17} className="text-oxblood" aria-hidden="true" />
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold rtl:tracking-normal">
                          0{i + 1}
                        </span>
                      </div>
                      <h3 className="h-card mt-3">{f.title}</h3>
                      <p className="body-text mt-2">{f.text}</p>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* ---------- How ---------- */}
        <section id="how" className="scroll-mt-20 border-y border-line bg-white px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <Reveal>
              <div className="overflow-hidden rounded-md">
                <img src="/photos/how.jpg" alt={t.how.photoAlt} className="h-[320px] w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
            <Reveal>
              <p className="label">{t.how.eyebrow}</p>
              <h2 className="h-section mt-3">{t.how.title}</h2>
              <p className="lead mt-3">{t.how.subtitle}</p>
              <ol className="mt-6">
                {howItems.map((s, i) => (
                  <li key={s.title} className="flex gap-4 border-t border-line py-4 last:border-b">
                    <span className="font-display text-[15px] font-semibold text-gold">{i + 1}</span>
                    <div>
                      <h3 className="h-card">{s.title}</h3>
                      <p className="body-text mt-1">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ---------- Cards ---------- */}
        <section id="cards" className="scroll-mt-20 px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-[1160px]">
            <Reveal className="max-w-[50ch]">
              <p className="label">{t.cards.eyebrow}</p>
              <h2 className="h-section mt-3">{t.cards.title}</h2>
              <p className="lead mt-3">{t.cards.subtitle}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {cards.map((c, i) => (
                <Reveal key={c.title}>
                  <article
                    className={`relative overflow-hidden rounded-lg p-6 ${
                      i === 0 ? 'bg-oxblood text-ivory' : 'border border-line bg-white text-ink'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className={`font-display text-[19px] font-semibold ${i === 0 ? 'text-ivory' : 'text-ink'}`}>{c.title}</h3>
                        <p className={`mt-2 max-w-[38ch] text-[12.8px] leading-relaxed ${i === 0 ? 'text-ivory/70' : 'text-mute'}`}>
                          {c.text}
                        </p>
                      </div>
                      <CreditCard size={22} className={i === 0 ? 'text-gold' : 'text-oxblood'} aria-hidden="true" />
                    </div>
                    <span
                      className={`mt-5 inline-block border px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] rtl:tracking-normal ${
                        i === 0 ? 'border-ivory/30 text-ivory/70' : 'border-line text-mute'
                      }`}
                    >
                      {c.tag}
                    </span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Quote ---------- */}
        <section className="border-y border-line bg-ivory2/50 px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-[1160px]">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[1fr_0.3fr] lg:items-center">
                <div>
                  <p className="label">{t.social.eyebrow}</p>
                  <h2 className="h-section mt-3 max-w-[20ch]">{t.social.title}</h2>
                  <blockquote className="mt-5 max-w-[58ch] font-display text-[17px] leading-[1.6] text-ink/85">
                    “{t.social.quote}”
                  </blockquote>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src={`/photos/${t.social.avatar}`}
                    alt={t.social.avatarAlt}
                    className="h-12 w-12 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <p className="text-[12.5px] font-semibold">{t.social.name}</p>
                    <p className="text-[11px] text-mute">{t.social.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Pricing ---------- */}
        <section id="pricing" className="scroll-mt-20 px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-[1160px]">
            <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-[46ch]">
                <p className="label">{t.pricing.eyebrow}</p>
                <h2 className="h-section mt-3">{t.pricing.title}</h2>
                <p className="lead mt-3">{t.pricing.subtitle}</p>
              </div>
              <div className="inline-flex items-center border border-line" role="group" aria-label="Billing">
                <button
                  type="button"
                  onClick={() => setYearly(false)}
                  aria-pressed={!yearly}
                  className={`px-3.5 py-1.5 text-[12px] font-medium transition-colors ${!yearly ? 'bg-oxblood text-ivory' : 'text-mute'}`}
                >
                  {t.pricing.monthly}
                </button>
                <button
                  type="button"
                  onClick={() => setYearly(true)}
                  aria-pressed={yearly}
                  className={`px-3.5 py-1.5 text-[12px] font-medium transition-colors ${yearly ? 'bg-oxblood text-ivory' : 'text-mute'}`}
                >
                  {t.pricing.yearly} · {t.pricing.save}
                </button>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {tiers.map((tier, i) => {
                const featured = i === 1
                return (
                  <Reveal key={tier.name}>
                    <article
                      className={`flex h-full flex-col rounded-lg border p-6 ${
                        featured ? 'border-oxblood bg-oxblood text-ivory' : 'border-line bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-[18px] font-semibold">{tier.name}</h3>
                          <p className={`mt-1 text-[12px] leading-snug ${featured ? 'text-ivory/65' : 'text-mute'}`}>{tier.desc}</p>
                        </div>
                        {featured && (
                          <span className="shrink-0 border border-ivory/30 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-ivory/70 rtl:tracking-normal">
                            {t.pricing.popular}
                          </span>
                        )}
                      </div>
                      <p className="mt-5 font-display text-[1.9rem] font-semibold leading-none tracking-[-0.02em]">
                        {yearly ? tier.priceY : tier.priceM}
                      </p>
                      <p className={`mt-1 text-[11px] ${featured ? 'text-ivory/60' : 'text-mute'}`}>{tier.period}</p>
                      <ul className={`mt-5 flex-1 space-y-2 border-t pt-4 ${featured ? 'border-ivory/20' : 'border-line'}`}>
                        {tier.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check size={12} weight="bold" className={`mt-1 shrink-0 ${featured ? 'text-gold' : 'text-oxblood'}`} aria-hidden="true" />
                            <span className={`text-[12.5px] leading-snug ${featured ? 'text-ivory/80' : 'text-mute'}`}>{f}</span>
                          </li>
                        ))}
                      </ul>
                      <a href="#apply" className={`btn mt-6 w-full ${featured ? 'btn-gold' : 'btn-outline'}`}>
                        {tier.cta}
                      </a>
                    </article>
                  </Reveal>
                )
              })}
            </div>
            <p className="mt-4 text-[11px] text-mute">{t.pricing.note}</p>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="scroll-mt-20 border-t border-line px-5 py-16 sm:py-20">
          <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[0.55fr_1.45fr]">
            <Reveal>
              <div className="lg:sticky lg:top-24">
                <p className="label">{t.faq.eyebrow}</p>
                <h2 className="h-section mt-3 max-w-[14ch]">{t.faq.title}</h2>
              </div>
            </Reveal>
            <Reveal>
              <div className="border-t border-line">
                {faqs.map((item, i) => {
                  const open = faqOpen === i
                  return (
                    <div key={item.q} className="border-b border-line">
                      <button
                        type="button"
                        onClick={() => setFaqOpen(open ? null : i)}
                        aria-expanded={open}
                        aria-controls={`faq-${i}`}
                        className="flex w-full items-start justify-between gap-6 py-4 text-start"
                      >
                        <span className="font-display text-[15px] font-medium">{item.q}</span>
                        <span aria-hidden="true" className="mt-0.5 shrink-0 text-[16px] leading-none text-gold">
                          {open ? '−' : '+'}
                        </span>
                      </button>
                      {open && (
                        <p id={`faq-${i}`} className="body-text pb-5 pe-8">
                          {item.a}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Final ---------- */}
        <section id="apply" className="scroll-mt-20 px-5 pb-16">
          <div className="mx-auto max-w-[1160px]">
            <Reveal>
              <div className="relative overflow-hidden rounded-lg bg-oxblood px-6 py-10 text-ivory sm:px-10 sm:py-12">
                <img
                  src="/photos/cta.jpg"
                  alt={t.final.photoAlt}
                  className="absolute inset-0 h-full w-full object-cover opacity-20"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(100deg, #4d1526 12%, rgba(77,21,38,0.94) 50%, rgba(77,21,38,0.6) 100%)' }}
                />
                <div className="relative grid gap-8 lg:grid-cols-[1fr_0.78fr] lg:items-center">
                  <div>
                    <h2 className="h-section max-w-[18ch] text-ivory">{t.final.title}</h2>
                    <p className="mt-3 max-w-[38ch] text-[14px] leading-relaxed text-ivory/70">{t.final.text}</p>
                    <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold rtl:tracking-normal">{t.final.note}</p>
                  </div>
                  <div className="rounded-md bg-ivory p-5 text-ink">
                    {submitted ? (
                      <p role="status" className="flex items-start gap-2 text-[13.5px] font-medium">
                        <CheckCircle size={17} weight="fill" className="mt-0.5 shrink-0 text-[#2f6b45]" aria-hidden="true" />
                        {t.form.success}
                      </p>
                    ) : (
                      <form onSubmit={submit} noValidate>
                        <label htmlFor="f-name" className="label !text-[0.6rem]">
                          {t.form.name}
                        </label>
                        <input
                          id="f-name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value)
                            setErrors((p) => ({ ...p, name: undefined }))
                          }}
                          placeholder={t.form.namePlaceholder}
                          aria-invalid={!!errors.name}
                          className="mt-1.5 w-full rounded border border-line bg-white px-3 py-2 text-[13.5px] outline-none focus:border-oxblood"
                        />
                        {errors.name && <p className="mt-1 text-[11.5px] text-[#a33a2a]">{errors.name}</p>}
                        <label htmlFor="f-email" className="label mt-3 block !text-[0.6rem]">
                          {t.form.email}
                        </label>
                        <input
                          id="f-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            setErrors((p) => ({ ...p, email: undefined }))
                          }}
                          placeholder={t.form.emailPlaceholder}
                          aria-invalid={!!errors.email}
                          className="mt-1.5 w-full rounded border border-line bg-white px-3 py-2 text-[13.5px] outline-none focus:border-oxblood"
                        />
                        {errors.email && <p className="mt-1 text-[11.5px] text-[#a33a2a]">{errors.email}</p>}
                        <button type="submit" className="btn btn-wine mt-4 w-full">
                          {t.form.submit}
                          <ArrowRight size={14} weight="bold" aria-hidden="true" />
                        </button>
                        <p className="mt-2 text-[10.5px] text-mute">{t.form.privacyNote}</p>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-line bg-ivory px-5 py-10">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
            <div className="max-w-[30ch]">
              <Logo />
              <p className="body-text mt-3">{t.footer.tagline}</p>
            </div>
            <div className="flex gap-12">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-mute rtl:tracking-normal">{t.footer.product}</p>
                <ul className="mt-2.5 space-y-1.5">
                  {navLinks.slice(0, 3).map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="text-[12.5px] text-mute transition-colors hover:text-oxblood">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-mute rtl:tracking-normal">{t.footer.company}</p>
                <ul className="mt-2.5 space-y-1.5">
                  {(['privacy', 'terms', 'cookies'] as const).map((k) => (
                    <li key={k}>
                      <button
                        type="button"
                        onClick={() => setLegal(k)}
                        className="text-[12.5px] text-mute transition-colors hover:text-oxblood"
                      >
                        {t.footer[k]}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-[11px] text-mute">{t.footer.rights}</p>
            <a href="#top" className="flex items-center gap-1.5 text-[11.5px] text-mute transition-colors hover:text-oxblood">
              <ArrowUp size={12} aria-hidden="true" /> {t.misc.backTop}
            </a>
          </div>
        </div>
      </footer>

      {/* ---------- Cookie ---------- */}
      {cookie === null && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-[520px] flex-col gap-3 rounded-md border border-line bg-white p-4 shadow-2xl sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-[12px] leading-relaxed text-mute">{t.cookie.text}</p>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => setCookieChoice('accepted')} className="btn btn-wine !px-3 !py-1.5 text-[12px]">
              {t.cookie.accept}
            </button>
            <button type="button" onClick={() => setCookieChoice('declined')} className="btn btn-outline !px-3 !py-1.5 text-[12px]">
              {t.cookie.decline}
            </button>
          </div>
        </div>
      )}

      {/* ---------- Legal ---------- */}
      {legal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-oxblood/70 p-4"
          onClick={() => setLegal(null)}
        >
          <div className="w-full max-w-[460px] rounded-md border border-line bg-ivory p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <h2 className="h-card">{t.footer[legal]}</h2>
              <button type="button" onClick={() => setLegal(null)} aria-label={t.nav.close} className="text-mute hover:text-ink">
                <X size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>
            <p className="body-text mt-3">
              {legal === 'privacy' ? t.footer.privacyText : legal === 'terms' ? t.footer.termsText : t.footer.cookiesText}
            </p>
            <button type="button" onClick={() => setLegal(null)} className="btn btn-outline mt-5 w-full">
              {t.nav.close}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
