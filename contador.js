// Contador de visitas (GoatCounter, sin cookies). Panel: https://mmercedesenglish.goatcounter.com
// Cada página que se quiera contar lleva una sola línea: <script src="contador.js" defer></script> con la ruta relativa que corresponda.
// En localhost no cuenta. Para no contar tus propias visitas, abre una vez https://mmercedesenglish.com/#toggle-goatcounter en cada dispositivo.
(() => {
  'use strict';
  const base=new URL('.',document.currentScript.src);
  // Solo la ruta: sin los parámetros que agregan Instagram o Facebook, que separarían una misma página en muchas.
  window.goatcounter={path:()=>location.pathname.replace(/index\.html$/,'')};
  const count=(path,title)=>{try{window.goatcounter.count?.({path,title,event:true});}catch{/* El contador nunca debe afectar la página. */}};

  const redes={'instagram.com':'Instagram','tiktok.com':'TikTok','facebook.com':'Facebook','threads.com':'Threads'};
  const planes=[['individuales','individuales'],['grupo','grupales'],['necesitas','tematico']];
  function eventFor(link){
    const url=new URL(link.href,location.href),host=url.hostname.replace(/^www\./,'');
    if(link.id==='whatsappMessage')return['whatsapp-asistente','WhatsApp: consulta preparada con el asistente'];
    if(host==='wa.me'){
      const place=link.closest('section[id]')?.id||(link.closest('header')?'menu':link.closest('footer')?'pie':'pagina');
      const plan=link.closest('#programa')?planes.find(([word])=>link.textContent.includes(word))?.[1]||'evaluacion':'';
      const name=plan?`${place}-${plan}`:place;
      return[`whatsapp-${name}`,`WhatsApp: ${name}`];
    }
    if(host==='whatsapp.com'&&url.pathname.startsWith('/channel/'))return['canal-whatsapp','Canal de WhatsApp'];
    if(redes[host])return[`red-${redes[host].toLowerCase()}`,`Red: ${redes[host]}`];
    if(url.pathname.endsWith('/tabla-tiempos.png'))return['recurso-tabla-tiempos','Recurso: tabla de tiempos verbales'];
    if(url.pathname.endsWith('/flashcards_gramatica_ingles_v3.html'))return['recurso-tarjetas','Recurso: tarjetas de gramática'];
    return null;
  }
  const onClick=e=>{
    if(e.type==='auxclick'&&e.button!==1)return;
    const link=e.target.closest?.('a[href]'),event=link&&eventFor(link);
    if(event)count(...event);
  };
  document.addEventListener('click',onClick);
  document.addEventListener('auxclick',onClick);
  // Solo se cuenta el envío. El correo nunca se lee ni se manda al contador.
  document.addEventListener('submit',e=>{if(e.target.id==='newsletterForm')count('formulario-guia','Formulario: guía Primeros Pasos');});

  const script=document.createElement('script');
  script.async=true;
  script.dataset.goatcounter='https://mmercedesenglish.goatcounter.com/count';
  script.src=new URL('assets/goatcounter-count.js',base).href;
  document.head.appendChild(script);
})();
