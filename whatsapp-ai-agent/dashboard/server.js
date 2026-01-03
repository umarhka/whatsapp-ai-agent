const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Initialize SQLite Database
const db = new sqlite3.Database('./dashboard.db');

// Create tables
db.serialize(() => {
    // Conversations table
    db.run(`CREATE TABLE IF NOT EXISTS conversations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_phone TEXT,
        customer_name TEXT,
        last_message TEXT,
        last_message_time DATETIME DEFAULT CURRENT_TIMESTAMP,
        status TEXT DEFAULT 'active',
        agent_assigned TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Messages table
    db.run(`CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        conversation_id INTEGER,
        sender TEXT,
        message TEXT,
        message_type TEXT DEFAULT 'text',
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        is_from_ai BOOLEAN DEFAULT 0,
        FOREIGN KEY (conversation_id) REFERENCES conversations (id)
    )`);

    // Orders table
    db.run(`CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_phone TEXT,
        customer_name TEXT,
        product_name TEXT,
        quantity INTEGER,
        total_price DECIMAL(10,2),
        status TEXT DEFAULT 'pending',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // AI Agents table
    db.run(`CREATE TABLE IF NOT EXISTS ai_agents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        description TEXT,
        prompt TEXT,
        is_active BOOLEAN DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Analytics table
    db.run(`CREATE TABLE IF NOT EXISTS analytics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date DATE,
        total_messages INTEGER DEFAULT 0,
        total_conversations INTEGER DEFAULT 0,
        ai_responses INTEGER DEFAULT 0,
        human_handoffs INTEGER DEFAULT 0,
        orders_created INTEGER DEFAULT 0
    )`);
});

// API Routes

// Dashboard Stats
app.get('/api/stats', (req, res) => {
    const stats = {};
    
    // Get total conversations today
    db.get(`SELECT COUNT(*) as count FROM conversations WHERE DATE(created_at) = DATE('now')`, (err, row) => {
        stats.conversations_today = row ? row.count : 0;
        
        // Get total messages today
        db.get(`SELECT COUNT(*) as count FROM messages WHERE DATE(timestamp) = DATE('now')`, (err, row) => {
            stats.messages_today = row ? row.count : 0;
            
            // Get pending orders
            db.get(`SELECT COUNT(*) as count FROM orders WHERE status = 'pending'`, (err, row) => {
                stats.pending_orders = row ? row.count : 0;
                
                // Get active conversations
                db.get(`SELECT COUNT(*) as count FROM conversations WHERE status = 'active'`, (err, row) => {
                    stats.active_conversations = row ? row.count : 0;
                    res.json(stats);
                });
            });
        });
    });
});

// Conversations
app.get('/api/conversations', (req, res) => {
    db.all(`SELECT * FROM conversations ORDER BY last_message_time DESC LIMIT 50`, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

app.get('/api/conversations/:id/messages', (req, res) => {
    const conversationId = req.params.id;
    db.all(`SELECT * FROM messages WHERE conversation_id = ? ORDER BY timestamp ASC`, [conversationId], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Send message
app.post('/api/conversations/:id/send', (req, res) => {
    const conversationId = req.params.id;
    const { message } = req.body;
    
    // Insert message to database
    db.run(`INSERT INTO messages (conversation_id, sender, message, is_from_ai) VALUES (?, ?, ?, ?)`, 
        [conversationId, 'human', message, 0], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        // Update conversation last message
        db.run(`UPDATE conversations SET last_message = ?, last_message_time = CURRENT_TIMESTAMP WHERE id = ?`,
            [message, conversationId]);
        
        res.json({ success: true, messageId: this.lastID });
    });
});

// Orders
app.get('/api/orders', (req, res) => {
    db.all(`SELECT * FROM orders ORDER BY created_at DESC LIMIT 100`, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

app.put('/api/orders/:id/status', (req, res) => {
    const orderId = req.params.id;
    const { status } = req.body;
    
    db.run(`UPDATE orders SET status = ? WHERE id = ?`, [status, orderId], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true });
    });
});

// AI Agents
app.get('/api/agents', (req, res) => {
    db.all(`SELECT * FROM ai_agents ORDER BY created_at DESC`, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

app.post('/api/agents', (req, res) => {
    const { name, description, prompt } = req.body;
    
    db.run(`INSERT INTO ai_agents (name, description, prompt) VALUES (?, ?, ?)`, 
        [name, description, prompt], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ success: true, agentId: this.lastID });
    });
});

// Knowledge Base
app.get('/api/knowledge', (req, res) => {
    try {
        const products = JSON.parse(fs.readFileSync('../knowledge-base/products.json', 'utf8'));
        const faq = JSON.parse(fs.readFileSync('../knowledge-base/faq.json', 'utf8'));
        
        res.json({
            products: products.products || [],
            faq: faq.faq || [],
            business_info: products.business_info || {}
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to load knowledge base' });
    }
});

app.put('/api/knowledge/products', (req, res) => {
    try {
        const currentData = JSON.parse(fs.readFileSync('../knowledge-base/products.json', 'utf8'));
        currentData.products = req.body.products;
        
        fs.writeFileSync('../knowledge-base/products.json', JSON.stringify(currentData, null, 2));
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update products' });
    }
});

// Analytics
app.get('/api/analytics/daily', (req, res) => {
    db.all(`SELECT 
        DATE(timestamp) as date,
        COUNT(*) as messages,
        COUNT(DISTINCT conversation_id) as conversations,
        SUM(CASE WHEN is_from_ai = 1 THEN 1 ELSE 0 END) as ai_responses
        FROM messages 
        WHERE DATE(timestamp) >= DATE('now', '-7 days')
        GROUP BY DATE(timestamp)
        ORDER BY date DESC`, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Serve dashboard
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Dashboard running on http://localhost:${PORT}`);
    console.log(`📊 Database: dashboard.db`);
});

module.exports = app;