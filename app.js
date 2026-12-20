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
  {key:"idea",question:"Descreva exatamente o vídeo que você quer criar",type:"textarea",placeholder:"Descreva personagem, cenário, ações em ordem, câmera, estilo visual, iluminação e áudio...",label:"Descrição",references:true},
  {key:"genre",question:"Qual é o gênero principal?",type:"select",options:["Aventura","Fantasia","Ação","Comédia","Drama","Ficção científica"],label:"Gênero"},
  {key:"format",question:"O que você quer criar?",type:"select",options:["Cena","Curta","Sequência multi-shot"],label:"Formato"},
  {key:"quality",question:"Defina a qualidade da geração",type:"quality",label:"Qualidade"}
];
let wizardIndex=0;
const wizardAnswers={name:"",idea:"",genre:"Aventura",format:"Sequência multi-shot",duration:"10",resolution:"3840x2160",aspectRatio:"16:9",fps:"24",quality:"pro"};
let finalVideoUrl="";
let referenceFiles=[];
let generationPoll=null;
function qualityFields(){
  const options=(items,value)=>items.map(([v,l])=>'<option value="'+v+'"'+(value===v?' selected':'')+'>'+l+'</option>').join("");
  const resolution=wizardAnswers.resolution;
  const durations=resolution==="3840x2160"?[["6","6 segundos"],["8","8 segundos"],["10","10 segundos"]]:[["6","6 segundos"],["8","8 segundos"],["10","10 segundos"],["12","12 segundos"],["14","14 segundos"],["16","16 segundos"],["18","18 segundos"],["20","20 segundos"]];
  return '<div class="quality-fields"><label>Resolução<select id="qualityResolution">'+options([["3840x2160","4K · 3840 × 2160"],["1920x1080","Full HD · 1920 × 1080"],["1280x720","HD · 1280 × 720"]],resolution)+'</select></label><label>Duração<select id="qualityDuration">'+options(durations,wizardAnswers.duration)+'</select></label><label>Proporção<select id="qualityRatio">'+options([["16:9","Paisagem · 16:9"],["9:16","Vertical · 9:16"],["1:1","Quadrado · 1:1"]],wizardAnswers.aspectRatio)+'</select></label><label>Quadros por segundo<select id="qualityFps">'+options([["24","24 FPS · Cinematográfico"],["25","25 FPS"],["48","48 FPS"],["50","50 FPS"]],wizardAnswers.fps)+'</select></label><label>Qualidade do modelo<select id="qualityModel">'+options([["fast","Rápido"],["pro","Maior fidelidade"]],wizardAnswers.quality)+'</select></label><p class="tiny">O LTX-2.5 documenta geração 4K em 6–10 segundos. Durações maiores dependem de resoluções menores. Uma solicitação pode incluir vários planos nativos, sem montar clipes separados no site.</p></div>';
}
function saveWizardStep(){
  const step=wizardSteps[wizardIndex];
  if(step.type==="quality"){
    wizardAnswers.resolution=$("qualityResolution").value;
    wizardAnswers.duration=$("qualityDuration").value;
    wizardAnswers.aspectRatio=$("qualityRatio").value;
    wizardAnswers.fps=$("qualityFps").value;
    wizardAnswers.quality=$("qualityModel").value;
    return;
  }
  const field=$("wizardField");
  const value=field.value.trim();
  if((step.key==="name"||step.key==="idea")&&!value){field.focus();field.classList.add("field-error");return false}
  wizardAnswers[step.key]=value;
  return true;
}
function renderWizard(){
  const step=wizardSteps[wizardIndex];
  $("wizardCount").textContent="ETAPA "+(wizardIndex+1)+" DE "+wizardSteps.length;
  $("wizardQuestion").textContent=step.question;
  $("wizardProgress").style.width=((wizardIndex+1)/wizardSteps.length*100)+"%";
  $("wizardBack").disabled=wizardIndex===0;
  $("wizardNext").textContent=wizardIndex===wizardSteps.length-1?"Enviar para geração":"Próxima etapa";
  let field="";
  if(step.type==="textarea")field='<textarea id="wizardField" rows="5" placeholder="'+step.placeholder+'">'+esc(wizardAnswers[step.key])+'</textarea>';
  else if(step.type==="select"){
    const opts=step.options.map(o=>'<option'+(wizardAnswers[step.key]===o?' selected':'')+'>'+esc(o)+'</option>').join("");
    field='<select id="wizardField">'+opts+'</select>';
  }else if(step.type==="quality")field=qualityFields();
  else field='<input id="wizardField" type="text" maxlength="48" placeholder="'+step.placeholder+'" value="'+esc(wizardAnswers[step.key])+'">';
  if(step.references)field+='<div class="reference-upload"><label for="referenceImages">Imagens de referência (opcional)</label><input id="referenceImages" type="file" accept="image/png,image/jpeg,image/webp" multiple><small>Até 6 imagens PNG, JPEG ou WebP, com no máximo 8 MB cada.</small></div>';
  $("wizardAnswer").innerHTML=field;
  if(step.type==="quality"){
    $("qualityResolution").addEventListener("change",()=>{
      wizardAnswers.resolution=$("qualityResolution").value;
      const duration=$("qualityDuration");
      const current=duration.value;
      const allowed=wizardAnswers.resolution==="3840x2160"?["6","8","10"]:["6","8","10","12","14","16","18","20"];
      duration.innerHTML=allowed.map(v=>'<option value="'+v+'">'+v+' segundos</option>').join("");
      duration.value=allowed.includes(current)?current:allowed[allowed.length-1];
    });
  }
  if(step.references){
    $("referenceImages").addEventListener("change",e=>{
      const selected=Array.from(e.target.files||[]);
      if(selected.length>6||selected.some(file=>!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>8*1024*1024)){
        e.target.value="";$("referencePreview").textContent="Envie até 6 imagens válidas, de no máximo 8 MB cada.";referenceFiles=[];return;
      }
      referenceFiles=selected;
      $("referencePreview").innerHTML=referenceFiles.map((file,i)=>'<div class="reference-thumb"><img alt="Referência '+(i+1)+'"><span>'+esc(file.name)+'</span></div>').join("");
      const imgs=$("referencePreview").querySelectorAll("img");
      referenceFiles.forEach((file,i)=>{const reader=new FileReader();reader.onload=()=>imgs[i].src=reader.result;reader.readAsDataURL(file)});
    });
  }else $("referencePreview").innerHTML="";
  $("wizardHistory").innerHTML=wizardSteps.slice(0,wizardIndex).map(s=>'<div class="wizard-answer-row"><span>'+s.label+'</span><b>'+esc(s.key==="quality"?wizardAnswers.resolution+" · "+wizardAnswers.duration+"s · "+wizardAnswers.aspectRatio: wizardAnswers[s.key])+'</b></div>').join("");
}
$("wizardNext").addEventListener("click",()=>{
  if(saveWizardStep()===false)return;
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
  if(wizardIndex>0){saveWizardStep();wizardIndex--;renderWizard()}
});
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
  if(step.references)field+='<div class="reference-upload"><label for="referenceImages">Imagens de referência (opcional)</label><input id="referenceImages" type="file" accept="image/png,image/jpeg,image/webp" multiple><small>Até 6 imagens PNG, JPEG ou WebP, com no máximo 8 MB cada.</small></div>';
  $("wizardAnswer").innerHTML=field;
  if(step.references){
    $("referenceImages").addEventListener("change",e=>{
      const selected=Array.from(e.target.files||[]);
      if(selected.length>6||selected.some(file=>!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>8*1024*1024)){
        e.target.value="";
        $("referencePreview").textContent="Envie até 6 imagens válidas, de no máximo 8 MB cada.";
        referenceFiles=[];
        return;
      }
      referenceFiles=selected;
      $("referencePreview").innerHTML=referenceFiles.map((file,i)=>'<div class="reference-thumb"><img alt="Referência '+(i+1)+'"><span>'+esc(file.name)+'</span></div>').join("");
      const imgs=$("referencePreview").querySelectorAll("img");
      referenceFiles.forEach((file,i)=>{const reader=new FileReader();reader.onload=()=>imgs[i].src=reader.result;reader.readAsDataURL(file)});
    });
  }else $("referencePreview").innerHTML="";
  $("wizardHistory").innerHTML=wizardSteps.slice(0,wizardIndex).map(s=>'<div class="wizard-answer-row"><span>'+s.label+'</span><b>'+esc(wizardAnswers[s.key])+'</b></div>').join("");
}
function startGuidedCreation(){
  wizardIndex=0;
  Object.assign(wizardAnswers,{name:"",idea:"",genre:"Aventura",format:"Episódio",duration:"60"});
  referenceFiles=[];
  $("referencePreview").innerHTML="";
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
  $("animeLogoArtwork").innerHTML='<svg viewBox="0 0 640 360" role="img" aria-label="Arte de apresentação de '+title+'"><defs><linearGradient id="coverGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#090909"/><stop offset="1" stop-color="#555"/></linearGradient><radialGradient id="coverGlow"><stop offset="0" stop-color="#999" stop-opacity=".65"/><stop offset="1" stop-color="#222" stop-opacity="0"/></radialGradient></defs><rect width="640" height="360" fill="url(#coverGradient)"/><circle cx="480" cy="115" r="190" fill="url(#coverGlow)"/><circle cx="480" cy="115" r="106" fill="none" stroke="#aaa" stroke-opacity=".45"/><circle cx="480" cy="115" r="130" fill="none" stroke="#ddd" stroke-opacity=".22" stroke-dasharray="3 10"/><path d="M0 285 Q160 210 320 280 T640 260 V360 H0Z" fill="#050505" opacity=".8"/><text x="48" y="70" fill="#bbb" font-size="13" letter-spacing="4">CAPA PROVISÓRIA · ARTE FINAL PELO MOTOR DE IA</text><text x="48" y="205" fill="#fff" font-size="46" font-weight="800">'+title+'</text><text x="50" y="242" fill="#ccc" font-size="15" letter-spacing="3">'+genre+'</text><text x="50" y="300" fill="#ddd" font-size="13">'+description+'</text></svg>';
}
function buildVideoBrief(){
  const description=wizardAnswers.idea.trim();
  const sentences=description.split(/[.!?\\n]+/).map(s=>s.trim()).filter(Boolean);
  return {
    title:wizardAnswers.name,description,genre:wizardAnswers.genre,format:wizardAnswers.format,
    durationSeconds:Number(wizardAnswers.duration),resolution:wizardAnswers.resolution,
    aspectRatio:wizardAnswers.aspectRatio,fps:Number(wizardAnswers.fps),quality:wizardAnswers.quality,
    engine:"self-hosted-ltx-2.5",generationMode:"single_request_native_multishot",
    promptLanguage:"pt-BR",outputFormat:"mp4",sceneBeats:sentences,
    continuity:{preserveCharacterIdentity:true,preserveClothing:true,preserveEnvironment:true,preserveColorPalette:true,chronologicalActions:true,consistentVoice:true},
    agents:["Roteirista","Diretor","Personagens","Mundos","Diálogos","Storyboard","Animador","Câmera","Áudio","Editor"],
    orchestration:{director:"multimodal_scene_interpreter",mode:"analyze_then_route",produceOneGenerationRequest:true,noClientSideClipStitching:true},
    references:referenceFiles.map(f=>({name:f.name,type:f.type,size:f.size}))
  };
}
function showVideoBrief(brief){
  $("videoBrief").classList.remove("hidden");
  $("videoBrief").innerHTML='<h4>Plano preparado para o diretor de IA</h4><div class="brief-grid"><div><b>História e ações</b><p>'+esc(brief.sceneBeats.join(" · ")||brief.description)+'</p></div><div><b>Renderização</b><p>'+esc(brief.resolution+" · "+brief.fps+" FPS · "+brief.aspectRatio+" · "+brief.durationSeconds+"s")+'</p></div><div><b>Continuidade</b><p>Personagens, roupas, cenário, paleta visual, vozes e ordem das ações devem permanecer consistentes.</p></div><div><b>Referências</b><p>'+brief.references.length+' imagem(ns)'+(brief.references.length?": "+brief.references.map(r=>esc(r.name)).join(", "):" — nenhuma imagem enviada")+'</p></div></div><p class="tiny">O servidor deve interpretar o pedido com IA multimodal e encaminhar um único prompt enriquecido ao modelo de vídeo.</p>';
}
async function startProductionPreview(){
  $("animeProduction").classList.remove("hidden");
  $("videoReadyNotice").classList.add("hidden");
  $("animeLogoButton").disabled=true;
  $("animeLogoButton").querySelector(".logo-open-hint").textContent="AGUARDANDO VÍDEO";
  $("productionSpinner").classList.remove("stopped");
  $("productionPercent").textContent="0%";
  $("productionProgressBar").style.width="0%";
  $("productionProgressLabel").textContent="Preparando uma geração única";
  $("productionActivity").textContent="Organizando o pedido e as referências...";
  createAnimeCover();
  const brief=buildVideoBrief();
  showVideoBrief(brief);
  $("productionEstimate").textContent="Solicitação única: "+brief.durationSeconds+" segundos · "+brief.resolution+" · "+brief.fps+" FPS. O modelo pode criar vários planos dentro da mesma geração.";
  const cfg=window.DRIP_CONFIG||{};
  if(!cfg.videoGenerationEndpoint||cfg.videoGenerationEndpoint.includes("SEU-BACKEND")){
    $("productionSpinner").classList.add("stopped");
    $("productionProgressLabel").textContent="Servidor de IA não conectado";
    $("productionActivity").textContent="O aplicativo não travou: ele parou aqui porque ainda não há um servidor GPU conectado. Nenhum vídeo será simulado.";
    $("renderMessage").textContent="Falta hospedar o diretor multimodal e o modelo LTX-2.5 no servidor e configurar videoGenerationEndpoint.";
    $("animeLogoButton").querySelector(".logo-open-hint").textContent="VÍDEO INDISPONÍVEL";
    return;
  }
  if(generationPoll)clearTimeout(generationPoll);
  const form=new FormData();
  form.append("project",JSON.stringify(brief));
  referenceFiles.forEach((file,i)=>form.append("references",file,"reference-"+(i+1)+"-"+file.name));
  try{
    $("productionProgressLabel").textContent="Enviando ao diretor de IA";
    $("productionActivity").textContent="A IA multimodal vai interpretar o pedido e preparar a instrução para o gerador de vídeo...";
    const response=await fetch(cfg.videoGenerationEndpoint,{method:"POST",body:form,credentials:"include"});
    if(!response.ok)throw new Error("Servidor respondeu "+response.status);
    const job=await response.json();
    if(!job.jobId||!job.statusUrl)throw new Error("O servidor precisa retornar jobId e statusUrl.");
    pollVideoJob(job.statusUrl);
  }catch(error){
    $("productionSpinner").classList.add("stopped");
    $("productionProgressLabel").textContent="Não foi possível iniciar";
    $("productionActivity").textContent="Falha ao conectar ao motor: "+error.message;
    $("renderMessage").textContent="Verifique o servidor GPU. Nenhum vídeo falso foi criado.";
  }
}
function formatDuration(seconds){
  const h=Math.floor(seconds/3600),m=Math.floor(seconds%3600/60),s=seconds%60;
  return h?h+"h "+m+"min":m?m+"min":s+"s";
}
async function pollVideoJob(statusUrl){
  try{
    const response=await fetch(statusUrl,{credentials:"include",cache:"no-store"});
    if(!response.ok)throw new Error("Falha ao consultar o progresso.");
    const job=await response.json();
    const pct=Math.max(0,Math.min(100,Number(job.progress)||0));
    $("productionPercent").textContent=pct+"%";
    $("productionProgressBar").style.width=pct+"%";
    $("productionSpinner").classList.remove("stopped");\n    $("productionProgressLabel").textContent=job.statusLabel||"Produzindo seu anime";
    $("productionActivity").textContent=job.activity||"O motor está processando os clipes...";
    if(job.coverUrl)$("animeLogoArtwork").innerHTML='<img src="'+esc(job.coverUrl)+'" alt="Capa do anime gerada" />';
    if(job.status==="completed"&&job.videoUrl){
      finalVideoUrl=job.videoUrl;
      $("finalAnimeVideo").src=finalVideoUrl;
      $("videoReadyNotice").classList.remove("hidden");
      $("animeLogoButton").disabled=false;
      $("productionPercent").textContent="100%";
      $("productionProgressBar").style.width="100%";
      $("productionSpinner").classList.add("stopped");\n      $("productionProgressLabel").textContent="Anime concluído";
      $("productionActivity").textContent="Seu vídeo está pronto. Toque na logo para assistir.";
      $("renderMessage").textContent="Vídeo entregue pelo motor de geração.";
      return;
    }
    if(job.status==="failed")throw new Error(job.error||"A geração falhou.");
    generationPoll=setTimeout(()=>pollVideoJob(statusUrl),2500);
  }catch(error){
    $("productionSpinner").classList.add("stopped");\n    $("productionProgressLabel").textContent="Produção interrompida";
    $("productionActivity").textContent=error.message;
  }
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
$("downloadFinalVideo").addEventListener("click",async()=>{
  if(!finalVideoUrl)return;
  const button=$("downloadFinalVideo");
  button.disabled=true;
  button.textContent="Preparando download...";
  try{
    const response=await fetch(finalVideoUrl);
    if(!response.ok)throw new Error("Não foi possível baixar o vídeo.");
    const blob=await response.blob();
    const mime=blob.type||"video/mp4";
    const extension=mime.includes("webm")?"webm":"mp4";
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;
    a.download=(wizardAnswers.name||"anime").replace(/[^a-z0-9-_]/gi,"-")+"."+extension;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }catch(error){
    $("productionActivity").textContent="Download não concluído: "+error.message;
  }finally{
    button.disabled=false;
    button.textContent="Baixar vídeo";
  }
});
$("createProject").onclick=()=>{newProject();startGuidedCreation()};
$("startQuick").addEventListener("click",()=>setTimeout(startGuidedCreation,0));
renderWizard();

if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();