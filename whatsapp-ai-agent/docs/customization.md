# 🎨 Customization Guide - Sesuaikan dengan Bisnis Kamu

## 🎯 Mengubah Knowledge Base

### A. Edit Data Produk
```json
// File: knowledge-base/products.json
{
  "products": [
    {
      "id": "PROD001",
      "name": "Nama Produk Kamu",
      "price": 100000,
      "stock": 10,
      "description": "Deskripsi produk yang menarik",
      "keywords": ["kata", "kunci", "pencarian"]
    }
  ]
}
```

**Tips:**
- Gunakan keywords yang sering dicari customer
- Update stock secara berkala
- Tambahkan variasi produk (size, warna, dll)

### B. Customize FAQ
```json
// Tambahkan pertanyaan khusus bisnis kamu
{
  "question": "Apakah ada diskon untuk member?",
  "answer": "Ya! Member VIP dapat diskon 15% untuk semua produk",
  "keywords": ["diskon", "member", "vip", "potongan"]
}
```

---

## 🤖 Mengubah Personality AI

### A. Edit AI Prompt
```javascript
// Di n8n workflow, node "Gemini AI Processing"
const prompt = `
Kamu adalah ${BUSINESS_NAME} customer service yang:
- Ramah dan profesional
- Pakai bahasa ${LANGUAGE_STYLE} (formal/casual)
- Selalu mention brand name
- Fokus pada ${BUSINESS_FOCUS}

Tone: ${TONE} (friendly/professional/playful)
Style: ${STYLE} (singkat/detail/emoji)
`;
```

**Contoh Personality:**

**Toko Fashion Anak Muda:**
```
Tone: Casual, fun, banyak emoji
Style: "Haii! 😊 Ada yang bisa dibantu? Kita punya koleksi kece nih! ✨"
```

**Toko Elektronik Profesional:**
```
Tone: Formal, technical
Style: "Selamat datang. Kami siap membantu Anda menemukan solusi teknologi terbaik."
```

### B. Custom Greeting Messages
```json
// knowledge-base/faq.json
"greeting": [
  "Halo! Selamat datang di [NAMA TOKO] 😊",
  "Hi! Ada yang bisa saya bantu dengan [PRODUK UTAMA]?",
  "Selamat [WAKTU]! Mau cari apa hari ini?"
]
```

---

## 🎨 Branding & Messaging

### A. Template Pesan Otomatis
```javascript
// Pesan konfirmasi order
const orderConfirmation = `
🛍️ *KONFIRMASI PESANAN*

Terima kasih ${customerName}!
Pesanan Anda:
• ${productName} x${quantity}
• Total: Rp ${totalPrice}

💳 Silakan transfer ke:
BCA: 1234567890 a.n. ${businessName}

📱 Konfirmasi pembayaran ke WhatsApp ini ya!
`;

// Pesan tracking pengiriman  
const shippingUpdate = `
📦 *UPDATE PENGIRIMAN*

Halo ${customerName}!
Paket Anda sudah dikirim:

🚚 Kurir: ${courier}
📋 Resi: ${trackingNumber}
📅 Estimasi: ${estimatedDelivery}

Track di: ${trackingUrl}
`;
```

### B. Signature & Contact Info
```javascript
const signature = `
---
🏪 ${businessName}
📍 ${address}
📞 ${phone}
🌐 ${website}
⏰ ${operatingHours}
`;
```

---

## ⚙️ Advanced Customization

### A. Custom Business Logic
```javascript
// Contoh: Sistem poin member
const memberPoints = {
  calculate: (totalPurchase) => {
    return Math.floor(totalPurchase / 10000); // 1 poin per 10rb
  },
  
  getDiscount: (points) => {
    if (points >= 100) return 0.15; // 15% discount
    if (points >= 50) return 0.10;  // 10% discount
    if (points >= 20) return 0.05;  // 5% discount
    return 0;
  }
};

// Contoh: Sistem pre-order
const preOrderLogic = {
  isPreOrder: (productId) => {
    return products[productId].stock === 0 && 
           products[productId].preOrderAvailable;
  },
  
  getEstimatedRestock: (productId) => {
    return products[productId].restockDate || "2-3 minggu";
  }
};
```

### B. Integration dengan Sistem Lain
```javascript
// Contoh: Sync dengan inventory system
const syncInventory = async (productId) => {
  try {
    const response = await axios.get(`${INVENTORY_API}/stock/${productId}`);
    return response.data.stock;
  } catch (error) {
    console.log('Fallback to manual stock');
    return getManualStock(productId);
  }
};

// Contoh: Integration dengan payment gateway
const createPaymentLink = async (orderData) => {
  const response = await axios.post(`${PAYMENT_API}/create`, {
    amount: orderData.total,
    description: orderData.items,
    customer: orderData.customer
  });
  
  return response.data.payment_url;
};
```

---

## 🎭 Persona Templates

### 1. Toko Fashion
```javascript
const fashionPersona = {
  greeting: "Haii fashionista! 👗✨ Lagi cari outfit apa nih?",
  style: "Casual, trendy, banyak emoji",
  keywords: ["outfit", "style", "trend", "fashion", "ootd"],
  responses: {
    size_guide: "Size chart lengkap ada di highlight IG kita ya! 📏",
    material: "Bahannya premium banget, adem dan ga gampang kusut! 💯"
  }
};
```

### 2. Toko Elektronik
```javascript
const techPersona = {
  greeting: "Selamat datang di pusat teknologi terpercaya.",
  style: "Professional, technical, detail-oriented",
  keywords: ["spesifikasi", "garansi", "kompatibilitas", "performa"],
  responses: {
    warranty: "Semua produk bergaransi resmi distributor Indonesia",
    specs: "Spesifikasi lengkap dan review bisa dilihat di website kami"
  }
};
```

### 3. Toko Makanan
```javascript
const foodPersona = {
  greeting: "Halo food lovers! 🍕😋 Mau pesan apa hari ini?",
  style: "Warm, appetizing, mouth-watering",
  keywords: ["lezat", "fresh", "delivery", "promo", "menu"],
  responses: {
    ingredients: "Semua bahan fresh dan berkualitas premium! 🥬🍅",
    delivery: "Delivery area Jakarta & sekitarnya, panas sampai rumah! 🚗💨"
  }
};
```

---

## 🔧 Configuration File

Buat file `config.json` untuk mudah customize:

```json
{
  "business": {
    "name": "Toko Serbaguna",
    "type": "retail", 
    "persona": "friendly",
    "language": "id",
    "timezone": "Asia/Jakarta"
  },
  "ai": {
    "model": "gemini-pro",
    "temperature": 0.7,
    "max_tokens": 200,
    "response_style": "casual"
  },
  "features": {
    "rate_limiting": true,
    "human_handoff": true,
    "order_tracking": false,
    "payment_integration": false
  },
  "contact": {
    "phone": "0812-3456-7890",
    "email": "info@tokoserbaguna.com",
    "address": "Jakarta, Indonesia",
    "operating_hours": "08:00-17:00 WIB"
  }
}
```

---

## 💡 Tips Customization

**1. Start Simple**
- Mulai dengan basic setup
- Test dengan customer real
- Iterasi berdasarkan feedback

**2. Know Your Audience**
- Bahasa formal vs casual
- Emoji usage
- Response length preference

**3. Monitor & Improve**
- Track conversation success rate
- Identify common questions
- Update knowledge base regularly

**4. A/B Testing**
- Test different greeting messages
- Compare response styles
- Measure customer satisfaction

Mau customize yang mana dulu? Saya bisa bantu sesuaikan dengan bisnis kamu! 🚀