import { useState } from "react";
import Sidebar from "./components/Sidebar";
import AddProduct from "./pages/AddProduct";
import Billing from "./pages/Billing";

function App() {
  const [page, setPage] = useState("add");

  return (
    <div style={{ display: "flex", fontFamily: "Arial" }}>
      <Sidebar setPage={setPage} page={page} />

      <div style={contentStyle}>
        {page === "add" && <AddProduct />}
        {page === "billing" && <Billing />}
      </div>
    </div>
  );
}

const contentStyle = {
  flex: 1,
  padding: "30px",
  background: "#f1f5f9"
};

export default App;
