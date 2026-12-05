LINK-XPRESS live map apps
Upload this whole folder to a NEW site at app.netlify.com/drop.
Rider and driver app:  your-site-link/
Admin app:             your-site-link/admin/
Practice data is shared between the two only on the same website in the same browser.
Real: street map, GPS, place search, road route. Practice: vehicles, drivers, rides, fares, sign-in
(until Supabase values are put in config.js; with Supabase only accounts and driver approval are real).
The practice admin has no password. The free map services are for light testing only.

FORGOT PASSWORD BY EMAIL CODE (live mode, set up in your Supabase project)
1. Authentication > Emails > SMTP Settings: add your own email sending service (for example Resend or Brevo).
   Without it Supabase sends only to members of your own Supabase team.
2. Authentication > Email Templates > Reset Password: put this in the message:  Your Link-Xpress code is {{ .Token }}
3. Run database.sql once if you have not (it includes account deletion). Test with your own email first.
No warning email is sent for removal or deletion; the warning is shown in the app.

HOSTING ON VERCEL
Put this whole folder on Vercel (vercel.com > Add New > Project, or the Vercel app "drag and drop" / GitHub import).
Framework Preset: Other. Build Command: empty. Output Directory: leave empty (the folder itself).
Rider app: your-site.vercel.app/   Admin app: your-site.vercel.app/admin/

SMART ASSISTANT
Type a sentence on the booking screen, for example: Take me to Luampa by taxi.
Built-in rules understand towns and vehicle words and work without internet services.
Real AI (optional, needs your own Claude API key, costs a little per use):
 1. Install the Supabase CLI, then run:  supabase login   and   supabase link --project-ref YOUR_PROJECT_REF
 2. supabase secrets set ANTHROPIC_API_KEY=YOUR_KEY      (key from console.anthropic.com; never put it in config.js)
 3. Copy the supabase-functions/ai-assist folder to supabase/functions/ai-assist, then:  supabase functions deploy ai-assist
 4. In config.js set aiAssist: true
