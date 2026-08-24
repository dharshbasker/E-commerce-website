const products = [
{
id:1,
name:"Smartphone",
category:"Electronics",
price:20000,
image:"istockphoto-1364620309-612x612.jpg"
},
{
id:2,
name:"Laptop",
category:"Electronics",
price:55000,
image:"pngtree-modern-laptop-computer-with-screen-open-technology-digital-device-png-image_21059292.png"
},
{
id:3,
name:"Headphones",
category:"Electronics",
price:3000,
image:"pngtree-black-headphones-sleek-3d-render-png-image_16600605.webp"
},
{
id:4,
name:"T-Shirt",
category:"Clothing",
price:800,
image:"3d-rendered-black-t-shirt-printed-with-design_1069963-59946.avif"
},
{
id:5,
name:"Jeans",
category:"Clothing",
price:1500,
image:"images.jpg"
},
{
id:6,
name:"Jacket",
category:"Clothing",
price:3500,
image:"images (1).jpg"
},
{
id:7,
name:"Watch",
category:"Accessories",
price:2000,
image:"7152QM01_1.webp"
},
{
id:8,
name:"Backpack",
category:"Accessories",
price:1200,
image:"Artboard_1_d3780610-178e-41ae-bb6e-eb49f33b1abc.webp"
},
{
id:9,
name:"Sunglasses",
category:"Accessories",
price:1800,
image:"51wwVl2r-WL.jpg"
}
];

let cart=[];

const productContainer=document.getElementById("productContainer");
const categoryFilter=document.getElementById("categoryFilter");
const priceFilter=document.getElementById("priceFilter");
const searchBox=document.getElementById("searchBox");
const cartItems=document.getElementById("cartItems");
const totalPrice=document.getElementById("totalPrice");

function displayProducts(list){

productContainer.innerHTML="";

list.forEach(product=>{

productContainer.innerHTML+=`
<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<h3>${product.name}</h3>

<p>${product.category}</p>

<p class="price">₹${product.price}</p>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

</div>
`;

});

}

function addToCart(id){

const product=products.find(p=>p.id===id);

const exist=cart.find(item=>item.id===id);

if(exist){

exist.qty++;

}else{

cart.push({...product,qty:1});

}

updateCart();

}

function updateCart(){

cartItems.innerHTML="";

let total=0;

cart.forEach(item=>{

total+=item.price*item.qty;

cartItems.innerHTML+=`

<div class="cart-item">

<div>

<b>${item.name}</b><br>

₹${item.price} × ${item.qty}

</div>

<div>

<button onclick="increase(${item.id})">+</button>

<button onclick="decrease(${item.id})">-</button>

</div>

</div>

`;

});

totalPrice.innerText=total;

}

function increase(id){

cart.find(item=>item.id===id).qty++;

updateCart();

}

function decrease(id){

let item=cart.find(p=>p.id===id);

item.qty--;

if(item.qty<=0){

cart=cart.filter(p=>p.id!==id);

}

updateCart();

}

function filterProducts(){

let filtered=[...products];

if(categoryFilter.value!="All"){

filtered=filtered.filter(p=>p.category===categoryFilter.value);

}

if(priceFilter.value!="all"){

filtered=filtered.filter(p=>p.price<=Number(priceFilter.value));

}

const search=searchBox.value.toLowerCase();

filtered=filtered.filter(p=>

p.name.toLowerCase().includes(search)

);

displayProducts(filtered);

}

categoryFilter.addEventListener("change",filterProducts);

priceFilter.addEventListener("change",filterProducts);

searchBox.addEventListener("keyup",filterProducts);

displayProducts(products);
