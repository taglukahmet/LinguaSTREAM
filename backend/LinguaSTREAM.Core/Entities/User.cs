namespace LinguaSTREAM.Core.Entities;

public class User
{

    public Guid Id {get; set;} = Guid.NewGuid();

    public string Username {get; set;} = string.Empty;
    public string Firstname {get; set;} = string.Empty;
    public string Lastname {get; set;} = string.Empty;

    public string Email {get; set;} = string.Empty;

    public string PasswordHash {get; set;} = string.Empty;

    public DateTime CreatedAt {get; set;} = DateTime.UtcNow;

    public Guid? CurrentLanguageId {get; set;}
    //public ICollection<Language> UserLanguages {get; set;} = new List<Language>();
}