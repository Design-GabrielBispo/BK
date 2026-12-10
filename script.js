const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('done'),800));
// Faíscas animadas no fundo.
const emberBox=document.getElementById('embers');for(let i=0;i<38;i++){const e=document.createElement('i');e.className='ember';e.style.left=Math.random()*100+'%';e.style.top=(40+Math.random()*65)+'%';e.style.animationDuration=(4+Math.random()*7)+'s';e.style.animationDelay=(-Math.random()*9)+'s';e.style.opacity=.3+Math.random()*.7;emberBox.appendChild(e)}
// Parallax suave no destaque.
const food=document.getElementById('heroFood');if(matchMedia('(pointer:fine)').matches){document.querySelector('.hero').addEventListener('pointermove',e=>{let x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);food.style.translate=`${x*13}px ${y*10}px`});document.querySelector('.hero').addEventListener('pointerleave',()=>food.style.translate='')}
// Menu mobile.
const nav=document.getElementById('nav');document.getElementById('hamb').onclick=()=>nav.classList.toggle('open');nav.querySelectorAll('a').forEach(a=>a.onclick=()=>nav.classList.remove('open'));
// Filtros e carrossel.
document.querySelectorAll('.filter').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.product-card').forEach(c=>c.classList.toggle('hide',b.dataset.filter!=='all'&&c.dataset.kind!==b.dataset.filter))});const track=document.getElementById('productTrack');document.getElementById('nextProducts').onclick=()=>track.scrollBy({left:300,behavior:'smooth'});document.getElementById('prevProducts').onclick=()=>track.scrollBy({left:-300,behavior:'smooth'});
// Sacola funcional no navegador.
let cart=[];const drawer=document.getElementById('cart'),overlay=document.getElementById('overlay'),toast=document.getElementById('toast');let toastTimer;function notify(t){toast.textContent=t;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1800)}function openCart(){drawer.classList.add('show');overlay.classList.add('show')}function closeCart(){drawer.classList.remove('show');overlay.classList.remove('show')}document.getElementById('openCart').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;overlay.onclick=closeCart;document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart()});function add(name,price){cart.push({name,price});render();notify('Adicionado à sacola! 🔥')}function render(){document.getElementById('cartCount').textContent=cart.length;document.getElementById('cartTotal').textContent=money(cart.reduce((s,x)=>s+x.price,0));let box=document.getElementById('cartList');if(!cart.length){box.innerHTML='<p class="empty">Sua sacola está vazia. Bora resolver isso? 🍔</p>';return}box.innerHTML=cart.map((x,i)=>`<div class="cart-row"><div><b>${x.name}</b><small>${money(x.price)}</small></div><button class="remove" data-i="${i}">REMOVER ×</button></div>`).join('');box.querySelectorAll('.remove').forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.i,1);render()})}document.querySelectorAll('.add').forEach(b=>b.onclick=()=>add(b.dataset.name,+b.dataset.price));
// Construtor interativo inicializado no final do arquivo.
document.getElementById('checkout').onclick=()=>notify(cart.length?'Pedido demonstrativo: nenhuma compra foi enviada.':'Sua sacola está vazia!');document.getElementById('searchBtn').onclick=()=>document.getElementById('menu').scrollIntoView({behavior:'smooth'});
// Entrada de elementos no scroll e inclinação dos cards.
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section-head,.product-card,.feature-copy,.builder-grid,.big-cta h2').forEach(el=>{el.style.opacity='0';el.style.transform='translateY(24px)';el.style.transition='opacity .7s, transform .7s';observer.observe(el)});const style=document.createElement('style');style.textContent='.in-view{opacity:1!important;transform:translateY(0)!important}';document.head.appendChild(style);

// Construtor ilimitado: cada toque adiciona mais uma unidade do ingrediente.
const ingredientGrid=document.getElementById('ingredientGrid');
if(ingredientGrid){
 const stack=document.getElementById('assemblyStack'),countLabel=document.getElementById('ingredientCount'),summary=document.getElementById('builderSummaryText'),priceLabel=document.getElementById('builderPrice'),addButton=document.getElementById('addCustom');
 const ingredients=[];let nextIngredientId=1;
 const catalog={
  bottom:{name:'Pão inferior',price:2,image:'bottom-bun.png',layer:'bottom',order:0},
  patty:{name:'Hambúrguer bovino',price:9,image:'beef-patty-1.png',layer:'patty',order:1},
  cheese:{name:'Cheddar',price:3,image:'cheddar.png',layer:'cheese',order:2},
  lettuce:{name:'Alface',price:1.5,image:'lettuce.png',layer:'lettuce',order:3},
  tomato:{name:'Tomate',price:1.5,image:'tomato.png',layer:'tomato',order:4},
  onion:{name:'Cebola',price:1,image:'onion.png',layer:'onion',order:5},
  bacon:{name:'Bacon',price:5,image:'bacon.png',layer:'bacon',order:6},
  pickle:{name:'Picles',price:1.5,image:'pickle.png',layer:'pickle',order:7},
  top:{name:'Pão com gergelim',price:2,image:'top-bun.png',layer:'top',order:8}
 };
 const moneyBuilder=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 function updateChoices(){
  ingredientGrid.querySelectorAll('.ingredient-choice').forEach(card=>{
   const qty=ingredients.filter(x=>x.id===card.dataset.id).length;
   card.querySelector('.qty-value').textContent=qty;
   card.classList.toggle('added',qty>0);
   card.setAttribute('aria-label',`${card.dataset.name}: ${qty} unidades adicionadas`);
  });
 }
 function renderStack(newUid){
  stack.innerHTML='';
  if(!ingredients.length){stack.innerHTML='<div class="assembly-empty"><span>🍔</span><b>SUA CRIAÇÃO COMEÇA AQUI</b><small>Use + para adicionar quantas camadas quiser</small></div>';}
  // A ordem visual segue exatamente a ordem dos cliques: o primeiro item fica na base e cada novo ingrediente cai por cima.
  ingredients.forEach((item,index)=>{
   const info=catalog[item.id],layer=document.createElement('div');
   layer.className='ingredient-layer layer-'+info.layer;
   layer.style.zIndex=String(index+1);
   const img=document.createElement('img');img.src='assets/'+info.image;img.alt=info.name;img.draggable=false;
   layer.appendChild(img);layer.setAttribute('aria-label',info.name);
   if(item.uid!==newUid)layer.classList.add('settled');
   stack.appendChild(layer);
  });
  const total=ingredients.reduce((sum,item)=>sum+catalog[item.id].price,0);
  const qty=ingredients.length;
  countLabel.textContent=qty+' ITEM'+(qty===1?'':'S');
  summary.textContent=qty+' item'+(qty===1?' adicionado':'s adicionados');
  priceLabel.textContent=moneyBuilder(total);addButton.disabled=qty===0;
  updateChoices();
 }
 function addIngredient(id){const item={id,uid:nextIngredientId++};ingredients.push(item);renderStack(item.uid)}
 function removeIngredient(id){const index=ingredients.map(x=>x.id).lastIndexOf(id);if(index!==-1)ingredients.splice(index,1);renderStack()}
 ingredientGrid.querySelectorAll('.ingredient-choice').forEach(card=>{
  card.querySelector('.qty-plus').addEventListener('click',()=>addIngredient(card.dataset.id));
  card.querySelector('.qty-minus').addEventListener('click',()=>removeIngredient(card.dataset.id));
  card.addEventListener('click',e=>{if(!e.target.closest('.quantity-control'))addIngredient(card.dataset.id)});
 });
 document.querySelectorAll('.ingredient-tab').forEach(tab=>tab.addEventListener('click',()=>{
  document.querySelectorAll('.ingredient-tab').forEach(x=>x.classList.toggle('active',x===tab));
  ingredientGrid.querySelectorAll('.ingredient-choice').forEach(card=>card.hidden=tab.dataset.group!=='all'&&tab.dataset.group!==card.dataset.group);
 }));
 document.getElementById('resetBurger').addEventListener('click',()=>{ingredients.splice(0);renderStack();notify('Seu burger foi reiniciado!')});
 addButton.addEventListener('click',()=>{
  if(!ingredients.length)return;
  const counts={};ingredients.forEach(x=>counts[x.id]=(counts[x.id]||0)+1);
  const details=Object.entries(counts).map(([id,n])=>`${n}x ${catalog[id].name}`).join(', ');
  const total=ingredients.reduce((sum,x)=>sum+catalog[x.id].price,0);
  add('Burger personalizado — '+details,total);
 });
 renderStack();
}
