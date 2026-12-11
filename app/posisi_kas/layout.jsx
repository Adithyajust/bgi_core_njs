import { AccessGuard } from "@/components/access-guard"

export default function PosisiKasLayout({ children }) {
  return (
    <AccessGuard menuHref="/posisi_kas">
      {children}
    </AccessGuard>
  )
}