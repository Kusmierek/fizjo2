"use client"

import React from "react"

import { useState } from "react"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { SocialLinks } from "@/components/social-links"

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "660 222 440",
    href: "tel:+48660222440",
  },
  {
    icon: Mail,
    label: "Email",
    value: "kontakt@fizjoznatury.pl",
    href: "mailto:kontakt@fizjoznatury.pl",
  },
  {
    icon: MapPin,
    label: "Strona internetowa",
    value: "fizjoznatury.pl",
    href: "https://fizjoznatury.pl",
  },
  {
    icon: Clock,
    label: "Godziny otwarcia",
    value: "Pon-Pt: 8:00-18:00",
    href: null,
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Dziekujemy za wiadomosc! Odezwiemy sie wkrotce.")
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

  return (
    <section id="kontakt" className="py-20 lg:py-32 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
            Kontakt
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 text-balance">
            Umow sie na wizyte
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Skontaktuj sie ze mna, aby umowic wizyte lub zadac pytanie. 
            Chetnie pomoge i odpowiem na wszystkie Twoje watpliwosci.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-8">
              Informacje kontaktowe
            </h3>
            
            <div className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                    {item.href ? (
                      <a 
                        href={item.href}
                        className="text-foreground font-medium hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Social Links */}
            <div className="mb-10">
              <p className="text-sm text-muted-foreground mb-3">Znajdz mnie w social mediach:</p>
              <SocialLinks iconSize="lg" />
            </div>

            {/* Map placeholder */}
            <div className="aspect-video rounded-xl bg-muted overflow-hidden">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="text-center">
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">Mapa lokalizacji</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-8">
              Wyslij wiadomosc
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Imie i nazwisko</Label>
                  <Input
                    id="name"
                    placeholder="Jan Kowalski"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+48 123 456 789"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jan@przyklad.pl"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">Wiadomosc</Label>
                <Textarea
                  id="message"
                  placeholder="Opisz swoj problem lub zadaj pytanie..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>
              
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Wyslij wiadomosc
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
