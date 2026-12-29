# CLSU NSTP Information and Document Management System (Laravel + React + Tailwind + Docker)

Full-stack foundation integrating **Laravel 13**, **React 19**, **JavaScript**, **Tailwind CSS v4**, and **Docker** (no XAMPP required).

## Integrated Architecture

- **Blade Entry Shell**: `resources/views/app.blade.php` loads React + Tailwind via `@viteReactRefresh` and `@vite(['resources/css/app.css', 'resources/js/main.jsx'])`.
- **SPA Routing**: `routes/web.php` serves the React SPA for `/login`, `/admin/*`, `/faculty/*`, and `/student/*`.
- **API Placeholder**: `routes/api.php` exposes `GET /api/health` and documents planned route groups for future backend development.
- **React Frontend**: Modular components, layouts, sample data, and role pages live under `resources/js/`.
- **CLSU Design Tokens**: Defined in `resources/css/app.css`.

## Running with Docker (No XAMPP)

```bash
cd c:\Users\MEL\Documents\Capstone\NSTP_system
docker compose up --build
```

Open **http://localhost:8080** in your browser.

For live-reload Vite development alongside Docker:

```bash
docker compose --profile dev up --build
```

## Running Locally (PHP + Node.js)

```bash
cd c:\Users\MEL\Documents\Capstone\NSTP_system
npm install
npm run build
php artisan serve
```

Open **http://127.0.0.1:8000** in your browser. For hot-reloading UI edits, run `npm run dev` in a second terminal while `php artisan serve` is running.
