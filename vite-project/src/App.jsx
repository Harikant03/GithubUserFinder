import React, { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUserData = async () => {
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const userResponse = await fetch(
        `https://api.github.com/users/${username}`
      );
      if (!userResponse.ok) {
        throw new Error("User not found");
      }

      const userData = await userResponse.json();
      setUser(userData);

      const reposResponse = await fetch(userData.repos_url);
      const reposData = await reposResponse.json();
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
      setUser(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchUserData();
  };

  return (
    <div className="app">
      <header className="header">
        <h1>GitHub User Finder</h1>
      </header>

      <main className="main">
        <form onSubmit={handleSubmit} className="search-form">
          <div className="input-group">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter GitHub username"
              className="search-input"
            />
            <button type="submit" className="search-btn" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>

        {error && <div className="error-message">{error}</div>}

        {user && (
          <div className="profile-container">
            <div className="profile-card">
              <img src={user.avatar_url} alt={user.name} className="avatar" />
              <div className="profile-info">
                <h2>{user.name || user.login}</h2>
                <p className="username">@{user.login}</p>
                <p className="bio">{user.bio || "No bio provided"}</p>

                <div className="stats">
                  <div className="stat">
                    <span className="stat-value">{user.followers}</span>
                    <span className="stat-label">Followers</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{user.following}</span>
                    <span className="stat-label">Following</span>
                  </div>
                  <div className="stat">
                    <span className="stat-value">{user.public_repos}</span>
                    <span className="stat-label">Repos</span>
                  </div>
                </div>

                <div className="profile-links">
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    View Profile
                  </a>
                  <a
                    href={user.blog}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn secondary"
                  >
                    Website
                  </a>
                </div>
              </div>
            </div>

            <div className="repos-section">
              <h3>Repositories ({repos.length})</h3>
              <div className="repos-grid">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-card"
                  >
                    <h4>{repo.name}</h4>
                    <p>{repo.description || "No description"}</p>
                    <div className="repo-stats">
                      <span className="repo-lang">
                        {repo.language ? (
                          <>
                            <span
                              className="lang-color"
                              style={{
                                backgroundColor: getLanguageColor(
                                  repo.language
                                ),
                              }}
                            ></span>
                            {repo.language}
                          </>
                        ) : (
                          "No language"
                        )}
                      </span>
                      <span className="repo-stars">
                        <i className="fas fa-star"></i> {repo.stargazers_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function getLanguageColor(language) {
  const colors = {
    JavaScript: "#f1e05a",
    Python: "#3572A5",
    Java: "#b07219",
    TypeScript: "#2b7489",
    HTML: "#e34c26",
    CSS: "#563d7c",
    PHP: "#4F5D95",
    Ruby: "#701516",
    Go: "#00ADD8",
    C: "#555555",
    "C++": "#f34b7d",
    "C#": "#178600",
    Shell: "#89e051",
    Kotlin: "#F18E33",
    Swift: "#ffac45",
    Dart: "#00B4AB",
    Vue: "#41b883",
    Svelte: "#ff3e00",
    Rust: "#dea584",
    Scala: "#c22d40",
    Haskell: "#5e5086",
    Elixir: "#6e4a7e",
    Clojure: "#db5855",
    Lua: "#000080",
    Perl: "#0298c3",
    R: "#198ce7",
    Matlab: "#bb92ac",
    "Jupyter Notebook": "#da5b0b",
    Unknown: "#808080",
  };

  return colors[language] || "#808080";
}

export default App;