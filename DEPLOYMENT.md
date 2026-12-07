# Step-by-step email notification setup

The site sends the selected Yes/No answer through a Vercel function and Resend.
The Resend API key stays on the server and is never sent to the browser.

## 1. Deploy the site to Vercel

1. Put the project files in a GitHub repository. Include `index.html`,
   `script.js`, `styles.css`, `assets/`, and `api/notify.js`.
2. Do not upload `.env.local` or any API key.
3. In Vercel, choose **Add New → Project**, then import that GitHub repository.
4. Choose **Other** as the framework preset and deploy from the project root.
5. After deployment, copy the site's public URL. It will look like
   `https://your-project.vercel.app`.

## 2. Set up Resend

1. Create or sign in to a Resend account.
2. In Resend, add a domain you own and follow its instructions to add the
   requested DNS records at your domain provider.
3. Wait until Resend shows the domain as verified.
4. Create an API key with permission to send email. Keep it private.

## 3. Add the environment variables in Vercel

1. Open the Vercel project and go to **Settings → Environment Variables**.
2. Add each variable below to the **Production** environment:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | The API key you created in Resend |
   | `NOTIFICATION_EMAIL` | The inbox where you want to receive answers |
   | `NOTIFICATION_FROM` | A sender on your verified domain, e.g. `Love Letter <notifications@example.com>` |
   | `ALLOWED_ORIGIN` | Your exact deployed site origin, e.g. `https://your-project.vercel.app` |

   `ALLOWED_ORIGIN` must not have a trailing slash. If you use a custom site
   domain, use that URL instead of the `vercel.app` URL.
3. Save the variables. Never paste the Resend key into the website code or chat.

## 4. Redeploy

In Vercel, open **Deployments**, choose the latest deployment, and select
**Redeploy** so the function can read the new environment variables.

## 5. Test the email

1. Open the deployed site.
2. Select **OPEN**, then **OPEN THE BOTTOM PAGE**.
3. Click **Yes** or **No**. The page should show **Email notification sent.**
4. Check the `NOTIFICATION_EMAIL` inbox, including its spam folder.

The email contains only which answer was clicked. The page reports a sending
error if Vercel or Resend rejects the request. You can inspect the Vercel
function logs and Resend email logs if no email arrives.

## Optional: test locally

Use `vercel dev` instead of a basic static server; a static server cannot run
`api/notify.js`. Put the same variables in a local `.env.local` file, set
`ALLOWED_ORIGIN` to `http://localhost:3000`, and never commit `.env.local`.
