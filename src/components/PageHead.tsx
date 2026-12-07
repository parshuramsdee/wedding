export function PageHead({ label, title, lede }: { label: string; title: string; lede?: string }) {
  return (
    <header className="page-head grid">
      <p className="label">{label}</p>
      <h1>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
    </header>
  )
}
