export default function Contact() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", textAlign: "center" }}>
      <h1 style={{ color: "#0a3d62" }}>Contact Us</h1>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          maxWidth: "400px",
          margin: "0 auto",
          marginTop: "20px",
        }}
      >
        <input type="text" placeholder="Your Name" style={{ padding: "10px" }} />
        <input type="email" placeholder="Your Email" style={{ padding: "10px" }} />
        <textarea placeholder="Your Message" style={{ padding: "10px", height: "80px" }} />
        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "#0a3d62",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
