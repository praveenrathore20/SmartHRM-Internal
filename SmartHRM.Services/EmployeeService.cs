using Microsoft.EntityFrameworkCore;
using SmartHRM.Data;
using SmartHRM.Domain.Entities;
using SmartHRM.Services.Interfaces;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace SmartHRM.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly ApplicationDbContext _db;
        public EmployeeService(ApplicationDbContext db) { _db = db; }

        public async Task<IEnumerable<Employee>> GetAllAsync()
        {
            return await _db.Employees.AsNoTracking().ToListAsync();
        }

        public async Task<Employee?> GetByIdAsync(int id)
        {
            return await _db.Employees.FindAsync(id);
        }

        public async Task<Employee> CreateAsync(Employee e)
        {
            _db.Employees.Add(e);
            await _db.SaveChangesAsync();
            return e;
        }

        public async Task<Employee?> UpdateAsync(int id, Employee e)
        {
            var ex = await _db.Employees.FindAsync(id);
            if (ex == null) return null;
            ex.FirstName = e.FirstName;
            ex.LastName = e.LastName;
            ex.Email = e.Email;
            ex.Department = e.Department;
            ex.DateOfJoining = e.DateOfJoining;
            ex.Salary = e.Salary;
            await _db.SaveChangesAsync();
            return ex;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var ex = await _db.Employees.FindAsync(id);
            if (ex == null) return false;
            _db.Employees.Remove(ex);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
