import { site } from '@/content/site'

/** The house seal, drawn like a royal mohur: two rings and the initial. */
export function Seal({ className, weight = 1 }: { className?: string; weight?: number }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="50" cy="50" r="47" strokeWidth={1.5 * weight} pathLength={1} />
      <circle cx="50" cy="50" r="40" strokeWidth={0.75 * weight} pathLength={1} />
      <text
        x="50"
        y="66"
        textAnchor="middle"
        fontFamily="var(--serif)"
        fontSize="48"
        fontWeight="300"
        fill="currentColor"
        stroke="none"
      >
        {site.name.charAt(0)}
      </text>
    </svg>
  )
}
