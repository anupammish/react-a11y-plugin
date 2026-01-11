export default function App() {
  return (
    <div style={{ padding: 40, maxWidth: 800, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 20 }}>React A11y Annotator Demo</h1>
      <p style={{ fontSize: 16, color: "#555" }}>
        This demo shows accessibility issues detected by{" "}
        <strong>React A11y Annotator</strong>.
      </p>

      {/* Missing ARIA */}
      <section style={{ marginTop: 30 }}>
        <h2>Button without ARIA label</h2>
        <button onClick={() => {}} style={demoStyle}>
          Click me
        </button>
      </section>

      {/* Image without alt */}
      <section style={{ marginTop: 30 }}>
        <h2>Image without alt text</h2>
        <img
          src="https://via.placeholder.com/150"
          alt=""
          style={{ display: "block", marginTop: 10 }}
        />
      </section>

      {/* Clickable div */}
      <section style={{ marginTop: 30 }}>
        <h2>Clickable div without role</h2>
        <div onClick={() => alert("Clicked!")} style={demoStyle}>
          Clickable div
        </div>
      </section>

      {/* Input without label */}
      <section style={{ marginTop: 30 }}>
        <h2>Input without label</h2>
        <input placeholder="Type here..." style={demoStyle} />
      </section>

      <p style={{ marginTop: 40, fontSize: 14, color: "#888" }}>
        Red outlines and console warnings indicate accessibility issues.
      </p>
    </div>
  );
}

const demoStyle = {
  padding: "10px 20px",
  backgroundColor: "#eee",
  marginTop: 10,
  cursor: "pointer",
  border: "1px solid #ccc",
  borderRadius: 6,
};
