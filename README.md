# CLSU NSTP System

## Setup Instructions

Follow these instructions to set up and run the project on your local machine.

### 1. Requirements

Install the following before starting:

- Git
- Docker Desktop
- Visual Studio Code (recommended)

Make sure Docker Desktop is running.

### 2. Clone the Repository

Open PowerShell and run:

```bash
git clone [REPOSITORY_URL]
```

Navigate to the project folder:

```bash
cd NSTP_Capstone
```

### 3. Switch to the Development Branch

```bash
git fetch origin
git switch development
git pull origin development
```

### 4. Configure Environment Variables

Create your local `.env` file:

```bash
copy .env.example .env
```

Open `.env` and configure the following:

```env
APP_NAME="CLSU NSTP System"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8080

DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=clsu_nstp
DB_USERNAME=nstp_user
DB_PASSWORD=secret
```

Save the file.

### 5. Build and Start Docker Containers

Make sure Docker Desktop is running.

Execute:

```bash
docker compose up -d --build
```

This starts the following services:

- Laravel Application
- Nginx Web Server
- MySQL Database
- phpMyAdmin

Check if the containers are running:

```bash
docker compose ps
```

### 6. Generate Laravel Application Key

Run:

```bash
docker compose exec app php artisan key:generate
```

### 7. Run Database Migrations

Run:

```bash
docker compose exec app php artisan migrate
```

This creates the necessary database tables.

### 8. Access the Application

Once everything is running, open your browser.

| Service | URL |
|---|---|
| CLSU NSTP System | http://localhost:8080 |
| phpMyAdmin | http://localhost:8081 |

### 9. phpMyAdmin Login

Use the following credentials:

| Field | Value |
|---|---|
| Server | db |
| Username | nstp_user |
| Password | secret |
| Database | clsu_nstp |

### 10. Frontend Development (Optional)

To start the Vite development container:

```bash
docker compose --profile dev up -d
```

### 11. Useful Docker Commands

Check running containers:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs -f app
```

Stop containers:

```bash
docker compose down
```

Restart containers:

```bash
docker compose restart
```

Run Laravel commands:

```bash
docker compose exec app php artisan [command]
```

### 12. Updating Your Local Project

Before starting work, pull the latest changes:

```bash
git switch development
git pull origin development
```

If the Docker configuration or dependencies have changed, rebuild:

```bash
docker compose up -d --build
```

### Important Reminders

- Never commit or push your `.env` file.
- Do not share your personal application key.
- Do not run `docker compose down -v` unless you intend to delete your local database volume.
- Commit and push your changes to the appropriate Git branch.
- Always pull the latest `development` branch before starting new work.

Happy coding!