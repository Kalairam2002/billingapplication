import { useState } from "react";
import Barcode from "react-barcode";
import axios from "axios";
import { base_url } from "../../constant/url";


export default function AddProduct() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [qty, setQty] = useState("");
  const [barcodeOption, setBarcodeOption] = useState("manual");
  const [barcode, setBarcode] = useState("");

  const generateBarcode = () => "BC" + Date.now();

  const saveProduct = async () => {
    if (!name || !price || !qty || !barcode) {
      alert("Please fill all required fields");
      return;
    }

    await axios.post(`${base_url}api/products/add`, {
      name,
      description: desc,
      price,
      quantity: qty,
      barcode
    });

    alert("Product Added Successfully");

    // reset form
    setName("");
    setDesc("");
    setPrice("");
    setQty("");
    setBarcode("");
    setBarcodeOption("manual");
  };

  return (
    <div style={card}>
      <h2>Add Product</h2>

      {/* Product Name */}
      <div style={formGroup}>
        <label>Product Name</label>
        <input
          style={input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {/* Description */}
      <div style={formGroup}>
        <label>Product Description</label>
        <textarea
          style={{ ...input, height: "70px" }}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      {/* Price */}
      <div style={formGroup}>
        <label>Price (₹)</label>
        <input
          type="number"
          style={input}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      {/* Quantity */}
      <div style={formGroup}>
        <label>Quantity / Stock</label>
        <input
          type="number"
          style={input}
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
      </div>

      {/* Barcode Option */}
      <div style={formGroup}>
        <label>Barcode Option</label>
        <div>
          <label>
            <input
              type="radio"
              value="manual"
              checked={barcodeOption === "manual"}
              onChange={(e) => setBarcodeOption(e.target.value)}
            />
            Manual
          </label>

          <label style={{ marginLeft: 20 }}>
            <input
              type="radio"
              value="auto"
              checked={barcodeOption === "auto"}
              onChange={(e) => {
                setBarcodeOption(e.target.value);
                setBarcode(generateBarcode());
              }}
            />
            Auto Generate
          </label>
        </div>
      </div>

      {/* Manual Barcode */}
      {barcodeOption === "manual" && (
        <input
          style={input}
          placeholder="Enter Barcode"
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
        />
      )}

      {/* Barcode Preview */}
      {barcode && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <Barcode value={barcode} />
        </div>
      )}

      <button style={button} onClick={saveProduct}>
        Save Product
      </button>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const card = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  width: "500px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
};

const formGroup = {
  marginBottom: "15px"
};

const input = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #cbd5e1",
  marginTop: "5px"
};

const button = {
  marginTop: "20px",
  padding: "10px",
  width: "100%",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};
