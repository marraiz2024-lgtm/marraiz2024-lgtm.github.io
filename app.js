(() => {
  'use strict';
  document.documentElement.classList.add('js');
  if(['localhost','127.0.0.1'].includes(location.hostname))import('./diagnostics.js');
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const menu=$('#menuToggle'),nav=$('#navigation'),header=$('#header');
  menu.hidden=false;
  const closeMenu=(focus=false)=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.innerHTML='Menú <span aria-hidden="true">＋</span>';if(focus)menu.focus();};
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);menu.innerHTML=open?'Cerrar <span aria-hidden="true">−</span>':'Menú <span aria-hidden="true">＋</span>';});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
  document.addEventListener('click',e=>{if(!header.contains(e.target))closeMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))closeMenu(true);});
  matchMedia('(min-width:701px)').addEventListener('change',()=>closeMenu());
  const messages={morning:['Exacto: Good morning.','«Buenos días» es el saludo que usamos por la mañana. Ahora imagina que llegas a clase: Good morning, Ana.'],night:['En esta situación, usa Good morning.','Good night se usa al despedirse por la noche o antes de dormir. Para saludar al llegar por la mañana, di Good morning.'],evening:['Fíjate en la hora: es por la mañana.','Good evening es un saludo para la tarde-noche. Aquí corresponde Good morning: «Buenos días».']};
  $$('.answer').forEach(b=>b.addEventListener('click',()=>{ $$('.answer').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const [title,body]=messages[b.dataset.answer];const strong=document.createElement('strong'),span=document.createElement('span');strong.textContent=title;span.textContent=body;$('#lessonFeedback').replaceChildren(strong,span);}));
  $('#translationToggle').addEventListener('click',()=>{const open=$('#translation').hidden;$('#translation').hidden=!open;$('#translationToggle').setAttribute('aria-expanded',String(open));$('#translationToggle').textContent=open?'Ocultar traducción':'Mostrar traducción';});
  $('#lessonReset').addEventListener('click',()=>{$$('.answer').forEach(b=>b.setAttribute('aria-pressed','false'));$('#lessonFeedback').textContent='Piensa en el momento del día antes de elegir.';$('#translation').hidden=true;$('#translationToggle').setAttribute('aria-expanded','false');$('#translationToggle').textContent='Mostrar traducción';$('.answer').focus();});
  $('#newsletterForm').addEventListener('submit',()=>{if($('#newsletterForm').checkValidity())$('#newsletterStatus').textContent='Continúa en la pestaña de Brevo para conocer el resultado de tu solicitud. La suscripción todavía no está confirmada aquí. Si la guía no llega a tu correo, revisa la carpeta de spam.';});
  const form=$('#conversation'),fields=$$('[data-step]'),name=$('#firstName'),objective=$('#objective');
  let step=0;
  form.noValidate=true;
  function showStep(){fields.forEach((x,i)=>x.hidden=i!==step);$('#formStepText').textContent=`Paso ${step+1} de 3`;$('#formProgress').value=step+1;$('#formBack').hidden=step===0;$('#formNext').textContent=step===2?'Preparar consulta →':'Continuar →';$('#formError').textContent='';fields[step].querySelector('input,textarea').focus();}
  function valid(){const control=step===0?name:step===2?objective:fields[1].querySelector('input');const okay=step===0?name.value.trim():step===2?objective.value.trim():$('input[name=nivel]:checked');$$('[aria-invalid]').forEach(x=>{x.removeAttribute('aria-invalid');x.removeAttribute('aria-describedby');});if(!okay){$('#formError').textContent=step===0?'Escribe tu nombre para continuar.':step===1?'Elige la opción que mejor describe tu punto de partida.':'Cuéntame brevemente qué te gustaría lograr.';control.setAttribute('aria-invalid','true');control.setAttribute('aria-describedby','formError');control.focus();return false;}return true;}
  form.addEventListener('submit',e=>{e.preventDefault();if(!valid())return;if(step<2){step++;showStep();return;}const level=$('input[name=nivel]:checked').value;const message=`Hola, Mercedes. Soy ${name.value.trim()}.\n\nMi punto de partida: ${level}.\nMi objetivo: ${objective.value.trim()}\n\nQuiero confirmar mi nivel, elegir la modalidad y acordar un horario para las clases en vivo por Zoom.`;$('#messagePreview').textContent=message;$('#whatsappMessage').href='https://wa.me/19044266634?text='+encodeURIComponent(message);form.hidden=true;$('#formReview').hidden=false;$('#copyStatus').textContent='';$('#reviewTitle').focus();});
  $('#formBack').addEventListener('click',()=>{if(step>0){step--;showStep();}});
  $('#editMessage').addEventListener('click',()=>{form.hidden=false;$('#formReview').hidden=true;step=0;showStep();});
  $('#copyMessage').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#messagePreview').textContent);$('#copyStatus').textContent='Mensaje copiado. No se ha enviado.';}catch{const range=document.createRange();range.selectNodeContents($('#messagePreview'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);$('#copyStatus').textContent='El mensaje está seleccionado. Usa la opción Copiar de tu dispositivo.';}});
  // The privacy anchor opens its disclosure for both mouse and keyboard navigation.
  function openPrivacy(){if(location.hash==='#privacidad')$('#privacidad').open=true;}
  addEventListener('hashchange',openPrivacy);openPrivacy();
  const reduced=matchMedia('(prefers-reduced-motion:reduce)'),saveData=navigator.connection?.saveData,params=new URLSearchParams(location.search);
  const requestedReduced=params.get('movimiento')==='reducido';
  if(requestedReduced)document.documentElement.classList.add('reduced-motion');
  if(!reduced.matches&&!requestedReduced&&!saveData&&!params.has('sin3d')){
    const start=()=>import('./assets/scene.js').catch(()=>{/* Static illustration remains visible. */});
    if('requestIdleCallback'in window)requestIdleCallback(start,{timeout:2500});else setTimeout(start,1000);
  }
  // Scrollytelling en «La forma MMercedesEnglish»: el paso del centro de la pantalla queda resaltado y la línea avanza. Sin efecto con movimiento reducido.
  const story=$('.method-steps'),storySteps=$$('.method-step');
  if(story&&storySteps.length&&!reduced.matches&&!requestedReduced){
    story.classList.add('story');
    let storyQueued=false;
    const updateStory=()=>{
      storyQueued=false;
      const mid=innerHeight*.55;let active=0;
      storySteps.forEach((step,i)=>{if(step.getBoundingClientRect().top<=mid)active=i;});
      storySteps.forEach((step,i)=>step.classList.toggle('active',i===active));
      const box=story.getBoundingClientRect();
      story.style.setProperty('--progress',Math.min(1,Math.max(0,(mid-box.top)/box.height)).toFixed(3));
    };
    const queueStory=()=>{if(!storyQueued){storyQueued=true;requestAnimationFrame(updateStory);}};
    addEventListener('scroll',queueStory,{passive:true});
    addEventListener('resize',queueStory);
    updateStory();
  }

  // Movimiento 3D al hacer scroll: tarjetas y títulos entran girando desde distintos lados y quedan con una leve inclinación. El efecto sigue al scroll (también hacia atrás). Sin efecto con movimiento reducido; con «Pausar movimiento» todo queda en su posición final.
  if(!reduced.matches&&!requestedReduced){
    const root=document.documentElement;root.classList.add('m3d');
    const items=[];const narrow=()=>innerWidth<=700;
    const add=(sel,fn)=>$$(sel).forEach((el,i)=>{el.dataset.m3d='';items.push({el,top:0,h:0,...fn(i)});});
    add('.section h2',()=>({y:70,rx:-28}));
    add('.plan',i=>({x:i?280:-280,y:140,z:-220,rx:30,ry:i?-42:42,rz:i?14:-14,rest:i?1.4:-1.2,o:i?'100% 100%':'0% 100%'}));
    add('.other-options>article',i=>({x:i?180:-180,y:90,z:-120,ry:i?-28:28,rz:i?6:-6,rest:i?-.6:.6}));
    add('.quote',i=>({x:i%2?240:-240,y:150,z:-160,rx:38,ry:i%2?-34:34,rz:i%2?16:-16,rest:[-2.2,1.8,-1.4,2.4][i%4]}));
    add('.resource-item',()=>({x:-160,y:30,z:-80,ry:60,o:'0% 50%'}));
    add('.answer',i=>({x:-50,ry:-85,rest:[-.8,.7,-.5][i]||0,o:'0% 50%'}));
    add('.practice-sheet',()=>({y:170,z:-120,rx:55,rz:-9,rest:-1.2,o:'50% 0%'}));
    add('.microclass',i=>({x:i%2?220:-220,y:130,z:-150,rx:30,ry:i%2?-34:34,rz:i%2?12:-12,rest:[-1.2,1.4,-0.8,1.6][i%4]}));
    add('.about-photo',()=>({x:-200,y:120,z:-160,ry:38,rz:-12,rest:-2,o:'0% 100%'}));
    add('.faq-group',i=>({x:i%2?90:-90,y:60,ry:i%2?-16:16}));
    const measure=()=>{items.forEach(it=>{it.el.style.transform='none';it.p=null;it.c=null;});items.forEach(it=>{const r=it.el.getBoundingClientRect();it.top=r.top+scrollY;it.h=r.height;});queue();};
    const ease=x=>1-Math.pow(1-x,3);
    let queued=false;
    const frame=()=>{
      queued=false;const vh=innerHeight,y=scrollY,still=document.body.classList.contains('motion-paused'),k=narrow()?.8:1;let moving=false;
      items.forEach(it=>{
        const top=it.top-y;if(top>vh*1.4||top+it.h<-vh*.4)return;
        const target=still?1:Math.min(1,Math.max(0,(vh*1.02-top)/(vh*.7)));
        // El valor sigue al scroll con retraso: el giro se completa con calma aunque el dedo deslice rápido.
        let p=it.c==null?target:it.c+(target-it.c)*.075;
        if(Math.abs(target-p)<.002)p=target;else moving=true;
        it.c=p;if(p===it.p)return;it.p=p;const q=1-ease(p);
        it.el.style.transformOrigin=it.o||'50% 50%';
        it.el.style.transform=`perspective(1300px) translate3d(${(it.x||0)*q*k}px,${(it.y||0)*q}px,${(it.z||0)*q}px) rotateX(${(it.rx||0)*q}deg) rotateY(${(it.ry||0)*q*k}deg) rotateZ(${(it.rest||0)*(narrow()?.8:1)+(it.rz||0)*q*k}deg)`;
        it.el.style.opacity=Math.min(1,p*1.6).toFixed(3);
      });
      if(moving)queue();
    };
    const queue=()=>{if(!queued){queued=true;requestAnimationFrame(frame);}};
    addEventListener('scroll',queue,{passive:true});
    let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(measure,120);});
    if('ResizeObserver'in window){let ro=0;new ResizeObserver(()=>{cancelAnimationFrame(ro);ro=requestAnimationFrame(measure);}).observe(document.body);}
    new MutationObserver(()=>{items.forEach(it=>{it.p=null;if(document.body.classList.contains('motion-paused'))it.c=null;});queue();}).observe(document.body,{attributes:true,attributeFilter:['class']});
    addEventListener('load',measure);document.fonts?.ready.then(measure);measure();
  }

  // Enlaces con ancla desde fuera (Instagram, TikTok, WhatsApp): algunos navegadores de apps abren la página arriba. Al terminar de cargar, se vuelve a llevar a la sección del enlace.
  (()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id||id==='privacidad')return;const go=()=>{const t=document.getElementById(id);if(t&&Math.abs(t.getBoundingClientRect().top)>120)t.scrollIntoView({block:'start'});};addEventListener('load',()=>{go();setTimeout(go,600);},{once:true});})();
})();
