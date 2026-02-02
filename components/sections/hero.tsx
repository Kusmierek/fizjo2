import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { SocialLinks } from "@/components/social-links"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="max-w-xl">
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              Fizjo z Natury
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-6 text-balance">
              Fizjoterapia w domu pacjenta
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Oferuje kompleksowa diagnostyke i szeroki zakres terapii manualnych. 
              Moje podejscie lacze tradycyjne metody z nowoczesnymi technikami, 
              aby zapewnic Ci najlepsza opieke w zaciszu Twojego domu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Button size="lg" asChild>
                <Link href="/#kontakt">
                  Umow Wizyte
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/#uslugi">Poznaj Uslugi</Link>
              </Button>
            </div>
            <SocialLinks iconSize="md" />
          </div>

          {/* Image placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg 
                      className="w-12 h-12 text-primary" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={1.5} 
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                      />
                    </svg>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Zdjecie terapeuty
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 rounded-full -z-10" />
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-accent/10 rounded-full -z-10" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 lg:mt-24 pt-8 border-t border-border">
          <div>
            <p className="font-serif text-3xl lg:text-4xl font-semibold text-primary">15+</p>
            <p className="text-muted-foreground text-sm mt-1">Lat doswiadczenia</p>
          </div>
          <div>
            <p className="font-serif text-3xl lg:text-4xl font-semibold text-primary">5000+</p>
            <p className="text-muted-foreground text-sm mt-1">Zadowolonych pacjentow</p>
          </div>
          <div>
            <p className="font-serif text-3xl lg:text-4xl font-semibold text-primary">7</p>
            <p className="text-muted-foreground text-sm mt-1">Specjalistycznych terapii</p>
          </div>
          <div>
            <p className="font-serif text-3xl lg:text-4xl font-semibold text-primary">100%</p>
            <p className="text-muted-foreground text-sm mt-1">Indywidualne podejscie</p>
          </div>
        </div>
      </div>
    </section>
  )
}
