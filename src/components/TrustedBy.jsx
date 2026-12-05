import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'
import { brandLockups } from './ui/BrandLogos'

export default function TrustedBy() {
  return (
    <section aria-label="Trusted by innovative brands" className="relative border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:gap-12 lg:py-14">
          <Reveal y={12} className="flex shrink-0 items-center gap-4">
            <span className="font-mono text-[9px] tracking-[0.22em] text-muted uppercase">
              Trusted in production by
            </span>
            <span className="hidden h-px w-10 bg-line2 lg:block" />
          </Reveal>

          <div className="flex flex-1 flex-wrap items-center gap-x-12 gap-y-8 sm:gap-x-16 lg:justify-between">
            {brandLockups.map(({ name, Component, meta, href }, i) => (
              <motion.a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`Visit ${name}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.55, delay: 0.15 + i * 0.12 }}
                whileHover={{ y: -4 }}
                className="group flex cursor-pointer flex-col gap-2 opacity-90 transition-all duration-500 hover:opacity-100"
              >
                <Component className="h-8 sm:h-9" />
                <span className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase transition-colors duration-300 group-hover:text-accent2">
                  {meta}
                </span>
              </motion.a>
            ))}
          </div>

          <Reveal y={12} delay={0.3} className="hidden shrink-0 xl:block">
            <span className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 align-middle" />
              3 systems live · 24/7
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
