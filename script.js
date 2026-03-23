let cnt = document.querySelector(".product_container");
console.log(cnt);

// fetch data from api
let data = []
fetch("https://dummyjson.com/products")
  .then((e) => e.json())
  .then((e) => {
     data = e.products;
    displayData(data);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });

function displayData(product) {
  let input = "";
  product.map((val) => {
    let id = val.id;
    let image = val.images[0];
    let title = val.title;
    let price = val.price;
    let rating = val.rating;
    let discount = val.discountPercentage;
    input =
      input +
      `
        <div class="max-w-md w-full m-auto ">
    <div onclick="getid(${id})"
        class="bg-white rounded-2xl shadow-2xl overflow-hidden hover:shadow-3xl">
        <div class="relative">
        <div class="absolute inset-0 bg-gradient-to-br from-purple-400 to-indigo-600 opacity-75"></div>
       <a href="./productView.html"> <img  src="${image}" alt="${title}" class="w-full h-64 object-cover transform hover:scale-105 transition duration-300 ease-in-out relative z-10"></a>
        <div
            class="absolute top-4 right-4 bg-gray-100 text-xs font-bold px-3 py-2 rounded-full z-20 transform rotate-12">
            ${discount.toFixed(1)}% OFF</div>
        </div>
        <div class="p-6">
        <h2 class="text-3xl font-extrabold text-gray-800 mb-2">${title.split(" ").slice(0, 3).join(" ")}</h2>
        <p class="text-gray-600 mb-4">${val.description}</p>
        <div class="flex items-center justify-between mb-4">
            <span class="text-2xl font-bold text-indigo-600">${price}</span>
            <div class="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-yellow-400" viewBox="0 0 20 20"
                fill="currentColor">
                <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span class="ml-1 text-gray-600">${rating}</span>
            </div>
        </div>
        
        <a href= "./Cart.html"><button onclick = "addtocart(${id})" class="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-lg">
                Add to Cart
        </button></a>
        </div>
    </div>
</div>   
        `;
  });
  console.log(input);
  cnt.innerHTML = input;
}

function getid(id) {
  console.log(id);
  localStorage.setItem("productId", id);
  window.location.href = "./productView.html";
}

//logic add to cart
function addtocart(id) {
  let result = data.find((val) => {
    return val.id == id;
  });
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let isexists = cart.find((val) => {
    return val.id == result.id;
  });
  if (isexists) {
    alert("product already added to cart");
  } else {
    cart.push(result);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("product added in cart");
  }
}
