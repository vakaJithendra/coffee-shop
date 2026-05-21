import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Coffee,
  CupSoda,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Users,
  X,
} from 'lucide-react'

type MenuItem = {
  name: string
  notes: string
  price: string
  accent: string
}

type FeaturedDrink = {
  name: string
  subtitle: string
  story: string
  ingredients: string[]
  price: string
}

type Testimonial = {
  quote: string
  author: string
  location: string
}

type GalleryItem = {
  title: string
  caption: string
  gradient: string
  size: string
}

const menuItems: MenuItem[] = [
  { name: 'Espresso', notes: 'Cacao nib, burnt sugar, velvet finish', price: '$6', accent: 'from-amber-300/25 to-orange-500/10' },
  { name: 'Cappuccino', notes: 'Silken foam, toasted hazelnut, amber crema', price: '$8', accent: 'from-stone-200/15 to-amber-500/15' },
  { name: 'Cold Brew', notes: 'Midnight cherry, cedar, slow-steeped clarity', price: '$9', accent: 'from-sky-300/15 to-cyan-500/10' },
  { name: 'Latte', notes: 'Sweet cream, vanilla bean, satin body', price: '$8', accent: 'from-yellow-100/20 to-amber-400/10' },
  { name: 'Mocha', notes: 'Dark chocolate, orange zest, smoky sweetness', price: '$10', accent: 'from-rose-300/15 to-amber-700/10' },
  { name: 'Caramel Macchiato', notes: 'Golden caramel, oak, whisper of spice', price: '$11', accent: 'from-amber-200/20 to-yellow-500/10' },
  { name: 'Butter Croissant', notes: 'Cultured butter, flaky layers, warm crumb', price: '$7', accent: 'from-yellow-100/15 to-orange-300/10' },
  { name: 'Dark Chocolate Pastry', notes: 'Bittersweet ganache, sea salt, soft center', price: '$8', accent: 'from-neutral-200/10 to-amber-500/10' },
]

const featuredDrinks: FeaturedDrink[] = [
  {
    name: 'Velvet Ember',
    subtitle: 'Signature milk espresso',
    story:
      'A satin pour built around our Ethiopian natural roast, layered with smoked vanilla and a whisper of orange blossom for a perfumed finish.',
    ingredients: ['Single-origin espresso', 'Brown sugar reduction', 'Orange blossom mist', 'Textured milk'],
    price: '$14',
  },
  {
    name: 'Noir Bloom Tonic',
    subtitle: 'Sparkling cold brew ritual',
    story:
      'Bright, lifted, and impossibly clean — cold brew cascades over citrus tonic while coffee blossom aromatics float upward in a chilled glass.',
    ingredients: ['18-hour cold brew', 'Citrus tonic', 'Grapefruit peel', 'Coffee flower essence'],
    price: '$13',
  },
  {
    name: 'Golden Dusk Mocha',
    subtitle: 'Dessert-style evening cup',
    story:
      'Dark cocoa and toasted spice melt into a small-batch roast, finished with a cloud of cream and flecks of gold catching the low light.',
    ingredients: ['Dark cacao', 'House roast', 'Cinnamon smoke', 'Cream float'],
    price: '$15',
  },
]

const testimonials: Testimonial[] = [
  {
    quote: 'Every visit feels like entering a perfumery for coffee — atmospheric, intimate, unforgettable.',
    author: 'Amelia Hart',
    location: 'SoHo, New York',
  },
  {
    quote: 'The espresso has the precision of fine dining and the warmth of a handwritten note.',
    author: 'Julian Moreau',
    location: 'Le Marais, Paris',
  },
  {
    quote: 'Noir & Bloom turns a daily coffee into a cinematic ritual I actually look forward to.',
    author: 'Sana Ito',
    location: 'Shibuya, Tokyo',
  },
]

const galleryItems: GalleryItem[] = [
  {
    title: 'Morning Ritual',
    caption: 'Gold hour crema over dark marble.',
    gradient: 'from-[#5b3a24] via-[#2c1a12] to-[#120c08]',
    size: 'md:row-span-2',
  },
  {
    title: 'Bench Roast',
    caption: 'Small-batch roasting under amber light.',
    gradient: 'from-[#3f251a] via-[#24150f] to-[#120905]',
    size: '',
  },
  {
    title: 'Cocoa Notes',
    caption: 'Pastry textures and velvety chocolate shadows.',
    gradient: 'from-[#6b4226] via-[#2c1a12] to-[#140d08]',
    size: '',
  },
  {
    title: 'Quiet Table',
    caption: 'Editorial stillness, linen, steam, and glow.',
    gradient: 'from-[#7a5536] via-[#2a180f] to-[#130904]',
    size: 'md:col-span-2',
  },
  {
    title: 'Bloom Service',
    caption: 'Glass reflections and delicate pours.',
    gradient: 'from-[#4f2f20] via-[#1f120d] to-[#0d0804]',
    size: '',
  },
]

const timeline = [
  { year: '2018', text: 'A tiny roasting bench, two origins, and a belief that coffee could feel as layered as fragrance.' },
  { year: '2021', text: 'Our tasting atelier opened with reservation-only service and a menu designed like an olfactory journey.' },
  { year: '2024', text: 'Noir & Bloom became a home for slow rituals, small batches, and beautifully quiet moments.' },
]

const floatingLabels = [
  'Origin',
  'Roast',
  'Bloom',
  'Aroma',
  'Texture',
  'Finish',
]

function App() {
  const [loading, setLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [cursorRing, setCursorRing] = useState({ x: 0, y: 0 })
  const [cursorLabel, setCursorLabel] = useState('')
  const [cursorExpanded, setCursorExpanded] = useState(false)
  const [reservationSent, setReservationSent] = useState(false)

  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, index) => ({
        id: index,
        left: `${(index * 13) % 100}%`,
        delay: index * 0.35,
        duration: 7 + (index % 6),
        size: 4 + ((index * 3) % 8),
      })),
    [],
  )

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 2600)
    return () => clearTimeout(timeout)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const moveCursor = (event: MouseEvent) => {
      setCursor({ x: event.clientX, y: event.clientY })
    }

    const ringAnimation = () => {
      setCursorRing((previous) => ({
        x: previous.x + (cursor.x - previous.x) * 0.18,
        y: previous.y + (cursor.y - previous.y) * 0.18,
      }))
    }

    window.addEventListener('mousemove', moveCursor)
    const interval = setInterval(ringAnimation, 16)
    return () => {
      window.removeEventListener('mousemove', moveCursor)
      clearInterval(interval)
    }
  }, [cursor.x, cursor.y])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : 'auto'
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [loading])

  const handleInteractiveEnter = (label = 'VIEW') => {
    setCursorExpanded(true)
    setCursorLabel(label)
  }

  const handleInteractiveLeave = () => {
    setCursorExpanded(false)
    setCursorLabel('')
  }

  const handleReservationSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setReservationSent(true)
    window.setTimeout(() => setReservationSent(false), 3200)
    event.currentTarget.reset()
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,#2a180f_0%,#1A0F0A_45%,#0D0804_100%)] text-[#F5E6C8] selection:bg-[#C9903A]/40 selection:text-[#fff7e8]">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,144,58,0.15),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(245,230,200,0.08),transparent_24%),radial-gradient(circle_at_50%_100%,rgba(201,144,58,0.08),transparent_35%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_bottom,rgba(13,8,4,0.12),rgba(13,8,4,0.68))]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-25 [background-image:radial-gradient(rgba(255,248,235,0.2)_0.8px,transparent_0.8px)] [background-size:14px_14px]" />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle,transparent_55%,rgba(0,0,0,0.55)_100%)]" />

      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -120, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#120905]"
          >
            <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.35)_0.7px,transparent_0.7px)] [background-size:10px_10px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,144,58,0.18),transparent_35%)]" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.8, ease: 'linear' }}
              className="relative mb-10 h-26 w-26 rounded-full border border-[#C9903A]/30"
            >
              <div className="absolute inset-3 rounded-full border border-dashed border-[#F5E6C8]/20" />
              <div className="absolute inset-0 rounded-full border-t-2 border-[#C9903A] border-r-2 border-r-transparent shadow-[0_0_30px_rgba(201,144,58,0.35)]" />
            </motion.div>
            <div className="mb-5 flex gap-1 overflow-hidden text-center font-[Playfair_Display] text-4xl tracking-[0.45em] text-[#F5E6C8] sm:text-5xl">
              {'NOIR & BLOOM'.split('').map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.6 }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </div>
            <p className="mb-8 font-[Cormorant_Garamond] text-xl italic text-[#C9903A]">cinematic coffee atelier</p>
            <div className="h-[2px] w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.8, ease: 'easeInOut' }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C9903A] to-transparent"
              />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="pointer-events-none fixed left-0 top-0 z-[110] hidden md:block">
        <motion.div
          animate={{ x: cursor.x - 5, y: cursor.y - 5 }}
          transition={{ type: 'spring', damping: 25, stiffness: 500, mass: 0.2 }}
          className="h-2.5 w-2.5 rounded-full bg-[#C9903A] shadow-[0_0_18px_rgba(201,144,58,0.95)]"
        />
        <motion.div
          animate={{
            x: cursorRing.x - (cursorExpanded ? 34 : 18),
            y: cursorRing.y - (cursorExpanded ? 34 : 18),
            width: cursorExpanded ? 68 : 36,
            height: cursorExpanded ? 68 : 36,
          }}
          transition={{ type: 'spring', damping: 22, stiffness: 220 }}
          className="flex items-center justify-center rounded-full border border-[#C9903A]/60 bg-[#C9903A]/10 backdrop-blur-md"
        >
          <span className="font-[DM_Sans] text-[10px] tracking-[0.3em] text-[#F5E6C8]">{cursorLabel}</span>
        </motion.div>
      </div>

      <header className="fixed inset-x-0 top-0 z-50 mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/6 px-5 py-3 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <a
            href="#home"
            className="flex items-center gap-3"
            onMouseEnter={() => handleInteractiveEnter('HOME')}
            onMouseLeave={handleInteractiveLeave}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9903A]/40 bg-[#C9903A]/10 text-[#C9903A] shadow-[0_0_22px_rgba(201,144,58,0.2)]">
              <Coffee size={18} />
            </div>
            <div>
              <p className="font-[Playfair_Display] text-lg tracking-wide text-[#F5E6C8]">Noir & Bloom</p>
              <p className="font-[Cormorant_Garamond] text-sm italic tracking-[0.24em] text-[#C9903A]">coffee studio</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {['Menu', 'Featured', 'About', 'Gallery', 'Reserve', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm tracking-[0.25em] text-[#F5E6C8]/78 transition duration-500 hover:text-[#C9903A]"
                onMouseEnter={() => handleInteractiveEnter(item.toUpperCase())}
                onMouseLeave={handleInteractiveLeave}
              >
                {item}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 md:hidden"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-3 rounded-[28px] border border-white/10 bg-[#1A0F0A]/85 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-4">
                {['Menu', 'Featured', 'About', 'Gallery', 'Reserve', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-2xl border border-white/6 bg-white/4 px-4 py-3 text-sm tracking-[0.2em] text-[#F5E6C8]/80"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main className="relative z-10">
        <section id="home" className="relative min-h-screen px-4 pt-28 sm:px-6 lg:px-8">
          <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#C9903A]/30 bg-white/5 px-4 py-2 font-[DM_Sans] text-xs uppercase tracking-[0.35em] text-[#C9903A] shadow-[0_0_30px_rgba(201,144,58,0.08)]">
                <Sparkles size={14} /> Third-wave luxury coffee
              </p>
              <h1 className="max-w-2xl font-[Playfair_Display] text-5xl leading-[0.95] text-[#fff3dc] sm:text-6xl lg:text-[6.3rem]">
                Crafted for the <span className="text-[#C9903A]">Quiet</span> Moment
              </h1>
              <p className="mt-7 max-w-xl font-[DM_Sans] text-lg leading-8 text-[#F5E6C8]/74 sm:text-xl">
                Single-origin. Small-batch. Yours. A cinematic coffee studio where warm light, rare beans, and artisan ritual meet in perfect stillness.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#menu"
                  onMouseEnter={() => handleInteractiveEnter('MENU')}
                  onMouseLeave={handleInteractiveLeave}
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#C9903A]/60 bg-[#C9903A] px-7 py-4 font-[DM_Sans] text-sm font-medium uppercase tracking-[0.25em] text-[#1A0F0A] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(201,144,58,0.35)]"
                >
                  Explore Menu <ArrowRight size={16} className="transition duration-500 group-hover:translate-x-1" />
                </a>
                <a
                  href="#reserve"
                  onMouseEnter={() => handleInteractiveEnter('BOOK')}
                  onMouseLeave={handleInteractiveLeave}
                  className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/6 px-7 py-4 font-[DM_Sans] text-sm uppercase tracking-[0.25em] text-[#F5E6C8] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-[#C9903A]/40 hover:bg-white/10"
                >
                  Reserve a Seat
                </a>
              </div>
              <div className="mt-14 flex flex-wrap gap-8 text-sm text-[#F5E6C8]/65">
                {['Reserve-only tastings', 'Perfume-inspired flavor notes', 'Roasted weekly in-house'].map((text) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[#C9903A] shadow-[0_0_14px_rgba(201,144,58,0.6)]" />
                    <span className="font-[DM_Sans] tracking-[0.18em] uppercase">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center pb-12 lg:pb-0"
            >
              <div className="absolute h-[430px] w-[430px] rounded-full bg-[#C9903A]/16 blur-[120px] sm:h-[520px] sm:w-[520px]" />
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 10, ease: 'easeInOut' }}
                className="relative w-full max-w-[540px]"
              >
                <div className="absolute inset-x-4 bottom-8 h-24 rounded-[50%] bg-black/50 blur-3xl" />
                <div className="relative mx-auto aspect-[1/1.05] rounded-[42px] border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] shadow-[0_30px_100px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
                  <div className="absolute inset-6 rounded-[34px] border border-white/6 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.12),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
                  <div className="absolute bottom-10 left-1/2 h-24 w-[78%] -translate-x-1/2 rounded-[50%] bg-[linear-gradient(180deg,rgba(60,34,24,0.95),rgba(16,9,6,1))] shadow-[inset_0_18px_40px_rgba(255,255,255,0.04),0_35px_80px_rgba(0,0,0,0.5)]" />
                  <motion.div
                    animate={{ rotate: [0, 4, -2, 0], y: [0, -8, 0] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 12, ease: 'easeInOut' }}
                    className="absolute left-1/2 top-[17%] h-[52%] w-[48%] -translate-x-1/2"
                  >
                    <div className="absolute bottom-0 h-[72%] w-full rounded-b-[44%] rounded-t-[38%] border border-[#d2b07a]/25 bg-[linear-gradient(180deg,#584236_0%,#37251d_38%,#261813_100%)] shadow-[inset_0_22px_36px_rgba(255,255,255,0.08),0_25px_60px_rgba(0,0,0,0.45)]" />
                    <div className="absolute left-1/2 top-[7%] h-[18%] w-[86%] -translate-x-1/2 rounded-[999px] border border-[#f5e6c8]/20 bg-[radial-gradient(circle_at_50%_45%,#6f4d32_0%,#2f1c13_75%)] shadow-[inset_0_10px_24px_rgba(255,255,255,0.08),0_0_30px_rgba(201,144,58,0.18)]" />
                    <div className="absolute right-[-12%] top-[23%] h-[34%] w-[22%] rounded-r-[60px] rounded-l-[26px] border border-[#f5e6c8]/15 bg-transparent shadow-[inset_0_0_0_10px_rgba(60,40,32,0.8)]" />
                    {[0, 1, 2].map((steam) => (
                      <motion.div
                        key={steam}
                        animate={{ y: [-8, -100], x: [0, steam % 2 === 0 ? 10 : -10], opacity: [0, 0.5, 0] }}
                        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4.6 + steam, delay: steam * 1.1, ease: 'easeOut' }}
                        className="absolute left-[35%] top-[4%] h-28 w-8 rounded-full bg-[radial-gradient(circle,rgba(245,230,200,0.45),transparent_68%)] blur-xl"
                      />
                    ))}
                  </motion.div>

                  {Array.from({ length: 9 }).map((_, index) => (
                    <motion.div
                      key={index}
                      animate={{
                        y: [0, -14 - (index % 3) * 6, 0],
                        x: [0, index % 2 === 0 ? 12 : -8, 0],
                        rotate: [0, 140, 280],
                      }}
                      transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 7 + index * 0.3,
                        delay: index * 0.4,
                        ease: 'easeInOut',
                      }}
                      className="absolute rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.35)]"
                      style={{
                        width: `${18 + (index % 3) * 4}px`,
                        height: `${11 + (index % 2) * 3}px`,
                        left: `${12 + ((index * 9) % 76)}%`,
                        top: `${18 + ((index * 7) % 58)}%`,
                        background: 'linear-gradient(135deg, #6c442a, #2b160f)',
                        boxShadow: 'inset -3px -2px 6px rgba(0,0,0,0.4), inset 2px 2px 4px rgba(255,224,184,0.12), 0 8px 20px rgba(0,0,0,0.28)',
                      }}
                    />
                  ))}

                  {floatingLabels.map((label, index) => (
                    <motion.div
                      key={label}
                      animate={{ y: [0, -8, 0], opacity: [0.35, 0.7, 0.35] }}
                      transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4 + index * 0.35, delay: index * 0.25 }}
                      className="absolute rounded-full border border-white/8 bg-white/6 px-3 py-1 font-[DM_Sans] text-[10px] uppercase tracking-[0.28em] text-[#F5E6C8]/55 backdrop-blur-lg"
                      style={{ left: `${8 + ((index * 14) % 72)}%`, top: `${10 + ((index * 11) % 68)}%` }}
                    >
                      {label}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
            <motion.a
              href="#menu"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2.2 }}
              className="pointer-events-auto flex flex-col items-center gap-3 text-xs uppercase tracking-[0.35em] text-[#F5E6C8]/60"
            >
              <span>Scroll</span>
              <span className="flex h-14 w-8 justify-center rounded-full border border-white/10 bg-white/5 p-1">
                <span className="h-3 w-1 rounded-full bg-[#C9903A]" />
              </span>
            </motion.a>
          </div>
        </section>

        <section id="menu" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
            >
              <div>
                <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">signature menu</p>
                <h2 className="font-[Playfair_Display] text-4xl text-[#fff3dc] sm:text-5xl">A menu lit like a private tasting</h2>
              </div>
              <p className="max-w-2xl font-[DM_Sans] leading-8 text-[#F5E6C8]/70">
                Eight house essentials presented in a luminous glass archive — rich with texture, restrained in form, and designed to feel quietly indulgent.
              </p>
            </motion.div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {menuItems.map((item, index) => (
                <motion.article
                  key={item.name}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: index * 0.07 }}
                  onMouseEnter={() => handleInteractiveEnter('TASTE')}
                  onMouseLeave={handleInteractiveLeave}
                  className="group relative overflow-hidden rounded-[28px] border border-[#C9903A]/18 bg-white/6 p-6 shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition duration-500 hover:-translate-y-2 hover:border-[#C9903A]/50"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-80 transition duration-500 group-hover:opacity-100`} />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_35%)] opacity-70" />
                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(201,144,58,0.2),transparent_45%)]" />
                  <div className="absolute inset-[1px] rounded-[27px] border border-white/8" />
                  <div className="relative flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <span className="font-[Cormorant_Garamond] text-lg italic text-[#C9903A]">0{index + 1}</span>
                        <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#F5E6C8]/55">atelier</span>
                      </div>
                      <h3 className="font-[Playfair_Display] text-3xl text-[#fff7eb]">{item.name}</h3>
                      <p className="mt-4 font-[DM_Sans] leading-7 text-[#F5E6C8]/72">{item.notes}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-5">
                      <span className="font-[DM_Sans] text-xs uppercase tracking-[0.28em] text-[#F5E6C8]/45">tasting notes</span>
                      <span className="font-[Cormorant_Garamond] text-3xl italic text-[#C9903A]">{item.price}</span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="featured" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">featured drinks</p>
                <h2 className="font-[Playfair_Display] text-4xl text-[#fff3dc] sm:text-5xl">Stories poured into glass and porcelain</h2>
              </div>
              <p className="max-w-2xl font-[DM_Sans] leading-8 text-[#F5E6C8]/70">
                Swipe through our signature compositions — editorially plated, softly illuminated, and designed with luxurious motion and snap-scroll precision.
              </p>
            </div>

            <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {featuredDrinks.map((drink, index) => (
                <motion.article
                  key={drink.name}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  onMouseEnter={() => handleInteractiveEnter('SIP')}
                  onMouseLeave={handleInteractiveLeave}
                  className="group relative min-w-[88%] snap-center overflow-hidden rounded-[34px] border border-white/10 bg-white/6 p-7 backdrop-blur-2xl md:min-w-[62%] xl:min-w-[48%]"
                >
                  <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                    <div>
                      <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">{drink.subtitle}</p>
                      <h3 className="mt-2 font-[Playfair_Display] text-4xl text-[#fff7eb]">{drink.name}</h3>
                      <p className="mt-6 font-[DM_Sans] leading-8 text-[#F5E6C8]/72">{drink.story}</p>
                      <div className="mt-8 flex flex-wrap gap-3">
                        {drink.ingredients.map((ingredient) => (
                          <span
                            key={ingredient}
                            className="rounded-full border border-white/10 bg-black/10 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[#F5E6C8]/65"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                      <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
                        <span className="font-[DM_Sans] text-sm uppercase tracking-[0.28em] text-[#F5E6C8]/45">house signature</span>
                        <span className="font-[Cormorant_Garamond] text-4xl italic text-[#C9903A]">{drink.price}</span>
                      </div>
                    </div>

                    <div className="relative min-h-[360px]">
                      <div className="absolute inset-0 rounded-[30px] bg-[radial-gradient(circle_at_50%_25%,rgba(201,144,58,0.28),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]" />
                      <div className="absolute bottom-8 left-1/2 h-12 w-2/3 -translate-x-1/2 rounded-[50%] bg-black/50 blur-2xl" />
                      <motion.div
                        animate={{ y: [0, -12, 0], rotate: [0, 1.2, 0] }}
                        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 7, ease: 'easeInOut' }}
                        className="absolute left-1/2 top-12 h-[270px] w-[190px] -translate-x-1/2"
                      >
                        <div className="absolute inset-x-4 bottom-0 h-[72%] rounded-b-[40px] rounded-t-[30px] border border-white/16 bg-[linear-gradient(180deg,rgba(255,255,255,0.28),rgba(255,255,255,0.08))] shadow-[inset_0_12px_30px_rgba(255,255,255,0.18),0_24px_50px_rgba(0,0,0,0.35)] backdrop-blur-xl" />
                        <div className="absolute inset-x-8 bottom-6 h-[54%] rounded-b-[26px] rounded-t-[16px] bg-[linear-gradient(180deg,#b07a38_0%,#5c341d_36%,#2e160f_100%)] opacity-90" />
                        <div className="absolute inset-x-10 bottom-[45%] h-7 rounded-full bg-[radial-gradient(circle,#f4dec1_0%,#d9bc94_45%,rgba(245,230,200,0.35)_72%,transparent_78%)] blur-[1px]" />
                        <div className="absolute inset-x-8 top-5 h-10 rounded-full border border-white/20 bg-white/10" />
                        {Array.from({ length: 11 }).map((_, particleIndex) => (
                          <motion.div
                            key={particleIndex}
                            animate={{ y: [0, -30, 0], opacity: [0.2, 0.7, 0.2], x: [0, particleIndex % 2 === 0 ? 6 : -6, 0] }}
                            transition={{
                              repeat: Number.POSITIVE_INFINITY,
                              duration: 3.5 + particleIndex * 0.2,
                              delay: particleIndex * 0.2,
                            }}
                            className="absolute rounded-full bg-[#F5E6C8]/65 blur-[1px]"
                            style={{
                              width: `${4 + (particleIndex % 3)}px`,
                              height: `${4 + (particleIndex % 3)}px`,
                              left: `${20 + ((particleIndex * 7) % 55)}%`,
                              top: `${18 + ((particleIndex * 5) % 50)}%`,
                            }}
                          />
                        ))}
                      </motion.div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              className="rounded-[34px] border border-white/10 bg-white/6 p-8 backdrop-blur-2xl lg:p-12"
            >
              <p className="font-[Cormorant_Garamond] text-3xl italic text-[#C9903A]">about the atelier</p>
              <blockquote className="mt-12 max-w-md font-[Playfair_Display] text-5xl leading-tight text-[#fff5e4] sm:text-6xl">
                “Coffee is the ritual of slowing down.”
              </blockquote>
              <p className="mt-10 max-w-md font-[DM_Sans] leading-8 text-[#F5E6C8]/72">
                We choreograph light, aroma, and texture to give each pour emotional resonance — less café, more sanctuary.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.1 }}
              className="rounded-[34px] border border-white/10 bg-white/6 p-8 backdrop-blur-2xl lg:p-12"
            >
              <h3 className="font-[Playfair_Display] text-4xl text-[#fff5e4]">Founder story</h3>
              <p className="mt-6 max-w-3xl font-[DM_Sans] leading-8 text-[#F5E6C8]/72">
                Noir & Bloom began with a simple obsession: that the best coffee should unfold the way a fine fragrance does — first impression, heart, and lingering memory. Our founder spent years studying roasting curves, sensory design, and intimate hospitality to create a space where every seat feels softly set apart from the noise.
              </p>
              <div className="relative mt-10 space-y-8 pl-8 before:absolute before:left-3 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-[#C9903A] before:via-[#C9903A]/60 before:to-transparent">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ delay: index * 0.08 }}
                    className="relative"
                  >
                    <div className="absolute -left-[2.15rem] top-2 h-4 w-4 rounded-full border border-[#C9903A]/60 bg-[#1A0F0A] shadow-[0_0_18px_rgba(201,144,58,0.45)]" />
                    <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">{item.year}</p>
                    <p className="mt-2 font-[DM_Sans] leading-8 text-[#F5E6C8]/70">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">why choose us</p>
              <h2 className="font-[Playfair_Display] text-4xl text-[#fff3dc] sm:text-5xl">Luxury built on care, not noise</h2>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  numeral: '01',
                  title: 'Small Batch Roasting',
                  icon: Coffee,
                  text: 'Every origin is roasted in intimate quantities for precision, freshness, and a nuanced finish.',
                },
                {
                  numeral: '02',
                  title: 'Ethically Sourced Beans',
                  icon: Sparkles,
                  text: 'Transparent partnerships with growers who cultivate exceptional coffees with integrity and depth.',
                },
                {
                  numeral: '03',
                  title: 'Handcrafted Experience',
                  icon: CupSoda,
                  text: 'From lighting to latte texture, every detail is shaped to feel personal, graceful, and memorable.',
                },
              ].map((value, index) => (
                <motion.article
                  key={value.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.08 }}
                  onMouseEnter={() => handleInteractiveEnter('WHY')}
                  onMouseLeave={handleInteractiveLeave}
                  className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/6 p-8 backdrop-blur-2xl transition duration-500 hover:-translate-y-2 hover:border-[#C9903A]/40"
                >
                  <span className="absolute right-6 top-3 font-[Playfair_Display] text-7xl text-white/6">{value.numeral}</span>
                  <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C9903A]/30 bg-[#C9903A]/10 text-[#C9903A] shadow-[0_0_24px_rgba(201,144,58,0.12)]">
                    <value.icon size={22} />
                  </div>
                  <h3 className="font-[Playfair_Display] text-3xl text-[#fff6e7]">{value.title}</h3>
                  <p className="mt-4 font-[DM_Sans] leading-8 text-[#F5E6C8]/70">{value.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-[36px] border border-white/10 bg-white/6 p-8 text-center backdrop-blur-2xl sm:p-12">
            <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">testimonials</p>
            <div className="relative mt-8 min-h-[260px] overflow-hidden">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-[Playfair_Display] text-[13rem] text-white/5">“</div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >
                  <p className="mx-auto max-w-3xl font-[Cormorant_Garamond] text-3xl italic leading-relaxed text-[#fff6e7] sm:text-4xl">
                    {testimonials[activeTestimonial].quote}
                  </p>
                  <div className="mt-10 space-y-2">
                    <p className="font-[DM_Sans] text-sm uppercase tracking-[0.3em] text-[#C9903A]">{testimonials[activeTestimonial].author}</p>
                    <p className="font-[DM_Sans] text-sm tracking-[0.2em] text-[#F5E6C8]/55">{testimonials[activeTestimonial].location}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 flex justify-center gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-2.5 rounded-full transition-all duration-500 ${index === activeTestimonial ? 'w-10 bg-[#C9903A]' : 'w-2.5 bg-white/20'}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">gallery</p>
                <h2 className="font-[Playfair_Display] text-4xl text-[#fff3dc] sm:text-5xl">Scenes from the quiet glow</h2>
              </div>
              <p className="max-w-2xl font-[DM_Sans] leading-8 text-[#F5E6C8]/70">
                A cinematic masonry collection inspired by warm café photography, tactile surfaces, drifting steam, and amber-lit ritual.
              </p>
            </div>

            <div className="grid auto-rows-[220px] gap-5 md:grid-cols-3">
              {galleryItems.map((item, index) => (
                <motion.button
                  key={item.title}
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => setSelectedGalleryItem(item)}
                  onMouseEnter={() => handleInteractiveEnter('VIEW')}
                  onMouseLeave={handleInteractiveLeave}
                  className={`group relative overflow-hidden rounded-[30px] border border-white/10 text-left shadow-[0_25px_80px_rgba(0,0,0,0.25)] ${item.size}`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_28%),linear-gradient(180deg,transparent,rgba(0,0,0,0.45))] transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-4 rounded-[24px] border border-[#C9903A]/0 transition duration-500 group-hover:border-[#C9903A]/55" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="font-[Playfair_Display] text-3xl text-[#fff7eb]">{item.title}</p>
                    <p className="mt-2 max-w-md translate-y-3 font-[DM_Sans] text-sm tracking-[0.16em] text-[#F5E6C8]/0 uppercase transition duration-500 group-hover:translate-y-0 group-hover:text-[#F5E6C8]/70">
                      {item.caption}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section id="reserve" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[34px] border border-white/10 bg-white/6 p-8 backdrop-blur-2xl lg:p-12">
              <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">reservation</p>
              <h2 className="mt-3 font-[Playfair_Display] text-4xl text-[#fff5e4] sm:text-5xl">Reserve your quiet table</h2>
              <p className="mt-6 max-w-xl font-[DM_Sans] leading-8 text-[#F5E6C8]/72">
                Tasting sessions are intentionally intimate. Reserve for solo ritual, conversation, or a curated coffee flight under warm gold light.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: CalendarDays, title: 'Curated Tastings', text: 'Daily reservation windows from 8:00 to 19:00.' },
                  { icon: Users, title: 'Private Tables', text: 'For individuals, dates, and parties up to six guests.' },
                  { icon: Clock3, title: '90-Minute Experience', text: 'Designed for unhurried service and sensory storytelling.' },
                  { icon: Coffee, title: 'Seasonal Pairings', text: 'Add pastries and reserve-only featured drinks on arrival.' },
                ].map((detail) => (
                  <div key={detail.title} className="rounded-[24px] border border-white/8 bg-black/10 p-5">
                    <detail.icon size={18} className="text-[#C9903A]" />
                    <h3 className="mt-4 font-[Playfair_Display] text-2xl text-[#fff7eb]">{detail.title}</h3>
                    <p className="mt-2 font-[DM_Sans] leading-7 text-[#F5E6C8]/68">{detail.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative rounded-[34px] border border-white/10 bg-white/6 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl lg:p-12">
              <AnimatePresence>
                {reservationSent ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="absolute inset-6 z-20 flex flex-col items-center justify-center rounded-[28px] border border-[#C9903A]/30 bg-[#1A0F0A]/92 text-center backdrop-blur-xl"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#C9903A]/30 bg-[#C9903A]/10 text-[#C9903A] shadow-[0_0_30px_rgba(201,144,58,0.2)]">
                      <Coffee size={34} />
                    </div>
                    <h3 className="mt-6 font-[Playfair_Display] text-4xl text-[#fff5e4]">Table reserved</h3>
                    <p className="mt-4 max-w-md font-[DM_Sans] leading-8 text-[#F5E6C8]/70">
                      Your request has been received. We’ll prepare the room, the roast, and the warm light.
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
              <form onSubmit={handleReservationSubmit} className="grid gap-5 sm:grid-cols-2">
                {[
                  { name: 'Name', type: 'text' },
                  { name: 'Email', type: 'email' },
                  { name: 'Date', type: 'date' },
                  { name: 'Time', type: 'time' },
                  { name: 'Party Size', type: 'number' },
                ].map((field) => (
                  <label key={field.name} className="group relative block">
                    <span className="mb-2 block font-[DM_Sans] text-xs uppercase tracking-[0.24em] text-[#F5E6C8]/50">{field.name}</span>
                    <input
                      required={field.name !== 'Party Size' ? true : false}
                      min={field.name === 'Party Size' ? 1 : undefined}
                      max={field.name === 'Party Size' ? 12 : undefined}
                      type={field.type}
                      placeholder={field.name}
                      className="w-full rounded-[20px] border border-white/10 bg-black/10 px-5 py-4 font-[DM_Sans] text-[#fff6e7] outline-none transition duration-500 placeholder:text-[#F5E6C8]/25 focus:border-[#C9903A]/60 focus:bg-black/20"
                    />
                  </label>
                ))}
                <label className="sm:col-span-2">
                  <span className="mb-2 block font-[DM_Sans] text-xs uppercase tracking-[0.24em] text-[#F5E6C8]/50">Special Requests</span>
                  <textarea
                    rows={5}
                    placeholder="Preferred seating, tasting notes, celebration details..."
                    className="w-full rounded-[20px] border border-white/10 bg-black/10 px-5 py-4 font-[DM_Sans] text-[#fff6e7] outline-none transition duration-500 placeholder:text-[#F5E6C8]/25 focus:border-[#C9903A]/60 focus:bg-black/20"
                  />
                </label>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    onMouseEnter={() => handleInteractiveEnter('SEND')}
                    onMouseLeave={handleInteractiveLeave}
                    className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#C9903A]/60 bg-[#C9903A] px-7 py-4 font-[DM_Sans] text-sm font-medium uppercase tracking-[0.25em] text-[#1A0F0A] transition duration-500 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(201,144,58,0.35)]"
                  >
                    Reserve Now <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(135deg,#23140d,#120905)] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
              <div className="h-full min-h-[420px] rounded-[28px] border border-white/8 bg-[radial-gradient(circle_at_20%_20%,rgba(201,144,58,0.2),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02)),linear-gradient(135deg,#1d110c,#0f0805)] p-8">
                <div className="relative h-full rounded-[24px] border border-[#C9903A]/18 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))]">
                  <div className="absolute left-[18%] top-[28%] h-14 w-14 rounded-full border-2 border-[#C9903A] bg-[#C9903A]/20 shadow-[0_0_28px_rgba(201,144,58,0.35)]" />
                  <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(245,230,200,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(245,230,200,0.09)_1px,transparent_1px)] [background-size:52px_52px]" />
                  <svg viewBox="0 0 500 320" className="absolute inset-0 h-full w-full opacity-60">
                    <path d="M30 220 C120 170, 180 120, 240 145 S360 220, 470 170" stroke="#C9903A" strokeWidth="2" fill="none" strokeDasharray="8 12" />
                    <path d="M65 85 C140 135, 225 70, 310 110 S400 160, 452 120" stroke="rgba(245,230,200,0.4)" strokeWidth="1.3" fill="none" />
                  </svg>
                  <div className="absolute bottom-6 left-6 rounded-full border border-white/10 bg-black/20 px-4 py-2 font-[DM_Sans] text-xs uppercase tracking-[0.28em] text-[#F5E6C8]/65 backdrop-blur-lg">
                    Soho Atelier · 214 Mercer Street
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[34px] border border-white/10 bg-white/6 p-8 backdrop-blur-2xl lg:p-12">
              <p className="font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">contact</p>
              <h2 className="mt-3 font-[Playfair_Display] text-4xl text-[#fff5e4] sm:text-5xl">Visit the studio</h2>
              <div className="mt-10 space-y-6">
                {[
                  { icon: MapPin, title: 'Address', value: '214 Mercer Street, SoHo, New York, NY 10012' },
                  { icon: Phone, title: 'Phone', value: '+1 (212) 555-0194' },
                  { icon: Mail, title: 'Email', value: 'reservations@noirbloom.coffee' },
                  { icon: Clock3, title: 'Opening Hours', value: 'Mon–Thu 8:00–19:00 · Fri–Sun 8:00–22:00' },
                ].map((info) => (
                  <div key={info.title} className="flex gap-4 rounded-[22px] border border-white/8 bg-black/10 p-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#C9903A]/30 bg-[#C9903A]/10 text-[#C9903A]">
                      <info.icon size={18} />
                    </div>
                    <div>
                      <p className="font-[DM_Sans] text-xs uppercase tracking-[0.28em] text-[#F5E6C8]/48">{info.title}</p>
                      <p className="mt-2 font-[DM_Sans] leading-7 text-[#fff4e0]">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[30px] border border-white/10 bg-white/6 px-6 py-10 text-center backdrop-blur-2xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#C9903A]/35 bg-[#C9903A]/10 text-[#C9903A] shadow-[0_0_24px_rgba(201,144,58,0.14)]">
            <Coffee size={22} />
          </div>
          <p className="font-[Playfair_Display] text-3xl text-[#fff4df]">Noir & Bloom Coffee</p>
          <p className="mt-2 font-[Cormorant_Garamond] text-2xl italic text-[#C9903A]">luxury artisan coffee studio</p>
          <div className="mx-auto my-8 h-px w-full max-w-xl bg-gradient-to-r from-transparent via-[#C9903A]/60 to-transparent" />
          <div className="flex flex-wrap justify-center gap-6 font-[DM_Sans] text-xs uppercase tracking-[0.28em] text-[#F5E6C8]/65">
            {['Home', 'Menu', 'Featured', 'About', 'Reserve', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition duration-500 hover:text-[#C9903A]">
                {item}
              </a>
            ))}
          </div>
          <div className="mt-8 flex justify-center gap-4 text-[#C9903A]">
            {[Instagram, Mail, Phone].map((Icon, index) => (
              <a
                key={index}
                href="#contact"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/10 transition duration-500 hover:-translate-y-1 hover:border-[#C9903A]/40"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
          <p className="mt-8 font-[DM_Sans] text-xs uppercase tracking-[0.22em] text-[#F5E6C8]/38">
            © 2026 Noir & Bloom Coffee. Crafted for the quiet moment.
          </p>
        </div>
      </footer>

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          animate={{ y: [0, -70, 0], opacity: [0, 0.6, 0], x: [0, particle.id % 2 === 0 ? 8 : -8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: particle.duration, delay: particle.delay, ease: 'easeInOut' }}
          className="pointer-events-none fixed bottom-[-5%] z-[2] rounded-full bg-[#C9903A]/55 blur-[1px]"
          style={{ left: particle.left, width: `${particle.size}px`, height: `${particle.size}px` }}
        />
      ))}

      <AnimatePresence>
        {selectedGalleryItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/80 px-4 backdrop-blur-xl"
            onClick={() => setSelectedGalleryItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.5 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-[34px] border border-white/10 bg-[#120905]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className={`aspect-[16/9] w-full bg-gradient-to-br ${selectedGalleryItem.gradient}`} />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_28%),linear-gradient(180deg,transparent,rgba(0,0,0,0.4))]" />
              <button
                type="button"
                onClick={() => setSelectedGalleryItem(null)}
                className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/25 text-[#F5E6C8] backdrop-blur-lg"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-10">
                <p className="font-[Playfair_Display] text-4xl text-[#fff7eb]">{selectedGalleryItem.title}</p>
                <p className="mt-3 max-w-2xl font-[DM_Sans] leading-8 text-[#F5E6C8]/72">{selectedGalleryItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default App
