(()=>{
const $=id=>document.getElementById(id);
const agents=[
["","Roteirista","Transforma a ideia inicial em premissa, conflito e estrutura da história."],
["","Diretor","Define o tom, a linguagem visual e a visão criativa do anime."],
["","Personagens","Organiza protagonistas, aliados, antagonistas e suas motivações."],
["","Mundos","Planeja lugares, culturas, regras e cenários do universo."],
["","Diálogos","Estrutura conversas, personalidade de fala e momentos importantes."],
["","Storyboard","Divide a história em cenas e quadros planejados."],
["","Animador","Planeja movimentos, ações e continuidade entre quadros."],
["","Câmera","Define enquadramentos, planos e movimentos de câmera."],
["","Áudio","Lista necessidades de trilha, efeitos e ambiente sonoro."],
["","Editor","Organiza cenas, ritmo, sequência e montagem do episódio."]
];
let projects=load(),current=null;
const agentIcon=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${["<path d='M4 5h16v14H4zM7 9h10M7 13h7'/>","<circle cx='12' cy='12' r='8'/><path d='M12 4v16M4 12h16'/>","<circle cx='12' cy='8' r='3'/><path d='M5 20c0-4 2-6 7-6s7 2 7 6'/>","<path d='m3 18 6-12 5 8 3-5 4 9z'/>","<path d='M4 5h16v12H9l-5 3zM8 9h8'/>","<rect x='4' y='4' width='16' height='16'/><path d='M4 10h16M10 10v10'/>","<path d='M4 18 9 6l4 12 3-8 4 8'/>","<circle cx='12' cy='12' r='8'/><circle cx='12' cy='12' r='3'/>","<path d='M4 14V9a2 2 0 0 1 4 0v5M8 12h8M16 9a2 2 0 0 1 4 0v5'/>","<rect x='3' y='5' width='18' height='14'/><path d='m10 9 5 3-5 3z'/>"][i]}</svg>`;
function load(){try{return JSON.parse(localStorage.getItem("drip-anime-projects-v1"))||[]}catch{return[]}}
function save(){localStorage.setItem("drip-anime-projects-v1",JSON.stringify(projects))}
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function show(page){["home","agents","studio"].forEach(p=>$ (p+"Page").classList.toggle("hidden",p!==page));document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("pageTitle").textContent=page==="home"?"Seu universo começa aqui":page==="agents"?"Equipe de agentes":"Estúdio de produção"}
function renderAgents(){const markup=agents.map((a,i)=>'<article class="agent-card"><div class="agent-icon">'+agentIcon(i)+'</div><div><h4>'+(i+1)+'. '+a[1]+'</h4><p>'+a[2]+'</p></div></article>').join("");$("agentGrid").innerHTML=markup;$("agentPreview").innerHTML=agents.slice(0,5).map((a,i)=>'<div class="agent-chip">'+agentIcon(i)+'<b>'+a[1]+'</b></div>').join("")}
function renderProjects(){$("projectCount").textContent=projects.length+" projeto(s)";$("projectList").innerHTML=projects.length?projects.map((p,i)=>'<article class="project-card" data-index="'+i+'"><div class="project-thumb">▶</div><h4>'+esc(p.name)+'</h4><p>'+esc(p.genre||"Anime")+" · "+new Date(p.updated||Date.now()).toLocaleDateString("pt-BR")+'</p></article>').join(""):'<div class="empty-state"><span>▧</span><b>Nenhum projeto ainda</b><p>Crie seu primeiro anime para começar.</p></div>';document.querySelectorAll(".project-card").forEach(el=>el.onclick=()=>openProject(+el.dataset.index))}
function openProject(i){current=projects[i];$("animeName").value=current.name;$("animeIdea").value=current.idea;$("animeGenre").value=current.genre||"Aventura";$("animeFormat").value=current.format||"Episódio";$("studioTitle").textContent=current.name;show("studio");if(current.plan)renderPlan(current.plan)}
function newProject(name="",idea=""){current={name,idea,genre:"Aventura",format:"Episódio",updated:Date.now()};$("animeName").value=name;$("animeIdea").value=idea;$("animeGenre").value="Aventura";$("animeFormat").value="Episódio";$("studioTitle").textContent=name||"Novo projeto";$("productionOutput").innerHTML="";$("pipeline").innerHTML='<div class="pipeline-empty">Preencha a ideia do seu anime e inicie o fluxo para ver as etapas aqui.</div>';show("studio")}
function buildPlan(name,idea,genre,format){const clean=idea.trim();const premise=clean.split(/[.!?\n]/).filter(Boolean)[0]||"Uma jornada começa quando o protagonista encontra um desafio inesperado.";const sentences=clean.split(/[.!?\n]/).map(s=>s.trim()).filter(Boolean);const protagonist=sentences.find(s=>/protagon|herói|hero|garoto|garota|jovem|menino|menina/i.test(s))||"Protagonista a definir com base na ideia do criador.";const goal=sentences.find(s=>/quer|precisa|busca|objetivo|missão|deve/i.test(s))||"Objetivo principal a desenvolver durante a escrita.";const scenes=[["Abertura","Apresente o mundo e mostre uma imagem que desperte curiosidade."],["Incidente","Algo muda a rotina do protagonista e apresenta o conflito."],["Decisão","O protagonista escolhe agir e define seu primeiro objetivo."],["Obstáculo","Surge uma dificuldade que revela personalidade e riscos."],["Gancho final","Feche com uma descoberta ou pergunta que convide ao próximo episódio."]];return {premise,protagonist,goal,scenes,genre,format,name}}
function renderPlan(p){$("pipeline").innerHTML=agents.map((a,i)=>'<div class="pipeline-step"><b>'+(i+1)+'. '+a[1]+'</b><span>Plano organizado</span></div>').join("");$("productionOutput").innerHTML='<div class="output-block"><h4>Roteirista · Premissa</h4><p>'+esc(p.premise)+'</p></div><div class="output-block"><h4>Personagens · Protagonista</h4><p>'+esc(p.protagonist)+'</p></div><div class="output-block"><h4>Diretor · Objetivo central</h4><p>'+esc(p.goal)+'</p></div><div class="output-block"><h4>Storyboard · Estrutura inicial de cenas</h4><p>'+p.scenes.map((s,i)=>(i+1)+'. '+s[0]+': '+s[1]).join("\n")+'</p></div><div class="notice"><b>Plano inicial criado</b><p>Este resultado é uma estrutura automática baseada no texto fornecido, não uma geração feita por um modelo de IA. Você pode editar a ideia e executar novamente.</p></div>'}
function showSignedIn(user){$("profileName").textContent=user.name||"Conta Google";$("auth").classList.add("hidden");$("app").classList.remove("hidden");renderProjects()}
function showGoogleFallback(message){
  const slot=$("googleButton");
  if(!slot)return;
  slot.innerHTML='<button type="button" class="google-login-fallback" id="googleLoginFallback"><span class="google-g-mark" aria-hidden="true">G</span><span>Entrar com Google</span></button>';
  $("googleLoginFallback").onclick=()=>{
    $("authMessage").textContent=message;
    const cfg=window.DRIP_CONFIG||{};
    if(cfg.googleClientId&&!cfg.googleClientId.includes("COLOQUE_")&&window.google?.accounts?.id){
      window.google.accounts.id.prompt();
    }
  };
}
async function restoreSession(cfg){if(!cfg.sessionEndpoint||cfg.sessionEndpoint.includes("SEU-BACKEND"))return false;try{const response=await fetch(cfg.sessionEndpoint,{method:"GET",credentials:"include",cache:"no-store",headers:{"Accept":"application/json"}});if(!response.ok)return false;const data=await response.json();if(!data.user)return false;showSignedIn(data.user);return true}catch{return false}}
function initGoogle(){
  const cfg=window.DRIP_CONFIG||{};
  const configured=!!(cfg.googleClientId&&!cfg.googleClientId.includes("COLOQUE_")&&cfg.authEndpoint&&!cfg.authEndpoint.includes("SEU-BACKEND")&&cfg.sessionEndpoint&&!cfg.sessionEndpoint.includes("SEU-BACKEND"));
  const setupMessage="O login real precisa de um Client ID OAuth válido e de um backend HTTPS. O botão não pode autenticar enquanto esses dados não forem configurados.";
  if(!configured){
    showGoogleFallback(setupMessage);
    $("authMessage").textContent="Login seguro ainda não configurado: falta o Client ID público do Google e o servidor de autenticação.";
    return;
  }
  const start=async()=>{
    if(await restoreSession(cfg))return;
    let attempts=0;
    const waitForGoogle=()=>{
      if(window.google?.accounts?.id){
        google.accounts.id.initialize({client_id:cfg.googleClientId,callback:async response=>{
          try{
            const result=await fetch(cfg.authEndpoint,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({credential:response.credential})});
            if(!result.ok)throw new Error("auth");
            const data=await result.json();
            if(!data.user)throw new Error("session");
            showSignedIn(data.user);
          }catch(error){console.error(error);$("authMessage").textContent="O servidor não conseguiu validar a sessão. Tente novamente."}
        }});
        $("googleButton").innerHTML="";
        google.accounts.id.renderButton($("googleButton"),{theme:"outline",size:"large",shape:"pill",text:"continue_with",width:280});
        return;
      }
      attempts++;
      if(attempts<40){setTimeout(waitForGoogle,250);return}
      showGoogleFallback("O serviço do Google não carregou. Verifique a conexão e tente novamente.");
      $("authMessage").textContent="Não foi possível carregar o botão oficial do Google. Recarregue a página e tente novamente.";
    };
    waitForGoogle();
  };
  start();
}

document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>show(b.dataset.page));document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>show(b.dataset.go));
$("createProject").onclick=()=>$("modal").classList.remove("hidden");$("closeModal").onclick=()=>$("modal").classList.add("hidden");
$("startQuick").onclick=()=>{const n=$("quickName").value.trim(),i=$("quickIdea").value.trim();if(!n){alert("Dê um nome ao projeto.");return}newProject(n,i);$("modal").classList.add("hidden");$("quickName").value="";$("quickIdea").value=""};
$("backHome").onclick=()=>{if(current){current.name=$("animeName").value.trim()||"Anime sem título";current.idea=$("animeIdea").value;current.genre=$("animeGenre").value;current.format=$("animeFormat").value;current.updated=Date.now();const idx=projects.findIndex(p=>p.id===current.id);if(idx>=0)projects[idx]=current;else{current.id=Date.now();projects.unshift(current)}save()}renderProjects();show("home")};
$("runAgents").onclick=()=>{const name=$("animeName").value.trim(),idea=$("animeIdea").value.trim();if(!name||!idea){alert("Preencha o nome e a ideia principal do anime.");return}const plan=buildPlan(name,idea,$("animeGenre").value,$("animeFormat").value);current={...(current||{}),id:current?.id||Date.now(),name,idea,genre:plan.genre,format:plan.format,plan,updated:Date.now()};const idx=projects.findIndex(p=>p.id===current.id);if(idx>=0)projects[idx]=current;else projects.unshift(current);save();$("studioTitle").textContent=name;renderPlan(plan)};
$("accountButton").onclick=()=>alert("Você está explorando a demonstração. A conta Google será ativada depois da configuração OAuth e do backend.");
function drawAnimatic(ms){const canvas=$("animaticCanvas"),ctx=canvas.getContext("2d"),scenes=current&&current.plan&&current.plan.scenes;if(!scenes)return;const i=Math.floor(ms/2500)%scenes.length,scene=scenes[i],progress=(ms%2500)/2500;ctx.fillStyle="#111";ctx.fillRect(0,0,960,540);ctx.strokeStyle="#777";ctx.strokeRect(42,42,876,456);ctx.fillStyle="#aaa";ctx.font="bold 18px system-ui";ctx.fillText("DRIPNANIMATOR / STORYBOARD",78,92);ctx.fillStyle="#fff";ctx.font="bold 48px system-ui";ctx.fillText((current.name||"ANIME").slice(0,26),78,210);ctx.fillStyle="#ccc";ctx.font="30px system-ui";ctx.fillText(scene[0],78,285);ctx.font="21px system-ui";ctx.fillText(scene[1].slice(0,65),78,345);ctx.fillStyle="#777";ctx.fillRect(78,420,800,5);ctx.fillStyle="#fff";ctx.fillRect(78,420,800*progress,5)}
let animFrame=0,animStart=0;
function startAnimatic(){if(!current||!current.plan)return;cancelAnimationFrame(animFrame);animStart=performance.now();const tick=now=>{drawAnimatic(now-animStart);animFrame=requestAnimationFrame(tick)};animFrame=requestAnimationFrame(tick);$("renderMessage").textContent="Prévia animada do storyboard em execução."}
function exportAnimatic(){const canvas=$("animaticCanvas");if(!canvas.captureStream||!window.MediaRecorder){$("renderMessage").textContent="Gravação de vídeo não suportada neste navegador.";return}startAnimatic();const rec=new MediaRecorder(canvas.captureStream(30));const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.onstop=()=>{const url=URL.createObjectURL(new Blob(chunks,{type:"video/webm"})),link=document.createElement("a");link.href=url;link.download=(current.name||"anime")+"-animatic.webm";link.click();URL.revokeObjectURL(url);$("renderMessage").textContent="Prévia WebM exportada. Isto é um animatic de storyboard, não um episódio gerado por IA."};rec.start();$("renderMessage").textContent="Gravando prévia por 15 segundos...";setTimeout(()=>{if(rec.state!=="inactive")rec.stop()},15000)}
$("renderAnimatic").onclick=startAnimatic;$("downloadVideo").onclick=exportAnimatic;
const originalRun=$("runAgents").onclick;$("runAgents").addEventListener("click",()=>setTimeout(()=>{if(current&&current.plan){$("renderAnimatic").disabled=false;$("downloadVideo").disabled=false}},0));
renderAgents();renderProjects();
$("experimentButton").addEventListener("click",()=>{
  $("profileName").textContent="Visitante";
  $("auth").classList.add("hidden");
  $("app").classList.remove("hidden");
  renderProjects();
  show("home");
});

/* Assistente guiado e apresentação da prévia de produção */
const wizardSteps=[
  {key:"name",question:"Qual será o título do seu anime?",type:"text",placeholder:"Digite o título do anime",label:"Título"},
  {key:"idea",question:"Como é a história do seu anime?",type:"textarea",placeholder:"Descreva o protagonista, o mundo e o que acontece...",label:"Descrição"},
  {key:"genre",question:"Qual é o gênero principal?",type:"select",options:["Aventura","Fantasia","Ação","Comédia","Drama","Ficção científica"],label:"Gênero"},
  {key:"format",question:"O que você quer criar?",type:"select",options:["Episódio","Filme","Curta","Série"],label:"Formato"},
  {key:"duration",question:"Qual será a duração pretendida?",type:"select",options:[["60","Até 1 minuto"],["300","Até 5 minutos"],["720","Até 12 minutos"],["1440","Até 24 minutos"],["1800","Até 30 minutos"],["3600","Até 1 hora"]],label:"Duração"}
];
let wizardIndex=0;
const wizardAnswers={name:"",idea:"",genre:"Aventura",format:"Episódio",duration:"60"};
let finalVideoUrl="";
function renderWizard(){
  const step=wizardSteps[wizardIndex];
  $("wizardCount").textContent="PERGUNTA "+(wizardIndex+1)+" DE "+wizardSteps.length;
  $("wizardQuestion").textContent=step.question;
  $("wizardProgress").style.width=((wizardIndex+1)/wizardSteps.length*100)+"%";
  $("wizardBack").disabled=wizardIndex===0;
  $("wizardNext").textContent=wizardIndex===wizardSteps.length-1?"Criar meu anime":"Próxima pergunta";
  let field="";
  if(step.type==="textarea") field='<textarea id="wizardField" rows="5" placeholder="'+step.placeholder+'">'+esc(wizardAnswers[step.key])+'</textarea>';
  else if(step.type==="select"){
    const opts=step.options.map(o=>{const val=Array.isArray(o)?o[0]:o;const label=Array.isArray(o)?o[1]:o;const selected=wizardAnswers[step.key]===val?" selected":"";return '<option value="'+esc(val)+'"'+selected+'>'+esc(label)+'</option>'}).join("");
    field='<select id="wizardField">'+opts+'</select>';
  }else field='<input id="wizardField" type="text" maxlength="48" placeholder="'+step.placeholder+'" value="'+esc(wizardAnswers[step.key])+'">';
  $("wizardAnswer").innerHTML=field;
  $("wizardHistory").innerHTML=wizardSteps.slice(0,wizardIndex).map(s=>'<div class="wizard-answer-row"><span>'+s.label+'</span><b>'+esc(wizardAnswers[s.key])+'</b></div>').join("");
}
function startGuidedCreation(){
  wizardIndex=0;
  Object.assign(wizardAnswers,{name:"",idea:"",genre:"Aventura",format:"Episódio",duration:"60"});
  renderWizard();
  $("animeProduction").classList.add("hidden");
}
$("wizardNext").addEventListener("click",()=>{
  const step=wizardSteps[wizardIndex],field=$("wizardField");
  const value=field.value.trim();
  if((step.key==="name"||step.key==="idea")&&!value){field.focus();field.classList.add("field-error");return}
  wizardAnswers[step.key]=value;
  if(wizardIndex<wizardSteps.length-1){wizardIndex++;renderWizard();return}
  $("animeName").value=wizardAnswers.name;
  $("animeIdea").value=wizardAnswers.idea;
  $("animeGenre").value=wizardAnswers.genre;
  $("animeFormat").value=wizardAnswers.format;
  $("videoDuration").value=wizardAnswers.duration;
  $("studioTitle").textContent=wizardAnswers.name;
  $("runAgents").click();
  startProductionPreview();
});
$("wizardBack").addEventListener("click",()=>{
  if(wizardIndex>0){wizardAnswers[wizardSteps[wizardIndex].key]=$("wizardField").value.trim();wizardIndex--;renderWizard()}
});
function createAnimeCover(){
  const title=esc(wizardAnswers.name||"Meu anime").slice(0,42);
  const description=esc((wizardAnswers.idea||"Uma nova história está começando.").slice(0,110));
  const genre=esc(wizardAnswers.genre||"Aventura").toUpperCase();
  $("animeLogoArtwork").innerHTML='<svg viewBox="0 0 640 360" role="img" aria-label="Arte de apresentação de '+title+'"><defs><linearGradient id="coverGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#090909"/><stop offset="1" stop-color="#555"/></linearGradient><radialGradient id="coverGlow"><stop offset="0" stop-color="#999" stop-opacity=".65"/><stop offset="1" stop-color="#222" stop-opacity="0"/></radialGradient></defs><rect width="640" height="360" fill="url(#coverGradient)"/><circle cx="480" cy="115" r="190" fill="url(#coverGlow)"/><circle cx="480" cy="115" r="106" fill="none" stroke="#aaa" stroke-opacity=".45"/><circle cx="480" cy="115" r="130" fill="none" stroke="#ddd" stroke-opacity=".22" stroke-dasharray="3 10"/><path d="M0 285 Q160 210 320 280 T640 260 V360 H0Z" fill="#050505" opacity=".8"/><text x="48" y="70" fill="#bbb" font-size="13" letter-spacing="4">DRIPNANIMATOR ORIGINAL</text><text x="48" y="205" fill="#fff" font-size="46" font-weight="800">'+title+'</text><text x="50" y="242" fill="#ccc" font-size="15" letter-spacing="3">'+genre+'</text><text x="50" y="300" fill="#ddd" font-size="13">'+description+'</text></svg>';
}
function startProductionPreview(){
  $("animeProduction").classList.remove("hidden");
  $("videoReadyNotice").classList.add("hidden");
  $("animeLogoButton").disabled=true;
  $("productionPercent").textContent="0%";
  $("productionProgressBar").style.width="0%";
  $("productionProgressLabel").textContent="Preparando a prévia";
  $("productionActivity").textContent="Organizando o roteiro e as informações do anime...";
  const duration=Number(wizardAnswers.duration||60),clips=Math.ceil(duration/5);
  $("productionEstimate").textContent="Plano do episódio: "+clips.toLocaleString("pt-BR")+" clipes de 5 segundos. O indicador acompanha a criação desta prévia de storyboard.";
  createAnimeCover();
  if(!window.MediaRecorder||!$("animaticCanvas").captureStream){
    $("productionActivity").textContent="Este navegador não oferece suporte à gravação da prévia.";
    $("productionProgressLabel").textContent="Renderização indisponível";
    return;
  }
  if(!current||!current.plan){$("productionActivity").textContent="Não foi possível preparar o storyboard.";return}
  cancelAnimationFrame(animFrame);
  const canvas=$("animaticCanvas");
  const stream=canvas.captureStream(30);
  let recorder;
  try{recorder=new MediaRecorder(stream,{mimeType:"video/webm"})}catch{recorder=new MediaRecorder(stream)}
  const chunks=[];
  const started=performance.now();
  const totalMs=15000;
  const update=()=>{
    const elapsed=Math.min(performance.now()-started,totalMs);
    const pct=Math.min(99,Math.floor(elapsed/totalMs*100));
    $("productionPercent").textContent=pct+"%";
    $("productionProgressBar").style.width=pct+"%";
    $("productionProgressLabel").textContent="Renderizando prévia";
    $("productionActivity").textContent=elapsed<4000?"Preparando a sequência de cenas...":elapsed<8500?"Montando os quadros do storyboard...":elapsed<12000?"Sincronizando a sequência visual...":"Finalizando o arquivo de vídeo...";
    drawAnimatic(elapsed);
    if(elapsed<totalMs)requestAnimationFrame(update);
  };
  recorder.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  recorder.onstop=()=>{
    stream.getTracks().forEach(track=>track.stop());
    const blob=new Blob(chunks,{type:"video/webm"});
    if(finalVideoUrl)URL.revokeObjectURL(finalVideoUrl);
    finalVideoUrl=URL.createObjectURL(blob);
    $("finalAnimeVideo").src=finalVideoUrl;
    $("productionPercent").textContent="100%";
    $("productionProgressBar").style.width="100%";
    $("productionProgressLabel").textContent="Prévia concluída";
    $("productionActivity").textContent="A prévia do storyboard está pronta. Toque na logo para assistir.";
    $("videoReadyNotice").classList.remove("hidden");
    $("animeLogoButton").disabled=false;
    $("renderMessage").textContent="Prévia WebM pronta. Não é um episódio completo gerado por IA.";
  };
  recorder.start(250);
  requestAnimationFrame(update);
  setTimeout(()=>{if(recorder.state!=="inactive")recorder.stop()},totalMs);
}
$("animeLogoButton").addEventListener("click",()=>{
  if(!finalVideoUrl)return;
  $("videoModal").classList.remove("hidden");
  $("finalAnimeVideo").play().catch(()=>{});
});
$("closeVideoModal").addEventListener("click",()=>{
  $("finalAnimeVideo").pause();
  $("videoModal").classList.add("hidden");
});
$("videoModal").addEventListener("click",e=>{
  if(e.target===$("videoModal")){$("finalAnimeVideo").pause();$("videoModal").classList.add("hidden")}
});
$("downloadFinalVideo").addEventListener("click",()=>{
  if(!finalVideoUrl)return;
  const a=document.createElement("a");
  a.href=finalVideoUrl;
  a.download=(wizardAnswers.name||"anime").replace(/[^a-z0-9-_]/gi,"-")+"-previa.webm";
  document.body.appendChild(a);a.click();a.remove();
});
$("createProject").onclick=()=>{newProject();startGuidedCreation()};
$("startQuick").addEventListener("click",()=>setTimeout(startGuidedCreation,0));
renderWizard();

if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();