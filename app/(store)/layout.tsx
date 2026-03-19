import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { TelegramButton } from "@/components/layout/telegram-button"

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
      <TelegramButton />
    </>
  )
}
