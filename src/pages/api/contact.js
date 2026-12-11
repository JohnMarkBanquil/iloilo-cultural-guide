import { Resend } from 'resend';
import { CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';

export const prerender = false;

export async function POST({ request, redirect }) {
  const formData = await request.formData();

  if (formData.get('website')) {
    return redirect('/thanks', 303);
  }

  const name = (formData.get('name') || '').toString().trim();
  const email = (formData.get('email') || '').toString().trim();
  const interest = (formData.get('interest') || '').toString().trim();
  const message = (formData.get('message') || '').toString().trim();
  const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (
    !name ||
    !emailLooksValid ||
    !message ||
    name.length > 100 ||
    email.length > 120 ||
    message.length < 20 ||
    message.length > 2000
  ) {
    return redirect('/error', 303);
  }

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error('Missing RESEND_API_KEY or CONTACT_TO_EMAIL');
    return redirect('/error', 303);
  }

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: 'Iloilo Cultural Guide <onboarding@resend.dev>',
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `Visitor inquiry: ${interest || 'General feedback'}`,
    text: `Name: ${name}\nEmail: ${email}\nInterest: ${interest || 'Not specified'}\n\n${message}`,
  });

  if (error) {
    console.error('Resend failed to send the visitor inquiry', error);
    return redirect('/error', 303);
  }

  return redirect('/thanks', 303);
}
