using System.Text.Json.Serialization;

namespace LinguaSTREAM.API.DTOs;

public class AuthResponseDto
{
    public string Access {get; set;} = string.Empty;
    public string Refresh {get; set;} = string.Empty;

    [JsonPropertyName("user_profile_id")]
    public Guid UserProfileId {get; set;} = Guid.NewGuid();
    
    [JsonPropertyName("first_name")]
    public string Firstname {get; set;} = string.Empty;

    [JsonPropertyName("last_name")]
    public string Lastname {get; set;} = string.Empty;
}