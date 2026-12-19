import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Menu,
  X,
} from 'lucide-react'
import {
  artworks,
  collectionNames,
  collectionOrder,
  etsyStats,
  etsyUrl,
  heroWorks,
  selectedWorks,
  type Artwork,
  type CollectionId,
  type Language,
} from '../data/artworks'
import { languages, translations } from '../data/translations'

type Filter = 'all' | CollectionId
type FormField = 'type' | 'size' | 'idea' | 'timeline' | 'name'
type FormValues = Record<FormField, string>
type FormErrors = Partial<Record<FormField, string>>
type CopyStatus = 'idle' | 'copied' | 'error'
type IntroPhase = 'enter' | 'leave' | 'done'
type HeroSlide = { current: number; previous: number | null }

const introSessionKey = 'rina-art-opening-seen'
const heroMobileQuery = '(max-width: 680px)'
const heroPairCount = Math.ceil(heroWorks.length / 2)
const heroSlideInterval = 2800
const heroSlideDuration = 560
const catalogPageSize = 24
const introBrushDelay = 1600
const introBrushDuration = 560
const introExitDuration = 600

function getInitialIntroPhase(): IntroPhase {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
  if (window.location.hash && window.location.hash !== '#top') return 'done'

  try {
    return window.sessionStorage.getItem(introSessionKey) ? 'done' : 'enter'
  } catch {
    return 'enter'
  }
}

const emptyForm: FormValues = {
  type: '',
  size: '',
  idea: '',
  timeline: '',
  name: '',
}

const fieldOrder: FormField[] = ['type', 'size', 'idea', 'timeline', 'name']

function scrollToSection(id: string) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: 'start',
  })
}

function formatWorkCount(
  count: number,
  language: Language,
  one: string,
  few: string,
  many: string,
) {
  if (count === 1) return `${count} ${one}`
  if (language !== 'en') {
    const lastTwo = count % 100
    const last = count % 10
    if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) {
      return `${count} ${few}`
    }
  }
  return `${count} ${many}`
}

const motionEase = 'cubic-bezier(0, 0.18, 0.07, 1)'

function observeReveals(
  elements: HTMLElement[],
  getDelay: (element: HTMLElement) => number,
  getOffset: (element: HTMLElement) => string = () => 'translateY(20px)',
) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (motionPreference.matches || !('IntersectionObserver' in window)) {
    return () => undefined
  }

  const animations: Animation[] = []
  const originalStyles = new Map<HTMLElement, { opacity: string; transform: string }>()
  let stopped = false

  const restoreStyles = (element: HTMLElement) => {
    const original = originalStyles.get(element)
    if (!original) return
    element.style.opacity = original.opacity
    element.style.transform = original.transform
  }

  const stop = () => {
    if (stopped) return
    stopped = true
    observer.disconnect()
    animations.forEach((animation) => animation.cancel())
    originalStyles.forEach((_, element) => restoreStyles(element))
    motionPreference.removeEventListener('change', handleMotionPreference)
  }

  const handleMotionPreference = () => {
    if (motionPreference.matches) stop()
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || stopped) return
        const element = entry.target as HTMLElement
        observer?.unobserve(element)
        restoreStyles(element)

        const delay = getDelay(element)
        animations.push(
          element.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 200,
            delay,
            easing: 'linear',
            fill: 'backwards',
          }),
          element.animate(
            [{ transform: getOffset(element) }, { transform: 'translateY(0)' }],
            {
              duration: 500,
              delay,
              easing: motionEase,
              fill: 'backwards',
            },
          ),
        )
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -32px' },
  )

  elements.forEach((element) => {
    originalStyles.set(element, {
      opacity: element.style.opacity,
      transform: element.style.transform,
    })
    element.style.opacity = '0'
    element.style.transform = getOffset(element)
    observer?.observe(element)
  })

  motionPreference.addEventListener('change', handleMotionPreference)
  return stop
}

function siblingIndex(element: HTMLElement) {
  return Array.from(element.parentElement?.children ?? []).indexOf(element)
}

export default function Home() {
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [catalogCollection, setCatalogCollection] = useState<CollectionId | null>(null)
  const [catalogVisible, setCatalogVisible] = useState(catalogPageSize)
  const [dialogArtworks, setDialogArtworks] = useState<Artwork[]>(artworks)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [form, setForm] = useState<FormValues>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [draft, setDraft] = useState('')
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const [introPhase, setIntroPhase] = useState<IntroPhase>(getInitialIntroPhase)
  const [singleHero, setSingleHero] = useState(() => window.matchMedia(heroMobileQuery).matches)
  const [heroSlide, setHeroSlide] = useState<HeroSlide>({ current: 0, previous: null })
  const [heroPaused, setHeroPaused] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const previousArtworkId = useRef<string | null>(null)
  const dialogDirection = useRef(1)
  const playOpeningIntro = useRef(introPhase !== 'done')

  const t = translations[language]
  const heroSlideCount = singleHero ? heroWorks.length : heroPairCount
  const selectedIndex = selectedId
    ? dialogArtworks.findIndex((artwork) => artwork.id === selectedId)
    : -1
  const selectedArtwork = selectedIndex >= 0 ? dialogArtworks[selectedIndex] : undefined

  const filteredArtworks = useMemo(
    () =>
      filter === 'all'
        ? selectedWorks
        : selectedWorks.filter((artwork) => artwork.collection === filter),
    [filter],
  )

  const catalogFilteredArtworks = useMemo(
    () =>
      catalogCollection
        ? artworks.filter((artwork) => artwork.collection === catalogCollection)
        : [],
    [catalogCollection],
  )
  const visibleCatalogArtworks = catalogFilteredArtworks.slice(0, catalogVisible)

  const navigation = [
    { href: '#works', label: t.nav.works },
    { href: '#collections', label: t.nav.collections },
    { href: '#about', label: t.nav.about },
    { href: '#commission', label: t.nav.commission },
    { href: '#contact', label: t.nav.contact },
  ]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title
    document
      .querySelector<HTMLMetaElement>('meta[name="description"]')
      ?.setAttribute('content', t.meta.description)
  }, [language, t.meta.description, t.meta.title])

  useEffect(() => {
    if (!playOpeningIntro.current) return

    try {
      window.sessionStorage.setItem(introSessionKey, 'true')
    } catch {
      // Storage can be unavailable in private browsing; the intro still works.
    }

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const leaveTimer = window.setTimeout(
      () => setIntroPhase('leave'),
      introBrushDelay + introBrushDuration,
    )
    const doneTimer = window.setTimeout(
      () => setIntroPhase('done'),
      introBrushDelay + introBrushDuration + introExitDuration,
    )
    const handleMotionPreference = () => {
      if (!motionPreference.matches) return
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      setIntroPhase('done')
    }

    motionPreference.addEventListener('change', handleMotionPreference)
    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      motionPreference.removeEventListener('change', handleMotionPreference)
    }
  }, [])

  useEffect(() => {
    const mobileQuery = window.matchMedia(heroMobileQuery)
    const handleViewportChange = (event: MediaQueryListEvent) => {
      setSingleHero(event.matches)
      setHeroSlide({ current: 0, previous: null })
    }

    mobileQuery.addEventListener('change', handleViewportChange)
    return () => mobileQuery.removeEventListener('change', handleViewportChange)
  }, [])

  useEffect(() => {
    if (introPhase !== 'done' || heroPaused || selectedId !== null) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) return

    const interval = window.setInterval(() => {
      setHeroSlide(({ current }) => ({
        current: (current + 1) % heroSlideCount,
        previous: current,
      }))
    }, heroSlideInterval)
    const handleMotionPreference = () => {
      if (motionPreference.matches) window.clearInterval(interval)
    }

    motionPreference.addEventListener('change', handleMotionPreference)
    return () => {
      window.clearInterval(interval)
      motionPreference.removeEventListener('change', handleMotionPreference)
    }
  }, [heroPaused, heroSlideCount, introPhase, selectedId])

  useEffect(() => {
    if (heroSlide.previous === null) return

    const timeout = window.setTimeout(() => {
      setHeroSlide((current) => ({ ...current, previous: null }))
    }, heroSlideDuration)
    return () => window.clearTimeout(timeout)
  }, [heroSlide])

  useEffect(() => {
    if (
      introPhase !== 'done' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const nextSlide = (heroSlide.current + 1) % heroSlideCount
    const nextArtworkIndexes = singleHero ? [nextSlide] : [nextSlide * 2, nextSlide * 2 + 1]
    nextArtworkIndexes.forEach((index) => {
      const image = new Image()
      image.src = heroWorks[index % heroWorks.length].largeImage
    })
  }, [heroSlide, heroSlideCount, introPhase, singleHero])

  useLayoutEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.hero-copy > *, .hero-art, .intro-statement, .intro-stats, .section-heading, .collections-intro, .collection-list > button, .about-title-block, .about-story, .about-facts, .reviews-grid figure, .commission-intro, .commission-workspace, .contact-heading, .contact-links, .footer-main, .footer-bottom',
      ),
    )
    const initiallyVisible = new Set(
      elements.filter((element) => {
        const rect = element.getBoundingClientRect()
        return rect.top < window.innerHeight && rect.bottom > 0
      }),
    )
    const openingDelay = playOpeningIntro.current ? 500 : 0

    return observeReveals(elements, (element) => {
      const introDelay = initiallyVisible.has(element) ? openingDelay : 0
      if (element.matches('.hero-copy > *')) {
        return introDelay + 200 + Math.min(siblingIndex(element) * 100, 400)
      }
      if (element.matches('.hero-art-2')) return introDelay + 300
      if (element.matches('.hero-art-1')) return introDelay + 200
      if (element.matches('.collection-list > button, .reviews-grid figure')) {
        return 200 + Math.min(siblingIndex(element) * 100, 400)
      }
      return 200
    })
  }, [])

  useLayoutEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.artwork-card'))
    return observeReveals(
      cards,
      (element) => 200 + Math.min(siblingIndex(element) * 100, 500),
      () => 'translateY(20%)',
    )
  }, [filter, catalogCollection, catalogVisible])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedArtwork && !dialog.open) {
      dialog.showModal()
    } else if (selectedArtwork && previousArtworkId.current !== selectedArtwork.id) {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        dialog.querySelector<HTMLElement>('.dialog-layout')?.animate(
          [
            { opacity: 0.35, transform: `translateX(${dialogDirection.current * 12}px)` },
            { opacity: 1, transform: 'translateX(0)' },
          ],
          { duration: 280, easing: motionEase },
        )
      }
    }

    if (!selectedArtwork && dialog.open) dialog.close()
    previousArtworkId.current = selectedArtwork?.id ?? null
  }, [selectedArtwork])

  const closeDialog = () => {
    const dialog = dialogRef.current
    if (!dialog?.open || dialog.dataset.closing) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSelectedId(null)
      return
    }

    dialog.dataset.closing = 'true'
    dialog.getAnimations().forEach((animation) => animation.cancel())
    const animation = dialog.animate(
      [
        { opacity: 1, transform: 'translateY(0) scale(1)' },
        { opacity: 0, transform: 'translateY(8px) scale(0.99)' },
      ],
      { duration: 160, easing: 'ease-in', fill: 'forwards' },
    )
    animation.onfinish = () => {
      animation.cancel()
      delete dialog.dataset.closing
      setSelectedId(null)
    }
  }

  const changeArtwork = (direction: number) => {
    if (selectedIndex < 0) return
    dialogDirection.current = direction
    const nextIndex =
      (selectedIndex + direction + dialogArtworks.length) % dialogArtworks.length
    setSelectedId(dialogArtworks[nextIndex].id)
  }

  const chooseCollection = (collection: CollectionId) => {
    setCatalogCollection(collection)
    setCatalogVisible(catalogPageSize)
    window.requestAnimationFrame(() => scrollToSection('collections-catalog'))
  }

  const openArtwork = (artwork: Artwork, context: Artwork[]) => {
    setDialogArtworks(context)
    setSelectedId(artwork.id)
  }

  const renderArtworkCard = (
    artwork: Artwork,
    index: number,
    context: Artwork[],
  ) => (
    <article
      className="artwork-card"
      key={artwork.id}
      style={{ '--ratio': artwork.width / artwork.height } as CSSProperties}
    >
      <button
        className="artwork-open"
        type="button"
        onClick={() => openArtwork(artwork, context)}
        aria-label={`${t.works.open}: ${artwork.title[language]}`}
      >
        <span
          className="artwork-image-wrap"
          style={{ aspectRatio: `${artwork.width} / ${artwork.height}` }}
        >
          <img
            src={artwork.image}
            alt={artwork.title[language]}
            width={artwork.width}
            height={artwork.height}
            loading="lazy"
            decoding="async"
          />
          <span className="artwork-view-icon" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </span>
        <span className="artwork-caption">
          <span className="artwork-number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="artwork-caption-text">
            <strong>{artwork.title[language]}</strong>
            <small>{collectionNames[artwork.collection][language]}</small>
          </span>
        </span>
      </button>
      <a
        className="artwork-etsy-link"
        href={etsyUrl(artwork)}
        target="_blank"
        rel="noreferrer"
        aria-label={`${t.modal.etsy}: ${artwork.title[language]}`}
      >
        {t.modal.etsy}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </article>
  )

  const updateField = (field: FormField, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
    setDraft('')
    setCopyStatus('idle')
  }

  const createDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: FormErrors = {}
    const ideaLength = form.idea.trim().length

    if (!form.type) nextErrors.type = t.commission.form.errors.type
    if (!form.size.trim()) nextErrors.size = t.commission.form.errors.size
    if (ideaLength < 20) nextErrors.idea = t.commission.form.errors.idea
    if (!form.timeline.trim()) nextErrors.timeline = t.commission.form.errors.timeline
    if (!form.name.trim()) nextErrors.name = t.commission.form.errors.name

    setErrors(nextErrors)
    setCopyStatus('idle')

    const firstInvalidField = fieldOrder.find((field) => nextErrors[field])
    if (firstInvalidField) {
      setDraft('')
      document.getElementById(`commission-${firstInvalidField}`)?.focus()
      return
    }

    const labels = t.commission.draft.labels
    const request = [
      t.commission.draft.greeting,
      '',
      t.commission.draft.intro,
      '',
      `${labels.type}: ${t.commission.form.types[Number(form.type)]}`,
      `${labels.size}: ${form.size.trim()}`,
      `${labels.idea}: ${form.idea.trim()}`,
      `${labels.timeline}: ${form.timeline.trim()}`,
      `${labels.name}: ${form.name.trim()}`,
      '',
      t.commission.draft.closing,
    ].join('\n')

    setDraft(request)
  }

  const copyDraft = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(draft)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = draft
        textArea.style.position = 'fixed'
        textArea.style.opacity = '0'
        document.body.appendChild(textArea)
        textArea.select()
        const copied = document.execCommand('copy')
        textArea.remove()
        if (!copied) throw new Error('Copy command was rejected')
      }
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  const fieldError = (field: FormField) =>
    errors[field] ? (
      <span className="field-error" id={`commission-${field}-error`} role="alert">
        {errors[field]}
      </span>
    ) : null

  const artworksForSlide = (slide: number) => {
    if (singleHero) return [heroWorks[slide % heroWorks.length]]
    return [0, 1].map(
      (offset) => heroWorks[(slide * 2 + offset) % heroWorks.length],
    )
  }
  const heroArtworks = artworksForSlide(heroSlide.current)
  const previousHeroArtworks =
    heroSlide.previous === null ? null : artworksForSlide(heroSlide.previous)

  return (
    <div
      className={`site ${introPhase !== 'done' ? 'site--intro-playing' : ''}`}
      id="top"
      data-intro-phase={introPhase}
    >
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>

      {introPhase !== 'done' && (
        <div
          className={`opening-intro ${introPhase === 'leave' ? 'opening-intro--leaving' : ''}`}
          aria-hidden="true"
        >
          <div className="opening-intro__content">
            <span className="opening-intro__wordmark">Rina Art</span>
            <svg
              className="opening-intro__brush"
              viewBox="0 0 240 32"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M3 15C29 8 58 12 91 9C126 5 168 11 233 4C225 10 215 14 237 16C196 23 151 19 110 24C72 28 34 22 4 26C14 22 15 18 3 15Z"
                fill="currentColor"
              />
              <path
                d="M18 28C70 31 133 25 211 27M41 6C86 3 132 7 183 3"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="0.8"
              />
            </svg>
            <span className="opening-intro__subtitle">{t.works.title}</span>
          </div>
        </div>
      )}

      <header className="site-header" inert={introPhase === 'enter'}>
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="Rina Art">
            <span>Rina Art</span>
            <small>Marina Kaliukanova</small>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="language-switcher desktop-language" aria-label="Language">
            {languages.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-pressed={language === item.id}
                onClick={() => setLanguage(item.id)}
              >
                {item.short}
              </button>
            ))}
          </div>

          <button
            className="menu-toggle icon-button"
            type="button"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.menu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>

        <div
          className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
          id="mobile-menu"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
        >
          <nav className="shell" aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>{item.label}</span>
                <span aria-hidden="true">0{index + 1}</span>
              </a>
            ))}
            <div className="language-switcher mobile-language" aria-label="Language">
              {languages.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  aria-pressed={language === item.id}
                  onClick={() => setLanguage(item.id)}
                >
                  {item.short}
                </button>
              ))}
            </div>
          </nav>
        </div>
      </header>

      <main id="main" inert={introPhase === 'enter'}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1 id="hero-title">
              {t.hero.titleLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="hero-description">{t.hero.body}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#works">
                {t.hero.primary}
                <ArrowRight aria-hidden="true" />
              </a>
              <a className="text-link" href="#commission">
                {t.hero.secondary}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <p className="hero-note">{t.hero.note}</p>
          </div>

          <div
            className="hero-gallery"
            aria-label={t.works.title}
            data-slide={heroSlide.current}
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
            onFocus={() => setHeroPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setHeroPaused(false)
              }
            }}
          >
            {heroArtworks.map((artwork, index) => {
              const previousArtwork = previousHeroArtworks?.[index]
              return (
                <article
                  className={`hero-art hero-art-${index + 1}`}
                  key={index === 0 ? 'primary' : 'secondary'}
                >
                  <button
                    className="hero-art-open"
                    type="button"
                    onClick={() => openArtwork(artwork, heroWorks)}
                    aria-label={`${t.hero.view}: ${artwork.title[language]}`}
                  >
                    <span className="hero-art-media">
                      {previousArtwork && (
                        <img
                          className="hero-art-image hero-art-image--previous"
                          key={`previous-${previousArtwork.id}`}
                          src={previousArtwork.largeImage}
                          alt=""
                          aria-hidden="true"
                          width={previousArtwork.width}
                          height={previousArtwork.height}
                          decoding="async"
                        />
                      )}
                      <img
                        className={`hero-art-image${previousArtwork ? ' hero-art-image--entering' : ''}`}
                        key={artwork.id}
                        src={artwork.largeImage}
                        alt={artwork.title[language]}
                        width={artwork.width}
                        height={artwork.height}
                        loading="eager"
                        decoding="async"
                        fetchPriority={index === 0 && heroSlide.current === 0 ? 'high' : 'auto'}
                      />
                    </span>
                    <span className="hero-art-caption">
                      <span
                        className={`hero-art-title${previousArtwork ? ' hero-art-title--entering' : ''}`}
                        key={artwork.id}
                      >
                        {artwork.title[language]}
                      </span>
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                  </button>
                  <a
                    className="artwork-etsy-link hero-art-etsy"
                    href={etsyUrl(artwork)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.modal.etsy}: ${artwork.title[language]}`}
                  >
                    {t.modal.etsy}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </article>
              )
            })}
          </div>
        </section>

        <section className="intro shell" aria-label={t.intro.statement}>
          <p className="intro-statement">{t.intro.statement}</p>
          <div className="intro-stats" aria-label={t.intro.label}>
            <p>
              <strong>{etsyStats.listings}</strong>
              <span>{t.intro.works}</span>
            </p>
            <p>
              <strong>{etsyStats.sales}</strong>
              <span>{t.intro.sales}</span>
            </p>
            <p>
              <strong>
                {etsyStats.rating.toLocaleString(language, {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}
              </strong>
              <span>{t.intro.rating}</span>
            </p>
          </div>
        </section>

        <section className="works-section shell section-space" id="works" aria-labelledby="works-title">
          <div className="section-heading works-heading">
            <div>
              <p className="eyebrow">{t.works.eyebrow}</p>
              <h2 id="works-title">{t.works.title}</h2>
            </div>
            <p>{t.works.description}</p>
          </div>

          <div className="filters" role="group" aria-label={t.collections.eyebrow}>
            <button
              type="button"
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
            >
              {t.works.all}
              <span>{selectedWorks.length}</span>
            </button>
            {collectionOrder.map((collection) => (
              <button
                key={collection}
                type="button"
                aria-pressed={filter === collection}
                onClick={() => setFilter(collection)}
              >
                {collectionNames[collection][language]}
                <span>
                  {selectedWorks.filter((artwork) => artwork.collection === collection).length}
                </span>
              </button>
            ))}
          </div>

          <p className="results-count" aria-live="polite">
            {formatWorkCount(
              filteredArtworks.length,
              language,
              t.works.countOne,
              t.works.countFew,
              t.works.countMany,
            )}
          </p>

          <div className="artwork-grid">
            {filteredArtworks.map((artwork, index) =>
              renderArtworkCard(artwork, index, filteredArtworks),
            )}
          </div>
        </section>

        <section className="collections-section section-space" id="collections" aria-labelledby="collections-title">
          <div className="shell collections-layout">
            <div className="collections-intro">
              <p className="eyebrow">{t.collections.eyebrow}</p>
              <h2 id="collections-title">{t.collections.title}</h2>
              <p>{t.collections.description}</p>
            </div>
            <div className="collection-list">
              {collectionOrder.map((collection) => {
                const count = artworks.filter(
                  (artwork) => artwork.collection === collection,
                ).length
                return (
                  <button
                    type="button"
                    key={collection}
                    onClick={() => chooseCollection(collection)}
                    aria-label={`${t.collections.explore}: ${collectionNames[collection][language]}`}
                    aria-pressed={catalogCollection === collection}
                    aria-controls="collections-catalog"
                  >
                    <span>{collectionNames[collection][language]}</span>
                    <small>
                      {formatWorkCount(
                        count,
                        language,
                        t.works.countOne,
                        t.works.countFew,
                        t.works.countMany,
                      )}
                    </small>
                    <ArrowRight aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className="shell collections-catalog"
            id="collections-catalog"
            hidden={!catalogCollection}
          >
            {catalogCollection && (
              <>
                <p className="results-count catalog-count" aria-live="polite">
                  {t.collections.showing} <strong>{visibleCatalogArtworks.length}</strong>{' '}
                  {t.collections.of} <strong>{catalogFilteredArtworks.length}</strong>
                  {' · '}
                  {collectionNames[catalogCollection][language]}
                </p>

                <div className="artwork-grid catalog-grid">
                  {visibleCatalogArtworks.map((artwork, index) =>
                    renderArtworkCard(artwork, index, catalogFilteredArtworks),
                  )}
                </div>

                {visibleCatalogArtworks.length < catalogFilteredArtworks.length && (
                  <div className="catalog-load">
                    <button
                      className="button button-secondary"
                      type="button"
                      onClick={() =>
                        setCatalogVisible((current) =>
                          Math.min(
                            current + catalogPageSize,
                            catalogFilteredArtworks.length,
                          ),
                        )
                      }
                    >
                      {t.collections.loadMore}
                      <ArrowRight aria-hidden="true" />
                    </button>
                    <p>
                      {catalogFilteredArtworks.length - visibleCatalogArtworks.length}{' '}
                      {t.collections.remaining}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <section className="about-section shell section-space" id="about" aria-labelledby="about-title">
          <div className="about-title-block">
            <p className="eyebrow">{t.about.eyebrow}</p>
            <h2 id="about-title">{t.about.title}</h2>
          </div>
          <div className="about-story">
            <blockquote>{t.about.quote}</blockquote>
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="about-facts">
            {t.about.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </section>

        <section className="reviews-section shell section-space" aria-labelledby="reviews-title">
          <div className="section-heading reviews-heading">
            <div>
              <p className="eyebrow">{t.reviews.eyebrow}</p>
              <h2 id="reviews-title">{t.reviews.title}</h2>
            </div>
            <p>{t.reviews.description}</p>
          </div>
          <div className="reviews-grid">
            {t.reviews.items.map((review) => (
              <figure key={`${review.name}-${review.date}`}>
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <span>{review.name}</span>
                  <time>{review.date}</time>
                  {review.paraphrase && <small>{t.reviews.paraphrase}</small>}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="commission-section section-space" id="commission" aria-labelledby="commission-title">
          <div className="shell commission-layout">
            <div className="commission-intro">
              <p className="eyebrow">{t.commission.eyebrow}</p>
              <h2 id="commission-title">{t.commission.title}</h2>
              <p>{t.commission.description}</p>
              <p className="commission-note">{t.commission.note}</p>
            </div>

            <div className="commission-workspace">
              <form noValidate onSubmit={createDraft}>
                <div className={`form-field ${errors.type ? 'has-error' : ''}`}>
                  <label htmlFor="commission-type">
                    {t.commission.form.type}
                    <span aria-hidden="true">*</span>
                    <span className="sr-only">{t.commission.form.required}</span>
                  </label>
                  <select
                    id="commission-type"
                    value={form.type}
                    required
                    aria-invalid={Boolean(errors.type)}
                    aria-describedby={errors.type ? 'commission-type-error' : undefined}
                    onChange={(event) => updateField('type', event.target.value)}
                  >
                    <option value="" disabled>
                      {t.commission.form.typePlaceholder}
                    </option>
                    {t.commission.form.types.map((type, index) => (
                      <option key={type} value={index}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {fieldError('type')}
                </div>

                <div className={`form-field ${errors.size ? 'has-error' : ''}`}>
                  <label htmlFor="commission-size">
                    {t.commission.form.size}
                    <span aria-hidden="true">*</span>
                    <span className="sr-only">{t.commission.form.required}</span>
                  </label>
                  <input
                    id="commission-size"
                    type="text"
                    value={form.size}
                    required
                    placeholder={t.commission.form.sizePlaceholder}
                    aria-invalid={Boolean(errors.size)}
                    aria-describedby={errors.size ? 'commission-size-error' : undefined}
                    onChange={(event) => updateField('size', event.target.value)}
                  />
                  {fieldError('size')}
                </div>

                <div className={`form-field ${errors.idea ? 'has-error' : ''}`}>
                  <label htmlFor="commission-idea">
                    {t.commission.form.idea}
                    <span aria-hidden="true">*</span>
                    <span className="sr-only">{t.commission.form.required}</span>
                  </label>
                  <textarea
                    id="commission-idea"
                    value={form.idea}
                    required
                    rows={5}
                    placeholder={t.commission.form.ideaPlaceholder}
                    aria-invalid={Boolean(errors.idea)}
                    aria-describedby={errors.idea ? 'commission-idea-error' : undefined}
                    onChange={(event) => updateField('idea', event.target.value)}
                  />
                  {fieldError('idea')}
                </div>

                <div className={`form-field ${errors.timeline ? 'has-error' : ''}`}>
                  <label htmlFor="commission-timeline">
                    {t.commission.form.timeline}
                    <span aria-hidden="true">*</span>
                    <span className="sr-only">{t.commission.form.required}</span>
                  </label>
                  <input
                    id="commission-timeline"
                    type="text"
                    value={form.timeline}
                    required
                    placeholder={t.commission.form.timelinePlaceholder}
                    aria-invalid={Boolean(errors.timeline)}
                    aria-describedby={errors.timeline ? 'commission-timeline-error' : undefined}
                    onChange={(event) => updateField('timeline', event.target.value)}
                  />
                  {fieldError('timeline')}
                </div>

                <div className={`form-field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="commission-name">
                    {t.commission.form.name}
                    <span aria-hidden="true">*</span>
                    <span className="sr-only">{t.commission.form.required}</span>
                  </label>
                  <input
                    id="commission-name"
                    type="text"
                    value={form.name}
                    required
                    autoComplete="name"
                    placeholder={t.commission.form.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'commission-name-error' : undefined}
                    onChange={(event) => updateField('name', event.target.value)}
                  />
                  {fieldError('name')}
                </div>

                <button className="button button-primary form-submit" type="submit">
                  {t.commission.form.submit}
                  <ArrowRight aria-hidden="true" />
                </button>
              </form>

              {draft && (
                <div className="request-draft" aria-live="polite">
                  <div className="draft-heading">
                    <div>
                      <h3>{t.commission.draft.title}</h3>
                      <p>{t.commission.draft.description}</p>
                    </div>
                    <button className="button button-secondary" type="button" onClick={copyDraft}>
                      {copyStatus === 'copied' ? (
                        <Check aria-hidden="true" />
                      ) : (
                        <Copy aria-hidden="true" />
                      )}
                      {copyStatus === 'copied'
                        ? t.commission.draft.copied
                        : t.commission.draft.copy}
                    </button>
                  </div>
                  <pre tabIndex={0}>{draft}</pre>
                  <p className="copy-status" role="status">
                    {copyStatus === 'copied' && t.commission.draft.copied}
                    {copyStatus === 'error' && t.commission.draft.copyError}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="contact-section shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-heading">
            <p className="eyebrow">{t.contact.eyebrow}</p>
            <h2 id="contact-title">{t.contact.title}</h2>
          </div>
          <nav className="contact-links" aria-label={t.contact.label}>
            <a href="https://www.instagram.com/rina_art.sk/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="mailto:rinaart.contact@gmail.com">rinaart.contact@gmail.com</a>
            <a href="https://www.facebook.com/share/1KjNfhRqTT/" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </nav>
        </section>
      </main>

      <footer className="site-footer" inert={introPhase === 'enter'}>
        <div className="shell footer-main">
          <div>
            <a className="wordmark footer-wordmark" href="#top" aria-label="Rina Art">
              <span>Rina Art</span>
            </a>
            <p>{t.footer.tagline}</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="https://www.etsy.com/shop/RinaArtSK" target="_blank" rel="noreferrer">
              {t.footer.etsy}
              <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Rina Art</span>
          <a href="#top">
            {t.footer.back}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </footer>

      <dialog
        className="artwork-dialog"
        ref={dialogRef}
        aria-labelledby={selectedArtwork ? 'artwork-dialog-title' : undefined}
        onClose={() => setSelectedId(null)}
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDialog()
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') changeArtwork(-1)
          if (event.key === 'ArrowRight') changeArtwork(1)
        }}
      >
        {selectedArtwork && (
          <div className="dialog-layout">
            <button
              className="dialog-close icon-button"
              type="button"
              aria-label={t.modal.close}
              onClick={closeDialog}
            >
              <X aria-hidden="true" />
            </button>
            <div className="dialog-image-panel">
              <img
                src={selectedArtwork.largeImage}
                alt={selectedArtwork.title[language]}
                width={selectedArtwork.width}
                height={selectedArtwork.height}
              />
            </div>
            <div className="dialog-details">
              <p className="eyebrow">{t.modal.original}</p>
              <h2 id="artwork-dialog-title">{selectedArtwork.title[language]}</h2>
              <dl>
                <div>
                  <dt>{t.modal.collection}</dt>
                  <dd>{collectionNames[selectedArtwork.collection][language]}</dd>
                </div>
                <div>
                  <dt>{t.modal.dimensions}</dt>
                  <dd>{selectedArtwork.dimensions ?? t.modal.details}</dd>
                </div>
              </dl>
              <p className="dialog-medium">
                {selectedArtwork.surface?.[language] ?? t.modal.original}
              </p>
              <a
                className="button button-primary"
                href={etsyUrl(selectedArtwork)}
                target="_blank"
                rel="noreferrer"
              >
                {t.modal.etsy}
                <ArrowUpRight aria-hidden="true" />
              </a>
              <p className="dialog-note">{t.modal.etsyNote}</p>
              <div className="dialog-navigation">
                <button
                  className="icon-button"
                  type="button"
                  aria-label={t.modal.previous}
                  onClick={() => changeArtwork(-1)}
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <span>
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(dialogArtworks.length).padStart(2, '0')}
                </span>
                <button
                  className="icon-button"
                  type="button"
                  aria-label={t.modal.next}
                  onClick={() => changeArtwork(1)}
                >
                  <ChevronRight aria-hidden="true" />
                </button>
    
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
