# SmartHRM - Complete Scaffold (Multi-project)

## Projects included
- SmartHRM.Domain
- SmartHRM.Data (EF Core + Identity + Migrations)
- SmartHRM.Services (business logic)
- SmartHRM.API (Web API, Auth, Swagger)
- SmartHRM.Tests (NUnit sample)
- SmartHRM.Client (React + Vite frontend)

## Quickstart (after extracting)
1. Edit `SmartHRM.API/appsettings.json` -> set `ConnectionStrings:DefaultConnection` and `Jwt:Key`.

2. Restore & build:
   ```bash
   dotnet restore
   dotnet build
   ```
3. Create database & apply migrations:
   ```bash
   dotnet ef database update --project SmartHRM.Data --startup-project SmartHRM.API
   ```
4. Run the API:
   ```bash
   dotnet run --project SmartHRM.API
   ```
5. Start frontend:
   ```bash
   cd SmartHRM.Client
   npm install
   npm run dev
   ```

## Default Admin
- Email: admin@smarthrm.local
- Password: Admin@12345

## Notes
- UI buttons for Add/Edit/Delete are visible to all but are **grayed out** for non-HR/Admin roles and show a tooltip "You don't have permission".
- Backend enforces role-based authorization; UI is only convenience.
