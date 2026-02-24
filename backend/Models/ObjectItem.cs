using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ObjectStorageApi.Models;

[Table("objects")]
public class ObjectItem
{
    [Key]
    [Column("id")]
    public Guid Id { get; set; }

    [Required]
    [Column("name")]
    public string Name { get; set; } = string.Empty;

    [Required]
    [Column("category")]
    public string Category { get; set; } = string.Empty;

    [Column("description")]
    public string Description { get; set; } = string.Empty;

    [Column("image_data")]
    public byte[]? ImageData { get; set; }

    [Column("created_at")]
    public DateTime CreatedAt { get; set; }
}