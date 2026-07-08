import type { NextAuthOptions } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { findRow, appendRow } from "@/lib/sheets"
import type { Role } from "@/constants/kelas"

declare module "next-auth" {
  interface Session {
    user: { id: string; name?: string | null; email?: string | null; image?: string | null; role: Role }
  }
}
declare module "next-auth/jwt" {
  interface JWT {
    role?: Role
    uid?: string
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  pages: { signIn: "/login" },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false
      try {
        // Auto-provision: buat baris users bila belum ada. Role default: siswa.
        const existing = await findRow("users", "email", user.email)
        if (!existing) {
          const id = `U${Date.now()}`
          await appendRow("users", [
            id,
            user.name ?? "",
            user.email,
            "siswa",
            user.image ?? "",
            new Date().toISOString(),
          ])
        }
      } catch (e) {
        // Jangan blokir login bila sheet belum siap.
        console.error("signIn provision error", e)
      }
      return true
    },
    async jwt({ token }) {
      if (token.email) {
        try {
          const row = await findRow("users", "email", token.email)
          token.role = (row?.["role"] as Role) ?? "siswa"
          token.uid = row?.["id"] ?? token.sub
        } catch {
          token.role = token.role ?? "siswa"
        }
      }
      return token
    },
    async session({ session, token }) {
      session.user.role = token.role ?? "siswa"
      session.user.id = token.uid ?? ""
      return session
    },
  },
}
