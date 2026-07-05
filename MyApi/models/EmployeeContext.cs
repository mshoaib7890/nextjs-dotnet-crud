using Microsoft.EntityFrameworkCore;

namespace MyApi.models
{
    public class EmployeeContext:DbContext
    {
       

        public EmployeeContext(DbContextOptions<EmployeeContext> options) : base(options)
        {
            
        }

        public DbSet<Employee> Employees { get; set; }

    }
}
