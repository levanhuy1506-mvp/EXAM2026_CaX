const table = document.getElementById("productTable");

function renderProducts() {

    let html = "";

    products.forEach((product, index) => {

        html += `
            <tr>
                <td>${index + 1}</td>

                <td>${product.name}</td>

                <td>${product.category}</td>

                <td>${product.price.toLocaleString("vi-VN")} đ</td>

                <td>
                    ${
                        product.status
                        ?
                        `<span class="badge-stock">Còn hàng</span>`
                        :
                        `<span class="badge-out">Hết hàng</span>`
                    }
                </td>
            </tr>
        `;
    });

    table.innerHTML = html;
}

renderProducts();