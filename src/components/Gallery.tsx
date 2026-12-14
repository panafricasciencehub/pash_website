import { Wrench } from 'lucide-react';

export function Gallery() {
  return (
    <section id="gallery" className="relative py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-3 h-3 bg-accent-emerald rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Our Gallery
            </span>
            <div className="w-3 h-3 bg-accent-blue rounded-full animate-pulse" />
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-gray-900">
            Moments in Pictures &amp; Videos
          </h2>
        </div>

        <div
          role="status"
          className="mx-auto flex max-w-4xl flex-col items-center rounded-3xl border border-accent-blue/20 bg-gradient-to-br from-accent-blue/5 to-accent-emerald/10 px-8 py-16 text-center"
        >
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white text-accent-blue shadow-sm">
            <Wrench className="h-8 w-8" aria-hidden="true" />
          </div>
          <h3 className="mb-3 text-2xl font-bold text-gray-900">
            Gallery Under Maintenance
          </h3>
          <p className="max-w-xl text-gray-600">
            We&apos;re working on improving our gallery. Please check back soon.
          </p>
        </div>
      </div>
    </section>
  );
}
