import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import plantScanImg from '../assets/plantScanImg.png'
import floraImg from '../assets/flora.png'


/* ------------------------------------------------------------------ */
/*  Scroll animation config: clip1 (97) -> clip2 (97) -> clip3 (97)    */
/*  Frames live in  public/frames/0001.webp ... 0291.webp              */
/* ------------------------------------------------------------------ */
const TOTAL = 291
const src = (i: number): string => `/frames/${String(i + 1).padStart(4, '0')}.webp`

// Same font as before (Anton). Written as an arbitrary-value class so no
// tailwind.config change is needed.
const DISPLAY = "font-['Anton',Impact,'Arial_Narrow',sans-serif]"

/* ================================================================== */
/*  SECTION 1: HERO                                                    */
/* ================================================================== */
const lines: string[] = [
    'SCAN THE PLANT',
    'DETECT DISEASE',
    'INSTANT SOLUTION',
    '& A FERTILIZER SHOP',
]

/* The headline. Rendered twice (white-on-black and black-on-white)
   so the colour flips exactly where the curve passes through the text. */
function Headline() {
    return (
        <div className="min-h-screen w-full flex items-center">
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-16">
                <h1
                    className={`${DISPLAY} uppercase
 text-[11vw] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl
 leading-[1.02] tracking-tight`}
                >
                    {lines.map((line) => (
                        <span key={line} className=" block whitespace-nowrap">{line}</span>
                    ))}
                </h1>
            </div>
        </div>
    )
}

function Hero() {
    return (
        <section className="relative w-full overflow-hidden text-white">
            {/* Curve shape (bottom-left -> top-right). White area is above/left of it. */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                    <clipPath id="whiteClip" clipPathUnits="objectBoundingBox">
                        <path d="M0,1 C0.16,0.98 0.26,0.78 0.33,0.58 C0.42,0.34 0.62,0.14 1,0 L0,0 Z" />
                    </clipPath>
                </defs>
            </svg>

            {/* Layer 1: black background, white text (right side of the curve) */}
            <Headline />

            {/* Layer 2: white portion, black text (left side of the curve) */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-white text-[#023322]"
                style={{ clipPath: 'url(#whiteClip)', WebkitClipPath: 'url(#whiteClip)' }}
            >
                <Headline />
            </div>
        </section>
    )
}

/* ================================================================== */
/*  SECTION 2: SCAN & DETECT DISEASE (content on the right half)       */
/* ================================================================== */
function ScanDetect() {
    const navigate = useNavigate()
    return (
        <section className="mt-56 lg:mt-86 w-full text-white min-h-screen flex items-center">
            <div className="w-full flex">
                <div className="hidden md:block md:w-1/2" />
                <div className="w-full md:w-1/2 px-5 sm:px-8 lg:px-12 py-16">
                    <p className="text-xs sm:text-sm tracking-[0.25em] uppercase text-white">
                        Plant Scanner
                    </p>

                    <h2
                        className={`${DISPLAY} uppercase text-white mt-3
                       text-[11vw] sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl
                       leading-[1.02] tracking-tight`}
                    >
                        <span className="block whitespace-nowrap">SCAN &amp;</span>
                        <span className="block whitespace-nowrap text-[#42d369]">DETECT DISEASE</span>
                    </h2>

                    <p className="mt-6 text-base sm:text-lg leading-relaxed text-white">
                        Point your phone camera at a leaf and our scanner checks it for
                        signs of disease within seconds. You get the name of the problem,
                        a simple treatment plan and the right fertilizer or spray,
                        available right here in our shop.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate('/agent')}
                        className="group mt-8 inline-flex items-center gap-4 rounded-full border border-white
                       pl-7 pr-2 py-2 text-black bg-[#42d369] text-sm font-semibold uppercase tracking-widest
                       transition-colors hover:bg-white hover:text-black"
                    >
                        <span>Scan now</span>
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-current ">
                            <svg viewBox="0 0 24 24" className="h-5 w-5 " fill="none" stroke="currentColor"
                                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M7 17L17 7M9 7h8v8" />
                            </svg>
                        </span>
                    </button>
                </div>
            </div>
        </section>
    )
}

/* ================================================================== */
/*  SECTION 3: GET SOLUTION & BUY FERTILIZER (content on the left half)*/
/* ================================================================== */
interface Product {
    name: string
    brand: string
    price: number
    color: string
    dark: string
    label: string
    sub: string
    desc: string
}

const products: Product[] = [
    {
        name: 'Plant Power', brand: 'GreenGrow Industries', price: 399, color: '#8dc63f', dark: '#5f9a1f', label: 'VERMI', sub: 'COMPOST',
        desc: 'Premium vermicompost that enriches soil, improves root growth and keeps plants healthy.'
    },
    {
        name: 'GrowMax', brand: 'NatureCare Pvt. Ltd.', price: 499, color: '#2f9e57', dark: '#1d7a3f', label: 'NPK', sub: '20:20:20',
        desc: 'Balanced all-purpose plant food for strong leaves, steady growth and better yield.'
    },
    {
        name: 'Organic Bloom', brand: 'Green Earth Organics', price: 349, color: '#e6b422', dark: '#b88a0c', label: 'BLOOM', sub: 'ORGANIC',
        desc: 'An organic fertilizer formulated to support flowering plants and healthier fruiting.'
    },
]

interface BagProps {
    color: string
    dark: string
    label: string
    sub: string
}

function Bag({ color, dark, label, sub }: BagProps) {
    return (
        <svg viewBox="0 0 100 120" className="w-full h-full" role="img" aria-label="Fertilizer bag">
            <ellipse cx="50" cy="112" rx="38" ry="5" fill="#000" opacity="0.12" />
            <path d="M14 14 L86 14 L90 104 Q50 112 10 104 Z" fill={color} />
            <path d="M14 14 L86 14 L87 24 L13 24 Z" fill={dark} />
            <path d="M14 18 h72" stroke="#fff" strokeOpacity="0.35" strokeDasharray="2 2" />
            <rect x="24" y="40" width="52" height="46" rx="6" fill="#fff" opacity="0.92" />
            <text x="50" y="62" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="15" fill={dark}>{label}</text>
            <text x="50" y="78" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="9" fill="#333">{sub}</text>
        </svg>
    )
}

function ProductCard({ p }: { p: Product }) {
    return (
        <div
            tabIndex={0}
            className="group relative flex-1 min-w-[160px] rounded-2xl overflow-hidden bg-white text-[#1b2b22]
                 shadow-lg outline-none focus:ring-2 focus:ring-white/70"
        >
            <span className="absolute top-2 right-2 z-10 rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold shadow">
                VIEW
            </span>
            <div className="h-32 sm:h-36 px-4 pt-4 bg-white">
                <Bag color={p.color} dark={p.dark} label={p.label} sub={p.sub} />
            </div>
            <div className="bg-[#f6f4ee] px-3 py-3">
                <h3 className="text-sm font-semibold leading-tight">{p.name}</h3>
                <p className="text-[10px] text-[#5b6b62] mt-0.5">{p.brand}</p>
                <p className="text-sm font-bold mt-2">&#8377;{p.price}.00</p>
            </div>

            {/* hover / tap details panel */}
            <div
                className="absolute inset-x-1.5 bottom-1.5 rounded-xl border border-emerald-400/40
                   bg-[#12302a]/95 p-3 text-white opacity-0 translate-y-2 pointer-events-none
                   transition-all duration-200
                   group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto
                   group-focus:opacity-100 group-focus:translate-y-0 group-focus:pointer-events-auto"
            >
                <div className="flex items-start justify-between gap-1">
                    <h4 className="text-sm font-semibold text-emerald-400 leading-tight">{p.name}</h4>
                    <span className="text-xs font-bold">&#8377;{p.price}</span>
                </div>
                <p className="text-[10px] text-white/70">{p.brand}</p>
                <p className="mt-1.5 text-[10px] leading-snug text-white/80 line-clamp-3">{p.desc}</p>
                <div className="mt-2 flex flex-col gap-1.5">
                    <button className="rounded-full border border-emerald-400 py-1 text-[10px] text-emerald-400">View Details</button>
                    <button className="rounded-full bg-[#f6f4ee] py-1 text-[10px] font-semibold text-black">Add to Cart</button>
                </div>
            </div>
        </div>
    )
}

function BuyFertilizer() {
    const navigate = useNavigate()
    return (
        <section className="w-full text-white min-h-screen flex items-center">
            <div className="w-full flex">
                <div className="w-full md:w-1/2 px-5 sm:px-8 lg:px-12 py-16">
                    <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-white mb-4">
                        Fertilizer Shop
                    </p>

                    <h2
                        className={`${DISPLAY} uppercase text-white
                       text-[11vw] sm:text-7xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl
                       leading-[1.02] tracking-tight`}
                    >
                        <span className="block whitespace-nowrap">GET SOLUTION &amp;</span>
                        <span className="block whitespace-nowrap text-[#42d369]">BUY FERTILIZER</span>
                    </h2>

                    <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-white">
                        Once the scan finds the problem, you do not have to look any further.
                        Choose from trusted fertilizers and plant care products matched to your
                        crop, compare prices and add them to your cart in a few taps.
                    </p>

                    {/* cards + show more, all in one row */}
                    {/* cards + show more: stacked on phone, one row on desktop */}
                    <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-3 md:w-[calc(100%+10rem)]">
                        <div className="flex flex-1 gap-3 overflow-x-auto snap-x pb-2">
                            {products.map((p) => (
                                <ProductCard key={p.name} p={p} />
                            ))}
                        </div>
                        <button
                            type="button"
                            onClick={() => navigate('/store')}
                            className="shrink-0 self-center md:self-auto flex flex-row md:flex-col items-center gap-3 md:gap-2 text-white group/more">
                            <span className="grid h-12 w-12 place-items-center rounded-full border border-white text-lg
                         transition-colors group-hover/more:bg-white group-hover/more:text-black">
                                &rarr;
                            </span>
                            <span className="text-[10px] font-semibold uppercase tracking-widest">Show more</span>
                        </button>
                    </div>
                </div>
                <div className="hidden md:block md:w-1/2 pointer-events-none" />
            </div>
        </section>
    )
}

/* ================================================================== */
/*  SECTION 4: PLANT HEALTH TRACKER + VOICE ASSISTANT                  */
/*  Two matching columns. Left = text then box, right = box then text. */
/* ================================================================== */
interface InfoColumnProps {
    title: string[]
    desc: string
    image: string
    alt: string
    boxFirst?: boolean
}

function InfoColumn({ title, desc, image, alt, boxFirst = false }: InfoColumnProps) {
    const box = (
        <div className="w-full aspect-square overflow-hidden rounded-3xl border border-white/40 bg-white/5">
            <img
                src={image}
                alt={alt}
                loading="lazy"
                className="block w-full h-full object-cover"
            />
        </div>
    )

    const text = (
        <div>
            <h2
                className={`${DISPLAY} uppercase text-white
                   text-[11vw] sm:text-6xl md:text-3xl lg:text-5xl xl:text-6xl 2xl:text-7xl
                   leading-[1.02] tracking-tight`}
            >
                {title.map((t, i) => (
                    <span
                        key={t}
                        className={`block whitespace-nowrap ${i === 1 ? 'text-[#42d369]' : ''}`}
                    >
                        {t}
                    </span>
                ))}
            </h2>
            <p className="mt-5 max-w-md text-sm sm:text-base leading-relaxed text-white">{desc}</p>
        </div>
    )

    return (
        <div className="w-full md:w-[32%] flex flex-col gap-8">
            {boxFirst ? <>{box}{text}</> : <>{text}{box}</>}
        </div>
    )
}

function HealthTracker() {
    return (
        <section className="w-full text-white min-h-screen flex items-center">
            <div className="w-full px-5 sm:px-8 lg:px-12 py-16">
                <div className="flex flex-col md:flex-row md:justify-between gap-16">
                    <InfoColumn
                        image={plantScanImg}
                        alt="PlantScan Hub app showing saved plant diagnosis sessions"
                        title={['PLANT', 'HEALTH TRACKER']}
                        desc="Keep an eye on every plant in one place. Track growth, past scans and treatments, and see how your plants recover over time."
                    />
                    <InfoColumn
                        boxFirst
                        image={floraImg}
                        alt="Flora AI voice assistant listening during a plant consultation"
                        title={['VOICE', 'ASSISTANT']}
                        desc="Just speak to ask about a disease, a treatment or a fertilizer. Get clear answers hands-free, right when you are in the field."
                    />
                </div>
            </div>
        </section>
    )
}

/* ================================================================== */
/*  FLOATING BUTTON: "+" turns into "Take a Photo" on hover            */
/* ================================================================== */
/* curved "flare" joining the button to the screen edge */
function Flare({ className }: { className: string }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true"
            className={`pointer-events-none absolute right-0 h-4 w-4 sm:h-6 sm:w-6 ${className}`}>
            <path d="M0 23.5 C14 23.5 23.5 14 23.5 0 H24 V24 H0 Z"
                className="fill-[#42d369] transition-colors duration-300 group-hover:fill-white" />
            <path d="M0 23.5 C14 23.5 23.5 14 23.5 0" fill="none" className="stroke-white" strokeWidth="1" />
        </svg>
    )
}

function FloatingPhotoButton() {
    const navigate = useNavigate()
    return (
        <button
            type="button"
            onClick={() => navigate('/agent')}
            aria-label="Take a photo"
            className="group fixed bottom-6 right-0 sm:bottom-12 z-50 flex h-11 sm:h-14 items-center
                       rounded-l-full border border-r-0 border-white bg-[#42d369] text-black shadow-lg
                       transition-colors duration-300 hover:bg-white"
        >
            <Flare className="bottom-full" />
            <Flare className="top-full -scale-y-100" />

            {/* circled plus: visible normally, shrinks away on hover */}
            <span
                className="flex h-full w-20 sm:w-32 items-center overflow-hidden pl-1.5 transition-all duration-300
                           group-hover:w-0 group-hover:pl-0 group-hover:opacity-0
                           group-focus-visible:w-0 group-focus-visible:pl-0 group-focus-visible:opacity-0"
            >
               
                    <svg viewBox="0 0 24 24" className="mx-2 h-5 w-5 sm:h-9 sm:w-9" fill="currentColor" aria-hidden="true">
                        {/* camera body with lens ring */}
                        <path fillRule="evenodd"
                            d="M8.500 4H14v2h1.500v3.500H20a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.500Z
           M7 13.500a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0-9 0Z" />
                        {/* lens centre */}
                        <circle cx="11.5" cy="13.5" r="2.5" />
                        {/* plus at top right */}
                        <path d="M19.5 1.5v7M16 5h7" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
               
            </span>

            {/* text: hidden normally, expands on hover */}
            <span
                className="max-w-0 overflow-hidden whitespace-nowrap text-xs sm:text-sm font-semibold uppercase
                           tracking-widest opacity-0 transition-all duration-300
                           group-hover:max-w-[14rem] group-hover:px-4 sm:group-hover:px-6 group-hover:opacity-100
                           group-focus-visible:max-w-[14rem] group-focus-visible:px-4 group-focus-visible:opacity-100"
            >
                Take a Photo
            </span>
        </button>
    )
}

/* ================================================================== */
/*  HOME PAGE: scroll-scrubbed frame animation behind the whole page   */
/* ================================================================== */
export default function HomePage() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const pageRef = useRef<HTMLDivElement | null>(null)

    // Load the Anton font (same font as before)
    useEffect(() => {
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = 'https://fonts.googleapis.com/css2?family=Anton&display=swap'
        document.head.appendChild(link)
        return () => {
            link.remove()
        }
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const images: HTMLImageElement[] = new Array(TOTAL)
        let current = 0 // smoothed frame position
        let target = 0 // frame position from scroll
        let lastDrawn = -1
        let raf = 0

        const isReady = (im?: HTMLImageElement): im is HTMLImageElement =>
            !!im && im.complete && im.naturalWidth > 0

        const draw = (pos: number) => {
            const idx = Math.round(pos)
            // fall back to nearest loaded frame so there is never a blank flash
            let img: HTMLImageElement | undefined = images[idx]
            if (!isReady(img)) {
                img = undefined
                for (let d = 1; d < TOTAL; d++) {
                    const a = images[idx - d]
                    const b = images[idx + d]
                    if (isReady(a)) { img = a; break }
                    if (isReady(b)) { img = b; break }
                }
            }
            if (!img) return
            lastDrawn = idx
            // "cover": fills the screen edge to edge; scale depends only on viewport, never on scroll
            const cw = canvas.width
            const ch = canvas.height
            const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
            const w = img.naturalWidth * s
            const h = img.naturalHeight * s
            ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
        }

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = Math.round(window.innerWidth * dpr)
            canvas.height = Math.round(window.innerHeight * dpr)
            lastDrawn = -1
            draw(current)
        }

        const readScroll = () => {
            const page = pageRef.current
            // the animation ends where the page content ends (the footer is not counted)
            const end = page
                ? page.getBoundingClientRect().bottom + window.scrollY
                : document.documentElement.scrollHeight
            const max = end - window.innerHeight
            const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
            target = p * (TOTAL - 1)
        }
        const onResize = () => {
            resize()
            readScroll()
        }

        const tick = () => {
            // eased follow = smooth, inertial playback
            current += (target - current) * 0.12
            if (Math.abs(target - current) < 0.005) current = target
            if (Math.round(current) !== lastDrawn) draw(current)
            raf = requestAnimationFrame(tick)
        }

        // load frames in order so the start is ready first
        for (let i = 0; i < TOTAL; i++) {
            const im = new Image()
            im.decoding = 'async'
            im.src = src(i)
            if (i === 0) im.onload = () => draw(current)
            images[i] = im
        }

        resize()
        readScroll()
        current = target
        window.addEventListener('resize', onResize)
        window.addEventListener('scroll', readScroll, { passive: true })

        // page height can change (fonts, layout), so keep the scroll range in sync
        const ro = new ResizeObserver(readScroll)
        if (pageRef.current) ro.observe(pageRef.current)

        raf = requestAnimationFrame(tick)

        return () => {
            cancelAnimationFrame(raf)
            ro.disconnect()
            window.removeEventListener('resize', onResize)
            window.removeEventListener('scroll', readScroll)
        }
    }, [])

    return (
        <main className="relative min-h-screen bg-black">
            <Navbar />

            {/* Scroll-scrubbed frame animation (fixed behind the whole page) */}
            <canvas ref={canvasRef} className="fixed inset-0 z-0 block h-screen w-screen" />
            {/* dim layer so white text stays readable; change bg-black/35 to adjust */}
            <div className="pointer-events-none fixed inset-0 z-0 bg-black/35" />

            {/* Page content, exactly as designed */}
            <div ref={pageRef} className="relative z-10 flex flex-col gap-28 sm:gap-40 lg:gap-56">
                <Hero />
                <ScanDetect />
                <BuyFertilizer />
                <HealthTracker />
            </div>

            <div className="relative z-10 bg-black">
                <Footer />
            </div>
            <FloatingPhotoButton />
        </main>
    )
}
