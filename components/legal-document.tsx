import type { ReactNode } from "react"

type LegalDocumentProps = {
  title: string
  updatedAt: string
  intro: string
  sections: Array<{
    title: string
    paragraphs: string[]
  }>
  children?: ReactNode
}

export function LegalDocument({ title, updatedAt, intro, sections, children }: LegalDocumentProps) {
  return (
    <article className="mx-auto max-w-3xl">
      <header className="mb-8">
        <h1 className="font-montserrat mb-3 text-balance text-3xl font-bold text-foreground lg:text-4xl">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground">Ultima actualizare: {updatedAt}</p>
        <p className="mt-4 text-[15px] leading-relaxed text-foreground/90 sm:text-base">{intro}</p>
      </header>

      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-montserrat mb-3 text-xl font-semibold text-foreground">{section.title}</h2>
            <div className="space-y-3 text-[15px] leading-relaxed text-foreground/90 sm:text-base">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {children}
    </article>
  )
}
