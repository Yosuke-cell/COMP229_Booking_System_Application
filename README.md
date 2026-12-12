# COMP229 Booking System Application

## Purrfect Stack

Purrfect Stack is a web-based cat café booking system developed using the MERN stack (MongoDB, Express.js, React, and Node.js).

The application allows users to create accounts, sign in, and manage reservations to spend time with cats at a café. Users can check public availability, create bookings, view their reservations, update or cancel bookings, and access their booking history.

The application includes a React-based frontend and a RESTful backend API, with MongoDB handling data storage and JWT providing user authentication.

## Team

| Name | Role |
|---|---|
| Gyubin Mun | Front-End Developer |
| Yosuke Nakamura | Back-End Developer |
| Juan Rojas | Developer |
| Yuhan Su | Software Tester |
| Tolga Unal | Project Manager & Back-End Developer |

## Live Application

Frontend: [https://comp229-booking-system-application-1.onrender.com](https://comp229-booking-system-application-1.onrender.com)

Backend API: [https://comp229-booking-system-application.onrender.com](https://comp229-booking-system-application.onrender.com)

## Run

### Prerequisites

* Node.js 22.12+ or a current supported version
* MongoDB  (or use MongoDB Atlas)

### Backend Setup

Open a terminal in the project folder and run:

```
cd server
npm install
```

### Create a .env file

Create a .env file inside the server directory

Use .env.example as a reference and replace the example values with your own configurations

### Start the backend

```
npm start
```

### Frontend Setup and Start

```sh
cd client
npm ci
npm run dev
```

### Build and deploy

To generate a production build of the frontend:

```sh
npm run build
npm run preview
```

Deploy `client/dist` as a static site after building. This commit does not change the Express server's routes or its existing Render deployment.
The API defaults to the Render URL in the repository README. Set `VITE_API_URL` at build time, or use Connection settings in the footer for a local API.
JWTs are session-scoped. Switching API origins logs the user out.

Only existing endpoints are used. Booking cancellation calls the backend's
DELETE endpoint, which changes status to cancelled rather than deleting data.

Verification: production build succeeded and dependency audit reported no known
vulnerabilities at migration time. Live authenticated API and browser visual
checks are not covered by the build verification.

## Environment variables

| Name | Description |
|---|---|
| ATLASDB | MongoDB connection string |
| SECRETKEY | Secret key used to sign JWT tokens |
| PORT | Server port (default 3000) |

## Endpoints

| Method | URL | Auth | Description |
|---|---|---|---|
| POST | /api/users | No | Sign up (username, email, password required) |
| POST | /api/users/signin | No | Sign in (returns token) |
| GET | /api/users | Admin | List users |
| GET | /api/users/:id | Owner/Admin | Get user |
| PUT | /api/users/:id | Owner/Admin | Update user |
| DELETE | /api/users/:id | Owner/Admin | Delete user |
| GET | /api/bookings | Yes | List my bookings (admin: all) |
| GET | /api/bookings/:id | Owner/Admin | Get booking |
| POST | /api/bookings | Yes | Create booking |
| PUT | /api/bookings/:id | Owner/Admin | Update booking |
| DELETE | /api/bookings/:id | Owner/Admin | Cancel booking (soft delete) |
| GET | /api/bookings/public | No | View public availability |
| GET | /api/bookings/:id/history | Owner/Admin | Booking history (audit trail), newest first |

Protected routes need the header: `Authorization: Bearer <token>`

## Booking rules

- End date must be after start date (400)
- The same cat cannot be booked twice for overlapping times (409)
- Only admins can change a booking's status (`pending` / `confirmed` / `cancelled`)
- A cancelled booking cannot be cancelled again (400)

## Booking history (audit trail)

Every create, update and cancel saves one history entry with the username, the date and time, and a comment.

- `POST`, `PUT` and `DELETE` on `/api/bookings` accept an optional `comment` (text, max 500 characters) in the JSON body.
- Without a comment, the server writes one: "Booking created.", "Changed title and end time.", "Booking cancelled."
- `GET /api/bookings/:id/history` returns `{ success, data: [ { id, username, action, comment, changes, date } ] }`. `action` is `created`, `updated` or `cancelled`.

## Usernames

- Sign up needs a `username`: 3 to 30 letters, numbers, dots or underscores, unique, saved in lowercase.
- Sign in still uses email and password. The token also carries the username.
- Accounts made before usernames existed show their email in the history. They can add a username with `PUT /api/users/:id`.

## Acknowledgements

### Libraries

This project was developed using the following libraries:

* [React](https://react.dev/) (Meta)

* [Bootstrap](https://getbootstrap.com/)

* [Express](https://expressjs.com/)

* [Mongoose](https://mongoosejs.com/)

### Photography

All images used were extracted from [Unsplash](https://unsplash.com/).

* [Gipsy the Cat was sitting on a bookshelf one afternoon and just stared right at me, kinda saying: “Will you take a picture already?”](https://unsplash.com/photos/black-and-white-cat-lying-on-brown-bamboo-chair-inside-room-gKXKBY-C-Dk) by Manja Vitolic

* [The essentials of a good conversation.](https://unsplash.com/photos/three-person-holding-beverage-cups-6VhPY27jdps) by Nathan Dumlao
