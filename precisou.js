const products=[]

// PRODUTOS NORMAIS
const types=[
{cat:'mineral',name:'Água Mineral',img:'garrafa.jpeg'},
{cat:'gas',name:'Água com gás',img:'garrafa.jpeg'},
{cat:'alcalina',name:'Água alcalina',img:'garrafa.jpeg'},
{cat:'galao',name:'Galão Água',img:'garrafa.jpeg'}
]

// LATAS
const sabores=[
{name:'Água sabor Morango',img:'agua.morango.png'},
{name:'Água sabor Limão',img:'agua.limão.png'},
{name:'Água sabor Frutas Vermelhas',img:'agua.frutasvermelhas.png'},
{name:'Água sabor Laranja',img:'agua.laranja.png'},
{name:'Água sabor Maracujá',img:'agua.maracuja.png'},
{name:'Água sabor Abacaxi com Hortelã',img:'agua.abacaxicomhortelã.png'},
{name:'Água sabor Hortelã',img:'agua.hortelã.png'}
]

const sizes=['300ml','500ml','1L','1.5L','2L']

// GERAR PRODUTOS NORMAIS
for(let t of types){
  for(let s of sizes){
    products.push({
      cat:t.cat,
      name:t.name,
      size:s,
      price:(Math.random()*8+2).toFixed(2),
      img:t.img
    })
  }
}

// GERAR LATAS
for(let s of sabores){
  products.push({
    cat:'aromatizada',
    name:s.name,
    size:'350ml',
    price:(Math.random()*6+4).toFixed(2),
    img:s.img
  })
}

let cart=[]

// RENDER
function render(list){
  const catalog=document.getElementById('catalog')
  catalog.innerHTML=''

  list.forEach((p)=>{
    catalog.innerHTML+=`
    <div class="card">
      <img src="${p.img}">
      <h4>${p.name}</h4>
      <p>${p.size}</p>
      <div class="price">R$ ${p.price}</div>
      <button onclick="addCart('${p.name}','${p.size}','${p.price}')">Adicionar</button>
    </div>
    `
  })
}

// ADICIONAR
function addCart(name,size,price){
  cart.push({name,size,price})
  updateCart()
}

// ATUALIZAR CARRINHO
function updateCart(){
  const el=document.getElementById('cartItems')
  el.innerHTML=''
  let total=0

  cart.forEach(p=>{
    el.innerHTML+=`<div class="cart-item">${p.name} ${p.size} - R$${p.price}</div>`
    total+=Number(p.price)
  })

  document.getElementById('cartCount').innerText=cart.length
  document.getElementById('total').innerText='Total: R$ '+total.toFixed(2)
}

// ABRIR CARRINHO
function toggleCart(){
  document.getElementById('cartPanel').classList.toggle('open')
}

// WHATSAPP
function sendOrder(){
  if(cart.length===0){
    alert('Carrinho vazio')
    return
  }

  let text='Pedido:%0A'

  cart.forEach(p=>{
    text+=`${p.name} ${p.size} - R$${p.price}%0A`
  })

  window.open('https://wa.me/?text='+text)
}

// FILTRO
function filterProducts(cat){
  if(cat==='todos'){
    render(products)
  }else{
    render(products.filter(p=>p.cat===cat))
  }
}

// BUSCA
document.getElementById('search').addEventListener('input',(e)=>{
  const v=e.target.value.toLowerCase()

  render(products.filter(p=>
    p.name.toLowerCase().includes(v) ||
    p.size.toLowerCase().includes(v)
  ))
})

// ORDENAR
document.getElementById('sort').addEventListener('change',(e)=>{
  let arr=[...products]

  if(e.target.value==='priceLow'){
    arr.sort((a,b)=>a.price-b.price)
  }

  if(e.target.value==='priceHigh'){
    arr.sort((a,b)=>b.price-a.price)
  }

  render(arr)
})

// START
render(products)