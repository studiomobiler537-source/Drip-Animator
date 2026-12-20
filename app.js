(() => {
const $=id=>document.getElementById(id), canvas=$("canvas"),ctx=canvas.getContext("2d"),preview=$("preview"),pctx=preview.getContext("2d");
const KEY="dripnanimator-projects-v1";let store=read(),project=null,projectIndex=-1,frameIndex=0,tool="pen",drawing=false,last=null,timer=null,playing=false;
const stage=$("canvasStage"),pointers=new Map();let drawPointer=null,pinch=null,suppressDrawUntilAllUp=false,view={zoom:1,x:0,y:0};
function applyView(){stage.style.setProperty("--zoom",view.zoom);stage.style.setProperty("--pan-x",view.x+"px");stage.style.setProperty("--pan-y",view.y+"px")}
function resetView(){view={zoom:1,x:0,y:0};applyView()}
function midpoint(a,b){return{x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
function stagePoint(e){const r=stage.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function read(){try{return JSON.parse(localStorage.getItem(KEY))||{username:"",projects:[]}}catch{return{username:"",projects:[]}}}
function save(){localStorage.setItem(KEY,JSON.stringify(store))}
function blank(){let c=document.createElement("canvas");c.width=800;c.height=450;let x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,800,450);return c.toDataURL()}
function show(id){["welcome","home","editor"].forEach(x=>$(x).classList.toggle("hidden",x!==id))}
function renderHome(){let root=$("projects");root.innerHTML="";$("empty").classList.toggle("hidden",store.projects.length>0);store.projects.forEach((p,i)=>{let b=document.createElement("button");b.className="project";let name=document.createElement("strong"),meta=document.createElement("small");name.textContent=p.name;meta.textContent=p.frames.length+" quadros";b.append(name,meta);b.onclick=()=>openProject(i);root.append(b)})}
function create(){let p={name:"Minha animação",fps:12,frames:[blank()]};store.projects.unshift(p);save();openProject(0)}
function openProject(i){projectIndex=i;project=store.projects[i];frameIndex=0;$("projectName").value=project.name;$("fps").value=project.fps||12;show("editor");loadFrame();renderFrames()}
function storeFrame(){if(!project)return;project.frames[frameIndex]=canvas.toDataURL();project.name=$("projectName").value.trim()||"Minha animação";project.fps=Math.max(1,Math.min(30,Number($("fps").value)||12));save()}
function loadFrame(){let img=new Image();img.onload=()=>{ctx.clearRect(0,0,800,450);ctx.drawImage(img,0,0,800,450);updatePreview()};img.src=project.frames[frameIndex];$("status").textContent="Quadro "+(frameIndex+1)+" de "+project.frames.length}
function renderFrames(){let root=$("frames");root.innerHTML="";project.frames.forEach((src,i)=>{let b=document.createElement("button");b.className="frame"+(i===frameIndex?" active":"");let c=document.createElement("canvas");c.width=160;c.height=90;let x=c.getContext("2d"),img=new Image();img.onload=()=>x.drawImage(img,0,0,160,90);img.src=src;let s=document.createElement("small");s.textContent="Quadro "+(i+1);b.append(c,s);b.onclick=()=>{storeFrame();frameIndex=i;loadFrame();renderFrames()};root.append(b)})}
function updatePreview(){pctx.clearRect(0,0,400,225);pctx.drawImage(canvas,0,0,400,225)}
function pos(e){let r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*800/r.width,y:(e.clientY-r.top)*450/r.height}}
function line(a,b){ctx.save();ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=+$("size").value;ctx.strokeStyle=tool==="eraser"?"#fff":$("color").value;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.restore()}
stage.addEventListener("pointerdown",e=>{
 e.preventDefault();stage.setPointerCapture(e.pointerId);pointers.set(e.pointerId,stagePoint(e));
 if(pointers.size===2){drawing=false;drawPointer=null;last=null;suppressDrawUntilAllUp=true;const pts=[...pointers.values()];pinch={distance:Math.max(1,distance(pts[0],pts[1])),mid:midpoint(pts[0],pts[1]),zoom:view.zoom,x:view.x,y:view.y};return}
 if(pointers.size>2){suppressDrawUntilAllUp=true;drawing=false;return}
 if(e.pointerType!=="touch"&&!suppressDrawUntilAllUp){drawing=true;drawPointer=e.pointerId;last=pos(e);line(last,last)}
 else if(e.pointerType==="touch"&&!suppressDrawUntilAllUp){drawing=true;drawPointer=e.pointerId;last=pos(e);line(last,last)}
});
stage.addEventListener("pointermove",e=>{
 if(pointers.has(e.pointerId))pointers.set(e.pointerId,stagePoint(e));
 if(pointers.size>=2&&pinch){const pts=[...pointers.values()];const mid=midpoint(pts[0],pts[1]);view.zoom=Math.max(.5,Math.min(4,pinch.zoom*distance(pts[0],pts[1])/pinch.distance));view.x=pinch.x+(mid.x-pinch.mid.x);view.y=pinch.y+(mid.y-pinch.mid.y);applyView();return}
 if(!drawing||drawPointer!==e.pointerId||suppressDrawUntilAllUp)return;
 const p=pos(e);line(last,p);last=p;updatePreview()
});
function finishPointer(e){pointers.delete(e.pointerId);if(drawing&&drawPointer===e.pointerId){drawing=false;drawPointer=null;last=null;storeFrame();renderFrames()}if(pointers.size<2)pinch=null;if(pointers.size===0)suppressDrawUntilAllUp=false}
stage.addEventListener("pointerup",finishPointer);stage.addEventListener("pointercancel",finishPointer);
stage.addEventListener("wheel",e=>{e.preventDefault();const before=stagePoint(e),old=view.zoom;view.zoom=Math.max(.5,Math.min(4,view.zoom*(e.deltaY<0?1.12:.89)));const ratio=view.zoom/old;view.x=before.x-(before.x-view.x)*ratio;view.y=before.y-(before.y-view.y)*ratio;applyView()},{passive:false});
$("resetView").onclick=resetView;
document.querySelectorAll(".tool").forEach(b=>b.onclick=()=>{tool=b.dataset.tool;document.querySelectorAll(".tool").forEach(x=>x.classList.toggle("selected",x===b))});
$("clear").onclick=()=>{ctx.fillStyle="#fff";ctx.fillRect(0,0,800,450);storeFrame();updatePreview();renderFrames()};
$("add").onclick=()=>{storeFrame();project.frames.splice(frameIndex+1,0,blank());frameIndex++;loadFrame();renderFrames()};
$("duplicate").onclick=()=>{storeFrame();project.frames.splice(frameIndex+1,0,project.frames[frameIndex]);frameIndex++;loadFrame();renderFrames()};
$("remove").onclick=()=>{if(project.frames.length===1){alert("O projeto precisa ter pelo menos um quadro.");return}project.frames.splice(frameIndex,1);frameIndex=Math.max(0,frameIndex-1);save();loadFrame();renderFrames()};
function stop(){playing=false;clearInterval(timer);$("play").textContent="▶ Reproduzir"}
$("play").onclick=()=>{if(playing){stop();return}storeFrame();playing=true;$("play").textContent="Ⅱ Pausar";let i=0;function tick(){let img=new Image();img.onload=()=>{pctx.clearRect(0,0,400,225);pctx.drawImage(img,0,0,400,225)};img.src=project.frames[i];i=(i+1)%project.frames.length}tick();timer=setInterval(tick,1000/(project.fps||12))};
$("export").onclick=()=>{storeFrame();let a=document.createElement("a");a.href=project.frames[frameIndex];a.download="dripnanimator-quadro-"+(frameIndex+1)+".png";a.click()};
$("newProject").onclick=$("newProject2").onclick=create;
$("start").onclick=()=>{store.username=$("username").value.trim();save();show("home");renderHome()};
$("back").onclick=()=>{stop();storeFrame();show("home");renderHome()};
$("projectName").onchange=()=>{storeFrame();renderHome()};
$("fps").onchange=()=>{storeFrame();if(playing){stop();$("play").click()}};
$("help").onclick=()=>$("guide").showModal();$("close").onclick=()=>$("guide").close();
$("username").value=store.username||"";if(store.username){show("home");renderHome()}else show("welcome");
})();
// Tela inicial de carregamento do estúdio
window.addEventListener("load",()=>{const splash=document.getElementById("loadingScreen");if(splash)setTimeout(()=>splash.classList.add("done"),900)});
setTimeout(()=>{const splash=document.getElementById("loadingScreen");if(splash)splash.classList.add("done")},2500);
