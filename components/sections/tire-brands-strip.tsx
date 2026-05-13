const brands = ["Michelin", "Continental", "Pirelli", "Goodyear", "Bridgestone"]

export function TireBrandsStrip() {
  return (
    <section
      aria-label="Mărci anvelope"
      className="border-y border-border/50 bg-gradient-to-b from-zinc-100/90 to-zinc-50/80 py-4 sm:py-5"
    >
      <div className="container mx-auto px-4">
        <p className="mb-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground sm:text-[11px]">
          Montaj & consultanță pentru anvelope premium
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-1.5 sm:gap-x-10">
          {brands.map((name) => (
            <span
              key={name}
              className="font-montserrat text-[13px] font-semibold tracking-tight text-foreground/45 grayscale sm:text-sm"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
