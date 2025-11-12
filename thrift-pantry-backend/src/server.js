require('dotenv').config();
const express = require('express');
const cors = require('cors');
const emailService = require('./email');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ================================
// EMAIL ENDPOINTS
// ================================

// Send order confirmation email
app.post('/api/email/order-confirmation', async (req, res) => {
  try {
    const { userEmail, orderDetails } = req.body;

    if (!userEmail || !orderDetails) {
      return res.status(400).json({
        error: 'Missing required fields: userEmail and orderDetails',
      });
    }

    const result = await emailService.sendOrderConfirmation(userEmail, orderDetails);
    res.json({
      success: true,
      message: 'Order confirmation email sent successfully',
      ...result,
    });
  } catch (error) {
    console.error('Error sending order confirmation:', error);
    res.status(500).json({
      error: 'Failed to send order confirmation email',
      details: error.message,
    });
  }
});

// Send password reset email
app.post('/api/email/password-reset', async (req, res) => {
  try {
    const { userEmail, resetToken } = req.body;

    if (!userEmail || !resetToken) {
      return res.status(400).json({
        error: 'Missing required fields: userEmail and resetToken',
      });
    }

    await emailService.sendPasswordReset(userEmail, resetToken);
    res.json({
      success: true,
      message: 'Password reset email sent successfully',
    });
  } catch (error) {
    console.error('Error sending password reset:', error);
    res.status(500).json({
      error: 'Failed to send password reset email',
      details: error.message,
    });
  }
});

// Send welcome email
app.post('/api/email/welcome', async (req, res) => {
  try {
    const { userEmail, userName } = req.body;

    if (!userEmail) {
      return res.status(400).json({
        error: 'Missing required field: userEmail',
      });
    }

    await emailService.sendWelcomeEmail(userEmail, userName);
    res.json({
      success: true,
      message: 'Welcome email sent successfully',
    });
  } catch (error) {
    console.error('Error sending welcome email:', error);
    res.status(500).json({
      error: 'Failed to send welcome email',
      details: error.message,
    });
  }
});

// Send pickup reminder
app.post('/api/email/pickup-reminder', async (req, res) => {
  try {
    const { userEmail, orderDetails } = req.body;

    if (!userEmail || !orderDetails) {
      return res.status(400).json({
        error: 'Missing required fields: userEmail and orderDetails',
      });
    }

    await emailService.sendPickupReminder(userEmail, orderDetails);
    res.json({
      success: true,
      message: 'Pickup reminder sent successfully',
    });
  } catch (error) {
    console.error('Error sending pickup reminder:', error);
    res.status(500).json({
      error: 'Failed to send pickup reminder',
      details: error.message,
    });
  }
});

// ================================
// UTILITY ENDPOINTS
// ================================

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'ThriftPantry Backend is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// Test email endpoint (for testing)
app.get('/api/test-email', async (req, res) => {
  try {
    const testEmail = req.query.email;
    
    if (!testEmail) {
      return res.status(400).json({
        error: 'Please provide an email query parameter: ?email=your@email.com',
      });
    }

    await emailService.sendOrderConfirmation(testEmail, {
      orderId: 'TEST-' + Date.now(),
      storeName: 'Test Store',
      pickupTime: '6:00 PM - 8:00 PM Today',
      total: '8.99',
      items: '1 Surprise Bag (Test)',
    });

    res.json({
      success: true,
      message: `Test email sent to ${testEmail}`,
    });
  } catch (error) {
    res.status(500).json({
      error: 'Failed to send test email',
      details: error.message,
    });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: '🛍️ ThriftPantry Backend API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      orderConfirmation: 'POST /api/email/order-confirmation',
      passwordReset: 'POST /api/email/password-reset',
      welcome: 'POST /api/email/welcome',
      pickupReminder: 'POST /api/email/pickup-reminder',
      testEmail: 'GET /api/test-email?email=your@email.com',
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.path,
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: error.message,
  });
});

// Start server
app.listen(PORT, () => {
  console.log('\n' + '='.repeat(50));
  console.log('🚀 ThriftPantry Backend Server');
  console.log('='.repeat(50));
  console.log(`📍 Server:      http://localhost:${PORT}`);
  console.log(`🌐 Frontend:    ${process.env.FRONTEND_URL}`);
  console.log(`📧 SendGrid:    ${process.env.SENDGRID_API_KEY ? '✅ Configured' : '❌ Not configured'}`);
  console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('='.repeat(50));
  console.log('\n📋 Available endpoints:');
  console.log('   GET  /api/health');
  console.log('   POST /api/email/order-confirmation');
  console.log('   POST /api/email/password-reset');
  console.log('   POST /api/email/welcome');
  console.log('   POST /api/email/pickup-reminder');
  console.log('   GET  /api/test-email?email=your@email.com');
  console.log('\n✨ Server is ready!\n');
});

