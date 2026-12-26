import { useState } from 'react'
import CropCard from '../components/CropCard'
import './Home.css'

function Home({ crops, search, setSearch, district, setDistrict, onView, onDelete, onAddToCart, lang }) {
  const [category, setCategory] = useState("All")

  const t = lang === "te" ? {
    title: "పొలం నుండి నేరుగా మీ ఇంటికి",
    sub: "రైతుల నుండి నేరుగా కొనండి. మధ్యవర్తులు లేరు. రైతులకు, కొనుగోలుదారులకు మంచి ధర.",
    search: "పంట వెతకండి... టమాటా, మిర్చి, అరటి",
    all: "అన్ని జిల్లాలు", available: "అందుబాటులో ఉన్న పంటలు",
    click: "వివరాల కోసం పంటపై క్లిక్ చేయండి",
    noResult: "పంటలు కనిపించలేదు. వేరే పేరుతో వెతకండి.",
    voice: "మాట్లాడి వెతకండి", mandi: "📈 నేటి మండి ధరలు",
    cats: { All: "🌾 అన్నీ", Vegetables: "🍅 కూరగాయలు", Fruits: "🍌 పండ్లు", Grains: "🌾 ధాన్యాలు", Spices: "🌶️ సుగంధ ద్రవ్యాలు" }
  } : {
    title: "Fresh From Farm To You",
    sub: "Buy directly from farmers. No middlemen. Best price for farmers and buyers.",
    search: "Search crop... Tomato, Chilli, Banana",
    all: "All", available: "Available Crops",
    click: "Click on any crop to view details",
    noResult: "No crops found. Try another search.",
    voice: "Speak to search", mandi: "📈 Today's Mandi Prices",
    cats: { All: "🌾 All", Vegetables: "🍅 Vegetables", Fruits: "🍌 Fruits", Grains: "🌾 Grains", Spices: "🌶️ Spices" }
  }

  const categoryMap = {
    Vegetables: ["tomato","chilli","brinjal","okra","onion","potato","cabbage","carrot","cucumber","cauliflower","beans","pumpkin","drumstick"],
    Fruits: ["banana","mango","papaya","lemon","coconut","guava","orange","grapes","watermelon","pineapple"],
    Grains: ["paddy","rice","maize","wheat","groundnut","cotton","sugarcane","jowar","ragi"],
    Spices: ["turmeric","ginger","garlic","pepper","coriander"]
  }

  const teluguToEnglish = {
    "టమాటా": "tomato", "టొమాటో": "tomato", "మిర్చి": "chilli", "మిరపకాయ": "chilli",
    "అరటి": "banana", "అరటిపండు": "banana", "వంకాయ": "brinjal", "బెండకాయ": "okra",
    "ఉల్లిపాయ": "onion", "ఉల్లి": "onion", "బంగాళదుంప": "potato", "ఆలుగడ్డ": "potato",
    "క్యాబేజీ": "cabbage", "క్యారెట్": "carrot", "దోసకాయ": "cucumber",
    "నిమ్మకాయ": "lemon", "నిమ్మ": "lemon", "మామిడి": "mango", "బొప్పాయి": "papaya",
    "వరి": "paddy", "బియ్యం": "rice", "పత్తి": "cotton", "వేరుశనగ": "groundnut",
    "పసుపు": "turmeric", "అల్లం": "ginger", "వెల్లుల్లి": "garlic", "కొబ్బరి": "coconut", "చెరకు": "sugarcane"
  }

  const searchWord = teluguToEnglish[search.trim()] || search

  const filtered = crops.filter(c =>
    c.cropName.toLowerCase().includes(searchWord.toLowerCase()) &&
    (district === "All" || c.district === district) &&
    (category === "All" || (categoryMap[category] || []).some(name => c.cropName.toLowerCase().includes(name)))
  )

  const startVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) { alert(lang === "te" ? "Chrome బ్రౌజర్‌లో తెరవండి" : "Open in Chrome browser"); return }
    const rec = new SpeechRecognition()
    rec.lang = lang === "te" ? "te-IN" : "en-IN"
    rec.onresult = (e) => setSearch(e.results[0][0].transcript)
    rec.onerror = (e) => alert("Voice error: " + e.error)
    rec.start()
  }

  const tickerItems = crops.length ? crops : [{cropName:"Tomato",pricePerKg:25},{cropName:"Chilli",pricePerKg:80},{cropName:"Onion",pricePerKg:30},{cropName:"Banana",pricePerKg:40}]

  return (
    <div>
      <div className="ticker">
        <span className="ticker-label">{t.mandi}:</span>
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((c, i) => (
            <span key={i} className="ticker-item">{c.cropName} <b>Rs {c.pricePerKg}/Kg</b> •</span>
          ))}
        </div>
      </div>

      <div className="hero">
        <h1>{t.title}</h1>
        <p>{t.sub}</p>
        <div className="search-row">
          <input className="hero-search" placeholder={t.search} value={search} onChange={e => setSearch(e.target.value)} />
          <button className="mic-btn" onClick={startVoice} title={t.voice}>🎤</button>
        </div>
        <select className="hero-select" value={district} onChange={e => setDistrict(e.target.value)}>
          <option value="All">{t.all}</option>
          <option>Guntur</option><option>Krishna</option><option>Prakasam</option><option>West Godavari</option>
        </select>
        <div className="cat-row">
          {Object.keys(t.cats).map(cat => (
            <button key={cat} className={`cat-btn ${category === cat ? "active" : ""}`} onClick={() => setCategory(cat)}>{t.cats[cat]}</button>
          ))}
        </div>
      </div>

      <div className="section-title">
        <h2>{t.available} ({filtered.length})</h2>
        <span>{t.click}</span>
      </div>

      <div className="grid">
        {filtered.map(c => <CropCard key={c.id} crop={c} onView={onView} onDelete={onDelete} onAddToCart={onAddToCart} lang={lang} />)}
      </div>
      {filtered.length === 0 && <p className="no-result">{t.noResult}</p>}
    </div>
  )
}
export default Home