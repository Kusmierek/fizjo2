import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import { SocialLinks } from "@/components/social-links"

const services = [
  { name: "Diagnostyka", href: "/uslugi/diagnostyka" },
  { name: "Terapia Manualna", href: "/uslugi/terapia-manualna" },
  { name: "Terapia Czaszkowo-Krzyzowa", href: "/uslugi/terapia-czaszkowo-krzyzowa" },
  { name: "Masaz Breussa", href: "/uslugi/masaz-breussa" },
  { name: "Funkcjonalna Terapia Trzewi", href: "/uslugi/funkcjonalna-terapia-trzewi" },
  { name: "Hirudoterapia Medyczna", href: "/uslugi/hirudoterapia" },
  { name: "Banki w Fizjoterapii", href: "/uslugi/banki" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-serif font-bold text-lg">F</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-semibold">
                  Fizjo z Natury
                </span>
                <span className="text-xs text-background/60">Magdalena Batruch-Skoczypiec</span>
              </div>
            </Link>
            <p className="text-background/70 text-sm leading-relaxed mb-4">
              Profesjonalny gabinet fizjoterapii oferujacy kompleksowa diagnostyke 
              i terapie. Pomagamy w powrocie do zdrowia i dobrego samopoczucia.
            </p>
            <SocialLinks iconSize="md" variant="footer" />
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Uslugi</h3>
            <ul className="space-y-2">
              {services.slice(0, 5).map((service) => (
                <li key={service.href}>
                  <Link 
                    href={service.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Services */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Wiecej</h3>
            <ul className="space-y-2">
              {services.slice(5).map((service) => (
                <li key={service.href}>
                  <Link 
                    href={service.href}
                    className="text-sm text-background/70 hover:text-background transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  href="/#o-mnie"
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  O Mnie
                </Link>
              </li>
              <li>
                <Link 
                  href="/#kontakt"
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-lg mb-4">Kontakt</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm text-background/70">660 222 440</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm text-background/70">kontakt@fizjoznatury.pl</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-accent" />
                <span className="text-sm text-background/70">
                  fizjoznatury.pl
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-sm text-background/60">
            {new Date().getFullYear()} Fizjo z Natury - Magdalena Batruch-Skoczypiec. Wszelkie prawa zastrzezone.
          </p>
        </div>
      </div>
    </footer>
  )
}
