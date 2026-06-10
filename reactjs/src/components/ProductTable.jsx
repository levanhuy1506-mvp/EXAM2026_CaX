import ProductRow from "./ProductRow";

function ProductTable({ products }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">

        <h4>Danh sách sản phẩm</h4>

        <table className="table">

          <thead>
            <tr>
              <th>STT</th>
              <th>Tên sản phẩm</th>
              <th>Danh mục</th>
              <th>Giá</th>
              <th>Trạng thái</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product, index) => (
              <ProductRow
                key={product.id}
                product={product}
                index={index}
              />
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default ProductTable;