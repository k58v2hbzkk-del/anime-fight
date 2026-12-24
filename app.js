(function(){
var $=function(i){return document.getElementById(i)},K='af_open',R='af_pick';
var S={g:function(k){try{return localStorage.getItem(k)}catch(e){}},s:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var open=S.g(K)==='1';
var e=function(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var st={a:FIGHTS[0].a.slice(),b:FIGHTS[0].b.slice(),r:0,w:'A',len:15,ch:1};
try{var o=JSON.parse(S.g(R)||'null');if(o&&LOOK[o.a[1]]&&LOOK[o.b[1]]&&WEAP[o.a[2]]&&WEAP[o.b[2]]&&POW[o.a[3]]&&POW[o.b[3]]&&ARENA[o.r]&&[15,30,45].indexOf(o.len)>-1&&[1,4,8].indexOf(o.ch)>-1)st=o}catch(x){}
/* ---------- writer ---------- */
function nm(s){return (s||'').replace(/[^\w \-'.\u00C0-\uFFFF]/g,'').trim().slice(0,22)}
function vars(){var a=st.a,b=st.b,A=nm(a[0])||'Fighter One',B=nm(b[0])||'Fighter Two',aw=WEAP[a[2]][0].toLowerCase(),bw=WEAP[b[2]][0].toLowerCase(),w=st.w==='A',r=ARENA[st.r];
 if(A.toLowerCase()===B.toLowerCase())B+=' II';
 return{A:A,B:B,aw:'the '+aw,bw:'the '+bw,ap:POW[a[3]][1],bp:POW[b[3]][1],W:w?A:B,L:w?B:A,g:r[2],s:r[3]}}
function fill(t,v){var s=t.replace(/\{(\w+)\}/g,function(_,k){return v[k]}).replace(/'s the /g,"'s ");return s.charAt(0).toUpperCase()+s.slice(1).replace(/([.!?] )([a-z])/g,function(_,p,c){return p+c.toUpperCase()})}
function who(f){return LOOK[f[1]][1]+'. Weapon: '+WEAP[f[2]][1]+'. Power: '+POW[f[3]][1]}
function shots(arc,len){var lv=len/15,b=arc.b.trim().split('\n').map(function(x){return x.split('|')}).filter(function(x){return +x[0]<=lv});
 var tot=b.reduce(function(s,x){return s+ +x[1]},0),acc=0,p=0;return b.map(function(x,i){acc+= +x[1];var t=i===b.length-1?len:Math.max(p+.5,Math.round(acc/tot*len*2)/2),o=[p,t,x[2]];p=t;return o})}
function chapters(){return st.ch===1?[SOLO]:st.ch===4?[ARC[0],ARC[3],ARC[4],ARC[6]]:ARC}
var STYLE='hand-drawn 2D Japanese TV anime, sakuga fight animation, clean thick-to-thin ink lines, flat two-tone cel shadows, painted background, 16:9';
function prompt(i){var C=chapters(),c=C[i],v=vars(),L=st.len;
 return ['1. HEADER','Original anime fight. '+(C.length>1?'Chapter '+(i+1)+' of '+C.length+': ':'')+c.n+'. '+L+' seconds. '+v.A+' against '+v.B+'.','Style: '+STYLE+'.','What happens: '+fill(c.one,v)+'.','',
 '2. CHARACTERS',v.A+' (image 1): '+who(st.a)+'.',v.B+' (image 2): '+who(st.b)+'.','Arena: '+ARENA[st.r][1]+', '+ARENA[st.r][2]+' on the ground, '+ARENA[st.r][3]+'.','',
 '3. RULES THAT NEVER CHANGE','- Both fighters look exactly like their character sheets in every shot. The eyes are always visible.','- '+v.A+' starts on the left. '+v.B+' starts on the right.','- '+(i?'The first frame is exactly: '+fill(C[i-1].end,v)+'.':'The first frame shows both fighters and the arena clearly.'),'- Every hit makes full contact. The body or weapon that is hit reacts in the same shot.','- The camera keeps moving, with fast zooms only on the biggest moments.','- Powers, sparks and smoke are drawn as sharp flat shapes. The bodies stay readable.','- Colours: '+v.A+' is always '+v.ap+', '+v.B+' is always '+v.bp+'.','- No text, no logos, no 3D look, no extra arms or weapons, no blood spray.','',
 '4. SHOT LIST'].concat(shots(c,L).map(function(s){return s[0].toFixed(1)+' to '+s[1].toFixed(1)+'s: '+fill(s[2],v)})).concat(['','The last frame is exactly: '+fill(c.end,v)+'.','Sound: hits, wind, cloth, cracking ground and power hum. Leave out music, I add it later.']).join('\n')}
function sheet(k){var f=st[k],v=vars(),n=k==='a'?v.A:v.B;return 'Original anime character sheet for '+n+', on a plain white background. '+STYLE.replace(', 16:9','').replace('painted background','no background')+'.\n\nCharacter: '+who(f)+'.\n\nSix clean panels of the same character, same height, same light:\n1. Full body, front\n2. Full body, side\n3. Full body, back\n4. Close-up of the face, serious look\n5. Fighting pose with the weapon\n6. The weapon alone\n\nEvery panel must match: same face, same hair, same scars, same clothes, same colours. No text, no numbers, no logos. This is a new character, not based on any existing anime.'}
function arena(){var r=ARENA[st.r];return 'Wide painted anime background, 16:9, no people. '+r[1].charAt(0).toUpperCase()+r[1].slice(1)+'. Ground: '+r[2]+'. Sky: '+r[3]+'. Leave an open flat space in the middle for a fight. Hand-painted look, clear shapes, strong light from one side. No text, no logos.'}
function frame(i){var C=chapters(),v=vars();return 'Use the two character sheets and the arena picture as references. One anime frame, 16:9: '+fill(C[i].end,v)+'. Arena: '+ARENA[st.r][1]+'. '+STYLE+'. Same faces and clothes as the sheets. No text.'}
/* ---------- builder ---------- */
function chips(id,list,cur,cb){var x=$(id);x.innerHTML=list.map(function(z,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(i===cur())+'">'+(z[2]&&z[2].charAt(0)==='#'?'<i style="background:'+z[2]+'"></i>':'')+e(z[0])+'</button>'}).join('');
 x.onclick=function(v){var b=v.target.closest('button');if(!b)return;cb(+b.dataset.i);[].forEach.call(x.children,function(c){c.setAttribute('aria-pressed',c===b)});change()}}
function build(){
 ['a','b'].forEach(function(k){$(k+'n').value=st[k][0];$(k+'n').oninput=function(){st[k][0]=this.value;change()};
  chips(k+'l',LOOK,function(){return st[k][1]},function(i){st[k][1]=i});chips(k+'w',WEAP,function(){return st[k][2]},function(i){st[k][2]=i});chips(k+'p',POW,function(){return st[k][3]},function(i){st[k][3]=i})});
 chips('ar',ARENA,function(){return st.r},function(i){st.r=i});
 chips('len',[['15 seconds'],['30 seconds'],['45 seconds']],function(){return st.len/15-1},function(i){st.len=(i+1)*15});
 var CH=[1,4,8];chips('chn',[['1 clip, start here'],['4 clips'],['8 clips']],function(){return CH.indexOf(st.ch)},function(i){st.ch=CH[i]});
 win()}
function win(){chips('win',[[vars().A],[vars().B]],function(){return st.w==='A'?0:1},function(i){st.w=i?'B':'A'})}
function change(){S.s(R,JSON.stringify(st));document.documentElement.style.setProperty('--pa',POW[st.a[3]][2]);document.documentElement.style.setProperty('--pb',POW[st.b[3]][2]);
 var v=vars();[].forEach.call($('win').children,function(b,i){b.textContent=i?v.B:v.A});$('vs').innerHTML=e(v.A)+' <small>vs</small> '+e(v.B);
 var n=chapters().length,t=n*st.len;$('sum').textContent=n+(n>1?' clips':' clip')+', '+(t<60?t+' seconds':Math.floor(t/60)+' min'+(t%60?' '+t%60+' sec':''))+' of anime, '+chapters().reduce(function(s,c){return s+shots(c,st.len).length},0)+' timed shots';
 if(window.duel)duel(POW[st.a[3]][2],POW[st.b[3]][2]);out()}
function box(t,sub,txt,id){return '<article class="pr"><div class="h"><div><h3>'+e(t)+'</h3>'+(sub?'<p>'+e(sub)+'</p>':'')+'</div><button type="button" class="cp" data-cp="'+id+'">Copy</button></div><pre tabindex="0" id="'+id+'">'+e(txt)+'</pre></article>'}
function out(){if(!open)return;var v=vars(),C=chapters(),L=st.len;
 $('p1').innerHTML=box(v.A+' character sheet','Paste in an image AI, then save the picture',sheet('a'),'x1')+box(v.B+' character sheet','Same image AI, so they match',sheet('b'),'x2')+box('The arena','A clean background picture',arena(),'x3');
 $('p2').innerHTML=C.map(function(c,i){return box((C.length>1?(i+1)+'. ':'')+c.n,L+' seconds, '+shots(c,L).length+' shots'+(i?'. Start frame: the last picture of clip '+i:''),prompt(i),'c'+i)+(C.length>1&&i<C.length-1?'<details><summary>Picture prompt for the joining frame</summary>'+box('Last picture of clip '+(i+1),'Use it as the end frame here and the start frame of clip '+(i+2),frame(i),'f'+i)+'</details>':'')}).join('');
 $('p4').innerHTML=FIX.map(function(f,i){return '<details><summary>'+e(f[0])+'</summary><p>'+e(f[1])+'</p><div class="ln"><span id="q'+i+'">'+e(f[2].replace('{A}',v.A).replace('{B}',v.B))+'</span><button type="button" class="cp" data-cp="q'+i+'">Copy</button></div></details>'}).join('')}
function words(){$('p3').innerHTML=Object.keys(WORDS).map(function(k,n){return '<h3 class="k">'+k+'</h3><dl>'+WORDS[k].map(function(w,i){w=w.split('|');return '<div><dt>'+w[0]+'</dt><dd id="w'+n+i+'">'+w[1]+'</dd></div>'}).join('')+'</dl>'}).join('')}
function md(){var v=vars(),C=chapters();return ['# '+v.A+' vs '+v.B,'Made with the Anime Fight Kit by @Tajudeen on X\n','## 1. Pictures first','### '+v.A,sheet('a'),'### '+v.B,sheet('b'),'### Arena',arena(),'## 2. Clips'].concat(C.map(function(c,i){return '### '+(i+1)+'. '+c.n+'\n'+prompt(i)+(i<C.length-1?'\n\nJoining frame picture:\n'+frame(i):'')})).concat(['## 3. Fixes'],FIX.map(function(f){return '**'+f[0]+'** '+f[1]+'\n> '+f[2].replace('{A}',v.A).replace('{B}',v.B)}),['## 4. Steps'],[].map.call(document.querySelectorAll('#steps li'),function(l,i){return (i+1)+'. '+l.textContent.replace(/\s+/g,' ').trim()})).join('\n\n')}
$('fg').innerHTML=FIGHTS.map(function(f,i){return '<button type="button" data-f="'+i+'" style="--x:'+POW[f.a[3]][2]+';--y:'+POW[f.b[3]][2]+'"><b>'+f.t+'</b><span>'+f.a[0]+' vs '+f.b[0]+'</span></button>'}).join('');
$('fg').onclick=function(x){var b=x.target.closest('button');if(!b)return;var f=FIGHTS[b.dataset.f];st.a=f.a.slice();st.b=f.b.slice();st.r=f.r;st.w=f.w;build();change()};
document.addEventListener('click',function(x){var b=x.target.closest('[data-cp]');if(!b)return;var c=$(b.dataset.cp),t=c.textContent;
 function ok(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)}
 function sel(){var r=document.createRange();r.selectNodeContents(c);var s=getSelection();s.removeAllRanges();s.addRange(r);try{document.execCommand('copy')&&ok()}catch(q){}}
 navigator.clipboard?navigator.clipboard.writeText(t).then(ok,sel):sel()});
$('dl').onclick=function(){var v=vars(),u=URL.createObjectURL(new Blob([md()],{type:'text/markdown'})),a=document.createElement('a');a.href=u;a.download=(v.A+'-vs-'+v.B).toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-anime-fight.md';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)};
/* ---------- lock ---------- */
function show(){$('gate').hidden=true;$('kit').hidden=false;words();out()}
var f=0;function arm(){if(!f)return;$('s2').classList.remove('off');$('link').disabled=false;$('un').disabled=false;$('un').className='b hot'}
$('fol').addEventListener('click',function(){f=1;this.className='b';setTimeout(arm,3000)});
document.addEventListener('visibilitychange',function(){if(!document.hidden)arm()});
$('s2').addEventListener('submit',function(v){v.preventDefault();if(!f)return;
 var t=$('link').value.trim(),m=t.match(/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/(\w+)\/status\/\d{5,}/i);
 if(!m){$('msg').textContent=t?'That is not a link to an X post. Open a post, tap Share, then Copy link.':'Paste a post link first.';return}
 if(m[1].toLowerCase()!=='tajudeen'){$('msg').textContent='That link is not from @Tajudeen. Copy one from my profile.';return}
 open=true;S.s(K,'1');show();$('kit').scrollIntoView()});
window.KIT={prompt:prompt,sheet:sheet,arena:arena,frame:frame,st:st,ch:chapters,shots:shots,md:md,change:change};
build();change();if(open)show();
})();
