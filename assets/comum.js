/* Técnicas de teste — funções compartilhadas pelas páginas.
   Expõe window.TT. Sem dependências. */
(function(){
  "use strict";

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const $ = s => document.querySelector(s);
  const uid = () => Math.random().toString(36).slice(2, 9);

  /* aviso rápido no rodapé da tela */
  let timer = null;
  function aviso(msg){
    let t = document.getElementById("toast");
    if(!t){
      t = document.createElement("div");
      t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.add("on");
    clearTimeout(timer); timer = setTimeout(() => t.classList.remove("on"), 2600);
  }

  /* arquivos */
  function nomeArquivo(titulo, padrao, ext){
    const base = (titulo || padrao).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || padrao;
    return base + "." + ext;
  }
  function baixar(conteudo, nome, tipo){
    const blob = new Blob([conteudo], { type: tipo });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = nome; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 500);
  }
  function copiar(texto, ok){
    const falha = () => aviso("Não foi possível copiar. Use a exportação em Markdown.");
    if(!navigator.clipboard){ falha(); return; }
    navigator.clipboard.writeText(texto).then(() => aviso(ok || "Copiado.")).catch(falha);
  }
  function abrirArquivoJSON(input, aoLer){
    input.addEventListener("change", e => {
      const f = e.target.files[0]; if(!f) return;
      const leitor = new FileReader();
      leitor.onload = () => {
        let dados = null;
        try{ dados = JSON.parse(leitor.result); }catch(err){ dados = null; }
        aoLer(dados);
        e.target.value = "";
      };
      leitor.readAsText(f);
    });
  }

  /* armazenamento no navegador (pode falhar em modo privado: nunca quebra a página) */
  const armazenamento = {
    ler(chave){ try{ const r = localStorage.getItem(chave); return r ? JSON.parse(r) : null; }catch(e){ return null; } },
    gravar(chave, valor){ try{ localStorage.setItem(chave, JSON.stringify(valor)); }catch(e){} },
    apagar(chave){ try{ localStorage.removeItem(chave); }catch(e){} }
  };
  function gravadorAtrasado(chave, obterEstado, ms){
    let t = null;
    return () => { clearTimeout(t); t = setTimeout(() => armazenamento.gravar(chave, obterEstado()), ms || 250); };
  }

  /* levar dados de uma técnica para outra (ex.: partições → valor limite) */
  const CHAVE_TRANSF = "tecnicas-de-teste:transferencia";
  const transferencia = {
    enviar(dados, destino){
      armazenamento.gravar(CHAVE_TRANSF, { ...dados, em: Date.now() });
      location.href = destino + "#importar";
    },
    receber(){
      if(location.hash !== "#importar") return null;
      const d = armazenamento.ler(CHAVE_TRANSF);
      armazenamento.apagar(CHAVE_TRANSF);
      history.replaceState(null, "", location.pathname + location.search);
      if(!d || Date.now() - (d.em || 0) > 10 * 60 * 1000) return null;
      return d;
    }
  };

  /* números com casas decimais sem erro de ponto flutuante */
  function casasDecimais(n){
    const s = String(n);
    if(s.includes("e-")) return Number(s.split("e-")[1]);
    const i = s.indexOf(".");
    return i < 0 ? 0 : s.length - i - 1;
  }
  function arred(n, casas){ return Number(Math.round(Number(n + "e" + casas)) + "e-" + casas); }
  function lerNumero(txt){
    if(txt === null || txt === undefined) return null;
    const s = String(txt).trim().replace(/\s/g, "");
    if(s === "") return null;
    // aceita 1.234,56 / 1234,56 / 1234.56
    let norm = s;
    if(s.includes(",")) norm = s.replace(/\./g, "").replace(",", ".");
    const n = Number(norm);
    return Number.isFinite(n) ? n : null;
  }
  function fmtNumero(n, casas){
    if(n === null || n === undefined) return "";
    return n.toLocaleString("pt-BR", { minimumFractionDigits: casas || 0, maximumFractionDigits: casas || 0, useGrouping: false });
  }

  window.TT = { esc, $, uid, aviso, nomeArquivo, baixar, copiar, abrirArquivoJSON, armazenamento, gravadorAtrasado, transferencia, casasDecimais, arred, lerNumero, fmtNumero };
})();
