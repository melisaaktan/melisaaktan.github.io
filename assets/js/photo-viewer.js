(() => {
  const photoCaptions = {"japan-06.jpg": "A welcome display celebrating Japanese culture in **Tokyo, Japan**.", "japan-07.jpg": "A visit to **Nintendo TOKYO** during the stay in Japan.", "japan-01.jpg": "At **Tokyo International Airport**, during the January 2025 visit to Japan.", "japan-02.jpg": "A visit to the **Hachikō Memorial Statue** in Shibuya, Tokyo.", "japan-03.jpg": "A cultural and leisure visit to **Tokyo Disneyland**.", "japan-04.jpg": "A visit to a themed exhibition in Japan, featuring a chessboard display.", "japan-05.jpg": "Another view of the entrance to **Tokyo Disneyland**.", "japan-01.mp4": "A short video from the January 2025 visit to Japan.", "gallery-02.jpg": "University admission ceremony at the **Taras Shevchenko National University of Kyiv**, Faculty of Philosophy, marking the beginning of studies in **Political Science**.\n\n**Anatolii Konversky**, Professor, Dean of the Faculty of Philosophy.", "gallery-03.jpg": "A commemorative photograph from the **Political Science** university admission ceremony at **Taras Shevchenko National University of Kyiv**.\n\n**Larysa Komakha**, Professor, Doctor of Philosophical Sciences.", "gallery-04.jpg": "A portrait beside a commemorative relief at the historic **Red Building** of **Taras Shevchenko National University of Kyiv**.", "gallery-05.jpg": "A view of the historic **Red Building**, an architectural landmark of **Taras Shevchenko National University of Kyiv**.", "gallery-06.jpg": "A portrait in front of the **Red Building** during the period of studies in **Political Science**.", "gallery-07.jpg": "The main building of **Bogomolets National Medical University** in Kyiv, with medical students gathered outside.", "gallery-08.jpg": "Medical students gathered in the auditorium at **Bogomolets National Medical University**.", "gallery-09.jpg": "A view of the university auditorium filled with medical students at **Bogomolets National Medical University**.", "gallery-10.jpg": "A wide view of the academic gathering at **Bogomolets National Medical University**.", "gallery-11.jpg": "An additional view of the medical student gathering in the auditorium at **Bogomolets National Medical University**.", "gallery-12.jpg": "A large academic gathering of medical students in the assembly hall of **Bogomolets National Medical University**, Kyiv, Ukraine.", "gallery-13.jpg": "It was a privilege to attend the **World Health Summit** at the **InterContinental Berlin**, one of the world’s leading platforms for global health dialogue.", "gallery-14.jpg": "It was a privilege to attend the **World Health Summit** at the **InterContinental Berlin**, one of the world’s leading platforms for global health dialogue. I had the honor of meeting **Prof. Dr. Axel Radlach Pries**, President of the World Health Summit, as well as **Prof. Dr. Kemalettin Aydın**, Rector of the **University of Health Sciences Türkiye**, and **Prof. Dr. Mustafa Gerek**. Our discussions on **international cooperation in healthcare, medical education and research** were truly inspiring.", "gallery-15.jpg": "Photographs from the **Diagnostic & Interventional Radiology** clerkship at **University Clinical Center Sarajevo (KCUS)** through the IFMSA Professional Exchange Programme. Clinical observation included diagnostic imaging and multidisciplinary collaboration.", "gallery-16.jpg": "Further photographs from the **Radiology** placement at **University Clinical Center Sarajevo (KCUS)**, documenting the clinical environment and observation of diagnostic and interventional procedures.", "gallery-17.jpg": "Clinical training in **Paediatrics** at **LUHS Kauno Klinikos**, Kaunas, Lithuania, providing exposure to pediatric medicine and patient-centered care.", "gallery-18.jpg": "Research Exchange at the **University of Crete**, Department of Molecular Pharmacology, studying **CRF and GnRH receptors** under the supervision of **Professor Georgios Liapakis**.", "gallery-19.jpg": "Participation in **Carpathian Camp**, organized in the context of **FASMR Romania / IFMSA**, with international networking and professional development.", "gallery-20.jpg": "Participation in the **European Regional Meeting** in Vilnius, Lithuania, focused on healthcare policy, leadership and intercultural collaboration.", "gallery-21.jpg": "Completion of studies in **Politics, Media and Campaigning** at the **European Summer School** in Prague, Czech Republic."};
  const images = [...document.querySelectorAll('main img[data-photo]')];
  if (!images.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'photo-viewer';
  dialog.setAttribute('aria-label','Photo viewer');
  dialog.innerHTML = '<div class="viewer-toolbar"><button type="button" data-prev aria-label="Previous photo">←</button><span data-count aria-live="polite"></span><button type="button" data-next aria-label="Next photo">→</button><button type="button" data-close aria-label="Close photo viewer">×</button></div><div class="viewer-content"><div class="viewer-image"><div class="photo-layer" hidden><img alt=""></div><div class="photo-layer" hidden><img alt=""></div><video controls playsinline preload="metadata" hidden></video></div><aside class="viewer-details"><span data-location></span><h2 data-caption></h2><p data-description></p></aside></div>';
  document.body.append(dialog);
  let selected=0, group=[], opener, active=-1, busy=false, generation=0, animation=null;
  const layers=[...dialog.querySelectorAll('.photo-layer')];
  const video=dialog.querySelector('video');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function renderDetails(panel,source) {
    const card=source.card;
    panel.querySelector('[data-caption]').textContent=card?.querySelector('h3')?.textContent||source.alt;
    panel.querySelector('[data-location]').textContent=card?.querySelector('.eyebrow')?.textContent||'';
    const description=panel.querySelector('[data-description]');
    const filename=new URL(source.url,document.baseURI).pathname.split('/').pop();
    const caption=photoCaptions[filename]||'';
    description.replaceChildren();
    caption.split(/(\*\*[^*]+\*\*)/g).forEach(part=>{
      if(part.startsWith('**')&&part.endsWith('**')){const strong=document.createElement('strong');strong.textContent=part.slice(2,-2);description.append(strong);}
      else description.append(document.createTextNode(part));
    });
  }
  const details=dialog.querySelector('.viewer-details');
  const content=dialog.querySelector('.viewer-content');
  const allSources=images.flatMap(image=>{
    const card=image.closest('article');
    return JSON.parse(card.dataset.topicPhotos).map(url=>({url,alt:image.alt,card}));
  });
  function fitDetails(){
    if(!dialog.open)return;
    const width=content.clientWidth;
    if(!width)return;
    const probe=details.cloneNode(true);
    probe.classList.add('viewer-measure');
    probe.setAttribute('aria-hidden','true');
    probe.style.width=width+'px';
    content.append(probe);
    let largest=0;
    try{
      for(const source of allSources){
        renderDetails(probe,source);
        largest=Math.max(largest,probe.getBoundingClientRect().height);
      }
    }finally{probe.remove();}
    const available=content.clientHeight;
    const gap=parseFloat(getComputedStyle(content).rowGap)||0;
    const minImage=Math.min(100,Math.max(44,available*.23));
    const cap=Math.max(0,available-gap-minImage);
    const needed=Math.max(80,Math.ceil(largest)+3);
    content.style.setProperty('--viewer-text-height',Math.min(needed,cap)+'px');
    details.classList.toggle('viewer-needs-scroll',needed>cap);
  }
  let fitFrame=0;
  function scheduleFit(){if(!dialog.open||fitFrame)return;fitFrame=requestAnimationFrame(()=>{fitFrame=0;fitDetails();});}
  window.addEventListener('resize',scheduleFit,{passive:true});
  if(document.fonts)document.fonts.ready.then(scheduleFit);
  function update(source,index) {
    selected=index;
    renderDetails(details,source);
    dialog.querySelector('.viewer-details').scrollTop=0;
    dialog.querySelector('[data-count]').textContent=(index+1)+' / '+group.length;
    for(const b of dialog.querySelectorAll('[data-prev],[data-next]'))b.disabled=group.length<2;
    for(const delta of [-1,1]){const adjacent=group[(index+delta+group.length)%group.length];if(adjacent&&!/\.mp4$/i.test(adjacent.url)){const preload=new Image();preload.src=adjacent.url;}}
  }
  function resetVideo(){video.pause();video.removeAttribute('src');video.load();video.hidden=true;}
  async function show(index){
    if(busy||!group.length)return;
    busy=true;
    const token=++generation;
    index=(index+group.length)%group.length;
    const source=group[index];
    try{
      if(/\.mp4$/i.test(source.url)){
        resetVideo();video.src=source.url;video.hidden=false;
        layers.forEach(layer=>layer.hidden=true);active=-1;
        update(source,index);return;
      }
      const next=active===0?1:0, incoming=layers[next], img=incoming.querySelector('img');
      img.src=source.url;img.alt=source.alt;
      try {await img.decode();} catch {
        if(!img.complete||!img.naturalWidth) throw new Error('Photo unavailable');
      }
      if(token!==generation||!dialog.open)return;
      incoming.style.setProperty('--photo-backdrop','url('+JSON.stringify(new URL(source.url,document.baseURI).href)+')');
      incoming.style.zIndex='2';incoming.hidden=false;
      const previous=active>=0?layers[active]:null;
      if(previous)previous.style.zIndex='1';
      resetVideo();update(source,index);
      if(previous&&!reduced.matches&&typeof incoming.animate==='function'){
        animation=incoming.animate([{opacity:0},{opacity:1}],{duration:800,easing:'ease-in-out',fill:'both'});
        try{await animation.finished;}catch{}
        if(token!==generation||!dialog.open)return;
        animation.cancel();animation=null;
      }
      if(previous)previous.hidden=true;
      incoming.style.zIndex='1';active=next;
    }catch(error){
      if(token===generation&&dialog.open&&active<0){dialog.querySelector('[data-description]').textContent='Photo unavailable.';}
    }finally{if(token===generation)busy=false;}
  }
  images.forEach(image=>{
    const button=image.closest('button[data-open-photo]'),card=image.closest('article');
    const open=trigger=>{
      opener=trigger;group=JSON.parse(card.dataset.topicPhotos).map(url=>({url,alt:image.alt,card}));
      selected=0;active=-1;busy=false;layers.forEach(layer=>layer.hidden=true);
      dialog.showModal();fitDetails();show(0);
    };
    button.addEventListener('click',()=>open(button));
    const arrow=card.querySelector('.highlight-link');
    if(arrow){arrow.setAttribute('aria-label','Open gallery: '+image.alt);arrow.addEventListener('click',()=>open(arrow));}
  });
  dialog.querySelector('[data-prev]').onclick=()=>show(selected-1);
  dialog.querySelector('[data-next]').onclick=()=>show(selected+1);
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('keydown',e=>{
    if(e.target!==video&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();show(selected+(e.key==='ArrowLeft'?-1:1));}
  });
  dialog.addEventListener('close',()=>{
    generation++;busy=false;if(animation){animation.cancel();animation=null;}
    layers.forEach(layer=>{layer.hidden=true;layer.querySelector('img').removeAttribute('src');});
    active=-1;resetVideo();opener?.focus();
  });
})();
