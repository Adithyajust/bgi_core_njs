import {
  AccessGuard,
} from "@/components/access-guard"

export default function SanggahanLayout({
  children,
}) {
  return (
    <AccessGuard menuHref="/sanggahan">
      {children}
    </AccessGuard>
  )
}