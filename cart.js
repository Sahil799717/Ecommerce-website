

//-------------------------------------------------------//
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("cart-container");

function displayCart() {

    if (cart.length === 0) {
        container.innerHTML = `<h2 class="text-center text-xl">Cart is Empty</h2>`;
        return;
    }

    let html = `
        <table class="w-full text-center border rounded-lg overflow-hidden">
            <thead class="bg-gray-200">
                <tr>
                    <th class="p-2">Product</th>
                    <th class="p-2">Price</th>
                    <th class="p-2">Qty</th>
                    <th class="p-2">Subtotal</th>
                    <th class="p-2">Remove</th>
                </tr>
            </thead>
            <tbody>
    `;

    let total = 0;

    cart.forEach((item, index) => {

        let price = item.price;
        let qty = item.quantity || 1;

        // ensure quantity exists
        cart[index].quantity = qty;

        let subtotal = price * qty;
        total += subtotal;

        html += `
            <tr class="border-t">
                <td class="flex items-center gap-3 p-3 text-left">
                    <img src="${item.images ? item.images[0] : ''}" 
                         class="w-16 h-16 object-cover rounded">
                    ${item.title}
                </td>

                <td>$${price}</td>

                <td>
                    <button onclick="decreaseQty(${index})"
                        class="px-2 bg-gray-300 rounded">-</button>

                    <span class="px-3">${qty}</span>

                    <button onclick="increaseQty(${index})"
                        class="px-2 bg-gray-300 rounded">+</button>
                </td>

                <td>$${subtotal}</td>

                <td>
                    <button onclick="removeItem(${index})"
                        class="text-red-500 font-bold">X</button>
                </td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>

        <div class="text-right mt-6 text-xl font-bold">
            Total: $${total}
        </div>
    `;

    container.innerHTML = html;
}



function increaseQty(index) {
    cart[index].quantity++;
    updateCart();
}

function decreaseQty(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    }
    updateCart();
}



function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}



function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}



displayCart();