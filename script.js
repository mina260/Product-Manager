let productName = document.getElementById("productName");
let productPrice = document.getElementById("productPrice");
let productQuantity = document.getElementById("productQuantity");
let message = document.getElementById("message");
let saveBtn = document.getElementById("saveBtn");
let productList = document.getElementById("productList");

let products = [];
let editIndex = null;

let savedProducts = localStorage.getItem("products");

if (savedProducts !== null) {
    products = JSON.parse(savedProducts);
}

function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

function displayProducts() {
    productList.innerHTML = "";

    products.forEach(function (product, index) {
        productList.innerHTML += `
        <div class="Product-Card">
            <h3>${product.name}</h3>
            <p>Price: ${product.price}</p>
            <p>Quantity: ${product.quantity}</p>
            <button onclick="editProduct(${index})">Edit</button>
            <button onclick="deleteProduct(${index})">Delete</button>
        </div>
        `;
    });
}

saveBtn.addEventListener("click", function () {

    if (
        productName.value.trim() === "" ||
        productPrice.value.trim() === "" ||
        productQuantity.value.trim() === ""
    ) {
        message.textContent = "Please fill all fields!";
        return;
    }

    let product = {
        name: productName.value,
        price: Number(productPrice.value),
        quantity: Number(productQuantity.value)
    };

    if (editIndex === null) {
        products.push(product);
        message.textContent = "Product added successfully!";
    } else {
        products[editIndex] = product;
        editIndex = null;
        saveBtn.textContent = "Add Product";
        message.textContent = "Product updated successfully!";
    }

    saveProducts();
    displayProducts();

    productName.value = "";
    productPrice.value = "";
    productQuantity.value = "";
});

function editProduct(index) {
    productName.value = products[index].name;
    productPrice.value = products[index].price;
    productQuantity.value = products[index].quantity;

    editIndex = index;
    saveBtn.textContent = "Update Product";
}

function deleteProduct(index) {
    if (confirm("Are you sure you want to delete this product?")) {
        products.splice(index, 1);

        saveProducts();
        displayProducts();

        message.textContent = "Product deleted successfully!";
    }
}

displayProducts();