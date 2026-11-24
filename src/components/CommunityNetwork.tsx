import { useEffect, useRef, useState } from 'react'
import { Globe2, GraduationCap, Microscope, UsersRound } from 'lucide-react'

const focusAreas = [
  {
    title: 'A growing science community',
    description: 'Professors, researchers and learners sharing knowledge across generations.',
    icon: GraduationCap,
  },
  {
    title: 'African-led research',
    description: 'Ideas and innovation across health, agriculture, AI and frontier sciences.',
    icon: Microscope,
  },
  {
    title: 'Connections without borders',
    description: 'Webinars, mentorship and partnerships linking African talent worldwide.',
    icon: Globe2,
  },
  {
    title: 'Building a stronger future',
    description: 'Collaboration that grows scientific opportunity and capacity across Africa.',
    icon: UsersRound,
  },
]

export function CommunityNetwork() {
  const counterRef = useRef<HTMLDivElement>(null)
  const [memberCount, setMemberCount] = useState(0)

  useEffect(() => {
    const counter = counterRef.current
    if (!counter) return

    let frameId = 0
    const showFinalCount = () => setMemberCount(1000)

    if (!('IntersectionObserver' in window)) {
      showFinalCount()
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return

      observer.disconnect()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        showFinalCount()
        return
      }

      const startTime = performance.now()
      const duration = 1800
      const updateCount = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const easedProgress = 1 - Math.pow(1 - progress, 3)
        setMemberCount(Math.floor(easedProgress * 1000))

        if (progress < 1) {
          frameId = window.requestAnimationFrame(updateCount)
        }
      }

      frameId = window.requestAnimationFrame(updateCount)
    }, { threshold: 0.35 })

    observer.observe(counter)

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <section
      id="community"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
      aria-labelledby="community-heading"
    >
      <div className="container relative z-10 mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-20">
          <div>
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-gray-500">
                Pan-African Network
              </span>
            </div>

            <h2
              id="community-heading"
              className="mb-6 text-4xl font-black leading-tight text-gray-900 sm:text-5xl lg:text-6xl"
            >
              African science, <span className="text-emerald-700">connected.</span>
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-gray-600">
              We bring Africa’s scientific community together to share knowledge,
              advance homegrown ideas and create opportunities through collaboration.
            </p>

            <div
              ref={counterRef}
              className="mt-10 border-l-4 border-emerald-600 pl-5"
              role="img"
              aria-label="More than 1,000 community members"
            >
              <div aria-hidden="true" className="text-5xl font-black tracking-tight text-gray-900 sm:text-6xl">
                {memberCount.toLocaleString()}<span className="text-emerald-700">+</span>
              </div>
              <p aria-hidden="true" className="mt-1 text-sm font-semibold uppercase tracking-wider text-gray-500">
                community members and growing
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {focusAreas.map(({ title, description, icon: Icon }, index) => (
              <article
                key={title}
                className={`rounded-2xl border border-gray-100 bg-gray-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-lg ${
                  index % 2 === 1 ? 'sm:translate-y-8' : ''
                }`}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
