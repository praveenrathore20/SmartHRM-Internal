using Microsoft.EntityFrameworkCore;
using NUnit.Framework;
using SmartHRM.Data;
using SmartHRM.Domain.Entities;
using SmartHRM.Services;
using System.Linq;
using System.Threading.Tasks;

namespace SmartHRM.Tests
{
    public class EmployeeServiceTests
    {
        private ApplicationDbContext CreateDb()
        {
            var opts = new DbContextOptionsBuilder<ApplicationDbContext>()
                .UseInMemoryDatabase("testdb")
                .Options;
            return new ApplicationDbContext(opts);
        }

        [Test]
        public async Task CreateAndGetEmployee()
        {
            var db = CreateDb();
            var svc = new EmployeeService(db);
            var emp = new Employee { FirstName="T", LastName="U", Email="t@example.com", Department="IT", DateOfJoining=System.DateTime.UtcNow, Salary=1000 };
            await svc.CreateAsync(emp);
            var all = (await svc.GetAllAsync()).ToList();
            Assert.IsTrue(all.Any(a=>a.Email=="t@example.com"));
        }
    }
}
