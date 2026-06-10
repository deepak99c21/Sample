# Angular + Node + SQLite Project

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run both the Angular client and Node server concurrently:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run serve` - start the Angular development server on http://localhost:4200
- `npm run start` - start the Node/SQLite backend on http://localhost:3000
- `npm run build` - build the Angular app for production

## Project Structure

- `src/` - Angular application source
- `server/` - Express server with SQLite database
- `server/data.sqlite` - SQLite database file created at runtime
