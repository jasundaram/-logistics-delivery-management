/**
 * NotificationService
 * Mocks the behavior of sending Email (via SendGrid/Nodemailer) 
 * and SMS (via Twilio).
 */

export class NotificationService {
  /**
   * Send an Email Notification
   */
  static async sendEmail(to: string, subject: string, body: string) {
    // In a real application with MailBuster, you would call their API using axios/fetch:
    // const MAILBUSTER_API_KEY = process.env.MAILBUSTER_API_KEY;
    // await axios.post('https://api.mailbuster.co/api/campaigns', {
    //   // Note: MailBuster is typically for marketing campaigns. 
    //   // If they support transactional emails via their API or SMTP, it goes here.
    // }, { headers: { 'Authorization': MAILBUSTER_API_KEY } });
    
    console.log('\n=========================================');
    console.log('✉️  [MOCK EMAIL SENT]');
    console.log(`TO:      ${to}`);
    console.log(`SUBJECT: ${subject}`);
    console.log(`BODY:\n${body}`);
    console.log('=========================================\n');
  }

  /**
   * Send an SMS Notification
   */
  static async sendSMS(phoneNumber: string, message: string) {
    // In a real application, you would initialize Twilio here:
    // const client = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
    // await client.messages.create({ body: message, from: '+1234567890', to: phoneNumber });

    console.log('\n=========================================');
    console.log('📱 [MOCK SMS SENT]');
    console.log(`TO:      ${phoneNumber}`);
    console.log(`MESSAGE: ${message}`);
    console.log('=========================================\n');
  }
}
