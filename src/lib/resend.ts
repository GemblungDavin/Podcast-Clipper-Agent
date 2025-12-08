import { Resend } from 'resend';

export const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(email: string, name?: string) {
  try {
    await resend.emails.send({
      from: 'ClipCast <noreply@clipcast.app>',
      to: email,
      subject: 'Welcome to ClipCast! 🎬',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { text-align: center; margin-bottom: 40px; }
            .logo { font-size: 32px; font-weight: bold; background: linear-gradient(to right, #9333ea, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
            .content { background: #1a1a2e; border-radius: 12px; padding: 32px; color: white; }
            .button { display: inline-block; background: linear-gradient(to right, #9333ea, #ec4899); color: white; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 24px; }
            .footer { text-align: center; margin-top: 40px; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">ClipCast</div>
            </div>
            <div class="content">
              <h1 style="margin: 0 0 16px;">Welcome${name ? `, ${name}` : ''}! 👋</h1>
              <p style="color: #a0a0a0; line-height: 1.6;">
                You're all set to start creating viral clips from your podcasts and videos.
              </p>
              <p style="color: #a0a0a0; line-height: 1.6;">
                Here's what you can do:
              </p>
              <ul style="color: #a0a0a0; line-height: 1.8;">
                <li>Upload videos or paste YouTube links</li>
                <li>AI automatically detects viral moments</li>
                <li>Generate beautiful 9:16 vertical clips</li>
                <li>Post directly to TikTok, YouTube Shorts, Instagram & X</li>
              </ul>
              <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" class="button">
                Go to Dashboard →
              </a>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} ClipCast. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });
  } catch (error) {
    console.error('Failed to send welcome email:', error);
  }
}

export async function sendClipsReadyEmail(email: string, episodeTitle: string, clipCount: number) {
  try {
    await resend.emails.send({
      from: 'ClipCast <noreply@clipcast.app>',
      to: email,
      subject: `🎬 ${clipCount} clips ready from "${episodeTitle}"`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
            .container { max-width: 600px; margin: 0 auto; padding: 40px 20px; }
            .header { text-align: center; margin-bottom: 40px; }
            .logo { font-size: 32px; font-weight: bold; background: linear-gradient(to right, #9333ea, #ec4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
            .content { background: #1a1a2e; border-radius: 12px; padding: 32px; color: white; }
            .button { display: inline-block; background: linear-gradient(to right, #9333ea, #ec4899); color: white; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; margin-top: 24px; }
            .footer { text-align: center; margin-top: 40px; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">ClipCast</div>
            </div>
            <div class="content">
              <h1 style="margin: 0 0 16px;">Your clips are ready! 🎉</h1>
              <p style="color: #a0a0a0; line-height: 1.6;">
                We've generated <strong style="color: white;">${clipCount} viral clips</strong> from:
              </p>
              <p style="color: white; font-size: 18px; font-weight: 600;">
                "${episodeTitle}"
              </p>
              <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" class="button">
                View Your Clips →
              </a>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} ClipCast. All rights reserved.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    });
  } catch (error) {
    console.error('Failed to send clips ready email:', error);
  }
}
