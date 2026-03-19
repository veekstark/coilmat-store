import Link from "next/link"
import { Phone, Mail, Send } from "lucide-react"
import {
  SITE_NAME,
  SITE_DESCRIPTION,
  CONTACT_PHONE,
  CONTACT_EMAIL,
  TELEGRAM_URL,
  TELEGRAM_USERNAME,
} from "@/lib/constants"

const navLinks = [
  { href: "/catalog", label: "Каталог" },
  { href: "/#benefits", label: "Преимущества" },
  { href: "/#reviews", label: "Отзывы" },
  { href: "/#faq", label: "FAQ" },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="text-xl font-bold tracking-tight">
              <span className="text-primary">Coil</span>Mat
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              {SITE_DESCRIPTION}. Премиальное качество, точная подгонка,
              доставка по всей России.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Навигация
            </h3>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Контакты
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href={`tel:${CONTACT_PHONE.replace(/\s|\(|\)|-/g, "")}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 w-fit"
              >
                <Phone className="h-4 w-4" />
                {CONTACT_PHONE}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 w-fit"
              >
                <Mail className="h-4 w-4" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 w-fit"
              >
                <Send className="h-4 w-4" />
                Telegram {TELEGRAM_USERNAME}
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          &copy; {year} {SITE_NAME}. Все права защищены.
        </div>
      </div>
    </footer>
  )
}
