using Microsoft.EntityFrameworkCore;
using MyApi.Models;

namespace MyApi.Data;

public class ApiDbContext : DbContext
{
    public ApiDbContext(DbContextOptions<ApiDbContext> options)
        : base(options) { }
    public DbSet<User> Users => Set<User>();
    //seed data
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasData(
            new User { Id = 1, Name = "Phi", Email = "phi@example.com" },
            new User { Id = 2, Name = "Huy", Email = "huy@example.com" },
            new User { Id = 3, Name = "Thanh", Email = "thanh@example.com" },
            new User { Id = 4, Name = "Hoang", Email = "Hoang@example.com" }
        );
    }
}