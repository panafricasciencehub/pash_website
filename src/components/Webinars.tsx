import { useEffect, useState } from 'react'
import { Calendar, Target, Lightbulb, Clock, ChevronDown } from 'lucide-react'
import { supabase } from '@/integrations/supabase/client'
import { ImageWithFallback } from './figma/ImageWithFallback'
import digitalReadAnnouncement from '../assets/announcement-digital-read.png'
import intercityDairyAnnouncement from '../assets/announcement-intercity-dairy.png'

const announcementPosters = [
  {
    title: 'Digital Read',
    description: 'A global digital library for students, educators and researchers.',
    image: digitalReadAnnouncement,
    alt: 'Digital Read global digital library announcement poster',
  },
  {
    title: 'Intercity Dairy Farm',
    description: 'Manage your dairy farm online, anytime and anywhere.',
    image: intercityDairyAnnouncement,
    alt: 'Intercity Dairy Farm online farm management announcement poster',
  },
]

const webinars = [
  {
    id: 1,
    date: "4 December 2026",
    session: "First Friday",
    topic: "Indigenous Knowledge Meets Modern Science: A Powerful African Fusion",
    focus: "Traditional African knowledge and indigenous innovations; integration with modern research; scientific validation and preservation of traditional practices",
    outcome: "Promote cultural pride, scientific validation and the preservation of indigenous knowledge through modern scientific approaches.",
    color: "bg-accent-blue"
  },
  {
    id: 2,
    date: "25 December 2026",
    session: "Last Friday",
    topic: "Blockchain for Good: Securing Africa's Future in Finance, Land & Governance",
    focus: "Blockchain technology; digital finance and financial inclusion; land registration and digital records; transparency and governance innovation",
    outcome: "Encourage trust-building, transparency and technology-driven solutions in financial systems, land management and governance.",
    color: "bg-accent-purple"
  },
  {
    id: 3,
    date: "1 January 2027",
    session: "First Friday",
    topic: "Guardians of Eden: Tech-Powered Biodiversity Conservation Across Africa",
    focus: "African biodiversity and wildlife conservation; wildlife monitoring technologies; conservation systems; environmental monitoring and protection",
    outcome: "Connect biodiversity conservation with technological innovation and sustainable economic growth.",
    color: "bg-accent-emerald"
  },
  {
    id: 4,
    date: "29 January 2027",
    session: "Last Friday",
    topic: "Data is the New Oil: African Data Scientists Reshaping Nations",
    focus: "Data science and big data analytics; artificial intelligence; data-driven governance; applications of data in national development",
    outcome: "Highlight opportunities in data science careers and strengthen awareness of data-driven development.",
    color: "bg-accent-blue"
  },
  {
    id: 5,
    date: "5 February 2027",
    session: "First Friday",
    topic: "Smart Infrastructure: Engineering Resilient Cities for Africa's Youth",
    focus: "Smart cities; intelligent transport systems; urban engineering; sustainable infrastructure development",
    outcome: "Build awareness of future-ready infrastructure and engineering opportunities among African students.",
    color: "bg-accent-purple"
  },
  {
    id: 6,
    date: "26 March 2027",
    session: "Last Friday",
    topic: "Quantum Africa: Unlocking the Next Computing Revolution",
    focus: "Quantum computing; quantum physics; quantum cryptography; emerging applications of quantum technologies",
    outcome: "Introduce African students to quantum science and inspire interest in emerging computing technologies.",
    color: "bg-accent-emerald"
  },
  {
    id: 7,
    date: "2 April 2027",
    session: "First Friday",
    topic: "The Future of Medicine: Biotechnology, Drug Discovery & Precision Healthcare",
    focus: "Pharmaceutical biotechnology; drug discovery and development; genomics and precision medicine; emerging biomedical technologies",
    outcome: "Inspire students to pursue careers in biomedical research, pharmaceutical innovation and healthcare technology.",
    color: "bg-accent-blue"
  },
  {
    id: 8,
    date: "30 April 2027",
    session: "Last Friday",
    topic: "Beyond the Atom: Nanotechnology & Advanced Materials for Africa",
    focus: "Nanoscience and nanotechnology; advanced materials; materials engineering; industrial applications of nanotechnology",
    outcome: "Promote awareness of advanced materials research and its potential to transform African industries.",
    color: "bg-accent-purple"
  },
  {
    id: 9,
    date: "7 May 2027",
    session: "First Friday",
    topic: "Africa's Next Generation of Engineers: Building Indigenous Technologies",
    focus: "Engineering innovation; local manufacturing; robotics and automation; product development and industrialisation",
    outcome: "Encourage homegrown engineering solutions and strengthen innovation-driven entrepreneurship.",
    color: "bg-accent-emerald"
  },
  {
    id: 10,
    date: "28 May 2027",
    session: "Last Friday",
    topic: "The Future of Agriculture: AI, Biotechnology & Food Security",
    focus: "Agricultural biotechnology; precision agriculture; artificial intelligence in farming; sustainable food production",
    outcome: "Equip students with knowledge of emerging agricultural technologies and their contribution to African food security.",
    color: "bg-accent-blue"
  },
  {
    id: 11,
    date: "4 June 2027",
    session: "First Friday",
    topic: "The Human Brain: Neuroscience, Genetics & the Future of Human Health",
    focus: "Neuroscience; human genetics; neurological disorders; emerging biomedical research",
    outcome: "Develop student interest in neuroscience, genetics and advanced medical research.",
    color: "bg-accent-purple"
  },
  {
    id: 12,
    date: "25 June 2027",
    session: "Last Friday",
    topic: "Africa in the Global Space Economy: Satellites, Exploration & Space Technology",
    focus: "Satellite engineering; Earth observation; space exploration; space technology applications",
    outcome: "Inspire participation in space science and strengthen awareness of opportunities within Africa's growing space economy.",
    color: "bg-accent-emerald"
  },
  {
    id: 13,
    date: "2 July 2027",
    session: "First Friday",
    topic: "Cybersecurity & Digital Sovereignty: Protecting Africa's Digital Future",
    focus: "Cybersecurity; data protection; digital infrastructure; information security",
    outcome: "Promote cybersecurity awareness and develop interest in digital security careers.",
    color: "bg-accent-blue"
  },
  {
    id: 14,
    date: "30 July 2027",
    session: "Last Friday",
    topic: "From Research to Reality: Commercialising African Scientific Discoveries",
    focus: "Research commercialisation; intellectual property; technology transfer; innovation funding and startup development",
    outcome: "Encourage researchers and students to transform scientific discoveries into practical products, businesses and marketable innovations.",
    color: "bg-accent-purple"
  }
];

export function Webinars() {
  const [announcementImage, setAnnouncementImage] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    async function loadAnnouncement() {
      const { data, error } = await supabase
        .from('announcements')
        .select('image_path')
        .eq('id', true)
        .maybeSingle()

      if (!active) return
      if (error) {
        console.error('Could not load announcement', error)
        return
      }

      setAnnouncementImage(
        data ? supabase.storage.from('images').getPublicUrl(data.image_path).data.publicUrl : null
      )
    }

    void loadAnnouncement()
    return () => {
      active = false
    }
  }, [])

  return (
    <section
      id="webinars"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/60 py-16 sm:py-24"
    >
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="container relative z-10 mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Pan-African Science Hub
            </div>
            <h2 className="text-3xl font-black leading-tight tracking-tight text-gray-950 sm:text-5xl">
              African Frontier Awareness
              <span className="block text-emerald-700">Webinar Series</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
              Explore the ideas and technologies shaping Africa’s future.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-700 shadow-sm">
              <Calendar className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              December 2026 – August 2027
            </span>
            <span className="rounded-xl bg-emerald-800 px-4 py-3 text-white shadow-sm">
              {webinars.length} sessions
            </span>
          </div>
        </div>

        <section aria-labelledby="announcements-heading" className="mb-10">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Updates</p>
              <h3 id="announcements-heading" className="mt-1 text-2xl font-black text-gray-900">
                Announcements
              </h3>
            </div>
            <p className="text-sm text-gray-500">News and opportunities from our community.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {announcementPosters.map((announcement) => (
              <article
                key={announcement.title}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[4/3] bg-gray-50 p-2">
                  <img
                    src={announcement.image}
                    alt={announcement.alt}
                    className="h-full w-full rounded-xl object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-gray-900">{announcement.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{announcement.description}</p>
                </div>
              </article>
            ))}

            {announcementImage && (
              <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                <div className="aspect-[4/3] bg-gray-50 p-2">
                  <ImageWithFallback
                    src={announcementImage}
                    alt="Latest announcement"
                    className="h-full w-full rounded-xl object-contain"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-gray-900">Latest update</h4>
                </div>
              </article>
            )}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {webinars.map((webinar) => (
            <article
              key={webinar.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg sm:p-6"
            >
              <div className={`absolute inset-x-0 top-0 h-1 ${webinar.color}`} />

              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {webinar.date}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-600">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {webinar.session}
                </span>
              </div>

              <h3 className="mb-4 text-lg font-extrabold leading-snug text-gray-900 transition-colors group-hover:text-emerald-800 sm:text-xl">
                {webinar.topic}
              </h3>

              <details className="mt-auto border-t border-gray-100 pt-3">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-emerald-800">
                  Session details
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="mt-4 space-y-4">
                  <div className="flex items-start gap-3">
                    <Target className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-800">Core focus</h4>
                      <p className="text-sm leading-relaxed text-gray-600">{webinar.focus}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                    <div>
                      <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-gray-800">Expected outcome</h4>
                      <p className="text-sm leading-relaxed text-gray-600">{webinar.outcome}</p>
                    </div>
                  </div>
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
