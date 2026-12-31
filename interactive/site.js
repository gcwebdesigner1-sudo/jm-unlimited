/* J&M Un Limited, demo 2 */
(() => {
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<=800;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(p,a,b)=>cl((p-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const root=document.documentElement;
/* header + menu */
const burger=$('.burger'),menu=$('#menu');
burger.onclick=()=>{const o=menu.hidden;menu.hidden=!o;burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o&&!calm)menu.animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})};
const shut=()=>{if(!menu.hidden)burger.click()};addEventListener('keydown',e=>{if(e.key==='Escape')shut()});$$('a',menu).forEach(a=>a.addEventListener('click',shut));
const dd=$('.drop button');if(dd)dd.onclick=()=>dd.setAttribute('aria-expanded',dd.getAttribute('aria-expanded')!=='true');
/* scroll scenes: every value comes from the scroll position, so they run backwards too */
const build=$('#build'),stage=$('.stage'),strip=$('.strip'),track=$('.strip__t');
let W=0,H=0,cur=-1,tx=0,raf=0,bTop=0,bLen=1,sTop=0,sLen=0;
$$('.draw path').forEach((p,i)=>p.style.setProperty('--i',i));
const L=stage?[0,1,2,3].map(i=>$('.lay--'+i)):[],F=stage?$$('.fit',stage):[],T=stage?$$('.ticks li'):[],ln=stage?$$('.line'):[];
function size(){
  if(innerWidth===W&&Math.abs(innerHeight-H)<140)return; /* a phone toolbar sliding away is not a resize */
  W=innerWidth;H=innerHeight;
  if(strip&&!calm){if(small()){strip.style.height='';track.style.transform=''}else{sLen=Math.max(0,track.scrollWidth-W);strip.style.height=sLen+H+'px'}}
  const y=scrollY;if(build){bTop=build.getBoundingClientRect().top+y;bLen=build.offsetHeight-stage.offsetHeight}
  if(strip)sTop=strip.getBoundingClientRect().top+y-$('.top').offsetHeight;
  cur=-1;kick();
}
const wipe=(k,o=0)=>{const x=mix(-14,114,k)+o;return[x+8,x-8]};
function scene(p){
  const a=ease(seg(p,.05,.3)),b=ease(seg(p,.38,.63)),z=seg(p,.68,.92),s=small();
  [[1,a],[2,b]].forEach(([i,k])=>{const[t,u]=wipe(k);L[i].style.clipPath=k>=1?'none':`polygon(0 0,${t}% 0,${u}% 100%,0 100%)`;
    const w=s?.9:.36;ln[i-1].style.clipPath=k<=0||k>=1?'polygon(0 0,0 0,0 0)':`polygon(${t-w}% 0,${t+w}% 0,${u+w}% 100%,${u-w}% 100%)`});
  stage.style.setProperty('--w0',mix(76,s?104:124,seg(p,0,.2))+'%');stage.style.setProperty('--w1',mix(62,s?90:118,seg(p,.08,.42))+'%');stage.style.setProperty('--w2',mix(62,s?80:104,seg(p,.4,.7))+'%');
  /* through the garage door */
  const fw=s?.6*stage.offsetHeight*1600/740:Math.max(W,stage.offsetHeight*2.162),fh=fw*740/1600,top=s?62:(stage.offsetHeight-fh)/2,left=s?-.11*fw:(W-fw)/2;
  const ox=left+fw*.2412,oy=top+fh*.518,ow=fw*.11,oh=fh*.38,sh=stage.offsetHeight;
  const full=Math.max(W/ow,sh/oh)*1.06,k=ease(z),sc=Math.pow(full,k)*mix(1.05,1,seg(p,0,.68)),cx=mix(ox,W/2,k),cy=mix(oy,sh/2,k);
  F.forEach(f=>{f.style.transformOrigin='0 0';f.style.left='0';f.style.top='0';f.style.transform=`translate(${cx-fw*.2412*sc}px,${cy-fh*.518*sc}px) scale(${sc})`});
  const c3=L[3];if(z>0){const l=cx-ow*sc/2,t=cy-oh*sc/2;c3.style.visibility='visible';c3.style.opacity=seg(z,.02,.34);c3.style.clipPath=z>=1?'none':`inset(${Math.max(0,t)}px ${Math.max(0,W-l-ow*sc)}px ${Math.max(0,sh-t-oh*sc)}px ${Math.max(0,l)}px)`;c3.style.setProperty('--z3',mix(1.35,1,k))}else c3.style.visibility='hidden';
  c3.style.setProperty('--in',seg(p,.86,.95));$('.cap',L[2]).style.opacity=1-seg(z,0,.2);L[2].style.setProperty('--sh',1-seg(z,0,.3));
  const n=p<.18?0:p<.5?1:p<.8?2:3;T.forEach((t,i)=>t.classList.toggle('on',i===n));stage.classList.toggle('s0',s?a<.9:a<.98);c3.inert=p<.86;
}
function tick(){
  raf=0;const y=scrollY;root.classList.toggle('down',y>H*.5);
  if(calm)return;
  const want=y;if(cur<0)cur=want;cur+=(want-cur)*.16;if(Math.abs(want-cur)<.4)cur=want;
  if(build&&cur<bTop+bLen+H)scene(cl((cur-bTop)/bLen));
  if(strip&&!small()&&sLen){const k=cl((cur-sTop)/sLen);track.style.transform=`translate3d(${-k*sLen}px,0,0)`}
  if(cur!==want)kick();
}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',size);addEventListener('load',()=>{W=0;size()});size();
/* picker */
const pk=$$('.pick li>a'),fg=$$('.pick__p figure');
const choose=i=>{if(pk[i].classList.contains('on'))return;fg.forEach(f=>{f.classList.toggle('was',f.classList.contains('on'));f.classList.remove('on')});pk.forEach((a,j)=>{a.classList.toggle('on',i===j);if(small())a.setAttribute('aria-expanded',i===j)});void fg[i].offsetWidth;fg[i].classList.remove('was');fg[i].classList.add('on')};
pk.forEach((a,i)=>{a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!small())choose(i)});a.addEventListener('focus',()=>{if(!small())choose(i)});
  a.addEventListener('click',e=>{if(small()){e.preventDefault();if(a.classList.contains('on')){a.classList.remove('on');a.setAttribute('aria-expanded',false)}else{choose(i);setTimeout(()=>{const t=a.getBoundingClientRect().top;scrollBy({top:t-90,behavior:calm?'auto':'smooth'})},calm?0:480)}}else{fg.forEach(f=>f.style.viewTransitionName='');fg[i].style.viewTransitionName='hero'}})});
/* before and after */
$$('.ba__f').forEach(f=>{const r=$('input',f);let c=+r.value,t=c,id=0;const go=()=>{c+=(t-c)*(calm?1:.2);if(Math.abs(t-c)<.05)c=t;f.style.setProperty('--p',c+'%');id=c===t?0:requestAnimationFrame(go)};r.oninput=()=>{t=+r.value;if(!id)id=requestAnimationFrame(go)}});
/* review cards */
const dk=$('.deck');if(dk){let cs=$$('.card',dk),n=0;const say=$('.revs__b b'),N=cs.length;
  const lay=()=>cs.forEach((c,i)=>{const d=(i-n+N)%N;c.style.zIndex=N-d;c.style.opacity=d<4?1:0;c.style.transform=`translate(${d*9}px,${d*12}px) rotate(${d?(d%2?1.6:-1.2)*Math.min(d,3):0}deg)`;c.inert=d>0});
  const next=dir=>{const c=cs[n];n=(n+1)%N;say.textContent=n+1;if(calm)return lay();c.style.transform=`translate(${dir*130}%,-4%) rotate(${dir*16}deg)`;c.style.opacity=0;setTimeout(()=>{c.style.transition='none';lay();void c.offsetWidth;c.style.transition=''},330);cs.forEach((o,i)=>{if(o!==c){const d=(i-n+N)%N;o.style.zIndex=N-d;o.style.transform=`translate(${d*9}px,${d*12}px) rotate(${d?(d%2?1.6:-1.2)*Math.min(d,3):0}deg)`;o.style.opacity=d<4?1:0;o.inert=d>0}});c.style.zIndex=N+1};
  $('[data-rn]').onclick=()=>next(1);$('[data-rp]').onclick=()=>{n=(n-1+N)%N;say.textContent=n+1;lay()};
  let sx=0,dx=0,vt=0,on=null;dk.addEventListener('pointerdown',e=>{on=cs[n];sx=e.clientX;dx=0;vt=e.timeStamp;on.classList.add('drag');dk.setPointerCapture(e.pointerId)});
  dk.addEventListener('pointermove',e=>{if(on){dx=e.clientX-sx;on.style.transform=`translate(${dx}px,${Math.abs(dx)*-.04}px) rotate(${dx*.035}deg)`}});
  const up=e=>{if(!on)return;const c=on;on=null;c.classList.remove('drag');const v=Math.abs(dx)/Math.max(1,e.timeStamp-vt);Math.abs(dx)>110||(v>.5&&Math.abs(dx)>30)?next(Math.sign(dx)):lay()};dk.addEventListener('pointerup',up);dk.addEventListener('pointercancel',up);lay()}
/* text message builder */
const pf=$('.plan form');if(pf){const b={w:$('[data-w]'),t:$('[data-t]'),s:$('[data-s]')},go=$('[data-sms]');
  const up=first=>{Object.entries(b).forEach(([k,el])=>{const v=$(`input[name=${k}]:checked`,pf).value;if(el.textContent!==v){el.textContent=v;if(!calm&&first!==true)el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})}});
    go.href='sms:+17192179149?&body='+encodeURIComponent($('.bub').textContent.replace(/\s+/g,' ').trim())};pf.addEventListener('change',up);up(true);pf.addEventListener('submit',e=>e.preventDefault());
  const ml=$('.mail'),MAIL='',nt=$('.mail__n');ml.addEventListener('submit',async e=>{e.preventDefault();let bad=null;$$('[required]',ml).forEach(i=>{const k=i.value.trim()&&(i.type!=='email'||/.+@.+\..+/.test(i.value));i.classList.toggle('bad',!k);i.setAttribute('aria-invalid',!k);if(!k&&!bad)bad=i});
    if(bad){nt.textContent='Please fill in the highlighted boxes.';bad.focus();return}const d=Object.fromEntries(new FormData(ml));if(d._honey)return;delete d._honey;d.message=$('.bub').textContent.replace(/\s+/g,' ').trim();const bt=$('button',ml);bt.disabled=true;nt.textContent='Sending...';
    try{if(MAIL){const r=await fetch(MAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,_subject:'New estimate request: '+d.name})});const j=await r.json();if(!r.ok||String(j.success)!=='true')throw 0;window.jmLead&&jmLead()}ml.reset();nt.textContent='This is a preview, so nothing was sent. On the live site it goes to jmunlimited2025@gmail.com.'}
    catch{nt.textContent='That did not go through. Please call 719-217-9149.';location.href='mailto:jmunlimited2025@gmail.com?subject='+encodeURIComponent('New estimate request: '+d.name)+'&body='+encodeURIComponent(d.message+'\n\n'+d.name+'\n'+d.phone+'\n'+d.email+'\n'+d.note)}bt.disabled=false})}
/* town photo that follows the mouse */
const pe=$('.peek');if(pe&&matchMedia('(hover:hover)').matches&&!calm){let x=0,y=0,tx=0,ty=0,id=0;const mv=()=>{x+=(tx-x)*.14;y+=(ty-y)*.14;pe.style.translate=`${x}px ${y}px`;id=Math.abs(tx-x)+Math.abs(ty-y)>.5?requestAnimationFrame(mv):0};
  $$('.towns li a').forEach(a=>{a.onpointerenter=e=>{pe.style.backgroundImage=`url(${a.dataset.img})`;if(!pe.classList.contains('on')){x=e.clientX+40;y=e.clientY-120}pe.classList.add('on')};a.onpointermove=e=>{tx=Math.min(innerWidth-320,e.clientX+40);ty=e.clientY-120;if(!id)id=requestAnimationFrame(mv)};a.onpointerleave=()=>pe.classList.remove('on')})}
/* photo viewer */
const lb=$('#lb'),sh=$$('[data-lb]');if(sh.length){let i=0,set=[];const im=$('img',lb),cp=$('p',lb),vt=f=>document.startViewTransition&&!calm?document.startViewTransition(f):f();
  const put=()=>{im.src=set[i].href;im.alt=cp.textContent=$('span',set[i]).textContent};
  sh.forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();set=sh.filter(x=>!x.hidden);i=set.indexOf(a);const t=$('img',a),old=a.style.viewTransitionName;a.style.viewTransitionName='';t.style.viewTransitionName='photo';put();im.decode().catch(()=>{}).then(()=>{const v=vt(()=>{t.style.viewTransitionName='';im.style.viewTransitionName='photo';lb.showModal()});const d=()=>{im.style.viewTransitionName='';a.style.viewTransitionName=old};v?v.finished.then(d):d()})}));
  const step=d=>{i=(i+d+set.length)%set.length;vt(put)};$('[data-n]',lb).onclick=()=>step(1);$('[data-p]',lb).onclick=()=>step(-1);$('[data-x]',lb).onclick=()=>lb.close();lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)})}
/* work filter */
const tb=$$('.tabs button');tb.forEach(b=>b.onclick=()=>{const f=()=>{tb.forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.wall .shot').forEach(s=>s.hidden=!!b.dataset.f&&s.dataset.k!==b.dataset.f)};document.startViewTransition&&!calm?document.startViewTransition(f):f()});
})();
