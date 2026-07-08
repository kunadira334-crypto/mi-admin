import { withAuth } from "next-auth/middleware"

// Arahkan pengguna belum login ke halaman /login kustom (bukan halaman default NextAuth).
export default withAuth({
  pages: {
    signIn: "/login",
  },
})

// Hanya lindungi area /dashboard. Halaman / , /login, /ppdb tetap publik.
export const config = {
  matcher: ["/dashboard/:path*"],
}
