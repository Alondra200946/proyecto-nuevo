const PRODUCTS = [
  { id: 1, name: 'Glos', price: 2000, desc: 'Deja que tu sonrisa brille.', img:'https://i.pinimg.com/736x/09/6f/8b/096f8b52613fb34d9e8c5b1f5a43cda9.jpg ' },
  { id: 2, name: 'Labiales', price: 1500, desc: 'Deja que tu sonrisa luza cada dia.', img: 'https://www.bing.com/th/id/OIP.uxhD6LqwwpNnHnAfqEWRfgHaFB?w=245&h=211&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2' },  
  { id: 3, name: 'Sombras', price: 2000, desc: 'Que tu mirada resalte todos los dias.', img: 'https://th.bing.com/th/id/OIP.jKf2EDJyCML2W6Rr5t3HEgHaE7?w=255&h=180&c=7&r=0&o=7&pid=1.7&rm=3' },
  { id: 4, name: 'Iluminador', price: 2500, desc: 'Brilla todos los dias.', img: 'https://th.bing.com/th/id/OIP.DXq70KZGZpnGyZCQZ7t4swHaEK?w=306&h=180&c=7&r=0&o=7&pid=1.7&rm=3' },
  { id: 5, name: 'Brochas', price: 2800, desc: 'Para ponerte bella todos los dias.', img: 'https://th.bing.com/th/id/OIP.BAuXEIGaXT9efg0kZi5WmAHaHa?w=204&h=205&c=7&r=0&o=7&pid=1.7&rm=3' },
  { id: 6, name: 'Polvos', price: 2300, desc: 'Para sellar tus hermosos maquillaje.', img: 'https://th.bing.com/th/id/OIP.HAVfJjvDM7VQkbkcJa3CRQHaEJ?w=314&h=180&c=7&r=0&o=7&pid=1.7&rm=3' },
  { id: 7, name: 'Gena', price: 1200, desc: 'Para hacer tus hermosas cejas.', img: 'https://th.bing.com/th/id/OIP.GG96iYqUJAGlfe2xZiqjnAHaEK?w=331&h=186&c=7&r=0&o=7&pid=1.7&rm=3' },
  { id: 8, name: 'Tintas', price: 1200, desc: 'Darle mas color a tus labios.', img: 'https://th.bing.com/th/id/OIP.OCLHx_sxwXx7lgjNQ8p5fgHaFC?w=280&h=191&c=7&r=0&o=7&pid=1.7&rm=3' },
  { id: 9, name: 'Esponjas', price: 1500, desc: 'Para difuminar nuestros maquillajes.', img: 'https://th.bing.com/th/id/OIP.rP9Rocfu1BguNYSxUN7LIAHaJ3?w=142&h=189&c=7&r=0&o=7&pid=1.7&rm=3' },
  { id: 10, name: 'Mascarillas', price: 1000, desc: 'Para idratar nuestro rostro.', img: 'https://th.bing.com/th/id/OIP.FMtmtpVGGU1lB2OKlzsK8wHaIF?w=160&h=180&c=7&r=0&o=7&pid=1.7&rm=3' }
]; 


const formatColones = n => `₡${Number(n).toLocaleString('es-CR')}`;
let state = { cart: JSON.parse(localStorage.getItem('cart_v2') || '{}') };

const productsEl = document.getElementById('products');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const subtotalEl = document.getElementById('subtotal');
const cartEl = document.getElementById('cart');
const modal = document.getElementById('modal');
const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

renderProducts(PRODUCTS);
renderCart();


document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase();
  renderProducts(PRODUCTS.filter(p => p.name.toLowerCase().includes(q)));
});

document.getElementById('sort').addEventListener('change', e => {
  let sorted = [...PRODUCTS];
  if (e.target.value === 'price-asc') sorted.sort((a,b)=>a.price-b.price);
  if (e.target.value === 'price-desc') sorted.sort((a,b)=>b.price-a.price);
  if (e.target.value === 'name-asc') sorted.sort((a,b)=>a.name.localeCompare(b.name));
  renderProducts(sorted);
});

document.getElementById('cartToggle').addEventListener('click', ()=>toggleCart(true));
document.getElementById('closeCart').addEventListener('click', ()=>toggleCart(false));
document.getElementById('checkoutBtn').addEventListener('click', checkout);
document.getElementById('closeModal').addEventListener('click', ()=>openModal(false));
document.getElementById('confirmOrder').addEventListener('click', confirmOrder);

function renderProducts(list) {
  productsEl.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="product-image">
      <div class="product-media">${p.name}</div>
      <div>${p.desc}</div>
      <div class="product-price">${formatColones(p.price)}</div>
      <button class="btn primary" onclick="addToCart(${p.id})">Agregar</button>
    `;
    productsEl.appendChild(card);
  });
}

function addToCart(id) {
  const prod = PRODUCTS.find(p=>p.id===id);
  if(!prod) return;
  if(state.cart[id]) state.cart[id].qty +=1;
  else state.cart[id] = {...prod, qty:1};
  saveCart();
  renderCart();
  toggleCart(true);
}

function renderCart() {
  cartItemsEl.innerHTML = '';
  const items = Object.values(state.cart);
  if(items.length===0) {
    cartItemsEl.innerHTML = '<p style="color:gray">Tu pedido está vacío</p>';
  } else {
    items.forEach(it=>{
      const div = document.createElement('div');
      div.className='cart-item';
      div.innerHTML=`
        <div>
          <strong>${it.name}</strong><br>
          <small>${formatColones(it.price)}</small>
        </div>
        <div>
          <button class="qty-btn" onclick="changeQty(${it.id},-1)">-</button>
          ${it.qty}
          <button class="qty-btn" onclick="changeQty(${it.id},1)">+</button>
          <button class="qty-btn" style="background:#c0392b" onclick="removeFromCart(${it.id})">✕</button>
        </div>
      `;
      cartItemsEl.appendChild(div);
    });
  }
  cartCountEl.textContent = items.reduce((s,i)=>s+i.qty,0);
  subtotalEl.textContent = formatColones(items.reduce((s,i)=>s+i.price*i.qty,0));
}

function changeQty(id,delta) {
  if(!state.cart[id]) return;
  state.cart[id].qty+=delta;
  if(state.cart[id].qty<=0) delete state.cart[id];
  saveCart();
  renderCart();
}

function removeFromCart(id){
  delete state.cart[id];
  saveCart();
  renderCart();
}

function saveCart(){
  localStorage.setItem('cart_v2', JSON.stringify(state.cart));
}

function toggleCart(show){
  cartEl.setAttribute('aria-hidden', !show);
  cartEl.style.display = show?'flex':'none';
}

function checkout(){
  const items=Object.values(state.cart);
  if(items.length===0) return alert('Tu pedido está vacío');
  const total=items.reduce((s,i)=>s+i.qty*i.price,0);
  document.getElementById('orderSummary').innerHTML=
    items.map(it=>`${it.name} x${it.qty} — ${formatColones(it.price*it.qty)}`).join('<br>')+
    `<hr><strong>Total: ${formatColones(total)}</strong>`;
  openModal(true);
}

function openModal(show){
  modal.setAttribute('aria-hidden',!show);
  modal.style.display = show?'grid':'none';
}

function confirmOrder(){
  alert('¡Pedido confirmado! Gracias por apoyar la gastronomía guanacasteca.');
  state.cart={};
  saveCart();
  renderCart();
  openModal(false);
  toggleCart(false);
}