(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const STORAGE = 'guardianesDineroV1';
  const defaultState = {name:'', completed:[], stars:0, reflections:{}, quizAttempts:{quiz1:0,quiz2:0}, quizBest:{}};
  let state = {...defaultState};
  try { state = {...defaultState, ...JSON.parse(localStorage.getItem(STORAGE) || '{}')}; } catch(e) {}
  const save = () => { try { localStorage.setItem(STORAGE, JSON.stringify(state)); } catch(e) {} updateProgress(); };
  const money = n => '$' + Number(n).toLocaleString('es-CO');
  const toast = msg => { const el=$('#toast'); el.textContent=msg; el.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(()=>el.classList.remove('show'),2600); };
  const completedTotal = () => state.completed.length;
  function updateProgress(){
    const total=9, done=Math.min(completedTotal(),total), pct=Math.round(done/total*100);
    $('#progressPercent').textContent=pct+'%'; $('#progressBar').style.width=pct+'%';
    $('#completedCount').textContent=done; $('#starCount').textContent=state.stars;
    $$('.mark-complete').forEach(b=>{if(state.completed.includes(b.dataset.complete)){b.textContent='Completado ✓';b.classList.add('completed-btn');}});
  }
  function showPage(name){
    const id=name==='inicio'?'inicio':name;
    $$('.page').forEach(p=>p.classList.toggle('active-page',p.id==='page-'+id));
    $$('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.nav===id || (id==='tema1'&&a.dataset.nav==='tema1') || (id==='tema2'&&a.dataset.nav==='tema2')));
    const labels={inicio:'Inicio',ruta:'Ruta de aprendizaje',tema1:'Descubriendo el dinero',tema2:'Lo necesito o lo quiero',evaluaciones:'Evaluaciones',recursos:'Biblioteca de recursos'};
    $('#pageCrumb').textContent=labels[id]||'Inicio';
    $('#sidebar').classList.remove('open');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function route(){
    const hash=(location.hash||'#inicio').slice(1);
    const valid=['inicio','ruta','tema1','tema2','evaluaciones','recursos'];
    showPage(valid.includes(hash)?hash:'inicio');
  }
  window.addEventListener('hashchange',route); route();
  $('#menuToggle').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));

  // Welcome is optional; the course is fully open without an account.
  if(!sessionStorage.getItem('gdWelcomeSeen')) $('#welcomeModal').classList.remove('hidden');
  $('#closeWelcome').addEventListener('click',()=>{sessionStorage.setItem('gdWelcomeSeen','1');$('#welcomeModal').classList.add('hidden');});
  $('#startWelcome').addEventListener('click',()=>{const name=$('#studentName').value.trim();if(name){state.name=name;save();}sessionStorage.setItem('gdWelcomeSeen','1');$('#welcomeModal').classList.add('hidden');toast(name?`¡Bienvenido, ${name}!`:'¡Tu aventura comienza!');});
  if(state.name) $('#studentName').value=state.name;

  // Tabs and lesson completion.
  $$('.lesson-tab').forEach(btn=>btn.addEventListener('click',()=>{
    $$('.lesson-tab').forEach(x=>x.classList.toggle('selected',x===btn));
    $$('.lesson-pane').forEach(x=>x.classList.toggle('show',x.id==='lesson-'+btn.dataset.lesson));
  }));
  $$('.mark-complete').forEach(btn=>btn.addEventListener('click',()=>{
    const key=btn.dataset.complete;if(!state.completed.includes(key)){state.completed.push(key);state.stars+=10;save();toast('¡Misión completada! Ganaste 10 estrellas.');}
    btn.textContent='Completado ✓';btn.classList.add('completed-btn');
  }));

  // Reflection storage on this browser.
  $$('.save-reflection').forEach(btn=>{
    const id=btn.dataset.reflection;if(state.reflections[id]) $('#'+id).value=state.reflections[id];
    btn.addEventListener('click',()=>{state.reflections[id]=$('#'+id).value.trim();save();$('#'+id+'Status').textContent='Guardado en este dispositivo.';});
  });
  if(state.reflections.forumText) $('#forumText').value=state.reflections.forumText;
  $('#saveForum').addEventListener('click',()=>{state.reflections.forumText=$('#forumText').value.trim();save();$('#forumStatus').textContent=' Reflexión guardada en este dispositivo.';toast('Tu reflexión quedó guardada.');});

  // Virtual shop with $10,000 COP budget.
  const products=[['Manzana','🍎',2000],['Jugo','🧃',3000],['Cuaderno','📓',4000],['Galletas','🍪',2500],['Lápiz','✏️',1500]];
  let cart=new Set();
  function renderShop(){
    $('#productGrid').innerHTML=products.map((p,i)=>`<div class="product"><div class="emoji">${p[1]}</div><b>${p[0]}</b><small>${money(p[2])}</small><button data-product="${i}" class="${cart.has(i)?'added':''}">${cart.has(i)?'Agregado ✓':'Agregar +'}</button></div>`).join('');
    const total=[...cart].reduce((s,i)=>s+products[i][2],0);
    $('#shopTotal').textContent=money(total);$('#shopRemaining').textContent=money(10000-total);
    $('#shopRemaining').style.color=total>10000?'#bd594e':'#26845f';
    $$('#productGrid button').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.product;cart.has(i)?cart.delete(i):cart.add(i);renderShop();}));
  }
  renderShop();
  $('#checkShop').addEventListener('click',()=>{
    const total=[...cart].reduce((s,i)=>s+products[i][2],0);
    $('#shopFeedback').textContent=total===0?'Selecciona al menos un producto.':total>10000?'¡Te pasaste del presupuesto! Quita algún producto e inténtalo de nuevo.':`¡Muy bien! Gastaste ${money(total)} y te sobraron ${money(10000-total)}.`;
    if(total>0&&total<=10000){if(!state.completed.includes('shop')){state.completed.push('shop');state.stars+=10;save();}toast('¡Compra dentro del presupuesto!');}
  });
  $('#resetShop').addEventListener('click',()=>{cart.clear();renderShop();$('#shopFeedback').textContent='¡Elige los productos que deseas llevar!';});

  // Budget planner: three sliders must total exactly $20,000.
  const ranges=['save','need','want'];
  function updateBudget(){
    const vals=ranges.map(k=>+$('#'+k+'Range').value),sum=vals.reduce((a,b)=>a+b,0);
    ranges.forEach((k,i)=>$('#'+k+'Out').textContent=money(vals[i]));
    $('#budgetSum').textContent=money(sum);$('#budgetSum').style.color=sum===20000?'#25845f':'#bd7b38';
    $('#budgetSave').style.width=vals[0]/20000*100+'%';$('#budgetNeed').style.width=vals[1]/20000*100+'%';$('#budgetWant').style.width=vals[2]/20000*100+'%';
    $('#budgetFeedback').textContent=sum===20000?'¡Muy bien! Has distribuido todo tu dinero.':sum<20000?`Te faltan ${money(20000-sum)} por distribuir.`:`Te excediste por ${money(sum-20000)}. Ajusta las cantidades.`;
    return sum;
  }
  ranges.forEach(k=>$('#'+k+'Range').addEventListener('input',updateBudget));updateBudget();
  $('#saveBudget').addEventListener('click',()=>{if(updateBudget()!==20000){toast('Ajusta el presupuesto para que sume $20.000.');return;}state.reflections.budget=ranges.map(k=>k+': '+$('#'+k+'Out').textContent).join(' · ');if(!state.completed.includes('budget')){state.completed.push('budget');state.stars+=10;}save();toast('¡Planificación guardada!');});

  // Needs vs wants sorting.
  const classify=[['Agua potable','💧','need'],['Un videojuego nuevo','🎮','want'],['Alimentación diaria','🥗','need'],['Un juguete de moda','🧸','want'],['Útiles escolares necesarios','📚','need']];
  const chosen={};
  $('#classifyGame').innerHTML=classify.map((x,i)=>`<div class="classify-item" data-row="${i}"><div><span class="classify-emoji">${x[1]}</span><span><b>${x[0]}</b><small>¿Cómo lo clasificarías?</small></span></div><div class="classify-options"><button data-choice="need">Necesidad</button><button data-choice="want">Deseo</button></div></div>`).join('');
  $$('.classify-item').forEach(row=>$$('button',row).forEach(b=>b.addEventListener('click',()=>{const i=+row.dataset.row;chosen[i]=b.dataset.choice;$$('button',row).forEach(x=>x.classList.toggle('selected',x===b));$('#classifyProgress').textContent=Object.keys(chosen).length+' de 5 respondidas';})));
  $('#checkClassify').addEventListener('click',()=>{
    if(Object.keys(chosen).length!==5){$('#classifyFeedback').textContent='Responde las cinco situaciones antes de comprobar.';return;}
    let score=0;classify.forEach((x,i)=>{const row=$(`[data-row="${i}"]`);$$('button',row).forEach(b=>{b.classList.remove('correct','incorrect');if(b.dataset.choice===x[2])b.classList.add('correct');if(b.dataset.choice===chosen[i]&&chosen[i]!==x[2])b.classList.add('incorrect');});if(chosen[i]===x[2])score++;});
    $('#classifyFeedback').textContent=`Obtuviste ${score} de 5 respuestas correctas. ${score===5?'¡Excelente trabajo, guardián!':'Revisa los ejemplos y vuelve a intentarlo.'}`;
    if(score>=4&&!state.completed.includes('classify')){state.completed.push('classify');state.stars+=10;save();toast('¡Reto superado!');}
  });

  // Quiz engine: question banks are original learning checks.
  const quizzes={
    quiz1:{title:'El dinero, el ahorro y la planificación',time:0,limit:0,questions:[
      ['¿Para qué utilizamos principalmente el dinero?', ['Para intercambiarlo por productos y servicios','Para decorar la casa','Para que nunca se termine'],0],
      ['¿Cuál de estos ejemplos representa una forma de dinero?', ['Una hoja de árbol','Una moneda','Una piedra cualquiera'],1],
      ['¿Qué significa ahorrar?', ['Gastar todo el dinero','Guardar una parte para utilizarla después','Prestar siempre todo el dinero'],1],
      ['Si recibes $10.000 y guardas $3.000, ¿cuánto puedes utilizar?', ['$3.000','$10.000','$7.000'],2],
      ['¿Qué hacemos al planificar nuestro dinero?', ['Decidimos con anticipación cómo utilizarlo','Compramos sin mirar los precios','Gastamos primero todo lo que tenemos'],0]
    ]},
    quiz2:{title:'Lo necesito o lo quiero',time:20,limit:2,questions:[
      ['¿Qué es una necesidad?', ['Algo indispensable para vivir bien y estar seguros','Un objeto que está de moda','Cualquier cosa que vemos en una tienda'],0],
      ['¿Cuál de estos elementos es una necesidad básica?', ['Un videojuego nuevo','Agua potable','Un juguete de colección'],1],
      ['¿Cuál de los siguientes es un deseo?', ['Alimentación','Vivienda','Un juguete nuevo'],2],
      ['Antes de comprar algo, ¿qué pregunta nos ayuda a decidir?', ['¿Es el objeto más costoso?','¿Realmente lo necesito o simplemente lo quiero?','¿Puedo comprar dos?'],1],
      ['Si necesitas cuadernos para estudiar y deseas un juguete, ¿qué conviene priorizar?', ['Los cuadernos necesarios','El juguete','Comprar sin revisar el dinero'],0],
      ['¿Qué decisión muestra un consumo responsable?', ['Gastar todo sin pensar','Comprar por impulso','Cubrir las necesidades y planificar los deseos'],2]
    ]}
  };
  let activeQuiz=null,quizTimer=null,remaining=0;
  function startQuiz(id){
    const q=quizzes[id];if(id==='quiz2'&&(state.quizAttempts[id]||0)>=q.limit){toast('Ya utilizaste los dos intentos disponibles.');return;}
    activeQuiz=id;$('#quizPanel').classList.remove('hidden');$('#quizResult').classList.add('hidden');$('#quizTitle').textContent=q.title;
    $('#quizQuestions').innerHTML=q.questions.map((item,i)=>`<div class="question"><h4>${i+1}. ${item[0]}</h4>${item[1].map((a,j)=>`<label><input type="radio" name="q${i}" value="${j}"><span>${String.fromCharCode(65+j)}. ${a}</span></label>`).join('')}</div>`).join('');
    $('#quizProgressBar').style.width='0%';
    $$('#quizQuestions input').forEach(input=>input.addEventListener('change',updateQuizProgress));
    remaining=q.time*60;updateClock();
    if(quizTimer)clearInterval(quizTimer);
    if(q.time){quizTimer=setInterval(()=>{remaining--;updateClock();if(remaining<=0){clearInterval(quizTimer);finishQuiz();}},1000);$('#quizClock').classList.remove('hidden');}else $('#quizClock').classList.add('hidden');
    $('#quizPanel').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function updateClock(){const m=Math.floor(remaining/60),s=remaining%60;$('#quizClock').textContent=`${m}:${String(s).padStart(2,'0')}`;}
  function updateQuizProgress(){const q=quizzes[activeQuiz],answered=q.questions.filter((_,i)=>$(`input[name="q${i}"]:checked`)).length;$('#quizProgressBar').style.width=answered/q.questions.length*100+'%';}
  function finishQuiz(){
    if(!activeQuiz)return;const q=quizzes[activeQuiz];if(quizTimer)clearInterval(quizTimer);
    let score=0;q.questions.forEach((item,i)=>{const selected=$(`input[name="q${i}"]:checked`);if(selected&&+selected.value===item[2])score++;});
    const pct=Math.round(score/q.questions.length*100),passed=pct>=80;
    if(activeQuiz==='quiz2')state.quizAttempts.quiz2=(state.quizAttempts.quiz2||0)+1;
    state.quizBest[activeQuiz]=Math.max(state.quizBest[activeQuiz]||0,pct);
    if(passed&&!state.completed.includes(activeQuiz)){state.completed.push(activeQuiz);state.stars+=15;}
    save();
    $('#quizResult').classList.remove('hidden');$('#quizResult').innerHTML=`<h3>${passed?'¡Excelente trabajo!':'¡Sigue practicando!'}</h3><p>Resultado: <b>${score} de ${q.questions.length} (${pct} %)</b>. ${passed?'Has alcanzado el 80 % o más.':'Repasa los contenidos y vuelve a intentarlo si tienes intentos disponibles.'}</p>${activeQuiz==='quiz2'?`<p>Intentos utilizados: ${state.quizAttempts.quiz2} de 2.</p>`:''}`;
    $('#quizSubmit').disabled=true;$('#quizSubmit').textContent='Evaluación finalizada';
    toast(passed?'¡Evaluación aprobada!':'Evaluación registrada.');
  }
  $$('[data-start-quiz]').forEach(b=>b.addEventListener('click',()=>{startQuiz(b.dataset.startQuiz);$('#quizSubmit').disabled=false;$('#quizSubmit').textContent='Finalizar evaluación';}));
  $('#quizSubmit').addEventListener('click',()=>{if(!activeQuiz)return;const q=quizzes[activeQuiz],answered=q.questions.filter((_,i)=>$(`input[name="q${i}"]:checked`)).length;if(answered<q.questions.length&&!confirm(`Has respondido ${answered} de ${q.questions.length} preguntas. ¿Deseas finalizar de todas formas?`))return;finishQuiz();});
  $('#quizCancel').addEventListener('click',()=>{if(quizTimer)clearInterval(quizTimer);$('#quizPanel').classList.add('hidden');activeQuiz=null;});
  updateProgress();
})();