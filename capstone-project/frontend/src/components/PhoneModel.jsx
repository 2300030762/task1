import { useState } from 'react'
import './PhoneModel.css'

function PhoneModel({ onClose, onConfirm, type, lang }) {
  const [phone, setPhone] = useState("")
  const [name, setName] = useState("")

  const t = lang === "te" ? {
    sell: "మీ పంటను అమ్మండి",
    confirmOrder: "ఆర్డర్ ఖచ్చితం చేయండి",
    sub1: "లాగిన్ అవసరం లేదు",
    sub2: "ఫోన్ నంబర్ ఉంటే చాలు",
    yourName: "మీ పేరు",
    namePh: "ఉదా: రమేష్",
    phone: "ఫోన్ నంబర్ *",
    phonePh: "10 అంకెల మొబైల్ నంబర్",
    confirm: "✅ ఖచ్చితం చేయండి -",
    addCrop: "నా పంట వేయండి",
    placeOrder: "ఆర్డర్ చేయండి",
    note: "మీ ఆర్డర్ ఖచ్చితం చేయడానికి మేము కాల్ చేస్తాము.",
    wa: "💬 WhatsApp లో కొనసాగించండి",
    alertPhone: "దయచేసి 10 అంకెల ఫోన్ నంబర్ ఇవ్వండి",
    guest: "అతిథి"
  } : {
    sell: "Sell Your Crop",
    confirmOrder: "Confirm Order",
    sub1: "No Login Needed",
    sub2: "Only Phone Number is Enough",
    yourName: "Your Name",
    namePh: "Ex: Ramesh",
    phone: "Phone Number *",
    phonePh: "10 Digit Mobile Number",
    confirm: "✅ Confirm -",
    addCrop: "Add My Crop",
    placeOrder: "Place Order",
    note: "We will call you to confirm your order.",
    wa: "💬 Continue on WhatsApp",
    alertPhone: "Please enter 10 digit phone number",
    guest: "Guest"
  }

  const handleConfirm = () => {
    if (!phone || phone.length !== 10) {
      alert(t.alertPhone)
      return
    }
    onConfirm({ name: name || t.guest, phone, type })
    onClose()
  }

  return (
    <div className="phone-overlay">
      <div className="phone-box">
        <button className="phone-close" onClick={onClose}>✕</button>
        <div className="phone-icon">{type === "sell" ? "🌾" : "🛒"}</div>
        <h2>{type === "sell" ? t.sell : t.confirmOrder}</h2>
        <p className="phone-sub">{t.sub1}<br/>{t.sub2}</p>

        <label>{t.yourName}</label>
        <input placeholder={t.namePh} value={name} onChange={(e) => setName(e.target.value)} />

        <label>{t.phone}</label>
        <input type="number" placeholder={t.phonePh} value={phone} onChange={(e) => setPhone(e.target.value)} />

        <button className="phone-confirm" onClick={handleConfirm}>
          {t.confirm} {type === "sell" ? t.addCrop : t.placeOrder}
        </button>

        <p className="phone-note">{t.note}</p>

        <a href="https://wa.me/917702390413" target="_blank" rel="noreferrer" className="phone-wa">
          {t.wa}
        </a>
      </div>
    </div>
  )
}

export default PhoneModel