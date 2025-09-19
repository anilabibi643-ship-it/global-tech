export default function Home() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        margin: 0,
        padding: 0,
      }}
    >
      {/* Hero Section */}
      <section
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1350&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "15px" }}>
          Global Tech Solutions
        </h1>
        <p style={{ fontSize: "18px", maxWidth: "600px", margin: "0 auto" }}>
          Innovative IT services and digital strategies to help businesses grow worldwide.
        </p>
      </section>

      {/* Services Section */}
      <section style={{ padding: "50px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "30px" }}>
          Our Services
        </h2>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              flex: "1",
              minWidth: "250px",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Web Development</h3>
            <p>Custom websites and web apps built with the latest technologies.</p>
          </div>
          <div
            style={{
              flex: "1",
              minWidth: "250px",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Cloud Solutions</h3>
            <p>Secure, scalable cloud hosting and migration services.</p>
          </div>
          <div
            style={{
              flex: "1",
              minWidth: "250px",
              padding: "20px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Cybersecurity</h3>
            <p>Protect your business with advanced security solutions.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          padding: "50px 20px",
          background: "#f9f9f9",
        }}
      >
        {/* Left Text */}
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: "28px", fontWeight:
