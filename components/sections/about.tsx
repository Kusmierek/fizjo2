import { CheckCircle } from "lucide-react"

const qualifications = [
  "Dyplomowany fizjoterapeuta",
  "Certyfikowany terapeuta manualny",
  "Specjalista terapii czaszkowo-krzyzowej",
  "Certyfikat hirudoterapii medycznej",
  "Ciagly rozwoj i szkolenia",
]

export function AboutSection() {
  return (
    <section id="o-mnie" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg 
                      className="w-10 h-10 text-primary" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={1.5} 
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                      />
                    </svg>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Zdjecie terapeuty
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/5 rounded-full -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/5 rounded-full -z-10" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              O Mnie
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 text-balance">
              Pasja do pomagania i leczenia
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-8">
              <p>
                Witaj! Jestem dyplomowanym fizjoterapeuta z ponad 15-letnim doswiadczeniem 
                w pracy z pacjentami. Moja droga zawodowa rozpoczela sie od fascynacji 
                ludzkim cialem i jego zdolnoscia do samoregeneracji.
              </p>
              <p>
                Przez lata zdobyłem liczne certyfikaty i ukończyłem wiele specjalistycznych 
                szkolen, ktore pozwalaja mi oferowac kompleksowa opieke. Wierze, ze kazdy 
                pacjent jest wyjatkowy i wymaga indywidualnego podejscia.
              </p>
              <p>
                Moja filozofia opiera sie na holistycznym spojrzeniu na zdrowie - lacze 
                tradycyjne metody fizjoterapii z nowoczesnymi technikami, aby osiagnac 
                najlepsze rezultaty dla moich pacjentow.
              </p>
            </div>

            {/* Qualifications */}
            <div className="space-y-3">
              {qualifications.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
