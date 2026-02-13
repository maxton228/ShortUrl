namespace UrlShortener.Services
{
    public class UrlShortenerService
    {
        private const string Alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

        public string Encode(int id)
        {
            if (id == 0) return Alphabet[0].ToString();

            var code = "";
            while (id > 0)
            {
                code = Alphabet[id % 62] + code;
                id /= 62;
            }
            return code;
        }
    }
}
