export default function Sidebar({ setPage, page }) {
  return (
    <div style={sidebarStyle}>
      <h2 style={{ color: "#fff" }}>Billing App</h2>

      <div
        style={page === "add" ? activeLink : link}
        onClick={() => setPage("add")}
      >
        ➕ Add Product
      </div>

      <div
        style={page === "billing" ? activeLink : link}
        onClick={() => setPage("billing")}
      >
        🧾 Billing
      </div>
    </div>
  );
}

const sidebarStyle = {
  width: "220px",
  background: "#1e293b",
  color: "#fff",
  minHeight: "100vh",
  padding: "20px"
};

const link = {
  padding: "10px",
  marginTop: "10px",
  cursor: "pointer",
  borderRadius: "6px"
};

const activeLink = {
  ...link,
  background: "#334155"
};
