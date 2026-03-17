const STORAGE_KEY = "products_data";

let products = [];
let productName = document.getElementById("productName");
let productPrice = document.getElementById("productPrice");
let productCategory = document.getElementById("productCategory");
let productQuantity = document.getElementById("productQuantity");
let productDescription = document.getElementById("productDescription");

let productForm = document.getElementById("productForm");
productForm.addEventListener(`submit`, addProduct);

function addProduct(e){
    e.preventDefault();
    let newProduct = {
        id: Date.now(),
        productName: productName.value.trim(),
        productCategory: productCategory.value,
        productPrice: productPrice.value,
        productQuantity: productQuantity.value,
        productDescription: productDescription.value
    }
    console.log(newProduct);
    products.push(newProduct);
    localStorage.setItem(`product`, JSON.stringify(products));
    productForm.reset();

}