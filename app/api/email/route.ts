// app/api/email/route.ts

import { Resend } from 'resend';
import { NextResponse } from 'next/server';

type ResponseData = {
  status: 'success' | 'error';
  message: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    // Validate the contact form
    if (!name || !email || !message) {
      return NextResponse.json<ResponseData>(
        {
          status: 'error',
          message: 'Please complete all fields.',
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json<ResponseData>(
        {
          status: 'error',
          message: 'Please enter a valid email address.',
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error('RESEND_API_KEY is missing');

      return NextResponse.json<ResponseData>(
        {
          status: 'error',
          message: 'Email service is not configured.',
        },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);

    // Format the customer's message
    const emailMessage = `
Name: ${name}
Email: ${email}

Message:
${message}
    `.trim();

    // Send the email using Resend
    const { error } = await resend.emails.send({
      from: 'Tropical Landscaping <rays@tropicallandscaping.tech>',

      to: [
        'tropicallandscaping68@gmail.com',
        'mireyaleon76@gmail.com',
      ],

      replyTo: email,

      subject: 'New Landscaping Contact Request',

      text: emailMessage,
    });

    if (error) {
      console.error('Resend error:', error);

      return NextResponse.json<ResponseData>(
        {
          status: 'error',
          message: 'Message failed to send. Please try again.',
        },
        { status: 500 }
      );
    }

    return NextResponse.json<ResponseData>({
      status: 'success',
      message: "Your message was sent! We'll be in contact shortly!",
    });

  } catch (error) {
    console.error('Email API error:', error);

    return NextResponse.json<ResponseData>(
      {
        status: 'error',
        message: 'Something went wrong. Please try again.',
      },
      { status: 500 }
    );
  }
}