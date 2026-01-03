# 🤖 WhatsApp AI Agent - n8n on Render

Deploy n8n to Render.com for free!

## 🚀 Quick Deploy

1. Fork this repository
2. Connect to Render.com
3. Deploy as Web Service
4. Access your n8n instance

## 📋 Environment Variables

- `N8N_BASIC_AUTH_USER`: admin
- `N8N_BASIC_AUTH_PASSWORD`: (auto-generated)
- `WEBHOOK_URL`: (will be set after deployment)

## 🔗 After Deployment

1. Access your n8n at: `https://your-app.onrender.com`
2. Login with credentials from Render dashboard
3. Import workflow from `workflows/` folder
4. Configure your AI agent

## 📁 Project Structure

```
├── package.json          # Node.js dependencies
├── render.yaml           # Render deployment config
├── workflows/            # n8n workflow templates
├── knowledge-base/       # AI knowledge base
└── docs/                # Documentation
```

## 🆓 Free Tier Limits

- 750 hours/month
- Auto-sleep after 15 minutes of inactivity
- Wakes up automatically on request

Perfect for learning and small projects!