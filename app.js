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
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();