export let cart=JSON.parse(localStorage.getItem('cart'))||[];


function saveToStorage(){
    localStorage.setItem('cart',JSON.stringify(cart));
}
////////////////////////////////////////////////////////////////////////////////
export function addToCart(){

document.querySelectorAll('.js-add-button').forEach((button)=>{
    button.addEventListener('click',()=>{

    const productId=button.dataset.id
    let matchingItem;

cart.forEach((item)=>{
if(item.productId===productId){
    matchingItem=item
}
})
if(matchingItem){
    matchingItem.quantity+=1;
}else{
    cart.push({
        productId:productId,
        quantity:1
                })
            }

saveToStorage();

document.querySelector('.js-cart-num').innerHTML=cart.length;
        })
    })
}

