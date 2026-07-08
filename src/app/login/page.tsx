"use client"

import { signIn } from "next-auth/react"
import { motion } from "framer-motion"
import { GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"

const cardMotion = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/10 via-background to-background p-4">
      <motion.div
        initial={cardMotion.initial}
        animate={cardMotion.animate}
        transition={cardMotion.transition}
        className="w-full max-w-sm rounded-2xl border bg-card p-8 shadow-lg"
      >
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <GraduationCap className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-bold">Sistem Informasi MI</h1>
          <p className="mt-1 text-sm text-muted-foreground">Masuk untuk mengelola administrasi madrasah</p>
        </div>
        <Button className="w-full" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
          Masuk dengan Google
        </Button>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Hanya akun yang terdaftar yang dapat mengakses dashboard.
        </p>
      </motion.div>
    </div>
  )
}
