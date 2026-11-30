# Al-Jawad Chicken — Customer Menu UI

Lightweight, mobile-first customer-facing QR menu for **فروج الجواد / Al-Jawad Chicken**.

## Files

- `index.html` — page structure
- `styles.css` — responsive styling
- `menu.js` — menu categories/items and navigation behavior
- `assets/logo.jpg` — supplied restaurant logo/reference image

## Run locally

No build step is required.

### Option 1
Open `index.html` directly in a browser.

### Option 2
For a local HTTP server, from this folder run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Important

The food cards currently use lightweight CSS/emoji mock visuals because the supplied reference contains the menu design and logo, but does not provide individual food photographs.

The menu data is intentionally separated into `menu.js`. Later, the frontend can consume the same shape of data from an API/MySQL backend without redesigning the UI.

## Next step

After the customer UI is approved, build the admin/backend layer:

1. MySQL schema for categories and menu items
2. Admin login/authentication
3. Admin CRUD for categories/items/prices/descriptions/images
4. Image upload/storage
5. API endpoint returning the menu data
6. Connect this customer UI to the API
7. Add QR generation per restaurant/table if needed
8. Add validation, error states, caching and production deployment
