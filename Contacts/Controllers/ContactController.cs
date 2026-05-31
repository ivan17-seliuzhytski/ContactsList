using Contacts.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

public class ContactController : Controller
{
    private readonly DbContacts _context;

    public ContactController(DbContacts context)
    {
        _context = context;

        _context.Database.EnsureCreated();
    }

    public async Task<IActionResult> Index()
    {
        var list = await _context.Contacts.ToListAsync();
        return View(list);
    }

    [HttpGet]
    public async Task<IActionResult> GetModal(int id)
    {
        if (id > 0)
        {
            var contact = await _context.Contacts.FindAsync(id);
            if (contact == null) return NotFound();
            return PartialView("Edit", contact);
        }
        return PartialView("Create", new Contact());
    }

    [HttpPost]
    public async Task<IActionResult> Save(Contact model)
    {
        if (!ModelState.IsValid)
        {
            return PartialView(model.Id > 0 ? "Edit" : "Create", model);
        }

        if (model.Id > 0) _context.Contacts.Update(model);
        else await _context.Contacts.AddAsync(model);

        await _context.SaveChangesAsync();
        return Json(new { success = true });
    }

    [HttpPost]
    public async Task<IActionResult> Delete(int id)
    {
        var contact = await _context.Contacts.FindAsync(id);
        if (contact != null)
        {
            _context.Contacts.Remove(contact);
            await _context.SaveChangesAsync();
            return Json(new { success = true });
        }
        return Json(new { success = false, message = "Контакт не найден" });
    }
}