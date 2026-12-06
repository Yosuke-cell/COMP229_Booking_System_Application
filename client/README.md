# Purrfect Stack React client

All application screens are React components: public homepage and availability,
registration/login/logout, profile editing, booking dashboard, creation, editing
and cancellation. React owns application state and rendering; no HTML-string
injection or legacy DOM event handlers are used. Vite bundles React and Bootstrap.

## Run

With Node.js 22.12+ or a current supported version:

```sh
cd client
npm ci
npm run dev
```

## Build and deploy

```sh
npm run build
npm run preview
```

Deploy `client/dist` as a static site after building. This commit does not change
the Express server's routes or its existing Render deployment.
The API defaults to the Render URL in the repository README. Set `VITE_API_URL`
at build time, or use Connection settings in the footer for a local API.
JWTs are session-scoped. Switching API origins logs the user out.

Only existing endpoints are used. Booking cancellation calls the backend's
DELETE endpoint, which changes status to cancelled rather than deleting data.
History UI and username fields require backend PR #6 (`feature/booking-history`). Merge that backend together with `feature/history-ui`. No payments or cat catalog endpoint is assumed.

External libraries: React/ReactDOM (Meta, react.dev), Vite (vite.dev), Bootstrap
(getbootstrap.com). Images: Unsplash. Team details follow the supplied slides.

Verification: production build succeeded and dependency audit reported no known
vulnerabilities at migration time. Live authenticated API and browser visual
checks are not covered by the build verification.

## History UI

Dashboard includes History for every booking, including cancelled bookings. The protected GET /api/bookings/:id/history response is displayed newest first in server order. Empty and failed loads are handled. Edit and cancel forms send an optional comment (maximum 500 characters), separately from booking notes. Username is required in signup/profile, normalized to lowercase and validated against the backend 3–30 character rule. Older accounts can add a username in Profile; existing history may use email as provided by the server.

Run npm test for five React interaction tests covering history, edit/cancel request bodies, profile loading and signup username. Tests mock the API contract and do not establish live MongoDB integration.
