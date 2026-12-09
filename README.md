# Retail Visibility Audit (competitor data)

Mobile web form for shop audits: MSB, experience table, demo, spec card, deployment year, ISB/OSB (with model branding), backwall, lampcloth, out-shop and in-shop POSM. Brand is selectable (Vivo first, add others in Settings).

## Setup
1. Create a Google Sheet. Extensions > Apps Script. Paste `Code.gs`.
2. Deploy > New deployment > Web app. Execute as: Me. Access: Anyone. Copy the `/exec` URL.
3. Run `dailyBackup` once, then Triggers > add time-driven daily trigger for it.
4. Push this repo to GitHub, Settings > Pages > deploy from main. Open the page link on each phone.
5. Settings tab: paste the URL, auditor name, target (20 to 40 shops per TL).

## Daily use
Audit tab: fill shop, Save. It stores on the phone and syncs to the sheet (retry any time from Shops tab if offline).
Report tab: Load all from sheet, then TL wise %, CSV, Share, or Print.
