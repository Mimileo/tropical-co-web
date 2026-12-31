import { Resend } from 'resend';

type WelcomeEmailData = {
  to: string;
  name: string;
  customMessage?: string;
};

export async function sendWelcomeEmail({
  to,
  name,
  customMessage,
}: WelcomeEmailData) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      throw new Error('RESEND_API_KEY is not configured');
    }

    const resend = new Resend(apiKey);

    const message =
      customMessage || "We're excited to have you with us!";

    const { data, error } = await resend.emails.send({
      to,
      from: 'Tropical Landscaping <welcome@tropicallandscaping.tech>',
      subject: 'Welcome to Tropical Landscaping!',
      text: `Hello ${name},

Welcome to Tropical Landscaping!

${message}

Best regards,
Tropical Landscaping Co.
https://www.tropicallandscaping.tech`,
    });

    if (error) {
      throw new Error(error.message);
    }

    console.log('Welcome email sent successfully:', data?.id);
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
}