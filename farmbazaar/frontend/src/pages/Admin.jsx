import { useState } from 'react'
import './Admin.css'

function Admin({ crops, orders, setOrders, onDelete, lang }) {
  const [pass, setPass] = useState("")
  const [login, setLogin] = useState(sessionStorage.getItem("admin") === "yes")

  const t = lang === "te" ? {
    title: "🔐 అడ్మిన్ డాష్‌బోర్డ్", enter: "పాస్‌వర్డ్ ఇవ్వండి", login: "లాగిన్",
    wrong: "తప్పు పాస్‌వర్డ్", crops: "మొత్తం పంటలు", orders: "మొత్తం ఆర్డర్లు",
    revenue: "మొత్తం ఆదాయం", pending: "వేచి ఉన్న ఆర్డర్లు",
    recent: "ఇటీవలి ఆర్డర్లు", allCrops: "అన్ని పంటలు", del: "తొలగించండి", logout: "లాగౌట్"
  } : {
    title: "🔐 Admin Dashboard", enter: "Enter Password", login: "Login",
    wrong: "Wrong Password", crops: "Total Crops", orders: "Total Orders",
    revenue: "Total Revenue", pending: "Pending Orders",
    recent: "Recent Orders", allCrops: "All Crops", del: "Delete", logout: "Logout"
  }

  const revenue = orders.reduce((s, o) => s + o.pricePerKg * o.quantityKg, 0)
  const pending = orders.filter(o => !o.status || o.status === "Pending").length

  const doLogin = () => {
    if (pass === "admin123") { setLogin(true); sessionStorage.setItem("admin", "yes") }
    else alert(t.wrong)
  }

  if (!login) return (
    <div className="admin-login">
      <h2>{t.title}</h2>
      <input type="password" placeholder={t.enter} value={pass} onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === "Enter" && doLogin()} />
      <button onClick={doLogin}>{t.login}</button>
    </div>
  )

  return (
    <div className="admin-page">
      <div className="admin-head">
        <h2>{t.title}</h2>
        <button className="logout-btn" onClick={() => { setLogin(false); sessionStorage.removeItem("admin") }}>{t.logout}</button>
      </div>

      <div className="stat-grid">
        <div className="stat-card green"><h3>{crops.length}</h3><p>🌾 {t.crops}</p></div>
        <div className="stat-card blue"><h3>{orders.length}</h3><p>📦 {t.orders}</p></div>
        <div className="stat-card orange"><h3>Rs {revenue}</h3><p>💰 {t.revenue}</p></div>
        <div className="stat-card red"><h3>{pending}</h3><p>⏳ {t.pending}</p></div>
      </div>

      <h3>{t.recent}</h3>
      <div className="admin-table">
        {orders.map((o, i) => (
          <div className="admin-row" key={o.id || i}>
            <span><b>{o.cropName}</b><br/><small>{o.buyerName} - {o.buyerPhone}</small></span>
            <span>{o.quantityKg} Kg</span>
            <span>Rs {o.pricePerKg * o.quantityKg}</span>
            <span className={`badge-status ${o.status || "Pending"}`}>{o.status || "Pending"}</span>
          </div>
        ))}
      </div>

      <h3>{t.allCrops}</h3>
      <div className="admin-table">
        {crops.map(c => (
          <div className="admin-row" key={c.id}>
            <span><b>{c.cropName}</b><br/><small>{c.farmerName}, {c.village}</small></span>
            <span>{c.quantityKg} Kg</span>
            <span>Rs {c.pricePerKg}/Kg</span>
            <button className="admin-del" onClick={() => onDelete(c.id)}>{t.del}</button>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Admin