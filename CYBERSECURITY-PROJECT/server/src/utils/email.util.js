const nodemailer = require('nodemailer');

/**
 * Creates and configures a nodemailer transporter
 * @returns {object} Configured nodemailer transporter
 */
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

/**
 * Sends an email
 * @param {object} options - Email options (to, subject, html, etc.)
 * @returns {Promise} Promise that resolves when email is sent
 */
exports.sendEmail = async (options) => {
  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail(options);
    return info;
  } catch (error) {
    console.error('Email sending failed:', error);
    throw error;
  }
};

/**
 * Sends a notification email for a new demo request
 * @param {object} demoRequest - The demo request object
 * @returns {Promise} Promise that resolves when email is sent
 */
exports.sendDemoRequestNotification = async (demoRequest) => {
  try {
    // Format interests
    const interests = [];
    if (demoRequest.interests.endpoint) interests.push('Endpoint Security');
    if (demoRequest.interests.network) interests.push('Network Security');
    if (demoRequest.interests.cloud) interests.push('Cloud Security');
    if (demoRequest.interests.compliance) interests.push('Compliance & VAPT');
    
    // Email options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to admin
      subject: 'New Demo Request - Osto Cybersecurity',
      html: `
        <h2>New Demo Request</h2>
        <p><strong>Name:</strong> ${demoRequest.firstName} ${demoRequest.lastName}</p>
        <p><strong>Email:</strong> ${demoRequest.email}</p>
        <p><strong>Company:</strong> ${demoRequest.company}</p>
        <p><strong>Company Size:</strong> ${demoRequest.employees || 'Not specified'}</p>
        <p><strong>Phone:</strong> ${demoRequest.phone || 'Not provided'}</p>
        <p><strong>Areas of Interest:</strong> ${interests.length > 0 ? interests.join(', ') : 'None specified'}</p>
        <p><strong>Submitted:</strong> ${new Date(demoRequest.createdAt).toLocaleString()}</p>
      `
    };
    
    // Send email
    return await exports.sendEmail(mailOptions);
  } catch (error) {
    console.error('Error sending demo request notification:', error);
    // Don't throw error to prevent API failure if email fails
    return null;
  }
};