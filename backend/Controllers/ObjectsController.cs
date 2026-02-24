using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ObjectStorageApi.Models;

namespace ObjectStorageApi.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ObjectsController : ControllerBase
{
    private readonly AppDbContext _context;

    public ObjectsController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/Objects - THIS IS THE CORRECT ONE (WITH IMAGES)
    [HttpGet]
    public async Task<ActionResult<IEnumerable<object>>> GetObjects()
    {
        var objects = await _context.Objects
            .Select(o => new 
            {
                id = o.Id,
                name = o.Name,
                category = o.Category,
                description = o.Description,
                image_data = o.ImageData != null ? Convert.ToBase64String(o.ImageData) : null,
                created_at = o.CreatedAt
            })
            .ToListAsync();

        return Ok(objects);
    }

    // GET: api/Objects/5
    [HttpGet("{id}")]
    public async Task<ActionResult<ObjectItem>> GetObjectItem(Guid id)
    {
        var objectItem = await _context.Objects.FindAsync(id);

        if (objectItem == null)
        {
            return NotFound();
        }

        // Return with base64 image
        var response = new
        {
            id = objectItem.Id,
            name = objectItem.Name,
            category = objectItem.Category,
            description = objectItem.Description,
            image_data = objectItem.ImageData != null ? Convert.ToBase64String(objectItem.ImageData) : null,
            created_at = objectItem.CreatedAt
        };

        return Ok(response);
    }

    // POST: api/Objects
    [HttpPost]
    public async Task<ActionResult<ObjectItem>> PostObjectItem([FromForm] ObjectUpdateDto createDto)
    {
        try
        {
            var objectItem = new ObjectItem
            {
                Id = Guid.NewGuid(),
                Name = createDto.Name,
                Category = createDto.Category,
                Description = createDto.Description ?? string.Empty,
                CreatedAt = DateTime.UtcNow
            };

            if (createDto.Image != null)
            {
                using (var memoryStream = new MemoryStream())
                {
                    await createDto.Image.CopyToAsync(memoryStream);
                    objectItem.ImageData = memoryStream.ToArray();
                }
            }

            _context.Objects.Add(objectItem);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetObjectItem", new { id = objectItem.Id }, objectItem);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error: {ex.Message}");
            return StatusCode(500, ex.Message);
        }
    }

    // PUT: api/Objects/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutObjectItem(Guid id, [FromForm] ObjectUpdateDto updateDto)
    {
        try
        {
            Console.WriteLine($"Updating object with ID: {id}");
            
            var existingObject = await _context.Objects.FindAsync(id);
            if (existingObject == null)
            {
                return NotFound();
            }

            existingObject.Name = updateDto.Name;
            existingObject.Category = updateDto.Category;
            existingObject.Description = updateDto.Description;

            if (updateDto.Image != null)
            {
                using (var memoryStream = new MemoryStream())
                {
                    await updateDto.Image.CopyToAsync(memoryStream);
                    existingObject.ImageData = memoryStream.ToArray();
                }
            }

            await _context.SaveChangesAsync();
            
            // Return with base64 image
            var response = new
            {
                id = existingObject.Id,
                name = existingObject.Name,
                category = existingObject.Category,
                description = existingObject.Description,
                image_data = existingObject.ImageData != null ? Convert.ToBase64String(existingObject.ImageData) : null,
                created_at = existingObject.CreatedAt
            };
            
            return Ok(response);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error: {ex.Message}");
            return StatusCode(500, ex.Message);
        }
    }

    // DELETE: api/Objects/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteObjectItem(Guid id)
    {
        var objectItem = await _context.Objects.FindAsync(id);
        if (objectItem == null)
        {
            return NotFound();
        }

        _context.Objects.Remove(objectItem);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool ObjectItemExists(Guid id)
    {
        return _context.Objects.Any(e => e.Id == id);
    }
}