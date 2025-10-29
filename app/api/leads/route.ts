import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Log the submission (in production, this would go to a database or email service)
    console.log('Form submission received:', {
      timestamp: new Date().toISOString(),
      ...data,
    });

    // TODO: Integrate with email service (SendGrid, AWS SES, Resend, etc.)
    // Example with SendGrid:
    // const sgMail = require('@sendgrid/mail');
    // sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    // const msg = {
    //   to: 'jason@corereceptionai.com',
    //   from: 'noreply@corereceptionai.com',
    //   subject: 'New Lead Submission',
    //   html: `
    //     <h1>New Lead Submission</h1>
    //     <p><strong>Business Type:</strong> ${data.businessType}</p>
    //     <p><strong>Revenue:</strong> ${data.revenue}</p>
    //     <p><strong>Pain Point:</strong> ${data.painPoint}</p>
    //     <p><strong>Monthly Calls:</strong> ${data.monthlyCalls}</p>
    //     <p><strong>Team Size:</strong> ${data.teamSize}</p>
    //     <p><strong>Email:</strong> ${data.email}</p>
    //     <p><strong>Phone:</strong> ${data.phone}</p>
    //   `,
    // };
    // await sgMail.send(msg);

    // For now, just return success
    return NextResponse.json(
      {
        success: true,
        message: 'Form submitted successfully. We\'ll be in touch within 24 hours!',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing form submission:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'There was an error processing your submission. Please try again or email jason@corereceptionai.com directly.',
      },
      { status: 500 }
    );
  }
}

// Handle GET requests (optional - for health check)
export async function GET() {
  return NextResponse.json(
    {
      status: 'API endpoint is working',
      message: 'Use POST to submit lead data',
    },
    { status: 200 }
  );
}
