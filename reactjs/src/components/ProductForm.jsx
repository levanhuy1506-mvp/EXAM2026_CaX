import { useState } from "react";

function ProductForm({ addProduct }) {

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState(true);

  const handleSubmit = (e) => {

    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      name,
      category,
      price: Number(price),
      status
    };

    addProduct(newProduct);

    setName("");
    setCategory("");
    setPrice("");
    setStatus(true);
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">

        <h4>Thêm sản phẩm mới</h4>

        <form onSubmit={handleSubmit}>

          <input
            className="form-control mb-3"
            placeholder="Tên sản phẩm"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="form-control mb-3"
            placeholder="Danh mục"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Giá"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <select
            className="form-select mb-3"
            value={status}
            onChange={(e) => setStatus(e.target.value === "true")}
          >
            <option value="true">Còn hàng</option>
            <option value="false">Hết hàng</option>
          </select>

          <button
            className="btn btn-primary w-100"
          >
            Thêm sản phẩm
          </button>

        </form>

      </div>
    </div>
  );
}

export default ProductForm;