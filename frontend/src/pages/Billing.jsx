import { useState } from "react";
import axios from "axios";
import { base_url } from "../../constant/url";
export default function Billing() {
  const [barcode, setBarcode] = useState("");
  const [items, setItems] = useState([]);

  const handleScan = async (e) => {
    if (e.key === "Enter" && barcode) {
      try {
        const res = await axios.get(
          `${base_url}api/products/${barcode}`
        );

        const product = res.data;

        setItems((prev) => {
          const exist = prev.find(
            (item) => item.barcode === product.barcode
          );

          if (exist) {
            return prev.map((item) =>
              item.barcode === product.barcode
                ? {
                    ...item,
                    qty: item.qty + 1,
                    total: (item.qty + 1) * item.price
                  }
                : item
            );
          }

          return [
            ...prev,
            {
              ...product,
              qty: 1,
              total: product.price
            }
          ];
        });

        setBarcode("");
      } catch {
        alert("Product not found");
        setBarcode("");
      }
    }
  };

  const subTotal = items.reduce((sum, i) => sum + i.total, 0);

  return (
    <div style={container}>
      <h2>Create Sales Invoice</h2>

      {/* Barcode Input */}
      <input
        autoFocus
        value={barcode}
        onChange={(e) => setBarcode(e.target.value)}
        onKeyDown={handleScan}
        placeholder="Scan barcode"
        style={barcodeInput}
      />

      <div style={{ display: "flex", marginTop: 20 }}>
        {/* Table Section */}
        <div style={{ flex: 3 }}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Item</th>
                <th style={th}>Qty</th>
                <th style={th}>Rate</th>
                <th style={th}>Total</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item, index) => (
                <tr key={index}>
                  <td style={td}>{item.name}</td>
                  <td style={td}>{item.qty}</td>
                  <td style={td}>₹{item.price}</td>
                  <td style={td}>₹{item.total}</td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td colSpan="4" style={emptyRow}>
                    Scan products to add
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div style={summary}>
          <h3>Summary</h3>

          <div style={summaryRow}>
            <span>Subtotal</span>
            <span>₹{subTotal}</span>
          </div>

          <div style={summaryRowBold}>
            <span>Grand Total</span>
            <span>₹{subTotal}</span>
          </div>

          <button style={printBtn}>Save & Print</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const container = {
  background: "#fff",
  padding: 25,
  borderRadius: 10
};

const barcodeInput = {
  padding: 12,
  width: 300,
  borderRadius: 6,
  border: "1px solid #cbd5e1"
};

const table = {
  width: "100%",
  borderCollapse: "collapse"
};

const th = {
  textAlign: "left",
  padding: 10,
  background: "#f1f5f9",
  borderBottom: "1px solid #e2e8f0"
};

const td = {
  padding: 10,
  borderBottom: "1px solid #e2e8f0"
};

const emptyRow = {
  textAlign: "center",
  padding: 20,
  color: "#64748b"
};

const summary = {
  flex: 1,
  marginLeft: 20,
  padding: 15,
  borderRadius: 10,
  background: "#f8fafc",
  height: "fit-content"
};

const summaryRow = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: 10
};

const summaryRowBold = {
  ...summaryRow,
  fontWeight: "bold",
  borderTop: "1px solid #cbd5e1",
  paddingTop: 10
};

const printBtn = {
  marginTop: 15,
  width: "100%",
  padding: 10,
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  cursor: "pointer"
};
