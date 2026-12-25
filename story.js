const chapters=[null,
['The right answer. Then what?',0,'I got full marks last night. Why can’t I do this one today?','Five minutes to the deadline. Aarav, a Class 11 student, asks AI to finish his physics homework. It takes seconds. Tomorrow he’ll face the same idea with different numbers.'],
['A school takes shape',1,'How do I give teachers room to work while keeping each class private?','At a hillside coaching institute, the first step is deciding who belongs where. Name the institute, invite the teaching team and set a boundary for new classes.'],
['A classroom of her own',2,'I want one place for my lesson notes, assignments and the work my students send back.','Dr. Iyer accepts the invitation to teach Class 11 physics. Give her new classroom a name and create a code for her students.'],
['What should stick?',2,'If the numbers change, will they still know where the energy went?','Tomorrow’s lesson is about work, energy and power. Choose what students should practise before drafting the questions.'],
['A first draft',2,'I can ask AI for ideas. I still have to decide which ones belong in my classroom.','Write a short brief for CogAIt. This demo uses local question templates for ramps, cycling and lifting. Inspect the proposed solutions, including the one that needs a closer look.'],
['Spot the missing energy',2,'The numbers look tidy. But where did the energy lost to friction go?','One question in the draft treats a rough track as smooth. Check the proposed answer, clarify the assumptions and sign off on a correction.'],
['From desk to desk',2,'What will Aarav see when he opens the assignment?','Choose the class and the help students can use. Preview the student view before sending this practice assignment.'],
['An invitation arrives',0,'Dr. Iyer sent me a code. What’s waiting inside?','Join the class with the invitation below. Aarav can see his own work and feedback. His classmates’ submissions stay private.'],
['How far will it climb?',0,'The block slows down. I know it gains height, but what happens to the rest of its energy?','A 2 kg block slides up a rough 30° slope until it stops. Change the launch speed or friction, then predict the vertical height it reaches. Use g = 10 m/s².'],
['A fork in the road',0,'Does the friction term go on the left or the right?','Compare two ways to get unstuck. Choose a path and notice how much of the reasoning is still yours to do.'],
['Which way does friction act?',0,'I’ve drawn the forces. Now I need to turn that picture into an equation.','The block moves uphill. Choose the direction of friction, test an energy balance, then revise your height. Ask for another clue whenever you need one.'],
['Handing in the work',0,'I want my teacher to see both what I figured out and where I needed a nudge.','Check your final height. CogAIt keeps the submitted response separate from the assistance used along the way.'],
['A different hill',0,'There’s no hint button this time. Can I use the same idea on my own?','A 40 kg cyclist and bike coast uphill with 800 J of kinetic energy. Air resistance and friction dissipate 200 J before they stop. How much vertical height do they gain? Use g = 10 m/s².'],
['Behind the class average',2,'A good average can hide a question half the class missed.','Explore a sample set of 24 submissions. Narrow the view to one topic, difficulty or question to find where students got stuck.'],
['Three identical marks',2,'All three students scored eight out of ten. Do they need the same lesson?','Compare three fictional learning records. Hints and follow-up answers offer clues, but they can’t tell you everything a learner understands.'],
['A lesson for tomorrow',2,'I don’t need to repeat the whole unit. I need to show them what friction changes.','Pick a misconception and prepare a short follow-up. Your choices will carry into the next simulated learning cycle.'],
['Beyond one classroom',1,'Which teachers might benefit from extra planning time?','Look across the institute’s programmes using aggregate results. Choose a classroom to see a teaching need without opening individual records.'],
['The next learning cycle',1,'What might change if we taught this idea a different way?','An assignment leads to an attempt. Reviewing that attempt shapes the next lesson. Run a few fictional rounds to explore the pattern.'],
['Who decides?',1,'What should we ask AI to do, and which decisions belong to people?','Explore the responsibilities behind one assignment. Choose anyone in the system to see what they control, where support helps and what stays with them.'],
['The vision of CogAIt',0]]
function defaults(){return {last:0,school:'Meridian Academy',policy:'Invitation only',room:'Class 11 · Physics A',topic:'Energy',level:'Intermediate',time:'20',kind:'Numerical',skill:'Apply a principle',brief:'Draft a problem about a block climbing a rough ramp. Ask students to account for friction.',target:'',support:'Hints after an attempt',speed:6,friction:2,hints:0,paths:[],principles:[],subject:'All topics',diff:'All levels',question:'All questions',profile:0,mis:0,mode:'Draw the forces',roomIndex:0,rounds:[],person:0}}
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const btn=(a,label,v='',cls='soft',sel)=>`<button class="${cls}" data-action="${a}" data-value="${esc(v)}" ${sel===undefined?'':'aria-pressed="'+sel+'"'}>${label}</button>`
const note=x=>'<div class="notice" role="status">'+x+'</div>'
const box=x=>'<div class="inset">'+x+'</div>'
const small=x=>'<p class="note">'+x+'</p>'
const row=x=>'<div class="row">'+x+'</div>'
const opts=x=>'<div class="options">'+x+'</div>'
const choices=(key,names)=>opts(names.map((x,i)=>btn(key,x,x,'choice',state[key]===x)).join(''))
const field=(k,label,value=state[k],type='text')=>`<label>${label}<input type="${type}" data-field="${k}" value="${esc(value)}" ${type==='number'?'step="any" inputmode="decimal"':'maxlength="60"'}></label>`
const area=(k,label,v=state[k])=>`<label>${label}<textarea data-field="${k}" maxlength="500">${esc(v)}</textarea></label>`
const select=(k,label,arr,val=state[k])=>`<label>${label}<select data-field="${k}">${arr.map((x,i)=>'<option '+(x===val?'selected':'')+'>'+esc(x)+'</option>').join('')}</select></label>`
const num=(k,label,button,a,v=state[k])=>row(field(k,label,v,'number')+btn(a,button))
const meter=(n,den=100)=>`<div class="bar"><span style="width:${100*n/den}%"></span></div>`
const code=()=>state.code||'WEP-1142'
const room=()=>state.target||state.room
const fricQ='A cart starts with 100 J of kinetic energy and coasts uphill to rest. Friction dissipates 20 J. How much gravitational potential energy does it gain?'
const fixQ='A cart coasts uphill with 100 J of kinetic energy. It stops after losing 20 J to friction. Assume no other energy transfers. Find its gain in gravitational potential energy.'
const height=()=>state.speed**2/(20+2*state.friction)
const fmt=n=>Number(n.toFixed(2))
const correct=(v,n=height())=>v!==''&&v!=null&&Math.abs(+v-n)<.011
const issues=[
['Friction adds energy','Sketch the system before and after the climb. Every joule lost to friction leaves less energy for the climb.','A cart starts with 50 J and loses 10 J to friction. How many joules become potential energy?','40 J'],
['Power is the same as work','Two people can do the same work at different rates. Divide work by the time taken.','You lift a load using 120 J in 4 s. What is the average power?','30 W'],
['Distance equals height','Draw a right triangle and mark the vertical rise. Only the rise matters for gravitational energy.','A ramp is 6 m long at 30°. How high is the top?','3 m']]
const profiles=[
 ['Mira','8 of 10 on the first attempt','No hints','Solved independently','Ask Mira to explain why her method works. Independent success here doesn’t establish mastery in every situation.'],
 ['Dev','4 of 10 on the first attempt','4 hints','Solved independently','Dev applied the idea after support. Try fading the hints next time. We don’t know which hint helped.'],
 ['Leela','8 of 10 on the first attempt','1 hint','Missed the new problem','Ask Leela to draw the energy transfers. One miss could reflect a misconception or a calculation slip.']]
const classes=[['Physics A','Energy balance',24,17,'Model the sign of friction.'],['Physics B','Power and time',28,18,'Compare equal work done at different rates.'],['Mathematics','Trigonometry',32,27,'Connect a triangle’s angle to its height.'],['Chemistry','Bond energy',30,19,'Trace energy absorbed and released in a reaction.']]
const owners=[
['Student','Chooses an approach and makes an attempt.','Asks for a hint or a check.','Explains their own reasoning and submits their own work.'],
['AI','Suggests draft questions and staged clues.','Refers uncertain content to the lecturer for review.','Supports reasoning within the teacher’s settings. It cannot approve or publish an assessment.'],
['Lecturer','Sets objectives, verifies solutions and publishes.','Uses AI for a first draft and patterns in responses.','Interprets the evidence and decides what to teach next.'],
['Institution','Organizes programmes, access and privacy boundaries.','Entrusts lessons and assessment to teaching staff.','Oversees responsible use and provides support across classes.']]
function blueprint(){const s=state;return `${s.topic} · ${s.level} · ${s.kind} · ${s.time} min<br>${s.skill} · Class 11 physics`}
function draft(){
 const s=state,brief=(s.generated||s.brief).toLowerCase(),subject=/bike|cycl/.test(brief)?'cyclist':/lift|elevator/.test(brief)?'lift':'cart',time=+s.time
 const dist={Introductory:2,Intermediate:5,Advanced:12}[s.level],power=s.topic==='Power',work=s.topic==='Work'
 let q,a
 if(s.kind==='Conceptual'){
 q=power?'Two lifts do the same work. Which has greater average power?':work?'Does the normal force do work on a cart rolling along a level track?':'If a cyclist brakes on level ground, where does the kinetic energy go?'
 a=power?'The faster one. Average power is work divided by duration.':work?'No. The normal force is perpendicular to the displacement.':'Friction transfers much of the kinetic energy into thermal energy.'
 }else{
 const force=s.level==='Advanced'?30:10
 q=power?`A ${subject} transfers ${force*dist} J in ${dist} s. Find its average power.`:work?`A ${force} N force pushes a ${subject} forward ${dist} m in the direction of the force. Find the work done.`:`A ${subject} of mass ${dist*10} kg rises ${dist} m. How much gravitational energy does it gain? Use g = 10 m/s².`
 a=power?`P = W/t = ${force*dist}/${dist} = ${force} W.`:work?`W = Fd = ${force} × ${dist} = ${force*dist} J.`:`ΔU = mgh = ${dist*10} × 10 × ${dist} = ${dist*100*dist} J.`
 }
 if(s.skill==='Solve a new situation'){
 q+=' How would your reasoning change if the motion were reversed?'
 a+=' Check the direction of the force and displacement before assigning signs.'
 }
 if(s.skill==='Explain reasoning'||/explain|why/.test(brief))q+=' Explain why your approach works.'
 if(s.kind==='Multiple choice')q+=' Choose from '+(power?'5 W, 10 W or 30 W.':work?'20 J, 50 J or 360 J.':'400 J, 2500 J or 14400 J.')
 return {q,a}
}
function ramp(prefix=''){
 const s=state
 return `<svg class="ramp" viewBox="0 0 460 200" role="img" aria-label="A block slides uphill against friction on a 30 degree incline."><defs><linearGradient id="${prefix}shade" x2="0" y2="1"><stop stop-color="#84bd9c"/><stop offset="1" stop-color="#ceecdd"/></linearGradient></defs><path d="M75 174L345 18V174Z" fill="url(#${prefix}shade)" stroke="#28775b"/><path d="M110 154q9 7 8 20M354 18h12m-6 0v156m-6 0h12" stroke="#075942"/><text x="130" y="165">30°</text><text x="374" y="103">h = ?</text><g id="${prefix}block" transform="translate(86 167) rotate(-30)"><rect x="-19" y="-38" width="38" height="38" rx="5" fill="#ffd189" stroke="#af601e"/><path d="M24-20h46l-8-6m8 6-8 6" stroke="#075942"/></g><text x="16" y="32">2 kg</text></svg>`
}
function runRamp(){return animateBlock(state.speed,state.friction,height())}
function animateBlock(speed,friction,h,prefix=''){
 const block=$('#'+prefix+'block');if(!block)return
 const len=Math.min(260,h*50)
 const frames=Array.from({length:25},(_,i)=>{let d=len*(1-(1-i/24)**2);return {transform:`translate(${86+.866*d}px,${167-.5*d}px) rotate(-30deg)`}})
 block.getAnimations().forEach(a=>a.cancel());return block.animate(frames,{duration:reduced.matches?1:Math.round(2700*speed/(10+friction)),fill:'forwards'})
}
function slider(k,name,min,max,unit){return `<label><span>${name} <b id="${k}Val" class="gold">${state[k]}</b> ${unit}</span><input type="range" aria-label="${name}" min="${min}" max="${max}" value="${state[k]}" data-field="${k}"></label>`}
function refresh(n){
 const s=state,{q,a}=draft(),K=s.speed**2,f=s.friction,F=2*f
 let ui=''
 switch(n){
 case 1:
 ui=box('<h3>Monday · With AI</h3>A 2 kg book is lifted 3 m. How much gravitational potential energy does it gain? Take g = 10 m/s².'+
 (s.ask?note('AI solution · ΔU = mgh = 2 × 10 × 3 = 60 J.'):'')+
 (s.monday?'<b class="gold">Submitted · '+(s.monday==='60'?'1 / 1':'0 / 1')+' · '+(s.copied?'AI answer copied':esc(s.monday)+' J')+'</b>':opts(s.ask?btn('copy','Copy & submit','','primary'):btn('ask','Ask AI for the answer','','primary'))+num('first','Or enter your answer (J)','Submit','solve1')))
 if(s.monday)ui+=box('<h3>Tuesday · On your own</h3>A 5 kg backpack gains 100 J. Using the same gravity, how high was it lifted?'+num('tuesday','Vertical height (m)','Check answer','solve2')+(s.tested?note((correct(s.tuesday,2)?'Yes, 2 m.':'Use h = ΔU ÷ (mg). Try once more.')+' '+(s.copied?'Monday’s mark recorded a correct answer. Only the second attempt asks you to use the idea yourself.':'This time you had to rearrange the same equation.')):''))
 break
 case 2:
 ui=field('school','Institution name')+select('policy','Classroom access',['Invitation only','Institution members with code'])+opts(btn('setup','Create institution & invite staff','','primary'))+
 (s.setup?box(`<div class="net"><b>${esc(s.school)}</b><div class="branches"><span>Dr. Iyer<small>Physics A & B</small></span><span>Mr. Sen<small>Mathematics</small></span><span>Ms. Rao<small>Chemistry</small></span></div></div>`+small('Three staff invitations sent in the demo. '+(s.policy==='Invitation only'?'Only invited students receive a code.':'Members can request a class code from their lecturer.'))):'')
 break
 case 3:
 ui=small(esc(s.school)+' · '+s.policy)+field('room','Classroom name')+opts(btn('class','Create classroom','','primary'))
 if(s.code)ui+=box('<h3>Joining code · '+code()+'</h3>'+choices('desk',['Materials','Assignments','Activity'])+({Materials:'Lesson notes · Work, Energy and Power. Begin with the relationship between force and displacement.',Assignments:'Next up · Set learning objectives and prepare a practice assignment.',Activity:s.sent?'Aarav submitted his incline response.':'No responses yet. Only the lecturer can review individual work.'}[s.desk||'Materials']))+small('Administrators manage membership. Lecturers review their classes. Students see only their own submissions.')
 break
 case 4:
 ui=row(select('topic','Focus',['Work','Energy','Power'])+select('level','Difficulty',['Introductory','Intermediate','Advanced']))+row(select('time','Minutes',['10','20','30','45'])+select('kind','Opening question',['Numerical','Conceptual','Multiple choice']))+select('skill','Learning objective',['Apply a principle','Explain reasoning','Solve a new situation'])+box('<h3>Assessment blueprint</h3>'+blueprint()+small('Opening question, energy check and a shared incline investigation. '+Math.round(+s.time*.6)+' minutes reserved for the investigation.')+meter(60))
 break
 case 5:
 ui=small(blueprint())+area('brief','Your instruction')+opts(btn('generate',s.generated?'Update draft':'Generate draft','','primary'))
 if(s.generated)ui+=box('<h3>Draft · Lecturer review needed</h3><details open><summary>1. '+s.topic+'</summary>'+q+small('Proposed answer · '+a)+'</details><details><summary>2. Conservation of energy</summary>'+fricQ+small('Proposed answer · 100 J, by energy conservation.')+'</details><details><summary>3. Incline investigation</summary>Simulate a 2 kg block on a rough slope and predict its maximum height.'+small('Use initial kinetic energy = gain in potential energy + energy dissipated.')+'</details>')
 break
 case 6:
 ui=box(fricQ+small('AI suggests 100 J because energy is conserved.'))+'<h3>Which change is needed?</h3>'+choices('error',['Subtract 20 J','Add 20 J','Keep 100 J'])
 if(s.error)ui+=s.error==='Subtract 20 J'?note('Exactly. 100 J = 80 J of gravitational energy + 20 J of thermal energy.')+area('revision','Revise the wording',s.revision??fixQ)+num('key','Corrected answer (J)','Review changes','review',s.key??80)+(s.review?box('<h3>Lecturer review</h3>'+esc(s.revision)+'<b>Answer key · 80 J</b>'+opts(s.approved?'Approved by Dr. Iyer':btn('approve','Approve correction','','primary'))):''):note('Friction converts some of the initial energy to heat. How much remains for the climb?')
 break
 case 7:
 ui=select('target','Target classroom',[s.room,'Class 11 · Physics B'],room())+select('support','Assistance',['Hints after an attempt','Independent practice first'])+small(blueprint())+opts(btn('preview',s.preview?'Hide preview':'Preview as student')+btn('publish','Publish assignment','','primary'))
 if(s.preview)ui+=box('<h3>Work, Energy and Power</h3><p>1. '+q+'</p><p>2. '+esc(s.approved?s.revision:fixQ)+'</p><p>3. Predict the height of a block on a rough incline.</p>'+small('Solutions hidden · '+s.support))
 if(!s.approved)ui+=small('The sample uses a lecturer-verified correction. To make your own, revisit chapter 6.')
 if(s.published)ui+=note('<div class="flow">Dr. Iyer<i></i>Class<i></i>Aarav</div>Published to '+esc(room())+' · Join with '+code())
 break
 case 8:
 ui=box('<h3>'+esc(room())+'</h3>Dr. Iyer · '+esc(s.school)+small('Your invitation code is '+code())+row(field('entered','Class code',s.entered??code())+btn('join','Join classroom','','primary')))
 if(s.planned&&s.joined&&(!s.recipient||['Whole class','Aarav'].includes(s.recipient)))ui+=box('<h3>New from Dr. Iyer</h3>'+esc(s.explain)+'<b>'+esc(s.exercise)+'</b>'+small(esc(s.message)))
 if(s.joined)ui+=note('Aarav’s assignments · '+(s.published?'Assigned by Dr. Iyer':'Sample assignment')+'<b>Work, Energy and Power · '+s.time+' min</b>'+small('Incline investigation · '+s.support)+'<details><summary>Read the assignment</summary><p>1. '+q+'</p><p>2. '+esc(s.approved?s.revision:fixQ)+'</p><p>3. Investigate a block sliding up a rough incline.</p></details><div><button class="primary" data-go="9">Open investigation</button></div>')
 break
 case 9:
 ui=box(ramp()+row(slider('speed','Speed',3,10,'m/s')+slider('friction','Friction',0,5,'N'))+opts(btn('run','Launch block')+'<span class="note">Diagram not to scale</span>'))+'<h3>Which terms belong in your balance?</h3>'+opts(['Kinetic energy','Potential energy','Frictional work','Power'].map(x=>btn('principle',x,x,'choice',s.principles.includes(x))).join(''))+num('attempt','Tentative height (m)','Save attempt','attempted')+(s.tried?note('Saved '+esc(s.attempt)+' m before assistance. You can revise this after testing your reasoning.'):'')
 break
 case 10:
 ui=small('Speed '+s.speed+' m/s · Friction '+f+' N · '+s.support)+opts(btn('path','<b>Show the solution</b><small>Read the full derivation.</small>','solution','option',s.path==='solution')+btn('path','<b>Give me a hint</b><small>Keep the calculation yours.</small>','hint','option',s.path==='hint'))
 if(s.support==='Independent practice first'&&!s.tried)ui+=small('Your lecturer requested an independent attempt. Return to chapter 9 to record your thinking before comparing the examples.')
 if(s.path)ui+=s.path==='hint'?note('In which direction does friction act relative to the block’s displacement?'+small('You still decide the sign of the work and build the equation.')):note(`½mv² = mgh + f × distance. At 30°, distance = 2h.<br>${K} = 20h + ${F}h, so h ≈ ${fmt(height())} m.`+small('The sign, equation and result are all supplied. Can you explain why the friction term appears here?'))
 if(s.paths.length===2)ui+=small('Compare the two paths. A hint leaves the key decision with you. A complete solution can help you check an idea you have already tested.')
 break
 case 11:
 ui=small('2 kg · 30° slope · '+s.speed+' m/s · '+f+' N friction')+choices('dir',['Up the slope','Down the slope',...(f===0?['No friction']:[])])
 if(s.dir)ui+=note((f===0?s.dir==='No friction':s.dir==='Down the slope')?(f?'Yes. Friction opposes motion, so its work is negative.':'Correct. With zero friction all kinetic energy goes into height.'):(f?'The block moves uphill. Friction resists that motion.':'You set friction to zero.'))
 ui+='<h3>Test an energy balance</h3>'+choices('balance',['K = mgh + fd','K = mgh − fd','K = mgh'])+small('K is initial kinetic energy. f is the friction magnitude and d is distance along the slope.')
 if(s.balance)ui+=note((s.balance==='K = mgh + fd'||!f)?'That works. Initial energy covers the climb and any energy lost to friction.':'Does this equation leave less energy for the climb? Try accounting for heat as a positive loss.')
 if(s.hints<3)ui+=opts(btn('hint','Reveal hint '+(s.hints+1)+' of 3'))
 if(s.hints)ui+=box(['The distance along the slope is h ÷ sin 30°, or 2h.','Initial kinetic energy is ½ × 2 × '+s.speed+'² = '+K+' J.','Substitute the values. '+K+' = 20h + '+F+'h. Now isolate h.'].slice(0,s.hints).map((v,i)=>'<p>'+(i+1)+'. '+v+'</p>').join(''))
 ui+=num('revised','Revised height (m)','Check revision','revise',s.revised??s.attempt)+(s.checked?note(correct(s.revised)?'Your height balances the energy budget.':'Check the distance along the slope and round to two decimal places.'):'')
 break
 case 12:
 ui=(s.tried?small('First attempt · '+esc(s.attempt)+' m · '+(s.principles.join(', ')||'No terms selected')):'')+box('<h3>My response</h3>'+small(`2 kg · 30° · ${s.speed} m/s · ${f} N friction · ${s.balance||'No equation selected'}`)+num('final','Height in metres (2 decimal places)','Submit response','submit',s.final??s.revised??s.attempt))+box('<h3>Assistance log</h3>'+helpLog())
 if(s.sent)ui+=note(feedback()+'<br>Energy check · '+K+' J ÷ '+(20+F)+' N ≈ '+fmt(height())+' m.'+small('Next, try a new setting without help.'))
 break
 case 13:
 ui=num('transfer','Height (m)','Check my answer','transferCheck')
 if(s.transferred)ui+=box('<h3>Two attempts</h3><p>Incline · '+(s.sent?(correct(s.final)?'Correct':'Needs review'):'No submission')+'</p>'+small(helpLog())+'<p>Cyclist · '+(correct(s.transfer,1.5)?'Correct':'Needs review')+' · No hints</p>')+note('The climb uses 800 − 200 = 600 J. Height = 600 ÷ (40 × 10) = 1.5 m. '+(correct(s.transfer,1.5)?'You applied the balance to a different situation.':'Try drawing where all 800 J went.'))+small('A fresh problem tests whether an idea travels beyond a copied answer. This is a proposed evaluation, not evidence that CogAIt improves outcomes.')
 break
 case 14:{
 const records=[['Incline','Energy','Advanced',12],['Lifting','Work','Introductory',2],['Cycling','Power','Intermediate',5],['Cart','Energy','Intermediate',3],['Falling ball','Energy','Introductory',2]]
 const shown=records.filter(r=>[s.question,s.subject,s.diff].every((v,i)=>v.startsWith('All ')||r[i]===v)).sort((a,b)=>b[3]-a[3])
 ui=small(esc(room())+' · Sample class average 80% · 24 students')+row(select('question','Question',['All questions',...records.map(x=>x[0])])+select('subject','Topic',['All topics','Work','Energy','Power'])+select('diff','Difficulty',['All levels','Introductory','Intermediate','Advanced']))
 ui+=shown.length?box(shown.map(([name,t,d,m])=>`<div class="rowEnd"><b>${name}</b><small>${t} · ${d} · ${m}/24 missed</small></div>${meter(m,24)}`).join(''))+small('Most missed in this view · '+shown[0][0]+' ('+shown[0][1]+')'):note('No questions match all three filters.'+opts(btn('clear','Clear filters')))
 if(s.sent)ui+='<details open><summary>Aarav’s separate practice submission</summary>'+esc(s.final)+' m · '+feedback()+'<br>'+helpLog()+'</details>'
 break}
 case 15:{
 const p=profiles[s.profile]
 ui=opts(profiles.map(([name],i)=>btn('profile',name+' · 8/10',i,'choice',s.profile===i)).join(''))+box('<h3>'+p[0]+' · 8/10</h3>'+meter(8,10)+p[1]+'<p>Support · '+p[2]+'</p><p>Transfer · '+p[3]+'</p>')+note(p[4])
 break}
 case 16:{
 const issue=issues[s.mis]
 ui=select('mis','Misconception',issues.map(x=>x[0]),issue[0])+area('explain','Short explanation',s.explain??issue[1])+area('exercise','Follow-up exercise',s.exercise??issue[2])+row(select('recipient','Send to',['Whole class','Mira','Dev','Leela','Aarav'],s.recipient||'Whole class')+field('message','Feedback (optional)'))+opts(btn('plan','Schedule follow-up','','primary'))
 if(s.planned)ui+=note('Scheduled for '+esc(s.recipient||'Whole class')+' in '+esc(room())+'. The exercise will appear in the next cycle.')
 break}
 case 17:{
 const c=classes[s.roomIndex]
 ui=small(esc(s.school)+' · Class 11 programmes')+select('roomIndex','Classroom',classes.map((r,i)=>i?r[0]:s.room),s.roomIndex?c[0]:s.room)+box('<h3>'+c[1]+'</h3><p>'+c[3]+' of '+c[2]+' solved independently · '+Math.round(100*c[3]/c[2])+'%</p>'+meter(c[3],c[2])+small('Illustrative cohort · No student identities'))+note('Teaching support · '+c[4])
 break}
 case 18:
 ui='<div class="loop">'+['Assign','Attempt','Review','Adapt'].map((x,i)=>'<span style="--i:'+i+'">'+x+'</span>').join(' · ')+'</div>'+box('<h3>Next exercise</h3>'+esc(s.planned?s.exercise:issues[0][2])+small(esc(s.planned?s.explain:issues[0][1])))+choices('mode',['Draw the forces','Peer discussion','Independent retry'])+opts(btn('cycle','Run cycle '+(s.rounds.length+1),'','primary')+(s.rounds.length?btn('resetCycles','Reset'):''))
 if(s.rounds.length)ui+=box('<h3>Independent attempts solved · out of 24</h3>'+s.rounds.map(([m,n],i)=>'<div class="rowEnd">Round '+(i+1)+' · '+m+'<b>'+n+'/24</b></div>'+meter(n,24)).join(''))
 ui+=small('Illustrative scenarios only. These numbers are invented to explore decisions, not measured results or predictions.')
 break
 case 19:{
 const p=owners[s.person]
 ui='<div class="spokes"><svg aria-hidden="true" viewBox="0 0 500 146" preserveAspectRatio="none"><path d="M124 37 376 109 M124 109 376 37 M124 37H376V109H124Z"/></svg>'+owners.map(([n],i)=>btn('person',icon(['cap','idea','book','school'][i])+n,i,'choice',s.person===i)).join('')+'</div><div class="flow">Decisions<i></i>Support<i></i>Review</div>'+box('<h3>'+p[0]+'</h3><p>'+p[1]+'</p><p>'+p[2]+'</p>')+note(p[3])
 break}
 }
 $('#lab-'+n).innerHTML=ui+'<div class="alert" role="alert" hidden></div>'
}
function helpLog(){return [state.paths.includes('solution')?'Full solution viewed':'No full solution viewed',(state.hints+Number(state.paths.includes('hint')))+' hints used'].join(' · ')}
function feedback(){
 let s=state
 return (correct(s.final)?'Correct height.':'Revisit the energy budget.')+' '+(s.balance==='K = mgh + fd'||(s.balance&&s.friction===0)?'Your equation accounts for the forces.':'Practise identifying the energy lost to friction.')
}
function clearAttempt(){for(const k of ['attempt','tried','dir','balance','revised','checked','path','sent','final'])delete state[k];Object.assign(state,{paths:[],hints:0,principles:[]})}
function alertUser(el,t){const d=el.querySelector('.alert');d.hidden=false;d.innerHTML=note(t)}
function actOn(a,v,n){
 const lab=$("#lab-"+n)
 const s=state
 const read=k=>lab.querySelector('[data-field="'+k+'"]')?.value.trim()
 const fields={solve1:'first',solve2:'tuesday',attempted:'attempt',revise:'revised',submit:'final',transferCheck:'transfer',review:'key'}
 if(fields[a]){
 const key=fields[a],val=read(key)
 if(!val||!Number.isFinite(+val)||+val<0)return alertUser(lab,'Enter a non-negative number to try this step.')
 s[key]=val
 }
 switch(a){
 case 'ask':s.ask=true;break
 case 'copy':s.copied=true;s.monday='60';break
 case 'solve1':s.monday=+s.first===60?'60':s.first;break
 case 'solve2':s.tested=true;break
 case 'setup':if(!read('school'))return alertUser(lab,'Name your institution first.');s.setup=true;break
 case 'class':if(!read('room'))return alertUser(lab,'Give this classroom a name.');s.code='WEP-'+(1100+[...s.room].reduce((a,c)=>a+c.charCodeAt(0),0)%8800);s.desk='Materials';s.joined=false;delete s.entered;break
 case 'generate':if(!read('brief'))return alertUser(lab,'Write a short instruction first.');s.generated=s.brief;break
 case 'error':s.error=v;s.review=false;s.approved=false;break
 case 'review':if(+s.key!==80)return alertUser(lab,'Check 100 J minus 20 J before approval.');if(!read('revision'))return alertUser(lab,'Add the revised question.');s.revision=read('revision');s.review=true;break
 case 'approve':s.approved=true;break
 case 'preview':s.preview=!s.preview;break
 case 'publish':s.published=true;break
 case 'join':if(read('entered').toUpperCase()!==code())return alertUser(lab,'That code doesn’t match. Try '+code()+'.');s.joined=true;break
 case 'run':return runRamp()
 case 'principle':s.principles=s.principles.includes(v)?s.principles.filter(x=>x!==v):[...s.principles,v];break
 case 'attempted':s.tried=true;delete s.revised;delete s.final;s.checked=false;s.sent=false;break
 case 'path':s.path=v;if(!s.paths.includes(v))s.paths.push(v);break
 case 'hint':s.hints=Math.min(s.hints+1,3);break
 case 'revise':s.checked=true;s.sent=false;delete s.final;break
 case 'submit':s.sent=true;break
 case 'transferCheck':s.transferred=true;break
 case 'clear':Object.assign(s,{subject:'All topics',diff:'All levels',question:'All questions'});break
 case 'profile':case 'person':s[a]=+v;break
 case 'plan':if(!read('explain')||!read('exercise'))return alertUser(lab,'Add an explanation and an exercise.');s.planned=true;s.explain=read('explain');s.exercise=read('exercise');s.rounds=[];break
 case 'cycle':{
 const steps={'Draw the forces':[3,1,0,-1],'Peer discussion':[1,3,-1,1],'Independent retry':[0,2,2,-1]}
 s.rounds.push([s.mode,Math.min(24,Math.max(0,(s.rounds.at(-1)?.[1]??12)+steps[s.mode][s.rounds.length%4]))]);break}
 case 'resetCycles':s.rounds=[];break
 default:s[a]=v
 }
 save();refresh(n);syncStory(n)
 if(sound)chime(523,0,.7,.035)
 const match=[...lab.querySelectorAll('button')].find(b=>b.dataset.action===a&&b.dataset.value===v)
 if(match)match.focus({preventScroll:true})
 const result=[...lab.querySelectorAll(':scope>.notice,:scope>.inset')].at(-1)
 if(result&&result.getBoundingClientRect().top>innerHeight-85)result.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
}
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset.field,s=state
 if(!k)return
 const lab=el.closest('.lab')
 const n=+lab.closest('[data-n]').dataset.n
 s[k]=['roomIndex','mis'].includes(k)?el.selectedIndex:el.type==='range'?+el.value:el.value
 if(k==='room'){s.target='';delete s.code;delete s.entered;s.joined=false}
 if(k==='mis'){delete s.exercise;delete s.explain}
 if(k==='target'){s.joined=false;delete s.entered}
 if(['revision','key'].includes(k)){s.review=false;s.approved=false;lab.querySelector('.inset:nth-last-child(2)')?.remove()}
 if(el.type==='range'){clearAttempt();lab.querySelectorAll('.choice').forEach(x=>x.setAttribute('aria-pressed','false'));const heightInput=document.querySelector('[data-field="attempt"]');if(heightInput)heightInput.value='';$('#'+k+'Val').textContent=s[k];runRamp()}
 const flag={brief:'generated',first:'monday',tuesday:'tested',final:'sent',transfer:'transferred',revised:'checked',attempt:'tried',entered:'joined',school:'setup'}
 if(flag[k])s[flag[k]]=false
 if(flag[k]||el.type==='range'||n===16)lab.querySelectorAll(':scope>.notice,.alert .notice').forEach(x=>x.remove())
 if(k==='brief')lab.querySelector(':scope>.inset')?.remove()
 if(k==='entered')lab.querySelector(':scope>.notice')?.remove()
 if(k==='transfer')lab.querySelector(':scope>.inset')?.remove()
 if(k==='tuesday')lab.querySelector('.inset:nth-of-type(2) .notice')?.remove()
 if(n===16)s.planned=false
 if(n===7||n===4)s.published=false
 save()
 if(el.tagName==='SELECT'){refresh(n);lab.querySelector('[data-field="'+k+'"]')?.focus({preventScroll:true})}
 syncStory(n)
})
