import Link from "next/link"

function ConstructionIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 8 54 18v15c0 13-9.2 22.8-22 27C19.2 55.8 10 46 10 33V18L32 8Z" />
      <path d="M32 22v13M32 43h.01" />
    </svg>
  )
}

export default function SanggahanPage() {
  return (
    <section className="under-construction-page">
      <div className="under-construction-card">
        <div className="under-construction-icon" aria-hidden="true">
          <ConstructionIcon />
        </div>
        <p className="eyebrow">Dispute Management</p>
        <span className="under-construction-badge">Segera Hadir</span>
        <h1>Sanggahan</h1>
        <p className="under-construction-description">
          Modul Sanggahan sedang kami kembangkan agar proses pengajuan,
          pemeriksaan, dan tindak lanjut sanggahan dapat dilakukan dalam satu
          alur kerja yang terintegrasi.
        </p>
        <div className="under-construction-progress" aria-hidden="true">
          <span />
        </div>
        <p className="under-construction-note">
          Fitur ini masih dalam tahap pengembangan. Silakan kembali lagi nanti.
        </p>
        <Link href="/dashboard" className="primary-button under-construction-action">
          Kembali ke Dashboard
        </Link>
      </div>
    </section>
  )
}