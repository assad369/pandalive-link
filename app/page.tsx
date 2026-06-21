export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #96C0FF 0%, #FD83FF 100%)",
        color: "#fff",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>pandalive</h1>
      <p style={{ fontSize: "1.2rem", opacity: 0.9, maxWidth: 480 }}>
        Live streaming social app — watch, host, and connect with creators
        around the world.
      </p>
      <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
        {/* TODO: Replace # with actual store URLs when published */}
        <a
          href="#"
          style={{
            padding: "0.75rem 1.5rem",
            background: "#000",
            color: "#fff",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          App Store
        </a>
        <a
          href="#"
          style={{
            padding: "0.75rem 1.5rem",
            background: "#000",
            color: "#fff",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Google Play
        </a>
      </div>
    </main>
  );
}
