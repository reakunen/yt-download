"use client";

import { useState } from "react";

function filenameFromDisposition(header: string | null): string {
  const match = header?.match(/filename="([^"]+)"/);
  return match?.[1] || "audio.mp3";
}

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError("Please enter a YouTube URL");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmedUrl }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Download failed");
      }

      const blob = await res.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filenameFromDisposition(res.headers.get("Content-Disposition"));
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: 560, margin: "80px auto", padding: "0 20px" }}>
      <h1 style={{ fontSize: 28, marginBottom: 8 }}>YouTube to MP3</h1>
      <p style={{ color: "#666", marginBottom: 24 }}>
        Paste a YouTube link and download the audio as MP3.
      </p>

      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://www.youtube.com/watch?v=..."
        style={{
          width: "100%",
          padding: "14px 16px",
          fontSize: 16,
          border: "1px solid #ccc",
          borderRadius: 8,
          marginBottom: 12,
          boxSizing: "border-box",
        }}
        onKeyDown={(e) => e.key === "Enter" && handleDownload()}
      />

      <button
        onClick={handleDownload}
        disabled={loading}
        style={{
          width: "100%",
          padding: "14px",
          fontSize: 16,
          fontWeight: 600,
          background: loading ? "#999" : "#000",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Downloading..." : "Download MP3"}
      </button>

      {error && <p style={{ color: "#c00", marginTop: 16 }}>{error}</p>}

      <p style={{ fontSize: 12, color: "#888", marginTop: 32 }}>
        For personal use only. Downloading YouTube content may violate their Terms of Service.
      </p>
    </main>
  );
}
