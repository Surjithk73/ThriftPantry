require('dotenv').config();
const sgMail = require('@sendgrid/mail');

// Initialize SendGrid with API key from environment variable
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const emailService = {
  // Send order confirmation email
  sendOrderConfirmation: async (userEmail, orderDetails) => {
    const msg = {
      to: userEmail,
      from: {
        email: process.env.SENDGRID_FROM_EMAIL || 'noreply@thriftpantry.com',
        name: process.env.SENDGRID_FROM_NAME || 'ThriftPantry',
      },
      subject: '✅ Order Confirmed - ThriftPantry',
      text: `Your order has been confirmed!\n\nOrder ID: ${orderDetails.orderId}\nStore: ${orderDetails.storeName}\nPickup Time: ${orderDetails.pickupTime}\nTotal: $${orderDetails.total}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
            .order-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
            .order-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e5e7eb; }
            .order-row:last-child { border-bottom: none; }
            .label { font-weight: bold; color: #6b7280; }
            .value { color: #111827; }
            .total { font-size: 24px; color: #10b981; font-weight: bold; }
            .button { display: inline-block; background: #10b981; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 30px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🛍️ Order Confirmed!</h1>
              <p>Thank you for choosing ThriftPantry</p>
            </div>
            <div class="content">
              <h2>Your order is ready for pickup</h2>
              <div class="order-box">
                <div class="order-row">
                  <span class="label">Order ID:</span>
                  <span class="value">${orderDetails.orderId}</span>
                </div>
                <div class="order-row">
                  <span class="label">Store:</span>
                  <span class="value">${orderDetails.storeName}</span>
                </div>
                <div class="order-row">
                  <span class="label">Pickup Time:</span>
                  <span class="value">${orderDetails.pickupTime}</span>
                </div>
                <div class="order-row">
                  <span class="label">Items:</span>
                  <span class="value">${orderDetails.items || '1 Surprise Bag'}</span>
                </div>
                <div class="order-row">
                  <span class="label">Total:</span>
                  <span class="total">$${orderDetails.total}</span>
                </div>
              </div>
              <p><strong>Pickup Instructions:</strong></p>
              <ul>
                <li>Show your Order ID at the store</li>
                <li>Arrive during your pickup time window</li>
                <li>Bring a reusable bag (optional)</li>
              </ul>
              <center>
                <a href="http://localhost:5173/profile" class="button">View My Orders</a>
              </center>
            </div>
            <div class="footer">
              <p>ThriftPantry - Saving Food, Money & The Planet</p>
              <p>Need help? Reply to this email</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await sgMail.send(msg);
      console.log(`✅ Order confirmation email sent to ${userEmail}`);
      return { success: true, message: 'Email sent successfully' };
    } catch (error) {
      console.error('❌ Error sending email:', error.response?.body || error.message);
      throw error;
    }
  },

  // Send password reset email
  sendPasswordReset: async (userEmail, resetToken) => {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    
    const msg = {
      to: userEmail,
      from: {
        email: process.env.SENDGRID_FROM_EMAIL || 'noreply@thriftpantry.com',
        name: process.env.SENDGRID_FROM_NAME || 'ThriftPantry',
      },
      subject: '🔐 Password Reset - ThriftPantry',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #10b981; color: white; padding: 30px; text-align: center; }
            .content { background: #f9fafb; padding: 30px; }
            .button { display: inline-block; background: #10b981; color: white; padding: 15px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .warning { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🔐 Password Reset Request</h1>
            </div>
            <div class="content">
              <p>Hello,</p>
              <p>We received a request to reset your password for your ThriftPantry account.</p>
              <p>Click the button below to reset your password:</p>
              <center>
                <a href="${resetUrl}" class="button">Reset Password</a>
              </center>
              <p>Or copy and paste this link into your browser:</p>
              <p style="word-break: break-all; color: #10b981;">${resetUrl}</p>
              <div class="warning">
                <strong>⚠️ Security Notice:</strong>
                <ul>
                  <li>This link expires in 1 hour</li>
                  <li>If you didn't request this, please ignore this email</li>
                  <li>Never share this link with anyone</li>
                </ul>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await sgMail.send(msg);
      console.log(`✅ Password reset email sent to ${userEmail}`);
      return { success: true };
    } catch (error) {
      console.error('❌ Error sending password reset email:', error);
      throw error;
    }
  },

  // Send welcome email
  sendWelcomeEmail: async (userEmail, userName) => {
    const msg = {
      to: userEmail,
      from: {
        email: process.env.SENDGRID_FROM_EMAIL || 'noreply@thriftpantry.com',
        name: process.env.SENDGRID_FROM_NAME || 'ThriftPantry',
      },
      subject: '🎉 Welcome to ThriftPantry!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 40px; text-align: center; }
            .content { background: #f9fafb; padding: 30px; }
            .feature { background: white; padding: 20px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #10b981; }
            .button { display: inline-block; background: #10b981; color: white; padding: 15px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 Welcome ${userName || 'to ThriftPantry'}!</h1>
              <p>Start saving food and money today</p>
            </div>
            <div class="content">
              <p>Hi ${userName || 'there'},</p>
              <p>Thank you for joining ThriftPantry! We're excited to have you as part of our community fighting food waste.</p>
              
              <h3>🌟 What you can do:</h3>
              
              <div class="feature">
                <strong>🔍 Discover Deals</strong>
                <p>Browse 50+ local stores offering surplus food at up to 70% off</p>
              </div>
              
              <div class="feature">
                <strong>🛍️ Reserve Bags</strong>
                <p>Quick checkout and easy pickup during your chosen time window</p>
              </div>
              
              <div class="feature">
                <strong>🌍 Make Impact</strong>
                <p>Every bag saves 2.5kg of CO2 emissions and helps reduce food waste</p>
              </div>
              
              <center>
                <a href="http://localhost:5173" class="button">Start Browsing</a>
              </center>
              
              <p style="margin-top: 30px;">Have questions? We're here to help!</p>
              <p>Happy savings! 🎉</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await sgMail.send(msg);
      console.log(`✅ Welcome email sent to ${userEmail}`);
      return { success: true };
    } catch (error) {
      console.error('❌ Error sending welcome email:', error);
      throw error;
    }
  },

  // Send pickup reminder
  sendPickupReminder: async (userEmail, orderDetails) => {
    const msg = {
      to: userEmail,
      from: {
        email: process.env.SENDGRID_FROM_EMAIL || 'noreply@thriftpantry.com',
        name: process.env.SENDGRID_FROM_NAME || 'ThriftPantry',
      },
      subject: '⏰ Reminder: Pickup Time Coming Up!',
      html: `
        <!DOCTYPE html>
        <html>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: #10b981; color: white; padding: 30px; text-align: center;">
              <h1>⏰ Pickup Reminder</h1>
            </div>
            <div style="background: #f9fafb; padding: 30px;">
              <p><strong>Don't forget to pick up your order!</strong></p>
              <p>Your pickup window is coming up soon:</p>
              <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p><strong>Store:</strong> ${orderDetails.storeName}</p>
                <p><strong>Time:</strong> ${orderDetails.pickupTime}</p>
                <p><strong>Order ID:</strong> ${orderDetails.orderId}</p>
              </div>
              <p>See you soon! 🎉</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    await sgMail.send(msg);
    console.log(`✅ Pickup reminder sent to ${userEmail}`);
  },
};

module.exports = emailService;

