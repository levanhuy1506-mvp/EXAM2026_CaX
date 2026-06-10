function ProductRow({ product, index }) {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{product.name}</td>
      <td>{product.category}</td>

      <td>
        {product.price.toLocaleString("vi-VN")} đ
      </td>

      <td>
        {product.status ? (
          <span className="badge-stock">
            Còn hàng
          </span>
        ) : (
          <span className="badge-out">
            Hết hàng
          </span>
        )}
      </td>
    </tr>
  );
}

export default ProductRow;