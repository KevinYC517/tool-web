"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function runTool() {
    setLoading(true);
    setOutput("");

    try {
      const res = await fetch("/api/tool", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ input }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Request failed");
      }

      setOutput(data.output);
    } catch (err: any) {
      setOutput("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 800, margin: "40px auto", padding: 20, fontFamily: "system-ui" }}>
      <h1>工具網站 MVP</h1>
      <p style={{ opacity: 0.7 }}>
        測試流程：輸入 → 呼叫後端 API → 顯示結果
      </p>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={6}
        style={{ width: "100%", padding: 10, borderRadius: 8 }}
        placeholder="輸入內容..."
      />

      <br /><br />

      <button
        onClick={runTool}
        disabled={loading}
        style={{ padding: "10px 20px", borderRadius: 8, cursor: "pointer" }}
      >
        {loading ? "處理中..." : "執行工具"}
      </button>

      <h3>輸出結果：</h3>
      <pre
        style={{
          background: "#111",
          color: "#eee",
          padding: 12,
          borderRadius: 8,
          minHeight: 60,
        }}
      >
        {output || "結果會顯示在這裡"}
      </pre>
    </main>
  );
}