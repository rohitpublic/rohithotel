# ROHIT HOTEL Website

A responsive single-page hotel website with separate HTML, CSS and JavaScript files.

## Files
- `index.html` — page structure and content
- `style.css` — Ocean Blue & White theme and responsive layout
- `script.js` — mobile navigation, booking form and WhatsApp enquiry
- `README.txt` — setup notes

## Run
1. Extract the ZIP.
2. Open `index.html` in a browser. For best results, use VS Code with the Live Server extension.
3. An internet connection is needed for Google Fonts, the remote sample photos and the embedded Google Map.

## Important setup before publishing
1. Open `script.js` and replace `91XXXXXXXXXX` in `HOTEL_WHATSAPP` with the hotel's WhatsApp number (country code + number, digits only).
2. In `index.html`, replace the sample hotel address, phone and email with the real details.
3. Update the Google Maps iframe URL to the hotel's exact location.
4. Confirm room names, prices, guest capacities and facilities. Current prices are demo values.
5. Replace sample review text with genuine guest reviews. Current review cards are placeholders.
6. Replace remote sample images with photos of the actual property if available.

## Booking note
The booking form creates a WhatsApp enquiry. It does not check room inventory, collect payments, store guest data or automatically confirm reservations. A real booking engine/backend would be needed for those functions.
