import './CropDetails.css'

function CropDetails({ crop, setPage, onOrder, lang }) {
  const t = lang === "te" ? {
    select: "ముందు ఒక పంటను ఎంచుకోండి",
    back: "← హోమ్‌కు వెనుకకు",
    farmer: "రైతు:",
    location: "ప్రదేశం:",
    available: "అందుబాటులో:",
    kg: "కేజీ",
    note: "పొలం నుండి నేరుగా. తాజా పంట. ఆర్డర్ తర్వాత రైతు మిమ్మల్ని సంప్రదిస్తారు.",
    order: "ఆర్డర్ చేయండి"
  } : {
    select: "Select a crop first",
    back: "← Back to Home",
    farmer: "Farmer:",
    location: "Location:",
    available: "Available:",
    kg: "Kg",
    note: "Direct from farm. Fresh harvest. Farmer will contact you after order.",
    order: "Place Order"
  }

  if (!crop) return <p style={{ textAlign: 'center', padding: 40 }}>{t.select}</p>
  return (
    <div className="details">
      <button className="back-link" onClick={() => setPage("home")}>{t.back}</button>
      <div className="details-card">
        <img src={crop.imageUrl} alt={crop.cropName} onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400" }} />
        <div className="details-info">
          <h1>{crop.cropName}</h1>
          <p><b>{t.farmer}</b> {crop.farmerName}</p>
          <p><b>{t.location}</b> {crop.village}, {crop.district}</p>
          <p><b>{t.available}</b> {crop.quantityKg} {t.kg}</p>
          <h2 className="detail-price">Rs {crop.pricePerKg} / {t.kg}</h2>
          <p className="detail-note">{t.note}</p>
          <button className="order-btn" onClick={() => onOrder(crop)}>{t.order}</button>
        </div>
      </div>
    </div>
  )
}
export default CropDetails