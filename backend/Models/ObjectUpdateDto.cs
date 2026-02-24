using Microsoft.AspNetCore.Http;

namespace ObjectStorageApi.Models;

public class ObjectUpdateDto
{
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public IFormFile? Image { get; set; }
}