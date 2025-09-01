
import { products } from "./products.js";


let cart=JSON.parse(localStorage.getItem('cart'))||[];


let checkoutHTML="";

cart.forEach((cartItem) =>{

    let matchingProduct;

    products.forEach(product=>{
        if(product.id == cartItem.productId){
            matchingProduct=product
        }
    })

checkoutHTML+=`
<div class="product-card js-products-card">
<img src="${matchingProduct.image}">
   <div class="prod-details">
    <div class="prod-name">${matchingProduct.name}</div>
   <div class="quantity"> Quantity:
    <span class="prod-quantity">${cartItem.quantity}</span>
   </div>
   </div>
</div>
  </div> `
})

document.querySelector('.js-products').innerHTML=checkoutHTML


