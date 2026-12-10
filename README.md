# ELEVATE-SDE-Task-2 — CivilVault

**CivilVault** — Simplifying Certificate Issuance & Verification Platform.

Frontend prototype for a digital certificate platform where citizens can request a certificate, track their application and verify a certificate, and an admin can manage applications and certificates.

> Frontend only. Dummy data is used (no backend / database). Data is kept in the browser's localStorage so changes survive a refresh.

## Tech Stack
- React 18 + Vite
- React Router v6
- Plain CSS

## How to Run
Requirement: [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```
Open **http://localhost:5173** in the browser.

## Pages
| Route | Page |
|---|---|
| `/` | Home: title, tagline, 3 buttons |
| `/request` | Request Certificate form (Name, Phone, Gender, City, State) → gives Application ID |
| `/track` | Track Application by Application ID |
| `/verify` | Verify Certificate by Certificate ID |
| `/admin/login` | Admin Login (username `admin`, password `admin`) |
| `/admin/applications` | All applications with Issue / Reject actions |
| `/admin/certificates` | All certificates with Revoke action |

## Test Data
- Application IDs: `IAPP-0001` to `IAPP-0005`
- Certificate IDs: `CERT-0001` (Valid), `CERT-0002` (Revoked)
- Admin: `admin` / `admin`

## Demo Flow
1. Request a certificate → note the Application ID (e.g. `IAPP-0006`)
2. Track it → status **Pending**
3. Admin login → Applications → **Issue** → a certificate (e.g. `CERT-0003`) is created
4. Verify `CERT-0003` → **Valid**
5. Admin → Certificates → **Revoke** → verify again → **Revoked**

## Project Structure
```
src/
  components/   Navbar, ProtectedRoute, StatusBadge
  context/      DataContext (state + actions)
  data/         dummyData.js, states.js
  pages/        7 pages
  App.jsx, main.jsx, index.css
```

## Screenshots
Add screenshots to a `screenshots/` folder and link them here:

![Home](screenshots/home.png)
![Request Certificate](screenshots/request.png)
![Track Application](screenshots/track.png)
![Verify Certificate](screenshots/verify.png)
![Admin Login](screenshots/admin-login.pg)
![Admin Applications](screenshots/admin-applications.png)
![Admin Certificates](screenshots/admin-certificates.png)
