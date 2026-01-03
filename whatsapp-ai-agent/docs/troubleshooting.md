# 🔧 Troubleshooting Guide

## 🚨 Masalah Umum & Solusi

### 1. Railway Deployment Gagal

**Gejala:** Build failed atau aplikasi tidak bisa diakses

**Solusi:**
```bash
# Check logs di Railway dashboard
# Pastikan environment variables sudah diset:
- N8N_BASIC_AUTH_ACTIVE=true
- N8N_BASIC_AUTH_USER=admin
- N8N_BASIC_AUTH_PASSWORD=yourpassword
```

**Alternatif:** Coba redeploy atau gunakan template n8n yang berbeda

---

### 2. Gemini API Error

**Gejala:** "API key invalid" atau "Quota exceeded"

**Solusi:**
- Pastikan API key benar dan aktif
- Check quota di Google AI Studio
- Ganti ke model yang lebih ringan (gemini-pro → gemini-pro-vision)

**Free Tier Limits:**
- 60 requests per minute
- 1,500 requests per day

---

### 3. WhatsApp Connection Issues

**Gejala:** QR code tidak muncul atau connection timeout

**Solusi:**
```javascript
// Tambahkan timeout lebih besar
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        timeout: 60000 // 60 detik
    }
});
```

**Alternatif:** Restart aplikasi atau clear browser data

---

### 4. AI Response Tidak Muncul

**Gejala:** Pesan masuk tapi tidak ada balasan

**Debug Steps:**
1. Check n8n execution log
2. Pastikan webhook URL benar
3. Test manual trigger di n8n
4. Verify Gemini API connection

**Common Issues:**
- Rate limiting aktif (tunggu 30 detik)
- Message filter terlalu ketat
- API key expired

---

### 5. Spam/Loop Messages

**Gejala:** Bot kirim pesan berulang-ulang

**Quick Fix:**
```javascript
// Tambahkan di rate limiter
if (message.fromMe || message.from === botNumber) {
    return { skip: true };
}
```

**Prevention:**
- Always check `fromMe` flag
- Implement proper rate limiting
- Add message deduplication

---

### 6. Human Handoff Tidak Berfungsi

**Gejala:** Keyword "manusia" tidak trigger handoff

**Check:**
1. Escalation keywords di workflow
2. Human handoff logic di code node
3. Notification system ke admin

**Fix:**
```javascript
const escalationKeywords = [
    'manusia', 'human', 'cs', 'customer service',
    'komplain', 'tidak puas', 'bicara dengan'
];
```

---

## 🔍 Debugging Tools

### A. n8n Execution Log
```
1. Buka n8n dashboard
2. Klik "Executions" di sidebar
3. Check failed/success executions
4. Lihat error details di setiap node
```

### B. WhatsApp Connector Log
```bash
# Check console output
node whatsapp-connector.js

# Look for:
✅ WhatsApp Client siap!
📨 Pesan masuk: ...
📤 Pesan terkirim: ...
❌ Error: ...
```

### C. API Testing
```bash
# Test webhook manually
curl -X POST https://yourapp.railway.app/webhook/whatsapp-webhook \
  -H "Content-Type: application/json" \
  -d '{"from":"628123456789@c.us","body":"test message"}'

# Test send message
curl -X POST http://localhost:3000/send-message \
  -H "Content-Type: application/json" \
  -d '{"to":"628123456789","message":"test response"}'
```

---

## 🆘 Emergency Fixes

### Quick Restart Everything
```bash
# 1. Restart Railway app
# Go to Railway dashboard → Restart

# 2. Restart WhatsApp connector
# Ctrl+C then node whatsapp-connector.js

# 3. Clear n8n cache
# Delete workflow and re-import
```

### Reset WhatsApp Session
```bash
# Delete .wwebjs_auth folder
rm -rf .wwebjs_auth/
# Restart connector, scan QR again
```

### Rollback to Safe State
```bash
# Use backup workflow
# Import whatsapp-main-workflow-backup.json
# Revert to previous working configuration
```

---

## 📞 Bantuan Lebih Lanjut

**Jika masih stuck:**
1. Screenshot error message
2. Copy paste log output
3. Jelaskan step yang sedang dikerjakan
4. Mention environment (Windows/Mac/Linux)

**Useful Resources:**
- n8n Documentation: docs.n8n.io
- WhatsApp Web.js: github.com/pedroslopez/whatsapp-web.js
- Google Gemini API: ai.google.dev

**Community Support:**
- n8n Community: community.n8n.io
- Stack Overflow: tag "n8n" atau "whatsapp-web.js"

---

## ✅ Health Check Checklist

Sebelum go-live, pastikan semua ini ✅:

```
□ Railway n8n accessible
□ Gemini API key working
□ WhatsApp QR scanned successfully
□ Webhook URL configured correctly
□ Test message sent & received
□ Rate limiting working
□ Human handoff triggered
□ Knowledge base loaded
□ Error handling active
□ Monitoring setup
```

Semua green? Siap production! 🚀