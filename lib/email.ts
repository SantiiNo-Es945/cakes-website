import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendOrderEmail(subject: string, text: string) {
  if (!process.env.ORDER_EMAIL) {
    console.error('ORDER_EMAIL is missing');
    return;
  }

  const { error } = await resend.emails.send({
    from: 'Kusy Kay <onboarding@resend.dev>',
    to: process.env.ORDER_EMAIL,
    subject,
    text,
  });

  if (error) {
    console.error('Error sending order email:', error);
  }
}
