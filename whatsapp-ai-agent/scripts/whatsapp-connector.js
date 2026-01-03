const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const axios = require('axios');

// Configuration
const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL || 'https://yourapp.railway.app/webhook/whatsapp-webhook';
const PORT = process.env.PORT || 3000;

// Initialize WhatsApp client
const client = new Client({
    authStrategy: new LocalAuth({
        clientId: "whatsapp-ai-agent"
    }),
    puppeteer: {
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--disable-accelerated-2d-canvas',
            '--no-first-run',
            '--no-zygote',
            '--single-process',
            '--disable-gpu'
        ]
    }
});

// Express server for sending messages
const app = express();
app.use(express.json());

// QR Code generation
client.on('qr', (qr) => {
    console.log('🔗 Scan QR Code dengan WhatsApp:');
    qrcode.generate(qr, { small: true });
    console.log('📱 Atau buka link ini di browser: https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(qr));
});

// Client ready
client.on('ready', () => {
    console.log('✅ WhatsApp Client siap!');
    console.log('🚀 Server berjalan di port', PORT);
});

// Handle incoming messages
client.on('message', async (message) => {
    try {
        // Skip status messages
        if (message.isStatus) return;
        
        // Prepare message data
        const messageData = {
            from: message.from,
            body: message.body,
            timestamp: message.timestamp,
            isGroup: message.from.includes('@g.us'),
            fromMe: message.fromMe,
            contact: {
                name: message._data.notifyName || 'Unknown',
                number: message.from.replace('@c.us', '')
            }
        };

        console.log('📨 Pesan masuk:', {
            from: messageData.contact.name,
            message: messageData.body,
            isGroup: messageData.isGroup
        });

        // Send to n8n webhook
        await axios.post(N8N_WEBHOOK_URL, messageData, {
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 10000
        });

    } catch (error) {
        console.error('❌ Error handling message:', error.message);
    }
});

// API endpoint to send messages
app.post('/send-message', async (req, res) => {
    try {
        const { to, message } = req.body;
        
        if (!to || !message) {
            return res.status(400).json({ 
                error: 'Missing required fields: to, message' 
            });
        }

        // Format phone number
        let phoneNumber = to;
        if (!phoneNumber.includes('@')) {
            phoneNumber = phoneNumber.replace(/\D/g, ''); // Remove non-digits
            if (!phoneNumber.startsWith('62')) {
                phoneNumber = '62' + phoneNumber.substring(1); // Convert to international format
            }
            phoneNumber += '@c.us';
        }

        // Send message
        await client.sendMessage(phoneNumber, message);
        
        console.log('📤 Pesan terkirim ke:', phoneNumber);
        console.log('💬 Isi pesan:', message);

        res.json({ 
            success: true, 
            message: 'Message sent successfully',
            to: phoneNumber
        });

    } catch (error) {
        console.error('❌ Error sending message:', error.message);
        res.status(500).json({ 
            error: 'Failed to send message',
            details: error.message 
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        whatsapp: client.info ? 'connected' : 'disconnected'
    });
});

// Error handling
client.on('auth_failure', (msg) => {
    console.error('❌ Authentication failed:', msg);
});

client.on('disconnected', (reason) => {
    console.log('🔌 WhatsApp disconnected:', reason);
});

process.on('SIGINT', async () => {
    console.log('🛑 Shutting down...');
    await client.destroy();
    process.exit(0);
});

// Start everything
app.listen(PORT, () => {
    console.log(`🌐 Server listening on port ${PORT}`);
    console.log(`📡 Webhook URL: ${N8N_WEBHOOK_URL}`);
});

client.initialize();

module.exports = { client, app };