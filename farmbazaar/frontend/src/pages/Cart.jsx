import './Cart.css'

function Cart({ cart, setCart, setPage, onCheckout, lang }) {
  const t = lang === "te" ? {
    empty: "మీ కార్ట్ ఖాళీగా ఉంది",
    emptySub: "ఇంకా ఏ పంట వేయలేదు",
    browse: "పంటలు చూడండి",
    myCart: "నా కార్ట్",
    farmer: "రైతు",
    kg: "కేజీ",
    remove: "తొలగించండి",
    total: "మొత్తం",
    order: "ఆర్డర్ చేయండి"
  } : {
    empty: "Your Cart is Empty",
    emptySub: "You have not added any crop yet",
    browse: "Browse Crops",
    myCart: "My Cart",
    farmer: "Farmer",
    kg: "Kg",
    remove: "Remove",
    total: "Total",
    order: "Place Order"
  }

  const total = cart.reduce((sum, item) => sum + item.pricePerKg * item.cartQty, 0)

  const removeItem = (id) => {
    const item = cart.find(i => i.id === id)
    setCart(cart.filter(i => i.id !== id))
    if (item?.cartItemId) {
      fetch(`http://localhost:8081/api/cart/${item.cartItemId}`, { method: "DELETE" }).catch(() => {})
    }
  }

  const changeQty = (id, change) => {
    const updated = cart.map(item =>
      item.id === id ? { ...item, cartQty: Math.max(1, item.cartQty + change) } : item
    )
    setCart(updated)
    const item = updated.find(i => i.id === id)
    if (item?.cartItemId) {
      fetch(`http://localhost:8081/api/cart/${item.cartItemId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartQty: item.cartQty })
      }).catch(() => {})
    }
  }

  if (cart.length === 0) {
    return (
      <div className="empty">
        <h2>🛒 {t.empty}</h2>
        <p>{t.emptySub}</p>
        <button onClick={() => setPage("home")}>{t.browse}</button>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <h2>{t.myCart} ({cart.length})</h2>
      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.imageUrl} alt={item.cropName} />
          <div className="cart-info">
            <h3>{item.cropName}</h3>
            <p>{t.farmer}: {item.farmerName}, {item.village}</p>
            <p>Rs {item.pricePerKg} / {t.kg}</p>
          </div>
          <div className="cart-qty">
            <button onClick={() => changeQty(item.id, -1)}>-</button>
            <span>{item.cartQty} {t.kg}</span>
            <button onClick={() => changeQty(item.id, 1)}>+</button>
          </div>
          <p className="cart-price">Rs {item.pricePerKg * item.cartQty}</p>
          <button className="remove-btn" onClick={() => removeItem(item.id)}>{t.remove}</button>
        </div>
      ))}
      <h3 className="cart-total">{t.total}: Rs {total}</h3>
      <button className="checkout-btn" onClick={onCheckout}>{t.order}</button>
    </div>
  )
}
export default Cart