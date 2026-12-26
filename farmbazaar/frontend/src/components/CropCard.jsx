import { useState, useEffect } from 'react'
import './CropCard.css'

function CropCard({ crop, onView, onDelete, onAddToCart, lang }) {
  const [rating, setRating] = useState(null)
  const [count, setCount] = useState(0)

  const t = lang === "te" ? {
    farmer: "రైతు", available: "అందుబాటులో", kg: "కేజీ",
    addCart: "కార్ట్‌లో వేయండి 🛒", delete: "🗑 పంట తొలగించండి",
    noRating: "ఇంకా రేటింగ్ లేదు", ratings: "రేటింగ్‌లు"
  } : {
    farmer: "Farmer", available: "Available", kg: "Kg",
    addCart: "Add to Cart 🛒", delete: "🗑 Delete Crop",
    noRating: "No ratings yet", ratings: "ratings"
  }

  useEffect(() => {
    fetch(`http://localhost:8081/api/feedback/crop/${crop.id}`)
      .then(res => res.json())
      .then(data => {
        setCount(data.length)
        if (data.length) setRating(data.reduce((s, f) => s + f.rating, 0) / data.length)
      })
      .catch(() => {})
  }, [crop.id])

  const handleError = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400"
  }

  const stars = rating ? "⭐".repeat(Math.round(rating)) : ""

  return (
    <div className="crop-card">
      <div className="card-image" onClick={() => onView(crop)}>
        <img src={crop.imageUrl} alt={crop.cropName} onError={handleError} />
        <span className="badge">{crop.district}</span>
      </div>
      <div className="card-body" onClick={() => onView(crop)}>
        <h3>{crop.cropName}</h3>
        <p className="rating-row">
          {rating ? <>{stars} <b>{rating.toFixed(1)}</b> ({count} {t.ratings})</> : t.noRating}
        </p>
        <p className="farmer">{t.farmer}: {crop.farmerName}</p>
        <p className="village">{crop.village}, {crop.district}</p>
        <p className="qty">{t.available}: {crop.quantityKg} {t.kg}</p>
        <div className="price-row">
          <span className="price">Rs {crop.pricePerKg} <small>/ {t.kg}</small></span>
          <button onClick={(e) => { e.stopPropagation(); onAddToCart(crop) }}>{t.addCart}</button>
        </div>
      </div>
      <button className="delete-btn" onClick={(e) => { e.stopPropagation(); onDelete(crop.id) }}>{t.delete}</button>
    </div>
  )
}
export default CropCard