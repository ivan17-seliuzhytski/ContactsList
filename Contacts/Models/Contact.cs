using System.ComponentModel.DataAnnotations;
namespace Contacts.Models
{
    public class Contact
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "Обязательно заполните поле")]
        public string Name { get; set; } = "";

        [Required(ErrorMessage = "Обязательно заполните поле")]
        public string MobilePhone { get; set; } = "";

        public string? JobTitle { get; set; }

        [Required(ErrorMessage = "Обязательно заполните поле")]
        public DateTime? BirthDate { get; set; }
    }
}