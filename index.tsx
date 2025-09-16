import { useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [response, setResponse] = useState("");

  async function submitIdea() {
    const res = await fetch("http://localhost:3001/api/submit_idea", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea })
    });
    const data = await res.json();
    setResponse(JSON.stringify(data, null, 2));
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Submit an Idea</h1>
      <textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="Type your idea here"
        style={{ width: "100%", height: 100 }}
      />
      <br />
      <button onClick={submitIdea}>Send</button>
      <pre>{response}</pre>
    </div>
  );
}