using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Linq;
using SmartHRM.Domain.Entities;

namespace SmartHRM.Data
{
    public static class DataSeed
    {
        public static async System.Threading.Tasks.Task SeedAsync(IServiceProvider services)
        {
            using var scope = services.CreateScope();
            var ctx = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
            var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

            ctx.Database.Migrate();

            string[] roles = new[] { "Admin", "HR", "Manager", "Employee" };
            foreach (var r in roles)
            {
                if (!await roleManager.RoleExistsAsync(r))
                    await roleManager.CreateAsync(new IdentityRole(r));
            }

            var adminEmail = "admin@smarthrm.local";
            if (await userManager.FindByEmailAsync(adminEmail) == null)
            {
                var admin = new ApplicationUser { Email = adminEmail, UserName = adminEmail, EmailConfirmed = true, FullName = "System Admin" };
                var res = await userManager.CreateAsync(admin, "Admin@12345");
                if (res.Succeeded) await userManager.AddToRoleAsync(admin, "Admin");
            }

            if (!ctx.Employees.Any())
            {
                ctx.Employees.AddRange(new []
                {
                    new Employee { FirstName="Asha", LastName="Sharma", Email="asha@example.com", Department="HR", DateOfJoining=DateTime.UtcNow.AddYears(-2), Salary=45000 },
                    new Employee { FirstName="Ravi", LastName="Kumar", Email="ravi@example.com", Department="Engineering", DateOfJoining=DateTime.UtcNow.AddYears(-1), Salary=60000 },
                    new Employee { FirstName="Sita", LastName="Patel", Email="sita@example.com", Department="Sales", DateOfJoining=DateTime.UtcNow.AddMonths(-6), Salary=40000 },
                    new Employee { FirstName="Karan", LastName="Singh", Email="karan@example.com", Department="Engineering", DateOfJoining=DateTime.UtcNow.AddMonths(-3), Salary=50000 },
                    new Employee { FirstName="Meera", LastName="Joshi", Email="meera@example.com", Department="Finance", DateOfJoining=DateTime.UtcNow.AddYears(-3), Salary=55000 }
                });
                await ctx.SaveChangesAsync();
            }
        }
    }
}
