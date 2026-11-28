const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const KEY='guardianesDinero_v1';
const state=JSON.parse(localStorage.getItem(KEY)||'{"completed":[],"stars":0,"coins":0,"badges":[],"attempts":0,"quizPassed":false}');
function save(){localStorage.setItem(KEY,JSON.stringify(state));renderProgress()}
function renderProgress(){
  const completed=state.completed.length, pct=Math.round(completed/3*100);
  $('#welcomeProgress').textContent=pct+' % completado';$('#welcomeBar').style.width=pct+'%';
  $('#progressText').textContent=pct+' %';$('#progressBar').style.width=pct+'%';
  $('#stars').textContent=state.stars;$('#coins').textContent=state.coins;$('#badges').textContent=state.badges.length;
  const labels=['Explorador del dinero','Guardián del ahorro','Experto en decisiones'];
  $('#badgeList').innerHTML=labels.map((x,i)=>`<div class="badge-item ${state.badges.includes(x)?'':'locked'}">${state.badges.includes(x)?'🏅':'🔒'} ${x}</div>`).join('');
}
function award(name,stars=1,coins=5){
 if(!state.completed.includes(name)){state.completed.push(name);state.stars+=stars;state.coins+=coins;}
 const mapping={tema1:'Explorador del dinero',tema2:'Guardián del ahorro',quiz:'Experto en decisiones'};
 if(mapping[name]&&!state.badges.includes(mapping[name]))state.badges.push(mapping[name]);
 save();
}
renderProgress();
$('#menuToggle').addEventListener('click',()=>$('#mainNav').classList.toggle('show'));
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('show')));
$$('.topic-tab').forEach(b=>b.addEventListener('click',()=>{
 $$('.topic-tab').forEach(x=>x.classList.toggle('active',x===b));
 $$('.topic-panel').forEach(x=>x.classList.toggle('active',x.id===b.dataset.topic));
}));
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>$('#'+b.dataset.open).classList.add('open')));
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('.modal').classList.remove('open')));
$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')}));
$$('[data-complete]').forEach(b=>b.addEventListener('click',()=>{award(b.dataset.complete,2,10);b.textContent='¡Tema completado! ✓';b.disabled=true}));

// Shop game
const products=[['🍎','Manzana',2000],['🧃','Jugo',3000],['📓','Cuaderno',4000],['🍪','Galletas',2500],['✏️','Lápiz',1500]];
$('#shopGrid').innerHTML=products.map((p,i)=>`<div class="shop-item"><span>${p[0]}</span><label>${p[1]}<small>${money(p[2])}</small></label><input type="number" min="0" max="10" value="0" data-price="${p[2]}" aria-label="Cantidad de ${p[1]}"></div>`).join('');
function money(n){return '$'+Number(n).toLocaleString('es-CO')}
function updateShop(){let total=$$('#shopGrid input').reduce((s,i)=>s+(+i.value||0)*(+i.dataset.price),0);$('#shopTotal').textContent=money(total);$('#shopRemaining').textContent=money(10000-total);$('#shopRemaining').style.color=total>10000?'#c44':'#23885e'}
$$('#shopGrid input').forEach(i=>i.addEventListener('input',updateShop));updateShop();
$('#finishShop').addEventListener('click',()=>{let total=$$('#shopGrid input').reduce((s,i)=>s+(+i.value||0)*(+i.dataset.price),0);let msg=$('#shopMessage');if(total===0){msg.textContent='Selecciona al menos un producto.';msg.className='feedback result-bad'}else if(total>10000){msg.textContent='¡Ups! Superaste los $10.000. Intenta elegir otros productos.';msg.className='feedback result-bad'}else{msg.textContent=`¡Muy bien! Gastaste ${money(total)} y te sobraron ${money(10000-total)}. ¡Compra dentro de tu presupuesto!`;msg.className='feedback result-good';award('shop',2,10)}});

// Budget planner
function budgetUpdate(){let vals=['saveAmount','spendAmount','otherAmount'].map(id=>Math.max(0,+$('#'+id).value||0));let total=vals.reduce((a,b)=>a+b,0);$('#budgetTotal').textContent=money(total);$('#budgetLeft').textContent=money(20000-total);$('#budgetLeft').style.color=total===20000?'#23885e':'#c46a35'}
$$('.budget-fields input').forEach(i=>i.addEventListener('input',budgetUpdate));budgetUpdate();
$('#checkBudget').addEventListener('click',()=>{let vals=['saveAmount','spendAmount','otherAmount'].map(id=>Math.max(0,+$('#'+id).value||0));let total=vals.reduce((a,b)=>a+b,0);let msg=$('#budgetMessage');if(total!==20000){msg.textContent=`Tu plan suma ${money(total)}. Ajusta las cantidades hasta completar $20.000.`;msg.className='feedback result-bad'}else if(vals[0]===0){msg.textContent='¡Recuerda reservar una parte para el ahorro y tus metas!';msg.className='feedback result-bad'}else{msg.textContent='¡Excelente planificación! Has distribuido todo tu dinero y reservado una parte para ahorrar.';msg.className='feedback result-good';award('budget',2,10)}});

// Needs and wants classification
const classify=[['Agua','Necesidad'],['Videojuego','Deseo'],['Alimentos','Necesidad'],['Juguete nuevo','Deseo'],['Vivienda','Necesidad'],['Dulces','Deseo']];
let classIndex=0;
function renderClassify(){let [name]=classify[classIndex];$('#classifyGame').innerHTML=`<div class="classify-item"><b>${['💧','🎮','🥗','🧸','🏠','🍬'][classIndex]} ${name}</b><select id="classChoice"><option value="">Elige una categoría</option><option>Necesidad</option><option>Deseo</option></select></div><small>Elemento ${classIndex+1} de ${classify.length}</small>`;$('#classifyFeedback').textContent='';$('#nextClassify').textContent='Comprobar'}
$('#classifyGame').closest('.modal').addEventListener('click',()=>{});
$('#classifyModal').addEventListener('transitionend',()=>{});
$('#classifyModal').querySelector('.modal-card').addEventListener('click',e=>e.stopPropagation());
$('#classifyModal').addEventListener('click',e=>{if(e.target===$('#classifyModal'))$('#classifyModal').classList.remove('open')});
let classScore=0, classChecked=false;
$('#nextClassify').addEventListener('click',()=>{let choice=$('#classChoice')?.value;if(!classChecked){if(!choice){$('#classifyFeedback').textContent='Selecciona una respuesta.';return}if(choice===classify[classIndex][1]){classScore++;$('#classifyFeedback').textContent='¡Correcto! Muy bien pensado.';$('#classifyFeedback').className='feedback result-good'}else{$('#classifyFeedback').textContent=`¡Sigue aprendiendo! ${classify[classIndex][0]} es ${classify[classIndex][1].toLowerCase()}.` ;$('#classifyFeedback').className='feedback result-bad'}classChecked=true;$('#nextClassify').textContent=classIndex===5?'Ver resultado':'Siguiente';return}
 if(classIndex<5){classIndex++;classChecked=false;renderClassify()}else{$('#classifyGame').innerHTML=`<h3>¡Terminaste el reto!</h3><p>Respuestas correctas: ${classScore} de 6.</p>`;$('#classifyFeedback').textContent=classScore>=5?'¡Excelente trabajo, Guardián!':'¡Buen esfuerzo! Repasa las diferencias y vuelve a intentarlo.';$('#nextClassify').textContent='Volver a jugar';$('#nextClassify').onclick=()=>{classIndex=0;classScore=0;classChecked=false;renderClassify();$('#nextClassify').textContent='Comprobar';$('#nextClassify').onclick=null};if(classScore>=5)award('classify',2,10)}
});
renderClassify();

// Forums, saved only in this browser
[['forumOne','answerOne','forum1'],['forumTwo','answerTwo','forum2']].forEach(([formId,outId,key])=>{
 const form=$('#'+formId), area=$('textarea',form), out=$('#'+outId);
 if(localStorage.getItem(key))out.textContent='Tu reflexión guardada: '+localStorage.getItem(key);
 form.addEventListener('submit',e=>{e.preventDefault();localStorage.setItem(key,area.value.trim());out.textContent='✓ Tu reflexión quedó guardada en este dispositivo.';award(key,1,5)});
});

// Quiz
const questions=[
 {q:'¿Para qué utilizamos principalmente el dinero?',a:['Para comprar productos y pagar servicios.','Para jugar únicamente.','Para reemplazar los alimentos.'],c:0,why:'El dinero permite intercambiarlo por productos y servicios.'},
 {q:'¿Cuál de estos ejemplos es una necesidad?',a:['Un videojuego nuevo.','El agua para beber.','Un juguete de colección.'],c:1,why:'El agua es indispensable para vivir y cuidar nuestra salud.'},
 {q:'¿Qué significa ahorrar?',a:['Gastar todo el dinero.','Guardar una parte para utilizarla después.','Comprar sin pensar.'],c:1,why:'Ahorrar es reservar una parte del dinero para el futuro o una meta.'},
 {q:'Si recibes $10.000, ¿qué acción demuestra planificación?',a:['Gastar todo inmediatamente.','Organizar cuánto usar y cuánto guardar.','Comprar lo primero que veas.'],c:1,why:'Planificar es decidir con anticipación cómo utilizar el dinero.'},
 {q:'¿Cuál de estos elementos suele ser un deseo?',a:['La alimentación.','La vivienda.','Un videojuego nuevo.'],c:2,why:'Un videojuego puede gustarnos, pero no es indispensable para vivir.'},
 {q:'¿Qué debemos preguntarnos antes de comprar algo?',a:['¿Lo necesito o simplemente lo quiero?','¿Es lo más caro?','¿Puedo comprar todo?'],c:0,why:'Distinguir necesidades y deseos ayuda a tomar decisiones responsables.'}
];
let qIndex=0, selections=Array(6).fill(null), timeLeft=1200, timerId=null;
function updateAttempts(){$('#attemptsLabel').textContent=`Intentos utilizados: ${state.attempts} de 2.`;$('#startQuiz').disabled=state.attempts>=2||state.quizPassed; if(state.quizPassed)$('#attemptsLabel').textContent='¡Ya aprobaste esta evaluación en este dispositivo!'}
function drawQuestion(){let q=questions[qIndex];$('#questionCount').textContent=`Pregunta ${qIndex+1} de 6` ;$('#questionText').textContent=q.q;$('#answers').innerHTML=q.a.map((a,i)=>`<button class="answer-option ${selections[qIndex]===i?'selected':''}" data-answer="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join('');$$('[data-answer]').forEach(b=>b.addEventListener('click',()=>{selections[qIndex]=+b.dataset.answer;drawQuestion()}));$('#quizBar').style.width=((qIndex+1)/6*100)+'%';$('#prevQuestion').disabled=qIndex===0;$('#nextQuestion').classList.toggle('hidden',qIndex===5);$('#finishQuiz').classList.toggle('hidden',qIndex!==5)}
function endQuiz(timeout=false){clearInterval(timerId);let correct=questions.reduce((s,q,i)=>s+(selections[i]===q.c?1:0),0);let pct=Math.round(correct/6*100);$('#quizArea').classList.add('hidden');$('#quizResult').classList.remove('hidden');let passed=pct>=80;$('#quizResult').innerHTML=`<div class="quiz-mascot">${passed?'🏆':'🌱'}</div><h3>${passed?'¡Felicitaciones, Guardián!':'¡Buen intento! Sigue aprendiendo.'}</h3><p>Tu resultado: <b>${correct} de 6 respuestas correctas (${pct} %)</b>.</p>${timeout?'<p>El tiempo terminó.</p>':''}<div class="answers">${questions.map((q,i)=>`<div class="answer-option">${i+1}. ${q.why} <b>${selections[i]===q.c?'✓ Correcto':'✗ Para repasar'}</b></div>`).join('')}</div><p>${passed?'Has alcanzado el 80 % necesario para aprobar.':'Necesitas al menos 80 %. Puedes revisar los temas e intentar nuevamente si te queda un intento.'}</p><button class="btn btn-primary" id="quizAgain">${passed?'Volver al curso':'Revisar resultado'}</button>`;if(passed){state.quizPassed=true;award('quiz',5,20)}else save();$('#quizAgain').addEventListener('click',()=>{$('#quizResult').classList.add('hidden');$('#quizIntro').classList.remove('hidden');updateAttempts()})}
$('#startQuiz').addEventListener('click',()=>{if(state.attempts>=2||state.quizPassed)return;state.attempts++;save();qIndex=0;selections=Array(6).fill(null);timeLeft=1200;$('#quizIntro').classList.add('hidden');$('#quizResult').classList.add('hidden');$('#quizArea').classList.remove('hidden');drawQuestion();clearInterval(timerId);timerId=setInterval(()=>{timeLeft--;$('#timer').textContent=`${String(Math.floor(timeLeft/60)).padStart(2,'0')}:${String(timeLeft%60).padStart(2,'0')}`;if(timeLeft<=0)endQuiz(true)},1000);$('#timer').textContent='20:00';updateAttempts()});
$('#prevQuestion').addEventListener('click',()=>{if(qIndex>0){qIndex--;drawQuestion()}});
$('#nextQuestion').addEventListener('click',()=>{if(qIndex<5){qIndex++;drawQuestion()}});
$('#finishQuiz').addEventListener('click',()=>{if(selections.some(x=>x===null)){alert('Responde las seis preguntas antes de finalizar.');return}endQuiz(false)});
updateAttempts();
$('#resetProgress').addEventListener('click',()=>{if(confirm('¿Quieres reiniciar el progreso, las respuestas guardadas y los intentos de evaluación de este dispositivo?')){localStorage.removeItem(KEY);localStorage.removeItem('forum1');localStorage.removeItem('forum2');location.reload()}});
