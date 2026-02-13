namespace UrlShortener.DTOs
{
    public class ShortenRequestDTO
    {
        public string FullUrl { get; set; } = string.Empty;
        public int CreatedById { get; set; }
    }
}
