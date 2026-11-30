export default function Marquee({ children, speed = 40, reverse = false, className = '', gap = 'gap-3' }) {
  return (
    <div className={`marquee-host ${className}`}>
      <div
        className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}
        style={{ '--speed': `${speed}s` }}
      >
        <div className={`flex shrink-0 items-center ${gap} pr-3`}>{children}</div>
        <div className={`flex shrink-0 items-center ${gap} pr-3`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
