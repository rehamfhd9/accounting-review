/* بطاقة تواصل «ضغطة» — مصدر واحد للنص والرقم، تُستدعى في index.html وفي نتيجة exam.html فقط */
(function(){
  var C={
    phone:'966546107663',
    site:'https://daghta-awk.pages.dev',
    title:'أعجبتك المنصة؟',
    desc:'نسوي مثلها لموادك: ملخص مرتب واختبار تفاعلي برابط واحد.',
    btn:'تواصل عبر واتساب',
    link:'موقع ضغطة',
    msg:'السلام عليكم، شفت منصة الدبلوم وأعجبتني، وأبي أستفسر عن منصة لموادي.'
  };
  var CSS='.dgc{box-sizing:border-box;max-width:100%;margin:22px 0 0;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);font-family:var(--f);text-align:right}'
   +'.dgc *{box-sizing:border-box}'
   +'.dgc .dgt{margin:0;font-size:15px;font-weight:800;color:var(--ink)}'
   +'.dgc .dgd{margin:4px 0 12px;font-size:13.5px;line-height:1.7;color:var(--muted);overflow-wrap:anywhere}'
   +'.dgc .dga{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}'
   +'.dgc .dgb{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 18px;border-radius:12px;background:var(--t1);color:#fff;font-weight:700;font-size:14px;text-decoration:none;max-width:100%}'
   +':root[data-theme="dark"] .dgc .dgb{color:#1C1517}'
   +'.dgc .dgb:focus-visible,.dgc .dgl:focus-visible{outline:2px solid var(--t1);outline-offset:2px}'
   +'.dgc .dgl{display:inline-flex;align-items:center;min-height:48px;font-size:13.5px;font-weight:700;color:var(--t1);text-decoration:underline;text-underline-offset:3px}'
   +'@media (max-width:360px){.dgc .dgb{width:100%}}';
  function css(){if(document.getElementById('dgcCss'))return;var s=document.createElement('style');s.id='dgcCss';s.textContent=CSS;document.head.appendChild(s)}
  function el(){
    css();
    var d=document.createElement('aside');d.className='dgc';d.setAttribute('aria-label',C.title);
    var wa='https://wa.me/'+C.phone+'?text='+encodeURIComponent(C.msg);
    d.innerHTML='<p class="dgt">'+C.title+'</p><p class="dgd">'+C.desc+'</p><div class="dga">'
      +'<a class="dgb" href="'+wa+'" target="_blank" rel="noopener">'+C.btn+'</a>'
      +'<a class="dgl" href="'+C.site+'" target="_blank" rel="noopener">'+C.link+'</a></div>';
    return d;
  }
  window.DaghtaCard={
    cfg:C,
    into:function(box){if(box&&!box.querySelector('.dgc'))box.appendChild(el())},
    after:function(node){if(node&&node.parentNode&&!(node.nextElementSibling&&node.nextElementSibling.classList.contains('dgc')))node.parentNode.insertBefore(el(),node.nextSibling)}
  };
})();
