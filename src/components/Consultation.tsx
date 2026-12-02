import { MessageCircle, ClipboardList, Microscope, ShoppingBag, CalendarCheck } from 'lucide-react'
import { waLink } from '../lib/contact'
import SectionHeader from './SectionHeader'

const STEPS = [
  {
    num: '01',
    icon: <CalendarCheck size={18} aria-hidden="true" />,
    title: 'Book a Consultation',
    desc: 'Reach out via WhatsApp or visit us at our Katsina location to schedule your session.',
  },
  {
    num: '02',
    icon: <ClipboardList size={18} aria-hidden="true" />,
    title: 'Understand Your Skin',
    desc: 'We discuss your skin type, concerns, current routine, lifestyle and goals.',
  },
  {
    num: '03',
    icon: <Microscope size={18} aria-hidden="true" />,
    title: 'Receive Recommendations',
    desc: 'Get personalized product recommendations specifically matched to your skin needs.',
  },
  {
    num: '04',
    icon: <ShoppingBag size={18} aria-hidden="true" />,
    title: 'Build Your Routine',
    desc: 'Leave with a clear, practical skincare routine you can follow with confidence.',
  },
]

const SKIN_CONCERNS = [
  'Oily & combination skin',
  'Dry & sensitive skin',
  'Hyperpigmentation & dark spots',
  'Anti-aging routines',
  'Acne-prone skin management',
]

export default function Consultation() {
  return (
    <section
      id="consultation"
      className="section-pad relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 70% 50% at 50% 100%, rgba(212,168,67,0.07) 0%, transparent 70%),
          var(--noir-900)
        `,
      }}
    >
      {/* Side decorative text */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 font-display text-[10rem] font-light text-gold-400/[0.03] select-none pointer-events-none whitespace-nowrap -rotate-90 hidden xl:block"
        aria-hidden="true"
      >
        Consultation
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: copy */}
          <div>
            <SectionHeader
              align="left"
              eyebrow="1-on-1 Skin Advice"
              title={
                <>
                  Skincare<br />
                  <span className="text-gold-gradient italic">Consultation</span>
                </>
              }
              className="mb-8"
            />
            <p className="font-body text-sm md:text-base text-cream-100/80 leading-relaxed mb-4">
              Stop buying products that sit unused on your shelf. In a quick consultation,
              we look at your skin type, concerns, and budget so you only buy what your
              routine actually needs.
            </p>
            <p className="font-body text-sm md:text-base text-cream-100/80 leading-relaxed mb-8">
              Start from scratch or fix an existing routine with clear morning and night steps.
            </p>

            {/* Targets */}
            <ul className="space-y-2.5 mb-10">
              {SKIN_CONCERNS.map(item => (
                <li key={item} className="flex items-center gap-3 font-body text-sm text-cream-100/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 flex-shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={waLink("Hi Eimaan Maison, I'd like to book a skincare consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              id="consultation-book-cta"
              aria-label="Book a personalized skincare consultation on WhatsApp (opens in new tab)"
              className="btn-gold"
            >
              <MessageCircle size={15} aria-hidden="true" />
              Book via WhatsApp
            </a>
          </div>

          {/* Right: numbered vertical timeline */}
          <ol className="relative space-y-8 pl-2">
            {STEPS.map((step, index) => (
              <li key={step.num} className="relative flex items-start gap-5">
                {/* Connecting vertical line */}
                {index < STEPS.length - 1 && (
                  <span
                    className="absolute left-5 top-11 bottom-[-2rem] w-px bg-gold-400/20"
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 w-10 h-10 bg-noir-900 border border-gold-400/35 flex items-center justify-center text-gold-400 flex-shrink-0">
                  {step.icon}
                </div>
                <div className="pt-1">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="font-display text-xs tracking-widest text-gold-300">{step.num}</span>
                    <h3 className="font-display text-xl text-cream-100">{step.title}</h3>
                  </div>
                  <p className="font-body text-sm text-cream-100/80 leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
