interface Env {
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY: string;
}

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  turnstileToken?: unknown;
}

interface TurnstileVerifyResponse {
  success: boolean;
  'error-codes'?: string[];
}

interface PagesContext {
  request: Request;
  env: Env;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const jsonResponse = (data: Record<string, unknown>, status: number): Response =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  try {
    let body: ContactRequestBody;
    try {
      body = (await request.json()) as ContactRequestBody;
    } catch {
      return jsonResponse({ error: 'Invalid JSON payload' }, 400);
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const turnstileToken =
      typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';

    if (!name || !email || !message) {
      return jsonResponse({ error: 'Missing required fields' }, 400);
    }

    if (!EMAIL_REGEX.test(email)) {
      return jsonResponse({ error: 'Invalid email address' }, 400);
    }

    if (!turnstileToken) {
      return jsonResponse({ error: 'Missing captcha verification token' }, 400);
    }

    if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY) {
      console.error('Missing TURNSTILE_SECRET_KEY or RESEND_API_KEY environment variable');
      return jsonResponse({ error: 'Server configuration error' }, 500);
    }

    // Verify Turnstile token
    const verifyFormData = new FormData();
    verifyFormData.append('secret', env.TURNSTILE_SECRET_KEY);
    verifyFormData.append('response', turnstileToken);

    const remoteIp = request.headers.get('CF-Connecting-IP');
    if (remoteIp) {
      verifyFormData.append('remoteip', remoteIp);
    }

    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: verifyFormData,
    });

    if (!verifyRes.ok) {
      console.error('Turnstile verification request failed:', verifyRes.status);
      return jsonResponse({ error: 'Failed to verify captcha' }, 502);
    }

    const verifyOutcome = (await verifyRes.json()) as TurnstileVerifyResponse;

    if (!verifyOutcome.success) {
      console.error('Turnstile verification failed:', verifyOutcome['error-codes']);
      return jsonResponse({ error: 'Failed captcha verification' }, 403);
    }

    // Send email via Resend
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Contact Form <contact@bennynguyen.dev>',
        to: ['me@bennynguyen.dev'],
        reply_to: email,
        subject: `New message from ${name}`,
        text: `Name: ${name}\nEmail address: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      const errorText = await resendRes.text();
      console.error('Failed to send email via Resend:', resendRes.status, errorText);
      return jsonResponse({ error: 'Failed to send email' }, 502);
    }

    return jsonResponse({ success: true }, 200);
  } catch (error) {
    console.error('Contact form error:', error);
    return jsonResponse({ error: 'Internal Server Error' }, 500);
  }
}

