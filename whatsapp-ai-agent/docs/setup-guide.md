# 📖 Setup Guide - WhatsApp AI Agent

## 🎯 Langkah 1: Persiapan Akun (5 menit)

### A. Railway.app (Hosting n8n)
1. Buka [railway.app](https://railway.app)
2. Klik "Start a New Project"
3. Login dengan GitHub
4. Pilih "Deploy n8n" dari template
5. Tunggu deployment selesai (3-5 menit)
6. Catat URL aplikasi: `https://yourapp.railway.app`

### B. Google AI Studio (Gemini API)
1. Buka [ai.google.dev](https://ai.google.dev)
2. Sign in dengan akun Google
3. Klik "Get API Key"
4. Create new project atau pilih existing
5. Generate API key
6. **SIMPAN API KEY INI** (akan dipakai nanti)

### C. WhatsApp Business (Opsional)
- Bisa pakai nomor WhatsApp biasa
- Atau daftar WhatsApp Business untuk fitur lebih lengkap

---

## 🎯 Langkah 2: Setup n8n (10 menit)

### A. Akses n8n Dashboard
1. Buka URL Railway kamu: `https://yourapp.railway.app`
2. Buat akun admin n8n (username/password)
3. Login ke dashboard

### B. Import Workflow Template
1. Di n8n dashboard, klik "Import from File"
2. Upload file `whatsapp-main-workflow.json`
3. Workflow akan muncul di canvas

### C. Configure Credentials
1. Klik node "Gemini AI"
2. Add new credential
3. Paste API key Gemini yang tadi disimpan
4. Test connection

---

## 🎯 Langkah 3: WhatsApp Integration (15 menit)

### A. Setup WhatsApp Webhook
1. Di workflow, cari node "WhatsApp Webhook"
2. Copy webhook URL
3. Akan dipakai untuk connect ke WhatsApp

### B. WhatsApp Web Connection
1. Scan QR code dari aplikasi WhatsApp
2. Connection akan aktif otomatis
3. Test kirim pesan ke nomor sendiri

---

## 🎯 Langkah 4: Knowledge Base Setup (10 menit)

### A. Upload Data Produk/Layanan
1. Edit file `knowledge-base/products.json`
2. Isi dengan data bisnis kamu
3. Upload ke n8n sebagai static data

### B. Customize AI Responses
1. Edit prompt template di node "AI Processing"
2. Sesuaikan dengan tone bisnis kamu
3. Test dengan berbagai pertanyaan

---

## 🎯 Langkah 5: Testing & Go Live (15 menit)

### A. Test Scenarios
- Kirim "Halo" → Harus dapat greeting
- Tanya produk → Harus dapat info detail
- Ketik "bicara dengan manusia" → Harus trigger handoff
- Spam test → Harus ada rate limiting

### B. Monitor & Analytics
1. Check n8n execution log
2. Monitor response time
3. Track conversation flow

---

## ✅ Checklist Final
```
□ Railway n8n running
□ Gemini API connected
□ WhatsApp webhook active
□ Knowledge base uploaded
□ Test scenarios passed
□ Monitoring setup
□ Ready for production!
```

## 🆘 Troubleshooting
Kalau ada error, check file `troubleshooting.md` atau tanya langsung!

## 🎉 Selamat!
AI Agent WhatsApp kamu sudah siap melayani customer 24/7!