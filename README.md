# Anchor Point Realty

Static website for Anchor Point Realty LLC in Foley, Alabama. This project replaces the previous ChatGPT Sites hosting while keeping the live visual design, logo, photos, Google Ads tag, and clean URLs.

## Local preview

```bash
npm run build
npm start
```

Then open `http://127.0.0.1:4173`.

```bash
npm run check
```

runs route, asset, NAP, and internal-link checks against the built site.

```bash
npm install --no-save playwright
npm run check:forms
```

intercepts FormSubmit in a headless browser so test submissions are not emailed.

## Deploy

Build the site, then publish the repository root. The build writes `index.html` at the root so `/` loads the homepage, and clean URLs such as `/property-management` and `/homevalue` keep working.

Canonical domain: `https://anchorpointrealty.homes`

Do not point GoDaddy DNS at a new host until the owner has reviewed the preview.

## Pages

Existing routes: `/`, `/property-management`, `/rental-applications`, `/join`, `/about`, `/contact`, `/disclosures`, `/privacy`, `/settings`

New service routes: `/sell-your-home`, `/buy-a-home`, `/homevalue`, `/land-lots`, `/relocation`

The home value page uses the exact slug `/homevalue` and the brokerage phone `(251) 532-5845`.

## Forms

Visitor forms on `/contact`, `/homevalue`, `/join`, `/rental-applications`, and `/property-management` post to FormSubmit at `https://formsubmit.co/ajax/admin@anchorpointrealty.homes`. No backend server or API keys are required. After the first live submission, confirm the FormSubmit activation email sent to `admin@anchorpointrealty.homes`.

## Contact details

Anchor Point Realty LLC · Brett M. Milbradt, Qualifying Broker  
2690 South McKenzie Street, Suite 206, Foley, AL 36535  
(251) 532-5845 · Mon–Fri 9:00 AM–5:00 PM · Equal Housing Opportunity
