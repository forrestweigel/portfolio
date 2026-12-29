/** A fan of cubic curves with a twist on either side of the portrait. */
export function HeroLines() {
  return (
    <svg className="hero-lines" viewBox="0 0 1000 700" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden>
      {Array.from({ length: 72 }, (_, index) => {
        const t = index / 71
        const depth = (t - 0.5) * 4
        return (
          <path
            key={index}
            style={{ translate: `calc(var(--x, 0px) * ${depth}) calc(var(--y, 0px) * ${depth})` }}
            d={`M-100 ${630 - 500 * t}
               C210 ${30 + 530 * t} 330 ${960 - 530 * t} 530 ${390 - 300 * t}
               S820 ${640 + 260 * t} 1100 ${-210 + 500 * t}`}
          />
        )
      })}
    </svg>
  )
}
