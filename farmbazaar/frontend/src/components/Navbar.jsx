import './Navbar.css'

function Navbar({ setPage, cartCount, lang, setLang }) {
  const t = lang === "te"
    ? { home: "హోమ్", sell: "పంట అమ్మండి", cart: "కార్ట్", orders: "నా ఆర్డర్లు", call: "అమ్మడానికి కాల్ చేయండి" }
    : { home: "Home", sell: "Sell Crop", cart: "Cart", orders: "My Orders", call: "Call to Sell" }

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => setPage("home")}>🌾 FarmBazaar</div>

      <div className="nav-buttons">
        <button onClick={() => setPage("home")}>🏠 {t.home}</button>
        <button onClick={() => setPage("add")}>🌾 {t.sell}</button>
        <button onClick={() => setPage("cart")}>🛒 {t.cart} ({cartCount})</button>
        <button onClick={() => setPage("orders")}>📦 {t.orders}</button>
        <a href="tel:7702390413" className="call-btn">📞 {t.call}</a>
        <button onClick={() => setPage("admin")}>🔐 Admin</button>
        <button className="lang-btn" onClick={() => setLang(lang === "en" ? "te" : "en")}>
          {lang === "en" ? "తెలుగు" : "English"}
        </button>
      </div>
    </nav>
  )
}
export default Navbar