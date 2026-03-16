const NAV=[{id:'home',href:'/index.html',label:'Home'},{id:'fortinet',href:'/pages/fortinet.html',label:'Fortinet'},{id:'blog',href:'/pages/blog.html',label:'Blog'},{id:'about',href:'/pages/about.html',label:'About'}];
function renderNav(p){
  return '<nav><div class="wrap"><div class="nav-inner">'+'<a href="/index.html" class="nav-logo" style="text-decoration:none">'+'<div class="nav-mark">E</div><span>NSE8 Journey</span></a>'+'<ul class="nav-links">'+NAV.map(n=>'<li><a href="'+n.href+'"'+(p===n.id?' class="active"':'')+'>'+n.label+'</a></li>').join('')+'</ul></div></div></nav>';}
function renderFooter(){
  return '<footer><div class="wrap"><div class="footer-inner">'+'<div class="footer-text">Ewout De Vrient &middot; Security Engineer &amp; Consultant &middot; NSE8 Journey &middot; Belgium &#127463;&#127466;</div>'+'<div class="footer-text">Built with Claude + Fortinet MCP</div>'+'</div></div></footer>';}
document.addEventListener('DOMContentLoaded',()=>{
  const p=document.body.dataset.page||'home';
  document.getElementById('nav').innerHTML=renderNav(p);
  document.getElementById('footer').innerHTML=renderFooter();
  document.querySelectorAll('.sidebar-nav a').forEach(a=>{
    if(window.location.pathname.endsWith(a.getAttribute('href').split('/').pop()))a.classList.add('active');
  });
});
