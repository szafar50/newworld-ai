import { useState } from 'react';

function App() {
  const [story, setStory] = useState('');
  const [output, setOutput] = useState('[System] Awaiting input...');
  const [query, setQuery] = useState('');

  const handleSave = async () => {
    if (!story.trim()) {
      setOutput(`[Error] Empty story\n${output}`);
      return;
    }

    try {
      const res = await fetch('http://localhost:8000/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: story }),
      });
      const data = await res.json();

      setOutput(`[Saved] ${data.content}\nTotal: ${data.total} stories\n${output}`);
      setStory(''); // Clear input
    } catch (err) {
      setOutput(`[Error] Connection failed: ${err.message}\n${output}`);
    }
  };
const handleFetch = async () => {
  if (!query.trim()) {
    setOutput(`[Error] Empty query\n${output}`);
    return;
  }

  try {
    const res = await fetch(`http://localhost:8000/search?query=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (data.matches && data.matches.length > 0) {
      data.matches.forEach(match => {
        setOutput(`[Found] ${match}\n${output}`);
      });
    } else {
      setOutput(`[Search] No match for "${query}"\n${output}`);
    }
  } catch (err) {
    setOutput(`[Error] Fetch failed: ${err.message}\n${output}`);
  }
};
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Welcome to New World and Mongo 🌀</h1>
      </header>

      <main style={styles.main}>
        <input
          type="text"
          placeholder="What do you want to search in story?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleFetch();
            }
          }}
  style={styles.input}
/>
        <button style={styles.button} onClick={handleFetch}>
          Fetch
        </button>
        <button style={styles.button} onClick={handleSave}>
          Save
        </button>

        <div style={styles.terminal}>
          {output}
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "black",
    color: "#c084fc",
    fontFamily: "monospace",
    padding: "2rem",
  },
  header: {
    textAlign: "center",
    marginBottom: "2rem",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    color: "#c084fc",
  },
  main: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
  },
  input: {
    padding: "0.75rem 1rem",
    width: "100%",
    maxWidth: "500px",
    backgroundColor: "#1a1a1a",
    border: "2px solid #c084fc",
    borderRadius: "8px",
    color: "white",
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    padding: "0.75rem 2rem",
    backgroundColor: "#c084fc",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  terminal: {
    width: "100%",
    maxWidth: "500px",
    height: "150px",
    padding: "1rem",
    backgroundColor: "black",
    border: "2px solid #10b981",
    color: "#10b981",
    fontFamily: "monospace",
    fontSize: "0.9rem",
    overflowY: "auto",
    whiteSpace: "pre-wrap",
    textAlign: "left",
    borderRadius: "8px",
  },
};

export default App;