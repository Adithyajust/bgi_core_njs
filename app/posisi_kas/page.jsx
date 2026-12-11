import Link from "next/link"

function ConstructionIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M25 10h14v10H25z" />
      <path d="M17 20h30v32H17z" />
      <path d="M23 28h18M23 36h18M23 44h9" />
      <path d="m42 42 9 9M51 42l-9 9" />
    </svg>
  )
}

export default function PosisiKasPage() {
  return (
    <section className="under-construction-page">
      <div className="under-construction-card">
        <div className="under-construction-icon" aria-hidden="true">
          <ConstructionIcon />
        </div>
        <p className="eyebrow">Cash Position Management</p>
        <span className="under-construction-badge">Segera Hadir</span>
        <h1>Posisi kas ATM/CRM</h1>
        <p className="under-construction-description">
          Modul pemantauan posisi kas ATM/CRM sedang kami siapkan untuk membantu
          Anda melihat ketersediaan kas secara lebih cepat dan akurat.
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