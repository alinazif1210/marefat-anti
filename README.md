# Marefat Anti

Security and license-management platform for Studio Marefat.

## Stack
- Node.js + Express
- MySQL (mysql2)
- HTML/CSS/JavaScript dashboard
- Ed25519-signed license payloads

## Current status
Initial project scaffold. Configure the environment and database before running it. Do not expose `.env` or private signing keys.

## Requirements
- Node.js 20+
- MySQL 8+ (or a compatible MySQL/MariaDB server)

## Setup
1. Copy `.env.example` to `.env`.
2. Fill in the database credentials and a long random `SESSION_SECRET`.
3. Create the database and import `database/schema.sql`.
4. Run `npm install`.
5. Run `npm start`.

The server listens on the port supplied by the hosting platform (or `PORT` locally).

## cPanel deployment
Upload/clone this repository into the application directory, set the startup file to `src/server.js`, install dependencies, configure environment variables in the Node.js application settings, and restart the application.

## Security notes
- Use HTTPS in production.
- Keep `.env`, database credentials, and license private keys out of Git.
- Create the first Super Admin through a secure, one-time setup process before enabling public access.
- Offline license verification must use a signed, expiring license document; never trust a client-side clock or unsigned client claims alone.
