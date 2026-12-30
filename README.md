# Thread & Sole — reconstructed e-commerce frontend

This is a **reconstructed replacement frontend**, not a recovered copy of the original damaged-drive source. It follows the project details available from our previous work: Vue 3, Vuex, Vue Router, Axios, a Node/Express API and PostgreSQL-backed data.

## Included
- Home page, product catalogue, product details
- Register, login and logout
- Cart quantity updates and removal
- Wishlist
- Checkout and order confirmation
- Vendor registration entry point, vendor product management, and vendor orders
- Responsive navigation and layouts

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the extracted folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` and set `VITE_API_URL` to your Express server URL.
5. Run:
   ```bash
   npm run dev
   ```
6. Open the local URL printed by Vite (normally `http://localhost:5173`).

## API integration
The API paths are centralized in `src/services/api.js`. They are sensible defaults based on the routes discussed during the project, but **must be checked against your actual Express backend**. If your backend uses different route names or request body fields, update that file and the relevant Vuex actions.

The app includes sample catalogue products as a display fallback when the product API is unavailable. Authentication, cart persistence, checkout, and vendor actions require a working backend.

## Important
- This ZIP contains frontend source only. It does not contain your lost Express backend, PostgreSQL database, product images, credentials, or original deployed environment settings.
- Do not put database passwords or private API secrets in a Vue `.env` file. Frontend environment variables are visible in the browser.
