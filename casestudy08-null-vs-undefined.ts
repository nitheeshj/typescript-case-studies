// Type definition
type Profile = {
  username: string;
  bio: string | null;
  avatarUrl?: string;
};

// Sample data
const profile1: Profile = {
  username: "Anita",
  bio: null
  // avatarUrl is missing
};

const profile2: Profile = {
  username: "John",
  bio: "Full Stack Developer intern at VLED labs, IIT Ropar!",
  avatarUrl: "johnavatar.png"
};

// Function
function showProfile(user: Profile): void {
  const bioText =
    user.bio === null || user.bio === ""
      ? "No bio provided"
      : user.bio;

  const avatarText =
    user.avatarUrl === undefined
      ? "default.png"
      : user.avatarUrl;

console.log(`
Username: ${user.username}
Bio: ${bioText}
Avatar: ${avatarText}
`);
}

// Usage
showProfile(profile1)
showProfile(profile2)
