const $=s=>document.querySelector(s)
const icons={
flask:'M9 3h6M10 3v7L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2l-6-9V3M8 14h8',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
school:'M3 9l9-6 9 6H3Zm2 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
paper:'M14 3h4q2 0 2 2v15q0 1-2 1H6q-2 0-2-2V5q0-2 2-2h3m0-1h6v4H9zM8 11h8m-8 5h5',
cap:'M2 9l10-5 10 5-10 5L2 9Zm4 3v5q6 5 12 0v-5m4-3v7',
idea:'M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9H9Zm1 3h4m-2-4v-5L9 9m3 3 3-3',
system:'M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0M10 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0m-8 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0m16 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 6v3m-7 8 4.5-3m5 0 4.5 3M4 14a8 8 0 0 1 4-9m8 0q5 3 4 9M8 20q4 2 8 0',
person:'M4 20v-2a6 6 0 0 1 6-6h3m-1-2a4 4 0 1 0-.01 0M16 16h6l-3-3m0 6 3-3',
play:'M5 4Q5 1 8 3L21 11Q23 12 21 13L8 21Q5 23 5 20Z',
back:'M15 5l-7 7 7 7',close:'M5 5l14 14M19 5 5 19'
}
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>'}
const acts=['The Institution','The Assessment','The Student','The Insights','The Ecosystem']
const starts=[1,4,8,14,17], roman=['I','II','III','IV','V']
let chapter=0,state=defaults(),sound=false,ctx,timer
try{state={...state,...JSON.parse(localStorage.getItem('cogait-demo-1')||'{}')}}catch{}
function save(){try{localStorage.setItem('cogait-demo-1',JSON.stringify(state))}catch{}}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const cast=['Aarav · Student','Administrator','Dr. Iyer · Lecturer']
const views=[0,0,1,6,4,2,2,6,7,3,0,3,7,7,2,6,4,8,1,5,7]
const actNames=['Classroom','Assessment','Practice','Insights','Ecosystem']
const transitions={
 2:'Aarav’s mark travels back to school. His confusion doesn’t.',
 3:'An invitation lands in Dr. Iyer’s inbox.',
 4:'Tomorrow, the class will have to explain the answer.',
 8:'The assignment leaves Dr. Iyer’s desk and reaches Aarav.',
 14:'Aarav closes his notebook. Dr. Iyer opens the class results.',
 17:'One teacher’s question becomes a decision for the whole school.'
}
const experiences=['The first attempt','Inside the academy','A teacher joins','The lesson plan','A draft takes shape','The human check','Ready for class','The invitation','The experiment','Two kinds of help','A new approach','The submission','A fresh problem','The class results','Different paths','Tomorrow’s lesson','Across the academy','Another round','Shared responsibility','Back at Aarav’s desk']
const dependencies={2:[3,8,17],3:[7,8,14,16,17],4:[5,7,8],5:[7,8],6:[7,8],7:[8,10,14,16],9:[10,11,12,13,14],10:[12,13,14],11:[12,13,14],12:[3,13,14],16:[8,18]}
const actOf=n=>starts.findLastIndex(x=>n>=x)
const clamp=x=>Math.min(1,Math.max(0,x))
// Written reactions keep the narrator in step with the visitor's decisions.
function narrator(n){
 const s=state
 if(n===1&&s.tested)return correct(s.tuesday,2)?'This time I worked backwards from the energy. I can explain why it’s two metres.':'I can see the formula. Now I have to figure out which part I’m looking for.'
 if(n===1&&s.copied)return 'That took seconds. But if I put the screen away, could I do it again?'
 if(n===2&&s.setup)return 'Three invitations sent. Dr. Iyer can open her physics classroom now.'
 if(n===3&&s.code)return 'My classroom is ready. I’ll share '+code()+' with Aarav.'
 if(n===5&&s.generated)return 'The first question looks promising. I’m less sure about the cart on that rough track.'
 if(n===6&&s.approved)return 'Now every joule is accounted for. I can send this to the class.'
 if(n===7&&s.published)return 'It’s in Aarav’s inbox. I wonder which part he’ll tackle first.'
 if(n===8&&s.joined)return 'There’s the assignment. I’ll start with the ramp.'
 if(n===9&&s.tried)return 'I’ve written down '+s.attempt+' metres. How could I check my reasoning?'
 if(n===10&&s.path)return s.path==='hint'?'I’ll draw the direction the block moves, then the force that slows it down.':'I can see the calculation now. Can I explain the sign of each term?'
 if(n===11&&s.checked&&correct(s.revised))return 'It balances. I can track the energy through the whole climb.'
 if(n===12&&s.sent)return 'My response is in. The next question is mine to solve alone.'
 if(n===13&&s.transferred)return correct(s.transfer,1.5)?'Different hill, same idea. I worked out how much energy was left for the climb.':'I need to check how much energy the cyclist lost before reaching the top.'
 if(n===14&&s.sent)return 'I can see Aarav’s response. I’ll compare it with the class before deciding what to revisit.'
 if(n===16&&s.planned)return 'The follow-up is ready. Let’s see what the next attempt tells us.'
 if(n===18&&s.rounds.length)return 'After round '+s.rounds.length+', what else should we look at before changing our approach?'
 return chapters[n][2]
}
function updateDialogue(n){
 if(n<1||n>19)return
 const text='“'+narrator(n)+'”'
 const lines=[document.querySelector('#chapter-'+n+' .mobile-scene p')]
 if(n===displayed)lines.push($('.voice p'))
 for(const line of lines){
 if(!line||line.textContent===text)continue
 line.textContent=text
 if(!reduced.matches)line.animate([{opacity:.15,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350})
 }
}
function updateScrollLab(r,H){
 const el=$('#block')
 if(!el||el.getAnimations().length||!r)return
 // Let the visitor scrub the first launch until they take over the controls.
 const t=clamp((H*.92-r.top)/(H*.55))
 const travel=height()*50*t*(2-t)
 el.setAttribute('transform','translate('+(86+.866*travel)+' '+(167-.5*travel)+') rotate(-30)')
}
function paint(i){
 return i<6?`background-position:${i%3*50}% ${i>2?100:0}%`:`background-image:url(people.webp);background-position:${(i-6)*50}% 32%;background-size:300% auto`
}
function crossing(n){
 return `<div class="crossing"><svg viewBox="0 0 480 68" aria-hidden="true">
 <path class="flightline" d="M4 52C88 50 115 7 182 22S258 65 278 39C304 3 247 2 253 34S375 62 459 16" pathLength="1"/>
 <g class="plane"><path d="M-17-10L15 0-17 10-10 0Z" fill="#fffdf4"/><path d="M-10 0H15L-17 10Z" fill="#f2bc5e"/></g>
 </svg><p>${transitions[n]}</p></div>`
}
function chapterMarkup(n){
 const [title,who,quote,lead]=chapters[n],act=actOf(n)
 const prefix=transitions[n]?crossing(n):''
 return `${prefix}<article class="read beat" id="chapter-${n}" data-n="${n}" aria-labelledby="title-${n}" tabindex="-1">
 <div class="mobile-scene"><div class="frame" style="${paint(views[n])}"></div><div class="overline">${cast[who]}</div><p>“${esc(narrator(n))}”</p></div>
 <div class="overline scene-title"><span>${String(n).padStart(2,'0')}</span> Act ${roman[act]} · ${acts[act]}</div>
 <h2 id="title-${n}">${title}</h2><p class="lead">${lead}</p>
 <div class="lab" id="lab-${n}"></div>
 <footer><button class="back" aria-label="Previous chapter" data-go="${n-1}">${icon('back')}</button><button class="mini" data-action="map">Chapter ${n} of 20</button><button data-go="${n+1}" class="outline next">${n===19?'The vision':'Continue'}</button></footer>
 </article>`
}
function journey(){
 return `<section id="journey" aria-label="From teaching to thinking">
 <div class="story-nav"><div class="wrap">
 <button class="count" data-action="map" aria-label="Browse chapters">${icon('book')}<span id="current">01</span><small>/ 20</small></button>
 <nav class="acts" aria-label="Jump to an act">${actNames.map((name,i)=>`<button data-go="${starts[i]}" aria-label="Act ${roman[i]} · ${name}"><span>${name}</span><b>${roman[i]}</b></button>`).join('')}</nav>
 <button class="change" data-action="roles">${icon('person')}<span>Switch role</span></button></div><div class="thread"><i></i></div></div>
 <div class="spread wrap"><aside class="portrait">
 <div class="window" aria-hidden="true">${Array.from({length:9},(_,i)=>`<div class="frame" style="${paint(i)}"></div>`).join('')}
 <div class="sun"></div><div class="motes">${Array.from({length:10},(_,i)=>`<i style="left:${6+i*9}%;animation-delay:-${i*1.73}s"></i>`).join('')}</div>
 <span class="caption"></span></div>
 <div class="voice"></div><small>Fictional classroom · Simulated AI and student records</small>
 </aside>
 <div class="beats">${Array.from({length:19},(_,i)=>chapterMarkup(i+1)).join('')}</div>
 </div>
 <section class="finish wrap" data-n="20" id="chapter-20" tabindex="-1">
 <img alt="Aarav and Dr. Iyer studying his notebook" src="guidance.webp">
 <div class="ending"><div class="overline">20 · Back at Aarav’s desk</div>
 <p>Aarav opens his notebook again. This time he writes an equation first, then asks AI, “What assumption am I making?”</p>
 <h2>The purpose of AI in education should not be to make thinking unnecessary. <span>It should be to make independent thinking more powerful.</span></h2>
 <p>That’s CogAIt’s vision for students, lecturers, institutions and AI. What would you want a student to do when the screen goes dark?</p>
 <div class="options"><button class="primary" data-action="restart">Start a new journey</button><button class="outline" data-action="map">Revisit chapters</button></div></div></section></section>`
}
function syncStory(n){
 const page=document.getElementById('chapter-'+n)
 const oldY=page.getBoundingClientRect().top
 updateDialogue(n)
 for(const other of (dependencies[n]||[])){refresh(other);updateDialogue(other)}
 if(n===2)$('#perspectives .role-tile:last-child strong').textContent=state.school
 const delta=page.getBoundingClientRect().top-oldY
 if(delta)window.scrollBy(0,delta)
 schedule()
}
function setResume(){
 const resume=state.last>0&&state.last<20
 const start=$('.start')
 start.dataset.go=resume?state.last:1
 start.innerHTML=icon('play')+(resume?'Resume journey':'Start the journey')
}
function resetStory(){
 state=defaults();save()
 for(let i=1;i<=19;i++){refresh(i);updateDialogue(i)}
 $('#perspectives .role-tile:last-child strong').textContent=state.school
 setResume();go(1)
}
function showScene(n){
 const i=views[n],who=chapters[n][1]
 const slot=$('.portrait')
 const prior=Number(slot.dataset.scene)
 if(prior!==n){
 slot.dataset.scene=n
 slot.querySelectorAll('.frame').forEach((f,j)=>f.classList.toggle('lit',j===i))
 slot.querySelector('.caption').textContent=experiences[n-1]
 slot.querySelector('.voice').innerHTML=`<div class="overline">${cast[who]}</div><p>“${esc(narrator(n))}”</p>`
 if(!reduced.matches){
 for(const el of slot.querySelectorAll('.caption,.voice'))el.animate([{opacity:0,transform:'translateY('+(prior>n?-15:15)+'px)'},{opacity:1,transform:'translateY(0px)'}],{duration:520,easing:'cubic-bezier(.16,.78,.22,1)'})
 }
 }
}
let displayed=0
function markScene(n,remember=true){
 const act=actOf(n)
 if(n!==displayed){
 displayed=n
 $('#current').textContent=String(n).padStart(2,'0')
 document.querySelectorAll('.acts button').forEach((b,i)=>{if(i===act)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
 $('#journey').dataset.act=act
 if(n<20)showScene(n)
 }
 if(remember&&chapter!==n){
 chapter=n
 state.last=n;save();setResume()
 document.title='CogAIt — '+chapters[n][0]
 if(location.hash.startsWith('#chapter-')&&location.hash!=='#chapter-'+n)history.replaceState(null,'','#chapter-'+n)
 }
}
let scheduled=false,beats=[],handoffs=[],navigation=0,metrics
function schedule(){
 if(!scheduled){scheduled=true;requestAnimationFrame(updateFlow)}
}
function measure(){
 metrics={bar:document.querySelector('header').offsetHeight+$('.story-nav').offsetHeight}
 schedule()
}
function updateFlow(){
 scheduled=false
 const H=window.innerHeight,top=metrics.bar,anchor=top+Math.max(50,(H-top)*.34)
 const story=$('#journey').getBoundingClientRect()
 const hero=$('#home').getBoundingClientRect()
 const moving=!reduced.matches
 const inStory=story.top<anchor&&story.bottom>anchor
 let zone=inStory?'journey':'home'
 if(story.bottom<=anchor){
 zone='how'
 for(const id of ['perspectives','lab-demo','faq'])if($('#'+id).getBoundingClientRect().top<=anchor)zone=id
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)zone='faq'
 }
 if(moving&&hero.bottom>=0){
 const p=clamp(-hero.top/Math.max(1,hero.height))
 $('#home').style.setProperty('--scroll',p)
 }
 if(!inStory&&chapter&&!navigation){
 if(location.hash.startsWith('#chapter-'))history.replaceState(null,'','#'+zone)
 chapter=0;document.title='CogAIt — From Teaching to Thinking'
 }
 document.querySelectorAll('#menu a').forEach(a=>a.classList.toggle('active',a.hash==='#'+zone))
 document.body.classList.toggle('home',!inStory&&!sound)
 if(story.top>H||story.bottom<0)return
 const rects=beats.map(b=>b.getBoundingClientRect())
 const handRect=handoffs.map(b=>b.getBoundingClientRect())
 if(moving&&rects[8].top<H&&rects[8].bottom>0)updateScrollLab(rects[8],H)
 let idx=Math.max(0,rects.findLastIndex(r=>r.top<=anchor))
 if(idx<19&&rects[idx].bottom<anchor&&rects[idx+1].top-anchor<anchor-rects[idx].bottom)idx++
 const r=rects[idx],n=idx+1
 const p=clamp((anchor-r.top)/Math.max(1,r.height))
 markScene(n,inStory&&!navigation)
 $('.thread i').style.transform='scaleX('+(n===20?1:(idx+p)/20)+')'
 if(!moving)return
 if(n<20){
 $('.portrait').style.setProperty('--travel',p)
 }
 for(let i=0;i<rects.length;i++){
 const rect=rects[i]
 if(rect.top>H+80||rect.bottom<0)continue
 const entry=clamp((H-rect.top)/Math.min(280,.34*H))
 const exit=clamp((rect.bottom-top)/Math.min(200,.21*H))
 beats[i].style.setProperty('--enter',1-Math.pow(1-entry,2))
 beats[i].style.setProperty('--leave',1-exit)
 }
 for(let i=0;i<handRect.length;i++){
 const rect=handRect[i]
 if(rect.top>H+50||rect.bottom<0)continue
 const t=clamp((H-rect.top)/(H-top)*1.4)
 handoffs[i].style.setProperty('--flight',t)
 }
}
function setupScroll(){
 beats=[...document.querySelectorAll('[data-n]')]
 handoffs=[...document.querySelectorAll('.crossing')]
 for(let i=1;i<=19;i++)refresh(i)
 markScene(1,false)
 window.addEventListener('scroll',schedule,{passive:true})
 window.addEventListener('resize',measure)
 reduced.addEventListener?.('change',measure)
 if('ResizeObserver' in window)new ResizeObserver(measure).observe($('#page'))
 if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting)entry.target.classList.add('seen')
 else entry.target.classList.remove('seen')
 }),{threshold:0.04})
 document.querySelectorAll('.beat,.finish,.steps,.role-tile,.faq details,.sandbox').forEach(el=>observer.observe(el))
 }
 measure()
}
let jumpFrame=0
function stopJump(){
 if(!navigation)return
 cancelAnimationFrame(jumpFrame);navigation=0;schedule()
}
for(const name of ['touchstart','wheel','pointerdown','keydown'])window.addEventListener(name,stopJump,{passive:true})
function navigateTo(hash,animate=true,push=true){
 const home=hash==='#home'
 const target=home?$('#home'):document.getElementById(hash.slice(1))
 if(!target)return
 stopJump()
 $('#map').close()
 const n=Number(target.dataset.n)||0
 const offset=n?metrics.bar:document.querySelector('header').offsetHeight
 const endY=home?0:Math.max(0,target.getBoundingClientRect().top+window.scrollY-offset)
 const startY=window.scrollY,dist=endY-startY
 if(push&&location.hash!==hash)history.pushState(null,'',hash)
 const focus=()=>{
 if(!target.hasAttribute('tabindex'))target.tabIndex=-1
 target.focus({preventScroll:true})
 }
 const finish=()=>{
 window.scrollTo(0,endY)
 navigation=0
 if(n)markScene(n)
 else {chapter=0;document.title='CogAIt — From Teaching to Thinking'}
 if(push)focus()
 if(sound&&n)chime(392,0,.8,.025)
 schedule()
 }
 if(!animate||reduced.matches||Math.abs(dist)<3){finish();return}
 navigation=1
 const t0=performance.now()
 const far=Math.abs(dist)>innerHeight*2.25
 const duration=far?520:Math.min(950,425+Math.abs(dist)*.44)
 let crossed=false
 const page=$('#page')
 if(far)page.animate([{opacity:1},{opacity:.08,transform:'translateY('+(-9*Math.sign(dist))+'px)',offset:.35},{opacity:.08,transform:'translateY('+(9*Math.sign(dist))+'px)',offset:.38},{opacity:1}],{duration,easing:'ease-in-out'})
 function frame(t){
 const p=clamp((t-t0)/duration)
 if(p>=1){finish();return}
 if(far){
 if(!crossed&&p>.37){window.scrollTo(0,endY);crossed=true}
 }else window.scrollTo(0,startY+dist*(p*p*(3-2*p)))
 jumpFrame=requestAnimationFrame(frame)
 }
 jumpFrame=requestAnimationFrame(frame)
}
function go(n,animate=true){navigateTo(n?'#chapter-'+n:'#home',animate)}
function openMap(roles=false){
 const map=$('#map')
 map.innerHTML=`<div class="maphead"><div class="rowEnd"><h2>${roles?'Switch role':'Chapters'}</h2><button class="back" data-action="close" aria-label="Close">${icon('close')}</button></div><div class="options"><button class="mini ${roles?'':'gold'}" data-action="map">Story map</button> · <button class="mini ${roles?'gold':''}" data-action="roles">Perspectives</button></div></div><div class="mapbody">${roles?`<p class="note">Change perspective in this same classroom. Your work stays with you.</p>`+[['Administrator','Set up the institution',2,'Explore school trends',17],['Lecturer','Build an assessment',3,'Review class evidence',14],['Student','Try the opening challenge',1,'Open the classroom',8]].map(([role,start,n,end,m])=>`<h3>${role}</h3><button class="jump" data-go="${n}">${start}</button><button class="jump" data-go="${m}">${end}</button>`).join(''):acts.map((a,i)=>`<h3>Act ${roman[i]} · ${a}</h3>`+chapters.map((c,j)=>j>=starts[i]&&j<(starts[i+1]||21)?`<button class="jump ${j===chapter?'active':''}" data-go="${j}"><span>${String(j).padStart(2,'0')}</span>${c[0]}</button>`:'').join('')).join('')}<p style="margin-top:24px" class="note">Scroll through all 20 chapters or jump to any chapter. Sample data fills any steps you skip. Your progress stays in this browser.</p><div class="cogait-links" role="navigation" aria-label="Explore CogAIt"><a href="https://mohanreddythippireddy14-cell.github.io/cogait-institutional-website/">CogAIt home</a><a href="https://mohanreddythippireddy14-cell.github.io/cogait-classroom-simulator/">Classroom Simulator</a><a href="https://mohanreddythippireddy14-cell.github.io/mind-and-machine/">Mind &amp; Machine</a><a href="https://mohanreddythippireddy14-cell.github.io/who-is-really-in-control/">Who Is Really in Control?</a><a href="mailto:iib2025042@iiita.ac.in">Email CogAIt</a></div></div>`
 if(!map.open)map.showModal()
 map.scrollTop=0
 if(!roles&&chapter>6) $('.jump.active')?.scrollIntoView({block:'center'})
}
function chime(freq,delay=0,duration=4,amp=.05){
 const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
 o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+duration)
}
let phrase=0
function music(){
 const notes=[[146.83,220,293.66,369.99,440,659.25],[110,164.81,220,329.63,415.3,493.88],[123.47,185,246.94,293.66,440,554.37],[98,146.83,196,293.66,369.99,493.88]][phrase++%4]
 notes.forEach((n,i)=>chime(n,[0,.5,0,1.5,2,3.35][i],7,i<3?.042:.028))
}
$('#sound').onclick=async()=>{
 sound=!sound
 if(sound){ctx=new AudioContext();await ctx.resume();if(sound){music();timer=setInterval(music,5000)}}else{clearInterval(timer);ctx.close()}
 $('#sound').setAttribute('aria-pressed',sound);$('#soundLabel').textContent=sound?'Sound on':'Sound off';$('#sound').setAttribute('aria-label',$('#soundLabel').textContent)
}
$('#chapters').onclick=()=>openMap()
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(e.target===$('#map')&&e.clientX<$('#map').getBoundingClientRect().left)$('#map').close()
 if(!b||b.dataset.stage!==undefined)return
 if(b.dataset.go!==undefined)return go(+b.dataset.go)
 const a=b.dataset.action
 if(a==='map'||a==='roles')return openMap(a==='roles')
 if(a==='close')return $('#map').close()
 if(a==='restart')return resetStory()
 if(a)actOn(a,b.dataset.value,+b.closest('[data-n]').dataset.n)
})
const stages=[
 ['school','Set up','Organize the classroom','Name the academy, invite teaching staff, and create a private classroom for Class 11 physics.','Set up a class',2],
 ['paper','Design','Build an assessment','Decide what students should be able to explain. Ask AI for a draft, find the mistake in its solution, and approve your correction.','Design an assignment',4],
 ['cap','Practise','Work through a problem','Launch a block up a rough slope. Decide where its energy goes, then ask for one clue at a time if you get stuck.','Try the assignment',9],
 ['idea','Review','Look beyond the mark','Three students scored 8 out of 10. Compare their attempts, their hints, and how they fared on a new problem.','Compare submissions',15],
 ['system','Improve','Plan the next lesson','Pick a misconception, write a short exercise, and see how a follow-up lesson fits into the next cycle.','Plan a follow-up',16]
]
const roles=[
 ['Student','Aarav','Try an unfamiliar problem, ask for a hint, and put your reasoning to the test.',8,'50%'],
 ['Lecturer','Dr. Iyer','Set objectives, check an AI draft, and tailor the next lesson to your class.',3,'0%'],
 ['Administrator','Meridian Academy','Organize classrooms, invite staff, and review learning across subjects.',2,'100%']
]
const questions=[
 ['What is CogAIt?','CogAIt is a concept for using AI to support independent thinking in education. This interactive website follows one physics assignment from the lecturer’s first draft to the student’s next attempt.'],
 ['Is the AI in the story live?','The demo uses local question templates and prepared hints. You can change the assignment, try different responses, and inspect the reasoning without sending your work to an AI service.'],
 ['Can I switch between roles?','Yes. Choose a perspective in the Perspectives section, or use Switch role inside a chapter. The classroom, assignment, and attempts you created stay with you.'],
 ['What happens to my answers?','The demo saves progress in this browser when local storage is available. The school and learner records are fictional. No messages or assignments go to real students. You can reset the story from the final chapter.'],
 ['Do these results show that AI improves learning?','No. The sample scores and learning cycles illustrate questions educators could ask. Measuring the effects of guided AI would require a separate study.']
]
function landing(){
 const resume=state.last&&state.last<20
 return `<section class="wrap hero" id="home">
 <div class="intro">
 <h1 tabindex="-1">From teaching<br><span>to thinking.</span></h1>
 <p>Follow one physics assignment through the eyes of a student, a lecturer, and an administrator. Discover how CogAIt uses AI to guide independent thinking.</p>
 <div class="hero-actions"><button class="primary start" data-go="${resume?state.last:1}">${icon('play')}${resume?'Resume journey':'Start the journey'}</button><a class="outline" href="#lab-demo">${icon('flask')}Try the lab</a></div>
 <a href="#journey" class="scrollcue"><i aria-hidden="true"></i>Scroll to explore</a></div>
 <div class="picture"><img width="1402" height="1122" src="guidance.webp" alt="Dr. Iyer and Aarav working through a physics problem together outside their classroom.">
 <svg aria-hidden="true" viewBox="0 0 1402 1122" class="chalk"><path id="arc" d="M1050 183 Q1172 7 1293 173"/><circle class="ball" r="12" cx="0" cy="0"/><ellipse cx="884" cy="98" rx="84" ry="29" transform="rotate(-31 884 98)"/><circle class="electron" r="6" cx="884" cy="98"/></svg>
 <div class="leaves" aria-hidden="true">${Array.from({length:7},(_,i)=>`<span style="--i:${i};--x:${[5,24,48,58,86,96,73][i]}%;--y:${[36,16,6,4,19,45,25][i]}%"><svg viewBox="0 0 32 28"><path d="M1 25Q2 4 31 2C25 9 27 28 1 25Z"/><path d="M1 25Q9 13 24 8" fill="none" stroke="#5c7f31" stroke-width="1"/></svg></span>`).join('')}</div></div></section>
 ${journey()}
 <section class="steps band" id="how"><div class="wrap"><h2>How CogAIt works</h2>
 <div class="rail">${stages.map(([symbol,name],i)=>`<button data-stage="${i}" aria-controls="stage-copy" aria-pressed="${i===0}"><i>${icon(symbol)}</i>${name}</button>`).join('')}</div>
 <div id="stage-copy" aria-live="polite">${stageCopy(0)}</div></div></section>
 <section class="wrap block" id="perspectives"><h2>One classroom, three perspectives</h2>
 <p class="sub">Step into a role and see how your decisions affect the next person.</p>
 <div class="roles">${roles.map(([role,name,desc,num,pos])=>`<button class="role-tile" data-go="${num}">
 <span class="crop"><span style="--pos:${pos}"></span></span><span class="overline">${role}</span><strong>${role==='Administrator'?esc(state.school):name}</strong><span class="desc">${desc}</span><span class="open">Explore as ${role.toLowerCase()}</span></button>`).join('')}</div></section>
 <section class="band" id="lab-demo"><div class="wrap block experiment"><div>
 <div class="overline">${icon('flask')} Physics lab</div><h2>How high will the block climb?</h2><p>Imagine a block sliding up a ramp. Give it a push, then change the friction. Where does the missing energy go?</p>
 <button class="primary" data-go="9">Open the full experiment</button></div>
 <div class="sandbox">${ramp('demo-')}<div class="row"><label>Launch speed <output id="velOut">6 m/s</output><input type="range" min="3" max="10" value="6" id="vel"></label><label>Friction <output id="dragOut">2 N</output><input type="range" min="0" max="5" value="2" id="drag"></label></div>
 <div class="rowEnd"><button class="soft" id="shoot">Launch block</button><span id="result" role="status">2 kg block · 30° ramp</span></div></div></div></section>
 <section class="wrap block faq" id="faq"><h2>Frequently asked questions</h2>
 <div>${questions.map(([question,answer])=>`<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</div></section>
 <footer class="sitefoot"><div class="wrap rowEnd"><button class="brand" data-go="0" aria-label="CogAIt home"><img src="mark.svg" alt="">CogAIt</button><a href="#how">How it works</a><button data-action="map">Browse all 20 chapters</button><a href="https://mohanreddythippireddy14-cell.github.io/cogait-classroom-simulator/">Try the simulator</a><a href="https://mohanreddythippireddy14-cell.github.io/cogait-institutional-website/">CogAIt home</a></div></footer>`
}
function stageCopy(i){
 const [,,title,copy,cta,n]=stages[i]
 return `<div><h3>${title}</h3><p>${copy}</p></div><button class="outline" data-go="${n}">${cta}</button>`
}
function setupHome(){
 const art=$('.picture')
 art.onpointermove=e=>{
 if(reduced.matches||e.pointerType!=='mouse')return
 const r=art.getBoundingClientRect()
 art.style.setProperty('--drift', ((e.clientX-r.left)/r.width-.5)*18+'px')
 art.style.setProperty('--lift', ((e.clientY-r.top)/r.height-.5)*13+'px')
 }
 art.onpointerleave=()=>{art.style.setProperty('--drift','0px');art.style.setProperty('--lift','0px')}
 document.querySelectorAll('[data-stage]').forEach(el=>el.onclick=()=>{
 document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',el===b))
 $('#stage-copy').innerHTML=stageCopy(+el.dataset.stage)
 })
 let run=0
 function prepare(){
 run++
 $('#velOut').textContent=$('#vel').value+' m/s'
 $('#dragOut').textContent=$('#drag').value+' N'
 $('#result').textContent='2 kg block · 30° ramp'
 $('#demo-block').getAnimations().forEach(a=>a.cancel())
 }
 $('#vel').oninput=$('#drag').oninput=prepare
 $('#shoot').onclick=()=>{
 prepare()
 const seq=run,v=+$('#vel').value,f=+$('#drag').value
 const h=v*v/(20+2*f)
 $('#result').textContent='Climbing…'
 const tween=animateBlock(v,f,h,'demo-')
 tween.onfinish=()=>{if(seq===run&&$('#result'))$('#result').textContent='Height '+fmt(h)+' m · Heat '+fmt(2*f*h)+' J'}
 }
 if('IntersectionObserver' in window&&!reduced.matches){
 const reveal=new IntersectionObserver(items=>items.forEach(item=>{
 if(item.isIntersecting){item.target.animate([{opacity:.35,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:600,easing:'ease-out'});reveal.unobserve(item.target)}
 }),{threshold:.1})
 document.querySelectorAll('.experiment>div,.faq>div').forEach(el=>reveal.observe(el))
 }
}
function menu(open){
 $('#toggle').setAttribute('aria-expanded',open)
 $('#menu').classList.toggle('expanded',open)
}
$('#toggle').onclick=()=>menu(!$('#menu').classList.contains('expanded'))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 if(!e.target.closest('#toggle'))menu(false)
 const link=e.target.closest('a[href^="#"]')
 if(!link)return
 e.preventDefault()
 navigateTo(link.getAttribute('href'))
})
function locationGo(){
 const hash=location.hash
 navigateTo(/^#chapter-([1-9]|1[0-9]|20)$/.test(hash)||['#home','#journey','#how','#perspectives','#lab-demo','#faq'].includes(hash)?hash:'#home',false,false)
}
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.onpopstate=locationGo
$('#page').innerHTML=landing()
setupHome()
setupScroll()
locationGo()
if(location.hash)document.fonts?.ready.then(()=>{if(!navigation&&window.scrollY<10)locationGo()})
