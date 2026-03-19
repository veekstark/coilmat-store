"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { TELEGRAM_URL } from "@/lib/constants"

export function TelegramButton() {
  return (
    <motion.a
      href={TELEGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#2AABEE] text-white shadow-lg hover:bg-[#229ED9] transition-colors"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Написать в Telegram"
    >
      <MessageCircle className="h-6 w-6" />
      <motion.span
        className="absolute inset-0 rounded-full bg-[#2AABEE]/40"
        animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.a>
  )
}
