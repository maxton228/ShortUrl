using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using UrlShortener.Models;

namespace UrlShortener.Pages
{
    [IgnoreAntiforgeryToken]
    public class AboutModel : PageModel
    {
        private readonly AppDbContext _context;

        public AboutModel(AppDbContext context)
        {
            _context = context;
        }

        [BindProperty]
        public string? NewContent { get; set; }

        public string? CurrentContent { get; set; } = "";
        public bool IsAdminMode { get; set; } = false;
        public string CurrentUsername { get; set; } = "";
        public string Message { get; set; } = "";

        public void OnGet()
        {
            LoadContent();

            if (User.Identity.IsAuthenticated && User.IsInRole("Admin"))
            {
                IsAdminMode = true;
                CurrentUsername = User.Identity.Name;
            }
        }

        public IActionResult OnPost()
        {
            if (!User.IsInRole("Admin"))
            {
                return Forbid();
            }

            var info = _context.AboutContents.FirstOrDefault();
            string textToSave = NewContent ?? "";

            if (info == null)
            {
                info = new AboutContent { Description = textToSave };
                _context.AboutContents.Add(info);
            }
            else
            {
                info.Description = textToSave;
            }

            _context.SaveChanges();

            return RedirectToPage();
        }

        private void LoadContent()
        {
            var info = _context.AboutContents.FirstOrDefault();
            CurrentContent = info != null ? info.Description : "The information is not yet complete.";

            if (string.IsNullOrEmpty(NewContent))
            {
                NewContent = CurrentContent;
            }
        }
    }
}