// Tool nyata ONYX MOTION, semua lokal di browser. Tool baru: tambahkan ke OM dengan id katalog.
(function(){
const $=i=>document.getElementById(i);
const area=(id,ph)=>`<textarea id="${id}" class="wb-area" placeholder="${ph}"></textarea>`;
const line=(id,ph,v='')=>`<input id="${id}" class="wb-area" style="min-height:0;margin-bottom:8px" placeholder="${ph}" value="${v}">`;
const file=id=>`<input id="${id}" type="file" accept="image/*" class="wb-area" style="min-height:0">`;
const btn=(id,t,c='primary')=>`<button type="button" class="btn-${c}" id="${id}">${t}</button>`;
const say=t=>{$('omOut').textContent=t};
function save(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}
function ui(t,html,buttons){$('modalContent').innerHTML=`<p class="wb-desc">${t.desc}</p><div class="wb-group">${html}<div class="wb-btns">${buttons}</div><div class="wb-res" id="omOut" role="status">Siap.</div></div>`}
const copy=()=>navigator.clipboard.writeText($('omOut').textContent).then(()=>say('Tersalin:\n'+$('omOut').textContent),()=>say('Gagal menyalin.'));
function show(c,name,type='image/png'){c.style.cssText='display:block;max-width:100%;max-height:40vh;margin:10px auto';const o=$('omOut');o.textContent='';o.append(c);const b=document.createElement('button');b.className='btn-primary';b.textContent='Unduh '+name;b.onclick=()=>c.toBlob(x=>save(x,name),type,.92);o.append(b)}
const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function wrap(g,text,x,y,max,lh){const out=[];for(const p of text.split('\n')){let l='';for(const ch of p.split(' ')){const n=l?l+' '+ch:ch;if(l&&g.measureText(n).width>max){out.push(l);l=ch}else l=n}out.push(l)}out.forEach((l,i)=>g.fillText(l,x,y+(i-(out.length-1)/2)*lh,max))}

// kartu teks: [lebar, tinggi, latar, warna teks, font, format]
function card(size,bg,fg,font,type,ext,frame){return t=>{
  ui(t,area('omText','Tulis teksnya')+line('omBy','Nama (opsional)'),btn('omRun','Buat gambar'));
  $('omRun').onclick=()=>{const s=$('omText').value.trim();if(!s)return say('Teks masih kosong.');if(s.length>400)return say('Maksimal 400 karakter.');
    const [w,h]=size,c=canvas(w,h),g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,w,h);if(frame)frame(g,w,h);
    g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';wrap(g,s,w/2,h/2,w*.82,parseInt(font.match(/(\d+)px/)[1])*1.35);
    const by=$('omBy').value.trim();if(by){g.font=font.replace(/\d+px/,'34px');g.fillText('— '+by,w/2,h*.88,w*.8)}
    show(c,t.name.toLowerCase().replace(/\W+/g,'-')+'.'+ext,type)}}}

const MORSE=Object.fromEntries('A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--.. 0----- 1.---- 2..--- 3...-- 4....- 5..... 6-.... 7--... 8---.. 9----.'.split(' ').map(x=>[x[0],x.slice(1)]));
const b64=u=>{let s='';u.forEach(b=>s+=String.fromCharCode(b));return btoa(s)};
async function key(pass,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:200000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}

function vector(tab){return t=>{
  $('modalContent').innerHTML=`<iframe title="${t.name}" src="auto-vector.html" style="width:100%;height:68vh;border:0;border-radius:12px"></iframe>`;
  const f=$('modalContent').firstChild;f.onload=()=>{const cs=getComputedStyle(document.body),r=f.contentDocument.documentElement;['bg','surface','surface-elevated','border','border-strong','accent','accent-dim','text','text-secondary'].forEach(k=>r.style.setProperty('--'+k,cs.getPropertyValue('--'+k)));if(tab===2)f.contentDocument.querySelector('[data-t="2"]').click()}}}

window.OM={
14:vector(1),
16:vector(2),
21:card([1600,1131],'#f7f3e8','#14213d','700 64px serif','image/png','png',(g,w,h)=>{g.strokeStyle='#a8842c';g.lineWidth=18;g.strokeRect(40,40,w-80,h-80);g.fillStyle='#14213d';g.font='700 76px serif';g.textAlign='center';g.fillText('SERTIFIKAT',w/2,220)}),
27:card([720,960],'#9bbc0f','#0f380f','700 52px monospace','image/png','png',(g,w)=>{g.fillStyle='#0f380f';g.font='700 40px monospace';g.fillText('1 pesan diterima',40,80);g.fillRect(40,110,w-80,6)}),
28:card([1200,800],'#0a64ad','#000','600 48px "Segoe UI",sans-serif','image/png','png',(g,w,h)=>{g.fillStyle='#f0f0f0';g.fillRect(70,90,w-140,h-180);g.fillStyle='#000080';g.fillRect(70,90,w-140,70);g.fillStyle='#fff';g.font='700 34px sans-serif';g.fillText('Quotes.exe',96,137)}),
29:card([1080,1920],'#050913','#fff','800 76px sans-serif','image/png','png'),
32:card([1080,1080],'#0e2954','#e8f4ff','700 60px serif','image/jpeg','jpg'),
30(t){ui(t,line('omW','Lebar','800')+line('omH','Tinggi','600')+line('omC','Warna','#38BDF8'),btn('omRun','Buat gambar'));
  $('omRun').onclick=()=>{const w=+$('omW').value,h=+$('omH').value,col=$('omC').value.trim();if(!(w>0&&h>0&&w<=4000&&h<=4000))return say('Ukuran 1 sampai 4000 px.');if(!CSS.supports('color',col))return say('Warna tidak dikenali.');
    const c=canvas(w,h),g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,c.width,c.height);g.fillStyle='#fff';g.font=`700 ${Math.max(10,Math.min(w,h)/8)}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(w+' × '+h,w/2,h/2);show(c,'placeholder.png')}},
34(t){ui(t,line('omL','Panjang 8-64','18'),btn('omRun','Buat password')+btn('omCopy','Salin','secondary'));$('omCopy').onclick=copy;
  $('omRun').onclick=()=>{const n=Math.min(64,Math.max(8,parseInt($('omL').value)||18)),a='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';let s='';const r=new Uint8Array(1);while(s.length<n){crypto.getRandomValues(r);if(r[0]<256-256%a.length)s+=a[r[0]%a.length]}say(s)}},
35(t){ui(t,area('omText','Teks, atau hasil enkripsi')+line('omP','Kata sandi'),btn('omEnc','Enkripsi')+btn('omDec','Dekripsi','secondary')+btn('omCopy','Salin','secondary'));$('omP').type='password';$('omCopy').onclick=copy;
  const go=async enc=>{const s=$('omText').value,p=$('omP').value;if(!s||!p)return say('Isi teks dan kata sandi.');try{
    if(enc){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const d=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(p,salt),new TextEncoder().encode(s)));const all=new Uint8Array(28+d.length);all.set(salt);all.set(iv,16);all.set(d,28);say(b64(all))}
    else{const a=Uint8Array.from(atob(s.trim()),c=>c.charCodeAt(0));say(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(16,28)},await key(p,a.slice(0,16)),a.slice(28))))}
  }catch(e){say('Gagal. Cek kata sandi dan teksnya.')}};$('omEnc').onclick=()=>go(true);$('omDec').onclick=()=>go(false)},
42(t){ui(t,area('omText','Teks atau sandi Morse'),btn('omRun','Terjemahkan')+btn('omCopy','Salin','secondary'));$('omCopy').onclick=copy;
  $('omRun').onclick=()=>{const s=$('omText').value.trim();if(!s)return say('Input masih kosong.');const rev=Object.fromEntries(Object.entries(MORSE).map(([k,v])=>[v,k]));
    say(/^[.\-\/\s]+$/.test(s)?s.split('/').map(w=>w.trim().split(/\s+/).map(c=>rev[c]||'?').join('')).join(' ').trim():s.toUpperCase().split(/\s+/).map(w=>[...w].map(c=>MORSE[c]||'?').join(' ')).join(' / '))}},
63(t){ui(t,file('omF'),btn('omRun','Perbesar 4x'));say('Pembesaran biasa (interpolasi), bukan AI.');
  $('omRun').onclick=async()=>{const f=$('omF').files[0];if(!f)return say('Pilih gambar dulu.');try{const i=await createImageBitmap(f);if(i.width*i.height>1e6)return say('Maksimal 1 megapiksel agar HP tidak macet.');say('Memproses…');const c=canvas(i.width*4,i.height*4),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);show(c,'perbesar-4x.png')}catch(e){say('File bukan gambar yang bisa dibaca.')}}}
};
// batch 2
function anim(style){return t=>{ui(t,line('omText','Teks logo / judul','ONYX MOTION')+line('omC','Warna','#38BDF8'),btn('omRun','Putar dan rekam'));
  $('omRun').onclick=()=>{const s=$('omText').value.trim(),col=$('omC').value.trim();if(!s||s.length>40)return say('Isi teks 1 sampai 40 karakter.');if(!CSS.supports('color',col))return say('Warna tidak dikenali.');
    const c=canvas(720,1280),g=c.getContext('2d'),type=['video/mp4;codecs=avc1.42E01E','video/webm'].find(x=>window.MediaRecorder&&MediaRecorder.isTypeSupported(x));if(!type)return say('Browser ini tidak bisa merekam video.');
    const rec=new MediaRecorder(c.captureStream(30),{mimeType:type}),parts=[],dur=style?4000:8330;let t0;
    rec.ondataavailable=e=>parts.push(e.data);
    rec.onstop=()=>{if(!c.isConnected)return;const name=(style?'text-fx.':'logo.')+(type.includes('mp4')?'mp4':'webm'),b=document.createElement('button');b.type='button';b.className='btn-primary';b.textContent='Unduh '+name;b.onclick=()=>save(new Blob(parts,{type}),name);$('omOut').append(b)};
    const draw=now=>{if(!c.isConnected)return rec.stop();t0=t0||now;const m=now-t0,p=Math.min(1,m/900),e=1-Math.pow(1-p,3);
      g.globalAlpha=1;g.fillStyle='#050913';g.fillRect(0,0,720,1280);g.fillStyle=col;g.font='800 72px sans-serif';g.textAlign='center';g.textBaseline='middle';
      if(style){const n=Math.ceil(Math.min(1,m/1800)*s.length);g.fillText(s.slice(0,n),360,640+Math.sin(m/250)*8,660)}
      else{g.globalAlpha=e;g.save();g.translate(360,640);g.scale(1.6-.6*e,1.6-.6*e);g.fillText(s,0,0,400);g.restore();g.fillRect(360-200*e,710,400*e,8)}
      m<dur?requestAnimationFrame(draw):rec.stop()};
    $('omOut').textContent='';c.style.cssText='display:block;max-height:40vh;max-width:100%;margin:auto';$('omOut').append(c);rec.start();requestAnimationFrame(draw)}}}
Object.assign(window.OM,{
25:anim(0),51:anim(1),
2(t){ui(t,line('omS','Nama atau kata kunci')+line('omC','Warna','#38BDF8'),btn('omRun','Buat avatar'));
  $('omRun').onclick=()=>{const s=$('omS').value.trim(),col=$('omC').value.trim();if(!s)return say('Isi nama dulu.');if(!/^#[0-9a-f]{6}$/i.test(col))return say('Warna pakai format #RRGGBB.');
    let h=2166136261;for(const ch of s)h=Math.imul(h^ch.codePointAt(0),16777619)>>>0;let r='';for(let y=0;y<5;y++)for(let x=0;x<3;x++)if(h>>(y*3+x)&1)for(const px of new Set([x,4-x]))r+=`<rect x="${px+1}" y="${y+1}" width="1" height="1"/>`;
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" width="512" height="512"><path fill="#08152E" d="M0 0h7v7H0z"/><g fill="${col}">${r}</g></svg>`;
    $('omOut').innerHTML=svg.replace('width="512" height="512"','width="160" height="160"')+'<br>';const b=document.createElement('button');b.type='button';b.className='btn-primary';b.textContent='Unduh SVG';b.onclick=()=>save(new Blob([svg],{type:'image/svg+xml'}),'avatar.svg');$('omOut').append(b)}},
8(t){ui(t,line('omM','Total match')+line('omW','Winrate sekarang (%)')+line('omG','Target winrate (%)'),btn('omRun','Hitung'));say('Hanya kalkulator winrate. Cek profil ID belum tersedia.');
  $('omRun').onclick=()=>{const [m,w,g]=['omM','omW','omG'].map(i=>$(i).value.trim()===''?NaN:Number($(i).value));if(!(Number.isInteger(m)&&m>0&&w>=0&&w<=100&&g>0&&g<100))return say('Isi match (bulat), winrate 0-100, target di bawah 100.');
    const n=Math.max(0,Math.ceil((g*m-w*m)/(100-g)-1e-9));say(n?`Butuh ${n} kemenangan beruntun tanpa kalah untuk mencapai ${g}%.`:'Target sudah tercapai.')}},
13(t){ui(t,line('omB','x1, y1, x2, y2','0.42, 0, 0.58, 1'),btn('omRun','Gambar kurva')+btn('omCopy','Salin','secondary'));$('omCopy').onclick=()=>navigator.clipboard.writeText('cubic-bezier('+$('omB').value+')').then(()=>say('Tersalin.'),()=>say('Gagal menyalin.'));
  $('omRun').onclick=()=>{const v=$('omB').value.split(',').map(x=>x.trim()===''?NaN:Number(x));if(v.length!==4||!v.every(Number.isFinite)||v[0]<0||v[0]>1||v[2]<0||v[2]>1)return say('Butuh 4 angka, x1 dan x2 antara 0 dan 1.');
    const c=canvas(400,400),g=c.getContext('2d'),X=x=>50+x*300,Y=y=>350-y*300;g.fillStyle='#08152E';g.fillRect(0,0,400,400);g.strokeStyle='#38BDF8';g.lineWidth=6;g.beginPath();g.moveTo(X(0),Y(0));g.bezierCurveTo(X(v[0]),Y(v[1]),X(v[2]),Y(v[3]),X(1),Y(1));g.stroke();show(c,'kurva.png')}},
22(t){ui(t,area('omText','Subjek atau ide')+line('omS','Gaya, misal: sinematik')+line('omL','Pencahayaan / suasana')+line('omK','Kamera / komposisi'),btn('omRun','Susun prompt')+btn('omCopy','Salin','secondary'));$('omCopy').onclick=copy;
  $('omRun').onclick=()=>{const s=$('omText').value.trim();if(!s)return say('Isi subjek dulu.');say([s,...['omS','omL','omK'].map(i=>$(i).value.trim())].filter(Boolean).join(', '))}},
49(t){ui(t,file('omF')+line('omT','Toleransi 1-150','40'),'');say('Pilih gambar, lalu ketuk warna latar yang mau dihapus. Cocok untuk latar polos.');
  $('omF').onchange=async()=>{try{const i=await createImageBitmap($('omF').files[0]),k=Math.min(1,1600/Math.max(i.width,i.height)),c=canvas(Math.round(i.width*k),Math.round(i.height*k)),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,c.width,c.height);show(c,'cutout.png');
    c.onclick=e=>{const r=c.getBoundingClientRect(),W=c.width,H=c.height,x=Math.min(W-1,Math.max(0,Math.floor((e.clientX-r.left)*W/r.width))),y=Math.min(H-1,Math.max(0,Math.floor((e.clientY-r.top)*H/r.height))),img=g.getImageData(0,0,W,H),d=img.data,s=(y*W+x)*4,ref=[d[s],d[s+1],d[s+2]],tol=Number($('omT').value)||40,seen=new Uint8Array(W*H),q=[y*W+x];seen[y*W+x]=1;
      while(q.length){const p=q.pop(),o=p*4;if(!d[o+3]||Math.hypot(d[o]-ref[0],d[o+1]-ref[1],d[o+2]-ref[2])>tol)continue;d[o+3]=0;const px=p%W;for(const n of [px?p-1:-1,px<W-1?p+1:-1,p-W,p+W])if(n>=0&&n<W*H&&!seen[n]){seen[n]=1;q.push(n)}}
      g.putImageData(img,0,0)}}catch(e){say('File bukan gambar yang bisa dibaca.')}}}
});
})();
