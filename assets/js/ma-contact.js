(()=>{
 const endpoint='https://script.google.com/macros/s/AKfycbwldKd8f9KMc_VORTnu-4xpL3XUSjtpdgQNEDjqUjZJDuZz_tvAwwLwJsEqCz5U9BiR/exec';
 const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 class MAContact extends HTMLElement {
  constructor(){
   super();
   const root=this.attachShadow({mode:'open'});
   root.innerHTML=`<style>
*{box-sizing:border-box}body{margin:0;background:#e3eeeb;color:#183b3c;font:14px system-ui,sans-serif}main{display:flex;justify-content:center;gap:26px;flex-wrap:wrap;padding:32px 8px 24px}article{width:min(419px,100%)}h3{font-weight:600;font-size:16px;margin:0 4px 17px}h3 b{font-size:12px;margin-right:10px;color:#087b73;letter-spacing:1px}section{position:relative;background:white;border-radius:18px;box-shadow:0 12px 23px #123e4012;height:419px;overflow:hidden}header{position:relative;padding:24px 25px;height:104px;color:white;background:#124e50}small{font-size:10px;letter-spacing:1.6px;color:#b8e5db;font-weight:650}h2{font-size:26px;font-weight:600;letter-spacing:-.9px;margin:4px 0}.ecg{position:absolute;right:42px;top:32px;width:123px;color:#88d9c6}.x{position:absolute;top:9px;right:12px;width:28px;height:28px;font:22px Arial;color:white;background:none;border:0;cursor:pointer}.social{height:80px;display:flex;align-items:center;justify-content:space-between;margin:0 25px}a{display:flex;align-items:center;gap:6px;color:inherit;font-size:12px;font-weight:550;text-decoration:none}i{width:30px;height:30px;background:#0a66c2;border-radius:100%;display:grid;place-items:center;color:white}a:nth-child(2) i{background:#df416a}a:last-child i{background:#1877f2}svg{width:18px}form{padding:0 25px;display:grid;gap:12px}.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}input,textarea,.send{border-radius:8px;border:1px solid #ccddda;min-width:0;width:100%;height:44px;padding:12px 13px;color:#163e40;background:#fcfefd;font:14px system-ui}textarea{height:96px;resize:none}::placeholder{color:#627b79}input:focus,textarea:focus{outline:2px solid #68beae}.send{background:#087b73;color:white;border:0;display:flex;align-items:center;justify-content:center;gap:10px;font-weight:600;cursor:pointer}.send:hover{background:#124e50}
.b header{text-align:center;background:white;color:#124e50;height:99px;padding-top:19px}.b small{color:#087b73}.b .ecg{width:78px;top:69px;right:calc(50% - 39px);color:#087b73}.b .x{color:#124e50}.b .social{height:72px;border-top:1px solid #e0ebe9;margin-top:17px}.b input,.b textarea{background:#edf7f4;border-color:transparent}.b .send{border-radius:25px;background:#124e50}.b a i{background:transparent;color:#087b73;width:19px}
.c header{background:#e5f6f1;color:#124e50;height:91px;padding-top:18px}.c small,.c .ecg,.c .x{color:#087b73}.c .ecg{top:26px}.c .social{height:76px;margin:0 25px;gap:9px}.c a{flex:1;justify-content:center;border:1px solid #d6e5e2;border-radius:8px;height:37px}.c a i{background:none;color:#124e50;width:18px}.c input,.c textarea{background:white;border-width:0 0 1px;border-radius:0;padding-left:0}.c form{gap:18px}.c .send{background:#124e50}.c textarea{height:99px}
footer{text-align:center;padding:0 8px 24px;color:#436964;font-size:13px}.run svg{animation:fly 1.9s ease-in-out forwards}@keyframes fly{45%{transform:translate(16px,-5px) rotate(-10deg)}100%{transform:translate(165px,-38px) rotate(-20deg);opacity:0}}.send{overflow:hidden}.done svg{display:none}.fade span{opacity:0;transition:opacity 1s}h3{cursor:pointer}section[hidden]{display:none}
@media(max-width:410px){.social,.c .social{margin-inline:14px}a{font-size:11px;gap:3px}i{width:22px;height:22px}svg{width:15px}form{padding-inline:15px}.ecg{width:70px;top:48px;right:17px}.c .ecg{top:44px}.c .social{gap:4px}small{letter-spacing:1px}}

header[aria-hidden]{display:flex;align-items:center;justify-content:center;gap:8px;padding:0 25px;overflow:hidden}
.med{display:grid;place-items:center;flex:none;width:40px;height:40px}
.med svg{width:100%;height:100%;overflow:visible}
.wave{height:44px;width:100%;min-width:0;flex:1;color:#65e3ce}
.flow{stroke-dasharray:34 100;stroke-dashoffset:34;animation:trace 1.8s linear infinite}
.w2 .flow{animation-delay:-.90s}
.heart svg{animation:beat .9s ease-in-out infinite;transform-origin:center}
@keyframes trace{to{stroke-dashoffset:-100}}
@keyframes beat{0%,42%,100%{transform:scale(1)}12%{transform:scale(1.13)}25%{transform:scale(.98)}32%{transform:scale(1.055)}}
.a .heart{color:#91f4dc;width:45px;height:45px}
.a .plus{width:32px;height:32px}
.a header{background:linear-gradient(105deg,#103f43,#125958)}
.b header{gap:10px;padding:0 14px}
.b .wave{height:32px;color:#0b9283}
.b .med{width:44px;height:44px;padding:8px;background:#e9f7f4;color:#087b73;border-radius:50%}
.b .heart{background:#087b73;color:white;width:57px;height:57px;padding:11px}
.b .steth{padding:6px}
.c header{gap:15px;padding:0 35px 0 21px;background-color:#e1f5ef;background-image:linear-gradient(#087b730b 1px,transparent 1px),linear-gradient(90deg,#087b730b 1px,transparent 1px);background-size:13px 13px}
.symbols,.monitor{display:flex;align-items:center}
.symbols{gap:7px}.monitor{flex:1;min-width:0}
.c .med{width:39px;height:39px;background:white;color:#125355;padding:6px;border-radius:11px;box-shadow:0 2px 5px #124e5010}
.c .heart{color:#07877e}.c .wave{color:#087b73;height:46px}
.c .plus{padding:9px}
@media(max-width:390px){header[aria-hidden]{gap:5px;padding:0 14px}.med{width:33px;height:33px}.c header{padding-right:28px;gap:9px}.c .med{width:33px;height:33px}.symbols{gap:4px}.wave{height:33px}}
@media(prefers-reduced-motion:reduce){.heart svg,.flow,.run svg{animation:none}.flow{stroke-dasharray:none}}

main{padding:0}body{min-height:100dvh;display:grid;place-content:center;gap:16px;background:#d9e9e6}article{width:min(419px,96vw)}section{box-shadow:0 14px 40px #123e401d}
.stage{position:absolute;inset:0 30px 0 170px;display:grid;place-items:center;pointer-events:none}
.mail{position:absolute;width:62px;left:0;top:calc(50% - 20px);opacity:0}.mail svg{width:100%;display:block}
.ok{display:flex;flex-direction:column;align-items:center;gap:5px;color:#086551;text-align:center;font:13px/1.25 system-ui;opacity:0}.ok svg{width:29px}.ok strong{font-weight:600}
footer{padding:0;font-size:12px}#replay{background:none;border:0;font:600 13px system-ui;color:#086057;cursor:pointer;padding:7px 0}
.send:disabled{background:#087b73;cursor:default}.send span{opacity:1}.send.complete svg{display:none}
@media(max-width:390px){.stage{left:131px;right:25px}.ok{font-size:12px}.mail{width:46px}}

:host{display:block;color:#183b3c;font:14px/normal system-ui,sans-serif;text-align:left;letter-spacing:normal}
article.c{width:100%;margin:0}
section{box-shadow:none}
.send{cursor:pointer}
input,textarea{user-select:text;-webkit-user-select:text}
output{position:absolute;bottom:3px;left:6px;right:6px;text-align:center;color:#98382f;font:12px/18px system-ui}
form{position:static}
.send:disabled{cursor:wait}
.monitor{transition:opacity .18s}
.busy .monitor,.saved .monitor{opacity:0}
.busy .heart svg,.saved .heart svg,.busy .flow,.saved .flow{animation-play-state:paused}
.busy .mail{animation:ma-post 2.2s ease-in-out infinite}
@keyframes ma-post{0%{left:0;opacity:0;transform:translateY(5px) rotate(-8deg)}15%,85%{opacity:1}50%{transform:translateY(-7px) rotate(-5deg)}100%{left:calc(100% - 62px);opacity:0;transform:translateY(0) rotate(5deg)}}
.saved .ok{opacity:1}
.saved.fade .ok{transition:opacity 1s;opacity:0}
.saved.fade .monitor{transition:opacity .55s .45s;opacity:1}
@media(max-width:390px){output{font-size:11px}.c .social{margin-inline:10px}.c form{padding-inline:14px}}
@media(prefers-reduced-motion:reduce){.busy .mail{animation:none;opacity:1;left:30%}}
</style><article class="c"><section><header aria-hidden="true"><div class="symbols"><span class="med steth"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.65" stroke-linejoin="round" stroke-linecap="round"><path d="M12 6H9C6 6 5 8 5.6 12L7 19a10 10 0 0 0 20 0l1.4-7Q29 6 25 6h-3M12 4v4m10-4v4M17 29v2.5a10.5 10.5 0 0 0 21 0v-6"/><circle cx="38" cy="20" r="5.5"/><circle cx="38" cy="20" r="1.5" fill="currentColor" stroke="none"/></svg></span><span class="med plus"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.65" stroke-linejoin="round" stroke-linecap="round"><path d="M18 6h12v12h12v12H30v12H18V30H6V18h12Z"/></svg></span><span class="med heart"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.65" stroke-linejoin="round" stroke-linecap="round"><path d="M24 41 7.7 25C-3 14 11 0 21 9l3 3 3-3c10-9 24 5 13.3 16Z"/><path d="M11 23h7l3-6 5 13 3-7h7"/></svg></span></div><div class="monitor"><svg class="wave w1" viewBox="0 0 110 50" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path opacity=".32" d="M0 25H18q5-9 10 0h11l4 5 6-25 7 40 6-20h10q8-14 16 0H110"/><path class="flow" pathLength="100" d="M0 25H18q5-9 10 0h11l4 5 6-25 7 40 6-20h10q8-14 16 0H110"/></svg><svg class="wave w2" viewBox="0 0 110 50" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path opacity=".32" d="M0 25H18q5-9 10 0h11l4 5 6-25 7 40 6-20h10q8-14 16 0H110"/><path class="flow" pathLength="100" d="M0 25H18q5-9 10 0h11l4 5 6-25 7 40 6-20h10q8-14 16 0H110"/></svg></div><div class="stage"><div class="mail"><svg viewBox="0 0 74 48" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M2 22h13M8 29h7M8 15h10" stroke="#239c8c" stroke-width="2"/><rect x="22" y="7" width="46" height="34" rx="5" fill="#fff" stroke="#08635d" stroke-width="2"/><path d="M23 38l18-15h8l18 15" fill="#c3ebe1" stroke="#08635d" stroke-width="1.6"/><path d="M23 10l19 15q3 2 6 0l19-15" fill="#fafffc" stroke="#08635d" stroke-width="2"/></svg></div><div class="ok"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#087b63"/><path d="m9 16 5 5 9-10" stroke="white" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><strong>Message sent successfully.</strong></div></div></header><div class="social"><a href="https://www.linkedin.com/in/melisaaktan/" target="_blank" rel="noopener noreferrer"><i><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="5" r="2"/><path d="M3 9h4v12H3zm6 0h4v1.7C16 7 21 8 21 14v7h-4v-6.5c0-3.4-4-3.1-4 .2V21H9Z"/></svg></i>LinkedIn</a><a href="https://www.instagram.com/aktanmelisa" target="_blank" rel="noopener noreferrer"><i><svg viewBox="0 0 24 24" fill="currentColor"><g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.4" cy="6.8" r="1.2"/></svg></i>Instagram</a><a href="https://www.facebook.com/melisa.aktan.7505" target="_blank" rel="noopener noreferrer"><i><svg viewBox="0 0 24 24" fill="currentColor"><path d="M14.5 23V14H18l.6-4h-4.1V7.6c0-1.4.5-2 2.2-2H19V2.2c-1-.2-2.4-.3-3.6-.3C12 1.9 10 4 10 7.5V10H7v4h3v9z"/></svg></i>Facebook</a></div><form method="post"><input type="text" name="_honey" hidden autocomplete="off" tabindex="-1"><div class="row"><input name="name" maxlength="120" autocomplete="name" placeholder="Name" aria-label="Name" required><input name="email" maxlength="254" autocomplete="email" type="email" placeholder="Email" aria-label="Email" required></div><textarea name="message" maxlength="5000" placeholder="Message" aria-label="Message" required></textarea><button class="send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg><span>Send</span></button><output role="status"></output></form></section></article>`;
   const get=q=>root.querySelector(q);
   const form=get('form'),section=get('section'),btn=get('.send'),label=get('.send span'),out=get('output');
   let pending;
   form.oninput=()=>{out.textContent=''};
   form.onsubmit=async e=>{
    e.preventDefault();
    if(btn.disabled)return;
    const body=new URLSearchParams(new FormData(form));
    if(body.get('_honey'))return;
    for(const k of ['name','email','message']){
     const val=body.get(k).trim();
     if(!val || (k==='email'&&!/^[^@\s<>;,]+@[^@\s<>;,]+\.[^@\s<>;,]+$/.test(val))){
      form.elements.namedItem(k).focus();out.textContent='Please check your '+k+'.';return;
     }
     body.set(k,val);
    }
    const key=body.toString();
    if(pending?.key!==key){
     const id='xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{
      const v=crypto.getRandomValues(new Uint8Array(1))[0];
      return (c==='x'?v&15:(v&3)|8).toString(16);
     });
     pending={key,id};
    }
    body.set('id',pending.id);
    btn.disabled=true;label.textContent='Sending…';out.textContent='';
    section.className='busy';
    const fields=root.querySelectorAll('input,textarea');
    fields.forEach(f=>f.readOnly=true);
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);
    try{
     const [r]=await Promise.all([fetch(endpoint,{method:'POST',body,credentials:'omit',signal:controller.signal}),delay(2200)]);
     if(!r.ok)throw Error();
     const data=await r.json();
     if(data.ok!==true||data.code!=='saved'||data.id!==pending.id)throw Error();
     pending=null;form.reset();
     section.className='saved';btn.classList.add('complete');label.textContent='✓ Sent';
     btn.setAttribute('aria-label','Message sent successfully.');
     await delay(5000);section.classList.add('fade');await delay(1000);
    }catch(err){out.textContent='Submission not confirmed. Please try again.'}
    finally{
     clearTimeout(timer);section.className='';btn.classList.remove('complete');
     btn.disabled=false;btn.removeAttribute('aria-label');label.textContent='Send';fields.forEach(f=>f.readOnly=false);
    }
   };
  }
 }
 customElements.define('ma-contact',MAContact);
})();
