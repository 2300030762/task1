import './Footer.css'
function Footer({ lang }) {
  const t = lang === "te" ? {
    title: "🌾 ఆన్‌లైన్ మార్కెట్",
    sub: "పొలం నుండి నేరుగా మీ ఇంటికి | తాడేపల్లి, గుంటూరు, ఆంధ్రప్రదేశ్",
    copy: "© 2026 FarmBazaar. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి."
  } : {
    title: "🌾 online market",
    sub: "Fresh From Farm To You | Tadepalli, Guntur, Andhra Pradesh",
    copy: "© 2026 FarmBazaar. All Rights Reserved."
  }

  return (
    <footer className="footer">
      <h3>{t.title}</h3>
      <p>{t.sub}</p>
      <p>{t.copy}</p>
    </footer>
  )
}
export default Footer