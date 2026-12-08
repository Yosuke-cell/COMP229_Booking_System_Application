# COMP229 Booking System Application

Backend REST API for a cat booking system (Node.js, Express, MongoDB, JWT).
Cat lovers can sign up, sign in, and book time to spend with cats owned by their owners (create / view / update / cancel bookings).

## Team

| Name | Role |
|---|---|
| Gyubin Mun | Front-End Developer |
| Yosuke Nakamura | Back-End Developer |
| Juan Rojas | Developer |
| Yuhan Su | Software Tester |
| Tolga Unal | Project Manager & Back-End Developer |

## Live Application

See the [live URL](https://comp229-booking-system-application.onrender.com/) 

## Setup

```
cd server
npm install
# create a .env file using .env.example
npm start
```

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
