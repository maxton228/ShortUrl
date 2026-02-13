using Microsoft.AspNetCore.Mvc;
using UrlShortener.Models;
using UrlShortener.Services;
using Microsoft.EntityFrameworkCore;
using UrlShortener.DTOs;

namespace UrlShortener.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UrlController : ControllerBase
    {
        private AppDbContext _context;
        private UrlShortenerService _urlService;
        public UrlController(AppDbContext context, UrlShortenerService urlService)
        {
            _context = context;
            _urlService = urlService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ShortUrl>>> GetUrls()
        {
            return await _context.ShortUrls.Include(u => u.CreatedBy).ToListAsync();
        }

        [HttpPost]
        public async Task<IActionResult> Shorten([FromBody] ShortenRequestDTO model)
        {
            if (await _context.ShortUrls.AnyAsync(u => u.FullUrl == model.FullUrl))
            {
                return BadRequest(new { message = "This link has already been shortened before." });
            }

            var newUrl = new ShortUrl
            {
                FullUrl = model.FullUrl,
                CreatedDate = DateTime.Now,
                CreatedById = model.CreatedById
            };

            _context.ShortUrls.Add(newUrl);
            await _context.SaveChangesAsync();

            newUrl.ShortCode = _urlService.Encode(newUrl.Id);
            await _context.SaveChangesAsync();

            return Ok(newUrl);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUrl(int id)
        {
            var url = await _context.ShortUrls.FindAsync(id);
            if (url == null) return NotFound();

            var userIdStr = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            bool isAdmin = User.IsInRole("Admin");

            if (string.IsNullOrEmpty(userIdStr)) return Unauthorized();

            int currentUserId = int.Parse(userIdStr);

            if (!isAdmin && url.CreatedById != currentUserId)
            {
                return Forbid();
            }

            _context.ShortUrls.Remove(url);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpGet("/s/{code}")]
        public async Task<IActionResult> RedirectToFull(string code)
        {
            var urlEntry = await _context.ShortUrls.FirstOrDefaultAsync(u => u.ShortCode == code);

            if (urlEntry == null) return NotFound();

            return Redirect(urlEntry.FullUrl);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ShortUrl>> GetUrl(int id)
        {
            var url = await _context.ShortUrls
                .Include(u => u.CreatedBy)
                .FirstOrDefaultAsync(u => u.Id == id);

            if (url == null)
            {
                return NotFound();
            }

            return url;
        }
    }
}
