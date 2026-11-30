import Reveal from './Reveal'
import SplitWords from './SplitWords'

/**
 * Editorial section header: tag → huge two-line title (second line stroked) → note.
 */
export default function SectionHead({ tag, title, stroke, note, className = '', children }) {
  return (
    <Reveal className={className}>
      <div className="relative flex flex-col gap-7 border-b border-line pb-10 lg:pb-14">
        <span className="sys-tag">{tag}</span>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-display text-[2.6rem] leading-[0.92] font-semibold uppercase tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
            <SplitWords words={title.split(' ')} delay={0.05} />
            {stroke && (
              <>
                <br />
                <SplitWords words={stroke.split(' ')} wordClassName="text-stroke" delay={0.18} />
              </>
            )}
          </h2>
          <div className="flex shrink-0 flex-col gap-3 lg:max-w-[280px] lg:items-end lg:text-right">
            {note && (
              <p className="max-w-[340px] font-mono text-[11px] leading-relaxed tracking-[0.12em] text-muted uppercase">
                {note}
              </p>
            )}
            {children}
          </div>
        </div>
        <span className="pointer-events-none absolute bottom-0 left-0 h-px w-28 bg-gradient-to-r from-accent via-accent2 to-transparent" />
      </div>
    </Reveal>
  )
}
