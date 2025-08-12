using Microsoft.AspNetCore.Identity;

namespace SmartHRM.Domain.Entities
{
    public class ApplicationUser : IdentityUser
    {
        public string FullName { get; set; } = string.Empty;
    }
}
