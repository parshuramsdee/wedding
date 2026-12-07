/** The company's own emblem, cut from its logo. It takes the text colour of whatever holds it. */
export function Seal({ className = '' }: { className?: string }) {
  return <span className={`seal ${className}`} aria-hidden="true" />
}
