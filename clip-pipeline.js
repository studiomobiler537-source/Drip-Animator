(()=> {
  const $ = id => document.getElementById(id);
  const CLIP_SECONDS = 5;
  const BATCH_SIZE = 12;

  function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return h ? h + "h " + m + "min" : m ? m + "min " + (s ? s + "s" : "") : s + "s";
  }

  function makeClipPlan() {
    const duration = Number($("videoDuration")?.value || 60);
    const title = ($("animeName")?.value || "Novo anime").trim();
    const totalClips = Math.ceil(duration / CLIP_SECONDS);
    const batches = Math.ceil(totalClips / BATCH_SIZE);
    const rows = [];
    for (let i = 0; i < totalClips; i++) {
      const start = i * CLIP_SECONDS;
      const end = Math.min(start + CLIP_SECONDS, duration);
      rows.push({ number: i + 1, start, end, length: end - start });
    }

    const target = $("clipPlan");
    if (!target) return;
    target.innerHTML = `
      <div class="clip-plan-head">
        <div><span class="eyebrow">ESTEIRA DE VÍDEO</span><h4>${escapeHtml(title)}</h4></div>
        <span class="clip-plan-tag">CLIPES DE 5 SEGUNDOS</span>
      </div>
      <div class="clip-stats">
        <div><b>${totalClips.toLocaleString("pt-BR")}</b><span>clipes planejados</span></div>
        <div><b>${formatTime(duration)}</b><span>duração do episódio</span></div>
        <div><b>${batches}</b><span>lotes de produção</span></div>
      </div>
      <div class="clip-steps">
        <div><b>01 · Gerar</b><span>Produzir cada trecho na ordem do roteiro.</span></div>
        <div><b>02 · Conferir</b><span>Verificar personagens, cenário, ação e continuidade.</span></div>
        <div><b>03 · Sincronizar</b><span>Alinhar diálogos, efeitos, música e transições.</span></div>
        <div><b>04 · Montar</b><span>Unir os clipes e preparar a renderização final.</span></div>
      </div>
      <details class="clip-details">
        <summary>Ver sequência dos clipes (${totalClips.toLocaleString("pt-BR")})</summary>
        <div class="clip-list">${rows.slice(0, 120).map(c => `<div><b>Clipe ${c.number}</b><span>${formatTime(c.start)} — ${formatTime(c.end)}</span><small>${c.length}s</small></div>`).join("")}</div>
        ${totalClips > 120 ? `<p class="tiny">Mostrando os primeiros 120 clipes. O plano completo considera os ${totalClips} trechos.</p>` : ""}
      </details>
      <p class="clip-disclaimer">Plano de divisão e montagem. A geração real de cada clipe depende de um modelo de vídeo próprio e da infraestrutura de processamento; esta tela ainda não gera os vídeos.</p>
    `;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  function init() {
    if (!$("clipPlan")) return;
    $("runAgents")?.addEventListener("click", () => setTimeout(makeClipPlan, 0));
    $("videoDuration")?.addEventListener("change", makeClipPlan);
    $("animeName")?.addEventListener("input", () => {
      if ($("clipPlan").dataset.ready === "true") makeClipPlan();
    });
    $("backHome")?.addEventListener("click", () => { $("clipPlan").dataset.ready = "false"; });
    $("runAgents")?.addEventListener("click", () => { $("clipPlan").dataset.ready = "true"; });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();