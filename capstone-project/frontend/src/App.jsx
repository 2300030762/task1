import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PhoneModel from './components/PhoneModel'
import Home from './pages/Home'
import AddCrop from './pages/AddCrop'
import Cart from './pages/Cart'
import CropDetails from './pages/CropDetails'
import Orders from './pages/Orders'
import Admin from './pages/Admin'
import './App.css'

const getDeviceId = () => {
  let id = localStorage.getItem("deviceId")
  if (!id) {
    id = "device-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8)
    localStorage.setItem("deviceId", id)
  }
  return id
}
const deviceId = getDeviceId()
const mapCartItem = (item) => ({ ...item, id: item.cropId, cartItemId: item.id })

function App() {
  const [crops, setCrops] = useState([])
  const [page, setPage] = useState("home")
  const [search, setSearch] = useState("")
  const [district, setDistrict] = useState("All")
  const [selectedCrop, setSelectedCrop] = useState(null)
  const [orders, setOrders] = useState([])
  const [showPhone, setShowPhone] = useState(false)
  const [pendingCrop, setPendingCrop] = useState(null)
  const [cart, setCart] = useState([])
  const [isCartOrder, setIsCartOrder] = useState(false)
  const [lang, setLang] = useState(localStorage.getItem("lang") || "en")
  const [toast, setToast] = useState("")
  const [ratingQueue, setRatingQueue] = useState([])
  const [stars, setStars] = useState(0)
  const [comment, setComment] = useState("")
  const [paymentQueue, setPaymentQueue] = useState([])
  const [pendingMsg, setPendingMsg] = useState("")
  const [pendingRating, setPendingRating] = useState([])
  const [paymentNotes, setPaymentNotes] = useState([])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(""), 2500)
  }

  useEffect(() => { localStorage.setItem("lang", lang) }, [lang])

  useEffect(() => {
    fetch("https://capstone-agri-platform-2300030762.onrender.com/api/crops")
      .then((res) => res.json()).then((data) => setCrops(data))
      .catch((err) => console.log("Backend not connected", err))
    fetch("https://capstone-agri-platform-2300030762.onrender.com/api/orders")
      .then((res) => res.json()).then((data) => setOrders(data))
      .catch((err) => console.log("Orders not loaded", err))
    fetch(`https://capstone-agri-platform-2300030762.onrender.com/api/cart/${deviceId}`)
      .then((res) => res.json()).then((data) => setCart(data.map(mapCartItem)))
      .catch((err) => console.log("Cart not loaded", err))
  }, [])

  const addCrop = async (newCrop) => {
    const cleanCrop = {
      cropName: newCrop.cropName, farmerName: newCrop.farmerName,
      village: newCrop.village, district: newCrop.district || "Guntur",
      quantityKg: Number(newCrop.quantityKg), pricePerKg: Number(newCrop.pricePerKg),
      imageUrl: newCrop.imageUrl, upiId: newCrop.upiId || ""
    }
    try {
      const res = await fetch("https://capstone-agri-platform-2300030762.onrender.com/api/crops", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanCrop)
      })
      const savedCrop = await res.json()
      setCrops((prev) => [savedCrop, ...prev])
    } catch (err) { alert("Backend not connected. Crop not saved.") }
    setSearch(""); setDistrict("All")
  }

  const deleteCrop = async (id) => {
    if (window.confirm("Are you sure you want to delete this crop?")) {
      try { await fetch(`https://capstone-agri-platform-2300030762.onrender.com/api/crops/${id}`, { method: "DELETE" }) }
      catch (err) { console.log(err) }
      setCrops((prev) => prev.filter((c) => c.id !== id))
      showToast(lang === "te" ? "🗑 పంట తొలగించాము" : "🗑 Crop deleted")
    }
  }

  const addToCart = async (crop) => {
    try {
      const res = await fetch("https://capstone-agri-platform-2300030762.onrender.com/api/cart", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          deviceId, cropId: crop.id, cropName: crop.cropName,
          farmerName: crop.farmerName, village: crop.village, district: crop.district,
          pricePerKg: crop.pricePerKg, imageUrl: crop.imageUrl, cartQty: 1
        })
      })
      const saved = { ...mapCartItem(await res.json()), upiId: crop.upiId || "" }
      setCart((prev) => {
        const existing = prev.find((item) => item.id === saved.id)
        if (existing) return prev.map((item) => item.id === saved.id ? saved : item)
        return [...prev, saved]
      })
      showToast(lang === "te" ? `✅ ${crop.cropName} కార్ట్‌లో వేశాము!` : `✅ ${crop.cropName} added to cart!`)
    } catch (err) { alert("Backend not connected. Cart not saved.") }
  }

  const viewCrop = (crop) => { setSelectedCrop(crop); setPage("details") }
  const placeOrder = (crop) => { setIsCartOrder(false); setPendingCrop(crop); setShowPhone(true) }
  const placeCartOrder = () => { setIsCartOrder(true); setShowPhone(true) }

  const saveOrderToBackend = async (order) => {
    try {
      await fetch("https://capstone-agri-platform-2300030762.onrender.com/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropName: order.cropName, farmerName: order.farmerName, village: order.village,
          district: order.district, quantityKg: Number(order.quantityKg),
          pricePerKg: Number(order.pricePerKg), buyerName: order.buyerName,
          buyerPhone: order.buyerPhone, status: "Pending"
        })
      })
    } catch (err) { console.log("Order not saved", err) }
  }

  const nextRating = () => {
    setStars(0); setComment("")
    setRatingQueue((prev) => prev.slice(1))
  }

  const submitRating = async () => {
    const crop = ratingQueue[0]
    if (!crop || stars === 0) return
    try {
      await fetch("https://capstone-agri-platform-2300030762.onrender.com/api/feedback", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropId: crop.id, cropName: crop.cropName, farmerName: crop.farmerName,
          deviceId, rating: stars, comment
        })
      })
      showToast(lang === "te" ? "⭐ ధన్యవాదాలు!" : "⭐ Thank you for rating!")
    } catch (err) { console.log("Rating not saved", err) }
    nextRating()
  }

  const startPayment = (items, msg) => {
    setPendingMsg(msg)
    setPendingRating(items)
    setPaymentNotes([])
    setPaymentQueue(items.map(item => ({
      ...item,
      upiId: item.upiId || (crops.find(c => c.id === item.id)?.upiId) || "",
      amount: item.pricePerKg * (item.cartQty || item.quantityKg)
    })))
  }

  const finishPaymentStep = (method) => {
    const current = paymentQueue[0]
    const notes = [...paymentNotes, `${current.cropName}: ${method} (Rs ${current.amount})`]
    const rest = paymentQueue.slice(1)
    setPaymentNotes(notes)
    setPaymentQueue(rest)
    if (rest.length === 0) {
      const finalMsg = pendingMsg + "\n\nPayment:\n" + notes.join("\n")
      setRatingQueue(pendingRating)
      setTimeout(() => { window.open(`https://wa.me/917702390413?text=${encodeURIComponent(finalMsg)}`, "_blank") }, 300)
    }
  }

  const confirmOrder = (userInfo) => {
    setShowPhone(false); setPage("orders")
    showToast(lang === "te" ? "🎉 ఆర్డర్ విజయవంతం!" : "🎉 Order placed successfully!")
    if (isCartOrder) {
      const total = cart.reduce((sum, item) => sum + item.pricePerKg * item.cartQty, 0)
      const newOrders = cart.map(item => ({ ...item, quantityKg: item.cartQty, buyerPhone: userInfo.phone, buyerName: userInfo.name, status: "Pending" }))
      setOrders((prev) => [...prev, ...newOrders])
      newOrders.forEach(saveOrderToBackend)
      const itemsText = cart.map(item => `${item.cropName} - ${item.cartQty} Kg x Rs ${item.pricePerKg} = Rs ${item.cartQty * item.pricePerKg} (Farmer: ${item.farmerName}, ${item.village})`).join("\n")
      const msg = `NEW CART ORDER - FarmBazaar\n\n${itemsText}\n\nTotal: Rs ${total}\n\nBuyer Name: ${userInfo.name}\nBuyer Phone: ${userInfo.phone}\n\nPlease call buyer to confirm order.`
      startPayment(cart, msg)
      setCart([])
      fetch(`https://capstone-agri-platform-2300030762.onrender.com/api/cart/device/${deviceId}`, { method: "DELETE" }).catch(() => {})
      return
    }
    const newOrder = { ...pendingCrop, buyerPhone: userInfo.phone, buyerName: userInfo.name, status: "Pending" }
    setOrders((prev) => [...prev, newOrder])
    saveOrderToBackend(newOrder)
    const msg = `NEW ORDER - FarmBazaar\n\nCrop: ${pendingCrop.cropName}\nFarmer: ${pendingCrop.farmerName}\nVillage: ${pendingCrop.village}, ${pendingCrop.district}\nQuantity: ${pendingCrop.quantityKg} Kg\nPrice: Rs ${pendingCrop.pricePerKg}/Kg\nTotal: Rs ${pendingCrop.quantityKg * pendingCrop.pricePerKg}\n\nBuyer Name: ${userInfo.name}\nBuyer Phone: ${userInfo.phone}\n\nPlease call buyer to confirm order.`
    startPayment([pendingCrop], msg)
  }

  const payItem = paymentQueue[0]
  const upiLink = payItem?.upiId
    ? `upi://pay?pa=${encodeURIComponent(payItem.upiId)}&pn=${encodeURIComponent(payItem.farmerName)}&am=${payItem.amount}&cu=INR&tn=${encodeURIComponent("FarmBazaar " + payItem.cropName)}`
    : ""

  return (
    <div>
      <Navbar setPage={setPage} cartCount={cart.length} lang={lang} setLang={setLang} />
      {page === "home" && <Home crops={crops} search={search} setSearch={setSearch} district={district} setDistrict={setDistrict} onView={viewCrop} onDelete={deleteCrop} onAddToCart={addToCart} lang={lang} />}
      {page === "add" && <AddCrop onAdd={addCrop} setPage={setPage} lang={lang} />}
      {page === "details" && <CropDetails crop={selectedCrop} setPage={setPage} onOrder={placeOrder} onAddToCart={addToCart} lang={lang} />}
      {page === "orders" && <Orders orders={orders} setOrders={setOrders} setPage={setPage} lang={lang} />}
      {page === "cart" && <Cart cart={cart} setCart={setCart} setPage={setPage} onCheckout={placeCartOrder} lang={lang} />}
      {showPhone && <PhoneModel type="buy" onClose={() => setShowPhone(false)} onConfirm={confirmOrder} lang={lang} />}
      {page === "admin" && <Admin crops={crops} orders={orders} setOrders={setOrders} onDelete={deleteCrop} lang={lang} />}

      {payItem && (
        <div className="rating-overlay">
          <div className="rating-box">
            <h2>{lang === "te" ? "💳 పేమెంట్" : "💳 Payment"}</h2>
            <p><b>{payItem.cropName}</b> - {payItem.farmerName}</p>
            <p className="pay-amount">Rs {payItem.amount}</p>
            {payItem.upiId ? (
              <>
                <img className="pay-qr" src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiLink)}`} alt="UPI QR" />
                <p className="pay-upi">{payItem.upiId}</p>
                <a className="pay-btn" href={upiLink}>
                  {lang === "te" ? "📱 PhonePe / GPay లో చెల్లించండి" : "📱 Pay with PhonePe / GPay"}
                </a>
                <button className="rating-submit" onClick={() => finishPaymentStep("Paid via UPI")}>
                  {lang === "te" ? "✅ పేమెంట్ చేశాను" : "✅ I Have Paid"}
                </button>
              </>
            ) : (
              <p>{lang === "te" ? "ఈ రైతుకి UPI లేదు" : "This farmer has no UPI"}</p>
            )}
            <button className="cod-btn" onClick={() => finishPaymentStep("Cash on Delivery")}>
              💵 Cash on Delivery
            </button>
          </div>
        </div>
      )}

      {!payItem && ratingQueue.length > 0 && (
        <div className="rating-overlay">
          <div className="rating-box">
            <h2>{lang === "te" ? "⭐ రేటింగ్ ఇవ్వండి" : "⭐ Give Rating"}</h2>
            <p><b>{ratingQueue[0].cropName}</b> - {ratingQueue[0].farmerName}</p>
            <p>{lang === "te" ? "పంట ఎలా ఉంది?" : "How was the crop?"}</p>
            <div className="rating-stars">
              {[1,2,3,4,5].map(n => (
                <button key={n} onClick={() => setStars(n)}>{n <= stars ? "⭐" : "☆"}</button>
              ))}
            </div>
            <input
              className="rating-input"
              placeholder={lang === "te" ? "ఏదైనా చెప్పాలనుకుంటే రాయండి (optional)" : "Write something (optional)"}
              value={comment} onChange={e => setComment(e.target.value)}
            />
            <button className="rating-submit" onClick={submitRating} disabled={stars === 0}>
              {lang === "te" ? "పంపండి" : "Submit"}
            </button>
            <button className="rating-skip" onClick={nextRating}>
              {lang === "te" ? "వద్దు, తర్వాత" : "Skip"}
            </button>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
      <Footer lang={lang} />
    </div>
  )
}
export default App
