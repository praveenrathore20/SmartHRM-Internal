using System.Collections.Generic;
using System.Threading.Tasks;
using SmartHRM.Domain.Entities;

namespace SmartHRM.Services.Interfaces
{
    public interface IEmployeeService
    {
        Task<IEnumerable<Employee>> GetAllAsync();
        Task<Employee?> GetByIdAsync(int id);
        Task<Employee> CreateAsync(Employee e);
        Task<Employee?> UpdateAsync(int id, Employee e);
        Task<bool> DeleteAsync(int id);
    }
}
