
function selectSize(button){
document.querySelectorAll('.size-btn').forEach(btn=>btn.classList.remove('active'));
button.classList.add('active');
localStorage.setItem('size',button.innerText);
}
function buyNow(product){
let size=localStorage.getItem('size')||'M';
window.open(`https://wa.me/56942361269?text=Hola REVN quiero comprar ${product} talla ${size}`);
}
function addCart(product){
let size=localStorage.getItem('size')||'M';
let notice=document.getElementById('notice');
notice.style.display='block';
notice.innerText=`${product} talla ${size} agregado al carro`;
}
