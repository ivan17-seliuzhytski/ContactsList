using Microsoft.EntityFrameworkCore;

namespace Contacts.Models
{
    public class DbContacts : DbContext
    {
        public DbContacts(DbContextOptions<DbContacts> options): base(options) { }

        public DbSet<Contact> Contacts { get; set; }
    }
}
