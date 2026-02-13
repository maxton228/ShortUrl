using Microsoft.AspNetCore.Mvc;

namespace UrlShortener.Models
{
    public class ShortUrl
    {
        public int Id { get; set; }
        public string FullUrl { get; set; }
        public string? ShortCode { get; set; }
        public DateTime CreatedDate { get; set; } = DateTime.Now;
        public int CreatedById { get; set; }
        public User CreatedBy { get; set; }

    }
}
