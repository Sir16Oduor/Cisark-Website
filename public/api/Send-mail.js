import { Resend } from 'resend';

// Initialize Resend with your API Key from Vercel Environment Variables
const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // 1. Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const { user_name, user_email, user_phone, message } = req.body;

    // 2. Server-side validation
    if (!user_name || !user_email || !message) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // 3. Send the email via Resend
    const data = await resend.emails.send({
      // Replace with your actual verified domain (e.g., 'noreply@cisark.co.ke')
      from: 'CISARK Website <noreply@cisark.co.ke>', 
      
      // Send to both addresses
      to: ['Cisarkinvestltd@gmail.com', 'info@cisark.co.ke'], 
      
      subject: `New Project Enquiry from ${user_name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
          <h2 style="color: #102B3A; border-bottom: 2px solid #46D4FB; padding-bottom: 10px;">New Contact Form Submission</h2>
          
          <p><strong>Name:</strong> ${user_name}</p>
          <p><strong>Email:</strong> ${user_email}</p>
          <p><strong>Phone:</strong> ${user_phone || 'Not provided'}</p>
          
          <div style="background-color: #F4F7F9; padding: 15px; border-left: 4px solid #46D4FB; margin-top: 20px;">
            <p style="margin: 0;"><strong>Message:</strong></p>
            <p style="margin-top: 10px; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `,
    });

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('Email send error:', error);
    return res.status(500).json({ message: 'Failed to send email' });
  }
}