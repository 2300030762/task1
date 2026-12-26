import './Orders.css'

function Orders({ orders, setOrders, setPage, lang }) {
  const t = lang === "te" ? {
    noOrders: "ఇంకా ఆర్డర్లు లేవు",
    goHome: "హోమ్‌కు వెళ్లి ఆర్డర్ చేయండి.",
    browse: "పంటలు చూడండి",
    myOrders: "నా ఆర్డర్లు",
    farmer: "రైతు",
    buyer: "కొనుగోలుదారు",
    qty: "పరిమాణం",
    kg: "కేజీ",
    total: "మొత్తం",
    status: "స్థితి",
    pending: "వేచి ఉంది",
    confirmed: "ఖచ్చితం అయింది",
    delivered: "అందింది"
  } : {
    noOrders: "No Orders Yet",
    goHome: "Go to Home and place an order.",
    browse: "Browse Crops",
    myOrders: "My Orders",
    farmer: "Farmer",
    buyer: "Buyer",
    qty: "Quantity",
    kg: "Kg",
    total: "Total",
    status: "Status",
    pending: "Pending",
    confirmed: "Confirmed",
    delivered: "Delivered"
  }

  const statusText = (s) => s === "Confirmed" ? t.confirmed : s === "Delivered" ? t.delivered : t.pending

  const updateStatus = async (order, newStatus) => {
    setOrders(orders.map(o => o.id === order.id ? { ...o, status: newStatus } : o))
    try {
      await fetch(`http://localhost:8081/api/orders/${order.id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      })
    } catch (err) {
      console.log("Status not saved", err)
    }
  }

  if (orders.length === 0) return <div className="empty"><h2>{t.noOrders}</h2><p>{t.goHome}</p><button onClick={() => setPage("home")}>{t.browse}</button></div>

  return (
    <div className="orders">
      <h2>{t.myOrders} ({orders.length})</h2>
      {orders.map((o, i) => (
        <div key={o.id || i} className="order-card">
          <img src={o.imageUrl || "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400"} alt={o.cropName} />
          <div>
            <h3>{o.cropName}</h3>
            <p>{t.farmer}: {o.farmerName} - {o.village}</p>
            <p>{t.buyer}: {o.buyerName} - {o.buyerPhone}</p>
            <p>{t.qty}: {o.quantityKg} {t.kg}</p>
          </div>
          <div>
            <b>Rs {o.pricePerKg} / {t.kg}</b>
            <p>{t.total}: Rs {o.pricePerKg * o.quantityKg}</p>
            <p>{t.status}: <b>{statusText(o.status || "Pending")}</b></p>
            <div className="status-btns">
              <button className={`status-btn pending ${o.status === "Pending" ? "active" : ""}`} onClick={() => updateStatus(o, "Pending")}>{t.pending}</button>
              <button className={`status-btn confirmed ${o.status === "Confirmed" ? "active" : ""}`} onClick={() => updateStatus(o, "Confirmed")}>{t.confirmed}</button>
              <button className={`status-btn delivered ${o.status === "Delivered" ? "active" : ""}`} onClick={() => updateStatus(o, "Delivered")}>{t.delivered}</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
export default Orders