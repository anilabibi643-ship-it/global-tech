export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#0a3d62", color: "white", padding: "20px", textAlign: "center" }}>
        <h1 style={{ margin: 0 }}>Global Tech Solutions</h1>
        <p>Empowering Businesses with Technology</p>
      </header>

      <section style={{ textAlign: "center", margin: "20px 0" }}>
        <img
          src="https://picsum.photos/500/250"
          alt="Banner"
          style={{ width: "60%", borderRadius: "10px" }}
        />
      </section>

      <section style={{ padding: "20px" }}>
        <h2 style={{ color: "#0a3d62" }}>Welcome</h2>
        <p>
          We provide innovative IT services, cloud solutions, and consulting to help
          businesses thrive in the digital era.
        </p>
      </section>

      <footer style={{ background: "#0a3d62", color: "white", textAlign: "center", padding: "10px" }}>
        © 2025 Global Tech Solutions
      </footer>
    </main>
  );
}
