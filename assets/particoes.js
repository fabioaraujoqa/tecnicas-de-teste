/* Técnicas de teste — partições numéricas ordenadas.
   Compartilhado por particionamento de equivalência e análise de valor limite.
   Uma variável numérica: { nome, casas (0..3), particoes: [{ id, nome, de, ate, valida, valor, esperado }] }
   de/ate são texto digitado pelo usuário; vazio = sem limite naquele lado. */
(function(){
  "use strict";
  const { esc, lerNumero, fmtNumero, arred } = window.TT;

  const passo = casas => Number("1e-" + (casas || 0));

  function faixa(p, casas){
    const de = lerNumero(p.de), ate = lerNumero(p.ate);
    const f = n => fmtNumero(n, casas);
    if(de === null && ate === null) return "qualquer valor";
    if(de === null) return "até " + f(ate);
    if(ate === null) return f(de) + " ou mais";
    if(de === ate) return f(de);
    return f(de) + " a " + f(ate);
  }
  function rotulo(p, casas){ return (p.nome || "").trim() || faixa(p, casas); }

  /* partições com números lidos, ordenadas pelo início (sem limite inferior primeiro) */
  function ordenar(v){
    return v.particoes.map(p => ({ ...p, _de: lerNumero(p.de), _ate: lerNumero(p.ate) }))
      .sort((a, b) => (a._de === null ? -Infinity : a._de) - (b._de === null ? -Infinity : b._de)
                   || (a._ate === null ? Infinity : a._ate) - (b._ate === null ? Infinity : b._ate));
  }

  /* problemas: { erros: [] (impedem gerar), avisos: [] } */
  function validar(v){
    const erros = [], avisos = [];
    const nome = (v.nome || "").trim() || "variável sem nome";
    const casas = v.casas || 0, st = passo(casas), f = n => fmtNumero(n, casas);
    if(!v.particoes.length){ erros.push(`“${nome}” ainda não tem partições.`); return { erros, avisos }; }
    v.particoes.forEach((p, i) => {
      const de = lerNumero(p.de), ate = lerNumero(p.ate);
      if(String(p.de || "").trim() && de === null) erros.push(`“${nome}”, partição ${i + 1}: o início “${p.de}” não é um número.`);
      if(String(p.ate || "").trim() && ate === null) erros.push(`“${nome}”, partição ${i + 1}: o fim “${p.ate}” não é um número.`);
      if(de !== null && ate !== null && de > ate) erros.push(`“${nome}”, partição ${i + 1}: o início é maior que o fim, então ela fica vazia. O CTFL pede partições não vazias.`);
      if(de !== null && arred(de, casas) !== de) avisos.push(`“${nome}”: ${p.de} tem mais casas decimais que a precisão escolhida.`);
      if(ate !== null && arred(ate, casas) !== ate) avisos.push(`“${nome}”: ${p.ate} tem mais casas decimais que a precisão escolhida.`);
    });
    if(erros.length) return { erros, avisos };
    const ps = ordenar(v);
    for(let i = 1; i < ps.length; i++){
      const a = ps[i - 1], b = ps[i];
      const fimA = a._ate === null ? Infinity : a._ate, iniB = b._de === null ? -Infinity : b._de;
      if(fimA >= iniB){
        erros.push(`“${nome}”: as partições “${rotulo(a, casas)}” e “${rotulo(b, casas)}” se sobrepõem. No CTFL, cada valor pertence a uma única partição.`);
      }else if(arred(fimA + st, casas) < iniB){
        avisos.push(`“${nome}”: os valores de ${f(arred(fimA + st, casas))} a ${f(arred(iniB - st, casas))} não estão em nenhuma partição. Falta uma partição aqui?`);
      }
    }
    if(ps[0]._de !== null) avisos.push(`“${nome}”: valores abaixo de ${f(ps[0]._de)} não estão em nenhuma partição. Se esses valores podem chegar ao sistema, crie uma partição inválida para eles.`);
    const ult = ps[ps.length - 1];
    if(ult._ate !== null) avisos.push(`“${nome}”: valores acima de ${f(ult._ate)} não estão em nenhuma partição. Se esses valores podem chegar ao sistema, crie uma partição inválida para eles.`);
    if(!v.particoes.some(p => !p.valida)) avisos.push(`“${nome}” não tem partição inválida. O que o sistema faz com valores fora do esperado?`);
    if(!v.particoes.some(p => p.valida)) avisos.push(`“${nome}” não tem partição válida.`);
    return { erros, avisos };
  }

  /* valor representativo: o informado pelo usuário ou um valor do meio da partição */
  function representante(p, casas){
    const manual = lerNumero(p.valor);
    if(manual !== null) return manual;
    const de = lerNumero(p.de), ate = lerNumero(p.ate), st = passo(casas);
    if(de !== null && ate !== null) return arred(Math.floor(((de + ate) / 2) / st) * st, casas);
    if(ate !== null) return ate >= 2 * st && ate > 1 ? arred(Math.floor((ate / 2) / st) * st, casas) : arred(ate - 10 * Math.max(st, 1), casas);
    if(de !== null) return de > 0 ? arred(de * 2, casas) : arred(de + 10 * Math.max(st, 1), casas);
    return 0;
  }

  function particaoDe(v, n){
    return ordenar(v).find(p => (p._de === null || n >= p._de) && (p._ate === null || n <= p._ate)) || null;
  }

  /* cria as três partições a partir de uma faixa válida */
  function deFaixaValida(min, max, casas, uid){
    const st = passo(casas), f = n => fmtNumero(n, casas);
    return [
      { id: uid(), nome: "", de: "", ate: f(arred(min - st, casas)), valida: false, valor: "", esperado: "" },
      { id: uid(), nome: "", de: f(min), ate: f(max), valida: true, valor: "", esperado: "" },
      { id: uid(), nome: "", de: f(arred(max + st, casas)), ate: "", valida: false, valor: "", esperado: "" }
    ];
  }

  /* régua: faixas de largura igual, válidas em lavanda e inválidas hachuradas.
     marcas: { [indiceJuncao]: [{ valor, classe, titulo }] } — junção i fica antes da partição i
     (0 = borda esquerda, n = borda direita). pontos: { [indiceParticao]: { valor } } */
  function regua(v, opcoes){
    const casas = v.casas || 0, ps = ordenar(v), f = n => fmtNumero(n, casas);
    const marcas = (opcoes && opcoes.marcas) || {}, pontos = (opcoes && opcoes.pontos) || {};
    if(!ps.length) return "";
    const temMarcas = Object.keys(marcas).length > 0;
    let h = `<div class="regua-wrap"><div class="regua${temMarcas ? " com-marcas" : ""}" role="img" aria-label="${esc(descricao(v))}">`;
    ps.forEach((p, i) => {
      const borda = [];
      if(p._de !== null) borda.push(`<span class="lim esq">${esc(f(p._de))}</span>`);
      if(p._ate !== null) borda.push(`<span class="lim dir">${esc(f(p._ate))}</span>`);
      const pt = pontos[i];
      h += `<div class="faixa ${p.valida ? "valida" : "invalida"}${p._de === null ? " aberta-esq" : ""}${p._ate === null ? " aberta-dir" : ""}">
        <span class="nome-faixa">${esc(rotulo(p, casas))}</span>
        <span class="tipo-faixa">${p.valida ? "válida" : "inválida"}</span>
        ${pt ? `<span class="ponto" title="Valor usado no teste">${esc(f(pt.valor))}</span>` : ""}
        ${borda.join("")}
        ${marcas[i] ? grupoMarcas(marcas[i], "esq", f) : ""}
        ${i === ps.length - 1 && marcas[i + 1] ? grupoMarcas(marcas[i + 1], "dir", f) : ""}
      </div>`;
    });
    h += `</div></div>`;
    return h;
  }
  function grupoMarcas(lista, lado, f){
    return `<span class="marcas ${lado}">${lista.map(m => `<span class="marca ${esc(m.classe || "")}" title="${esc(m.titulo || "")}">${esc(f(m.valor))}</span>`).join("")}</span>`;
  }
  function descricao(v){
    const casas = v.casas || 0;
    return (v.nome || "Variável") + ": " + ordenar(v).map(p => `${rotulo(p, casas)} (${p.valida ? "válida" : "inválida"})`).join(", ");
  }

  window.TT.particoes = { passo, faixa, rotulo, ordenar, validar, representante, particaoDe, deFaixaValida, regua };
})();
