"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-lg">F</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-serif text-lg font-semibold text-foreground leading-tight">
                Fizjo z Natury
              </span>
              <span className="text-xs text-muted-foreground">Magdalena Batruch-Skoczypiec</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Strona Glowna
            </Link>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                  Uslugi
                  <ChevronDown className="h-4 w-4" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-64">
                {services.map((service) => (
                  <DropdownMenuItem key={service.href} asChild>
                    <Link href={service.href} className="w-full cursor-pointer">
                      {service.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link 
              href="/#o-mnie" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              O Mnie
            </Link>
            
            <Link 
              href="/#kontakt" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Kontakt
            </Link>
          </div>

          {/* Social Links & CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <SocialLinks iconSize="sm" />
            <Button asChild>
              <Link href="/#kontakt">Umow Wizyte</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Zamknij menu" : "Otworz menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Strona Glowna
              </Link>
              
              <div className="px-4">
                <button
                  type="button"
                  className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground"
                  onClick={() => setServicesOpen(!servicesOpen)}
                >
                  Uslugi
                  <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                
                {servicesOpen && (
                  <div className="ml-4 flex flex-col gap-1 mt-2">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        className="py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/#o-mnie"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                O Mnie
              </Link>
              
              <Link
                href="/#kontakt"
                className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Kontakt
              </Link>

              <div className="px-4 pt-2">
                <Button asChild className="w-full">
                  <Link href="/#kontakt" onClick={() => setMobileMenuOpen(false)}>
                    Umow Wizyte
                  </Link>
                </Button>
              </div>
              
              <div className="px-4 pt-4 flex justify-center">
                <SocialLinks iconSize="md" />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
