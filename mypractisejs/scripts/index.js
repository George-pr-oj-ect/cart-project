import { products } from "./products.js"
import { addToCart } from "./cart.js";


let productsHtml="";

products.forEach(product=>{
    productsHtml+=`
<div class="product-card js-products-card">
   <div class="img-container"><img src="${product.image}"></div>
   <div class="img-name">${product.name}</div>
    <button class="add-button js-add-button" data-id="${product.id}"> Add to Cart</button><br><br>
    </div>
  </div>
`
})
document.querySelector('.js-products').innerHTML=productsHtml



///////////////////////////////////////////////////////////////////////////////


addToCart()
