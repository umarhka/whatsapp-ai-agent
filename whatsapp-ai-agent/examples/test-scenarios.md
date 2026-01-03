# 🧪 Test Scenarios - Pastikan AI Agent Berfungsi Perfect

## 📋 Basic Functionality Tests

### 1. Greeting & Welcome
**Test:** Kirim "Halo" atau "Hi"
**Expected:** 
```
Halo! Selamat datang di Toko Serbaguna 😊
Ada yang bisa saya bantu hari ini?
```

### 2. Product Inquiry
**Test:** "Harga sepatu sneakers berapa?"
**Expected:**
```
Sepatu Sneakers Premium tersedia dengan harga Rp 299.000
- Stok: 15 pcs
- Tersedia size: 38-43
- Warna: Hitam, Putih, Navy

Ada yang bisa saya bantu lagi?
```

### 3. Out of Stock Product
**Test:** "Ada jam tangan digital?"
**Expected:**
```
Maaf, Jam Tangan Digital Sport sedang habis stok 😔
Tapi kami akan restock dalam 3-5 hari kerja!

Ada produk lain yang mungkin Anda suka?
```

---

## 🛡️ Anti-Spam & Rate Limiting Tests

### 4. Rapid Fire Messages
**Test:** Kirim 5 pesan berturut-turut dalam 10 detik
**Expected:** 
- Pesan pertama: Normal response
- Pesan 2-5: Tidak ada response (rate limited)

### 5. Bot Self-Response
**Test:** Simulasi bot merespon pesan sendiri
**Expected:** Tidak ada response loop

### 6. Group Message Filter
**Test:** Kirim pesan di grup WhatsApp
**Expected:** Bot tidak merespon (kecuali di-mention)

---

## 🤝 Human Handoff Tests

### 7. Escalation Keywords
**Test Cases:**
```
"Saya mau bicara dengan manusia"
"Komplain produk rusak"
"Tidak puas dengan pelayanan"
"Customer service"
"Hubungkan dengan CS"
```

**Expected Response:**
```
Terima kasih atas pertanyaan Anda. Saya akan menghubungkan Anda dengan customer service kami yang akan membantu lebih lanjut.

Mohon tunggu sebentar, CS kami akan segera merespon.

Jam operasional CS: 08:00-17:00 WIB
Untuk urgent: 0812-3456-7890
```

### 8. Post-Handoff Behavior
**Test:** Kirim pesan setelah handoff triggered
**Expected:** Tidak ada auto-response dari AI

---

## 🧠 AI Intelligence Tests

### 9. Natural Language Understanding
**Test Cases:**
```
"Mau cari tas buat laptop nih"
"Ada sepatu yang cocok buat olahraga?"
"Kaos polo ukuran L masih ada?"
"Berapa ongkir ke Bandung?"
```

**Expected:** AI memahami intent dan memberikan jawaban relevan

### 10. Context Awareness
**Test:** Conversation flow
```
User: "Harga tas ransel berapa?"
AI: [Response with price]
User: "Warnanya apa aja?"
AI: [Should understand referring to backpack colors]
```

### 11. Fallback Responses
**Test:** "Apakah kalian jual pesawat terbang?"
**Expected:**
```
Maaf, saya kurang memahami pertanyaan Anda. Bisa dijelaskan lebih detail?

Atau mungkin Anda bisa lihat katalog produk kami yang tersedia?
```

---

## 💼 Business Logic Tests

### 12. Order Process Simulation
**Test Flow:**
```
1. "Mau pesan sepatu sneakers size 41"
2. "Warna hitam"
3. "Gimana cara bayarnya?"
4. "Ongkir ke Jakarta berapa?"
```

**Expected:** AI guide through complete order process

### 13. FAQ Responses
**Test:** "Bagaimana cara memesan produk?"
**Expected:** Detailed step-by-step ordering process

### 14. Business Hours Inquiry
**Test:** "Jam buka sampai jam berapa?"
**Expected:**
```
Jam operasional kami:
• Senin-Jumat: 08:00 - 17:00 WIB
• Sabtu-Minggu: 09:00 - 15:00 WIB
```

---

## 🔧 Technical Tests

### 15. Webhook Connectivity
**Test:** Manual webhook call
```bash
curl -X POST https://yourapp.railway.app/webhook/whatsapp-webhook \
  -H "Content-Type: application/json" \
  -d '{
    "from": "628123456789@c.us",
    "body": "test message",
    "isGroup": false,
    "fromMe": false
  }'
```

### 16. API Response Time
**Test:** Measure response time
**Expected:** < 5 seconds for normal queries

### 17. Error Handling
**Test:** Invalid API key atau network error
**Expected:** Graceful fallback, tidak crash

---

## 📊 Performance Tests

### 18. Concurrent Users
**Test:** 5 users kirim pesan bersamaan
**Expected:** Semua dapat response tanpa delay signifikan

### 19. Long Conversation
**Test:** 20+ message exchange
**Expected:** AI tetap konsisten, tidak lupa context

### 20. Memory Usage
**Test:** Monitor RAM usage selama 1 jam
**Expected:** Tidak ada memory leak

---

## ✅ Test Checklist

Sebelum go-live, pastikan semua test ini PASS:

```
□ Basic greeting works
□ Product inquiry accurate
□ Out of stock handling
□ Rate limiting active
□ No spam/loop messages
□ Group message filtering
□ Human handoff triggers
□ Post-handoff silence
□ Natural language understanding
□ Context awareness
□ Fallback responses work
□ Order process guidance
□ FAQ responses accurate
□ Business info correct
□ Webhook connectivity
□ Response time < 5s
□ Error handling graceful
□ Concurrent user support
□ Long conversation stable
□ No memory leaks
```

---

## 🎯 Success Metrics

**Target KPIs:**
- Response accuracy: >90%
- Response time: <5 seconds
- Customer satisfaction: >4/5
- Handoff rate: <10%
- Uptime: >99%

**Monitoring Tools:**
- n8n execution logs
- WhatsApp message analytics
- Customer feedback surveys
- Performance monitoring dashboard

---

## 🚀 Go-Live Checklist

```
□ All tests passed
□ Knowledge base updated
□ Contact info verified
□ Backup & recovery plan ready
□ Monitoring alerts setup
□ Team trained on handoff process
□ Customer announcement prepared
□ Rollback plan documented
```

**Ready for production!** 🎉

Mau saya buatkan script otomatis untuk run semua test ini?