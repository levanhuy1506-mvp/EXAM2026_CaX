import { useState } from "react";

import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";

import { productsData } from "./data/data";

import "./styles/app.css";

function App() {

  const [products, setProducts] =
    useState(productsData);

  const addProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  return (
    <div className="container my-4">

      <Header />

      <div className="row mt-4">

        <div className="col-md-5">
          <ProductForm addProduct={addProduct} />
        </div>

        <div className="col-md-7">
          <ProductTable products={products} />
        </div>

      </div>

    </div>
  );
}

export default App;