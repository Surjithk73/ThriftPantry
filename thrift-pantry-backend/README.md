# ThriftPantry Backend

Backend API server for ThriftPantry application.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your SendGrid API key:**
   - Open `.env` file
   - Replace `PASTE_YOUR_SENDGRID_KEY_HERE` with your actual SendGrid API key

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Test it's working:**
   - Visit: http://localhost:3000/api/health
   - Should see: `{"status":"ok",...}`

## Test Email

Send a test email to verify SendGrid is working:

```bash
# Replace with your email
http://localhost:3000/api/test-email?email=your@email.com
```

## Endpoints

- `GET  /api/health` - Health check
- `POST /api/email/order-confirmation` - Send order confirmation
- `POST /api/email/password-reset` - Send password reset
- `POST /api/email/welcome` - Send welcome email
- `POST /api/email/pickup-reminder` - Send pickup reminder
- `GET  /api/test-email?email=...` - Send test email

## Environment Variables

Edit `.env` file:
- `SENDGRID_API_KEY` - Your SendGrid API key (REQUIRED)
- `SENDGRID_FROM_EMAIL` - Email to send from
- `PORT` - Server port (default: 3000)
- `FRONTEND_URL` - Your frontend URL (default: http://localhost:5173)

## Directory Structure

```
thrift-pantry-backend/
├── src/
│   ├── server.js      # Main server file
│   └── email.js       # Email service
├── .env               # Environment variables (ADD YOUR KEY HERE!)
├── .env.example       # Example environment variables
├── package.json       # Dependencies
└── README.md          # This file
```

