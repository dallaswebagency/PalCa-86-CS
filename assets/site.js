// PalCa 86 CS | site script
(function(){
  // mobile nav
  var burger=document.querySelector('.burger'),nav=document.querySelector('nav.main');
  if(burger&&nav){burger.addEventListener('click',function(){nav.classList.toggle('open');burger.setAttribute('aria-expanded',nav.classList.contains('open'));});}
  document.querySelectorAll('.dd>button').forEach(function(b){b.addEventListener('click',function(){if(window.innerWidth<=1120){b.parentNode.classList.toggle('open');}});});

  // reveal on scroll
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  }else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in');});}

  // walkthrough forms: prepare an email to PalCa (to be connected to the CRM at build)
  document.querySelectorAll('form.form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value:'';};
      var body='Company: '+v('company')+'\nName: '+v('name')+'\nWork email: '+v('email')+'\nPhone: '+v('phone')+'\nFacility location: '+v('location')+'\nFacility type: '+v('facility')+'\nCleaning frequency: '+v('frequency')+'\n\n'+v('notes');
      f.classList.add('sent');
      window.location.href='mailto:info@palca86cs.ca?subject='+encodeURIComponent('Free facility walkthrough request - '+v('company'))+'&body='+encodeURIComponent(body);
    });
  });

  // prefill the walkthrough form from ?facility=&location=&frequency= (Home 2 quick form)
  try{
    var q=new URLSearchParams(location.search);
    ['facility','location','frequency'].forEach(function(k){
      var val=q.get(k),el=document.querySelector('form.form [name="'+k+'"]');
      if(!val||!el)return;
      if(el.tagName==='SELECT'){for(var i=0;i<el.options.length;i++){if(el.options[i].text===val){el.selectedIndex=i;}}}else{el.value=val;}
    });
  }catch(e){}

  // work gallery filter
  var fb=document.querySelectorAll('.filters button');
  fb.forEach(function(b){b.addEventListener('click',function(){
    fb.forEach(function(x){x.classList.remove('on');});b.classList.add('on');
    var c=b.getAttribute('data-f');
    document.querySelectorAll('.gallery figure').forEach(function(fig){fig.classList.toggle('hide',c!=='all'&&fig.getAttribute('data-c')!==c);});
  });});
})();
