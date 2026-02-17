# MyFullStackApp

A modern, containerized full-stack application built with .NET 9, React 19, and PostgreSQL.

## 🚀 Tech Stack

### Frontend

- **Framework**: [React 19](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State/Data Fetching**: [TanStack Query](https://tanstack.com/query/latest)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) primitives
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend

- **Framework**: [.NET 9 Web API](https://dotnet.microsoft.com/en-us/download/dotnet/9.0)
- **ORM**: [Entity Framework Core 9](https://learn.microsoft.com/en-us/ef/core/)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **Documentation**: Swagger/OpenAPI

### Infrastructure

- **Containerization**: Docker & Docker Compose
- **Reverse Proxy**: Nginx (in production/docker setup)

## 🛠 Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- **For Local Development:**
  - [.NET 9 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/9.0)
  - [Node.js 22+](https://nodejs.org/) & [pnpm](https://pnpm.io/)

## 🏁 Getting Started

### Option 1: Docker Compose (Recommended)

Run the entire stack with a single command:

```bash
docker-compose up -d --build
```

Access the services:

- **Frontend**: http://localhost:5173
- **API**: http://localhost:8080
- **Swagger UI**: http://localhost:8080/swagger

To stop the services:

```bash
docker-compose down
```

### Option 2: Local Development

#### Backend

1. Navigate to the API directory:
   ```bash
   cd api
   ```
2. Restore dependencies and run:
   ```bash
   dotnet restore
   dotnet run
   ```
   The API will be available at imports `http://localhost:5000` (or configured port).

#### Frontend

1. Navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Start the development server:
   ```bash
   pnpm dev
   ```
   Access the frontend at `http://localhost:5173`.

## 📂 Project Structure

- **`api/`**: .NET 9 Web API source code.
- **`client/`**: React 19 frontend application.
- **`docker-compose.yml`**: Orchestration for API, Client, and Database.
