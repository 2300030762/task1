import { useState } from 'react'
import './AddCrop.css'

function AddCrop({ onAdd, setPage, lang }) {
  const [form, setForm] = useState({ cropName: "", quantityKg: "", pricePerKg: "", farmerName: "", phone: "", village: "", upiId: "" })
  const [success, setSuccess] = useState(false)

  const t = lang === "te" ? {
    title: "🌾 మీ పంటను అమ్మండి",
    sub1: "లాగిన్ అవసరం లేదు",
    sub2: "ఈ ఫారం నింపండి, మేము మీకు కాల్ చేస్తాము.",
    cropName: "పంట పేరు *", cropPh: "ఉదా: టమాటా",
    yourName: "మీ పేరు *", namePh: "ఉదా: రమేష్",
    phone: "ఫోన్ నంబర్ *", phonePh: "10 అంకెల నంబర్",
    village: "ఊరు", villagePh: "ఉదా: తాడేపల్లి",
    qty: "పరిమాణం (కేజీ) *", qtyPh: "ఉదా: 500",
    price: "కేజీ ధర (రూ) *", pricePh: "ఉదా: 25",
    upi: "UPI ID (ఆన్‌లైన్ పేమెంట్ కోసం)",
    upiPh: "ఉదా: 9876543210@paytm",
    upiHint: "ఖాళీగా వదిలితే Cash on Delivery మాత్రమే ఉంటుంది",
    submit: "✅ పంపండి - మేము కాల్ చేస్తాము",
    wa: "💬 WhatsApp లో అమ్మండి",
    orCall: "లేదా మాకు కాల్ చేయండి:",
    orCall2: "- మేము మీ పంటను వేస్తాము.",
    alertPhone: "దయచేసి 10 అంకెల ఫోన్ నంబర్ ఇవ్వండి",
    alertUpi: "UPI ID సరిగా లేదు. ఉదా: 9876543210@paytm",
    successTitle: "✅ పంట విజయవంతంగా వేశాము!",
    thankYou: "ధన్యవాదాలు",
    weCall: "మీ పంటను ఖచ్చితం చేయడానికి మేము కాల్ చేస్తాము",
    backHome: "హోమ్‌కు వెళ్ళండి",
    addAnother: "మరో పంట వేయండి"
  } : {
    title: "🌾 Sell Your Crop",
    sub1: "No Login Needed",
    sub2: "Just fill this form and we will call you.",
    cropName: "Crop Name *", cropPh: "Ex: Tomato",
    yourName: "Your Name *", namePh: "Ex: Ramesh",
    phone: "Phone Number *", phonePh: "10 Digit Number",
    village: "Village", villagePh: "Ex: Tadepalli",
    qty: "Quantity (Kg) *", qtyPh: "Ex: 500",
    price: "Price per Kg (Rs) *", pricePh: "Ex: 25",
    upi: "UPI ID (for Online Payment)",
    upiPh: "Ex: 9876543210@paytm",
    upiHint: "Leave empty for Cash on Delivery only",
    submit: "✅ Submit - We Will Call You",
    wa: "💬 Sell on WhatsApp",
    orCall: "OR Call us:",
    orCall2: "- We will add your crop for you.",
    alertPhone: "Please enter 10 digit phone number",
    alertUpi: "UPI ID looks wrong. Ex: 9876543210@paytm",
    successTitle: "✅ Crop Added Successfully!",
    thankYou: "Thank you",
    weCall: "We will call you to confirm your crop on",
    backHome: "Back to Home",
    addAnother: "Add Another Crop"
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.phone || form.phone.length !== 10) {
      alert(t.alertPhone)
      return
    }
    if (form.upiId && !form.upiId.includes("@")) {
      alert(t.alertUpi)
      return
    }
    onAdd({
      cropName: form.cropName,
      farmerName: form.farmerName,
      phone: form.phone,
      village: form.village || "Tadepalli",
      quantityKg: Number(form.quantityKg),
      pricePerKg: Number(form.pricePerKg),
      district: "Guntur",
      upiId: form.upiId.trim(),
      imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400"
    })
    setSuccess(true)
  }

  if (success) {
    return (
      <div className="add-page">
        <div className="add-card" style={{ textAlign: 'center' }}>
          <h2>{t.successTitle}</h2>
          <p className="add-sub">{t.thankYou} {form.farmerName}.<br />{t.weCall} <b>{form.phone}</b></p>
          <button className="add-btn" onClick={() => setPage("home")}>{t.backHome}</button>
          <br /><br />
          <button className="add-btn" onClick={() => { setSuccess(false); setForm({ cropName: "", quantityKg: "", pricePerKg: "", farmerName: "", phone: "", village: "", upiId: "" }) }} style={{ background: 'white', color: '#2d6a2e', border: '1px solid #2d6a2e' }}>{t.addAnother}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="add-page">
      <div className="add-card">
        <h2>{t.title}</h2>
        <p className="add-sub">{t.sub1}<br />{t.sub2}</p>
        <form onSubmit={handleSubmit}>
          <label>{t.cropName}</label>
          <input placeholder={t.cropPh} value={form.cropName} onChange={(e) => setForm({ ...form, cropName: e.target.value })} required />
          <label>{t.yourName}</label>
          <input placeholder={t.namePh} value={form.farmerName} onChange={(e) => setForm({ ...form, farmerName: e.target.value })} required />
          <label>{t.phone}</label>
          <input type="number" placeholder={t.phonePh} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          <label>{t.village}</label>
          <input placeholder={t.villagePh} value={form.village} onChange={(e) => setForm({ ...form, village: e.target.value })} />
          <label>{t.qty}</label>
          <input type="number" placeholder={t.qtyPh} value={form.quantityKg} onChange={(e) => setForm({ ...form, quantityKg: e.target.value })} required />
          <label>{t.price}</label>
          <input type="number" placeholder={t.pricePh} value={form.pricePerKg} onChange={(e) => setForm({ ...form, pricePerKg: e.target.value })} required />
          <label>{t.upi}</label>
          <input placeholder={t.upiPh} value={form.upiId} onChange={(e) => setForm({ ...form, upiId: e.target.value })} />
          <small style={{ color: '#666', display: 'block', marginBottom: '12px' }}>{t.upiHint}</small>
          <button className="add-btn">{t.submit}</button>
        </form>
        <a href="https://wa.me/917702390413?text=Hi, I want to sell my crop" target="_blank" rel="noreferrer" className="wa-btn">{t.wa}</a>
        <p className="add-note">{t.orCall} <a href="tel:7702390413">7702390413</a> {t.orCall2}</p>
      </div>
    </div>
  )
}
export default AddCrop