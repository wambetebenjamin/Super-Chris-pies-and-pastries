# SUPER Chris enquiry and order inbox

This Apps Script turns the brand's Google Drive into a small CRM: it creates a private Drive folder and spreadsheet, separates **Enquiries** and **Orders**, emails the bakery for each request, and sends a receipt message to customers who supply an email address.

## One-time setup (use the brand Google account)

1. Sign in to **superchrispiesandpastries@gmail.com**.
2. Open [script.google.com](https://script.google.com), create a standalone project named `SUPER Chris Website Inbox`, and paste in `Code.gs` from this folder.
3. Select `setup` in the function menu and click **Run**. Approve the Google Drive, Sheets and email permissions. Check **Execution log** for the new CRM spreadsheet link and the generated webhook secret. The spreadsheet is created inside a `SUPER Chris CRM` folder owned by the account that ran setup.
4. In Apps Script, choose **Deploy → New deployment → Web app**. Set **Execute as** to your account and **Who has access** to **Anyone** so the website server can submit requests. Deploy and copy the web-app URL ending in `/exec`.
5. In Vercel project settings → **Environment Variables**, add these for **Production** (and Preview if desired):
   - `GOOGLE_APPS_SCRIPT_URL` = the `/exec` URL
   - `GOOGLE_APPS_SCRIPT_SECRET` = the secret printed by `setup`
6. Redeploy the site. Test a contact enquiry and a test order; confirm the rows and notification email arrive. Do not publish the secret in the website or repository.

When no Apps Script URL is configured, the website keeps its existing WhatsApp flow as a fallback. Once configured, requests are stored in the spreadsheet before the form shows its success message. The Apps Script endpoint is public by necessity, but only the Vercel server holds the shared secret; do not put that secret in browser code.

## Customer messages

The automatic receipt email uses the subject `We received your request — SC-XXXXXXXX` and tells the customer that the bakery will confirm availability, pricing, and collection or delivery details. It does not promise a fulfilment time or price.
