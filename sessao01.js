// Mesa Paranormal · módulo SESSÃO 01 — O Choro dos Inocentes
(() => {
'use strict';
const B = () => window.MesaBridge;
const isH = () => !!(B() && B().isHost());
const BASE = new URL('sessao01/', document.baseURI).href, IMG = BASE + 'img/';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
const ls = (k, d) => { try { return JSON.parse(localStorage.getItem('s01-' + k)) ?? d; } catch (e) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem('s01-' + k, JSON.stringify(v)); } catch (e) {} };
const toast = t => { try { B().toast(t); } catch (e) {} };

const NPCS = [
{id: 'marcelo', n: 'Marcelo Vasconcelos', a: '40 anos', p: 'Representante da Ordem. Camisa social clara, mangas dobradas.'},
{id: 'arnaldo', n: 'Arnaldo Marinho', a: 'Agente da Ordem', p: 'Um velho conhecido. O ventilador gira devagar no escritório.'},
{id: 'damiao', n: 'Damião', a: '52 anos', p: 'Motorista. Conhece toda estrada de terra da região.'},
{id: 'lindomar', n: 'Lindomar', a: '45 anos', p: 'Dono da bodega. Conhece todo mundo. Anota o fiado.'},
{id: 'gilberto', n: 'Gilberto', a: '41 anos', p: 'Marido de Dorinha. Pai do Caio.'},
{id: 'nivaldo', n: 'Nivaldo', a: 'Morador', p: 'Frequentador da bodega.'},
{id: 'cicero', n: 'Cícero', a: 'Morador', p: 'Frequentador da bodega.'},
{id: 'ze', n: 'Seu Zé', a: 'José Firmino · 74 anos', p: 'Caçador. Chapéu de couro. O braço esquerdo enfaixado.', img: 'ret_ze.svg'},
{id: 'duke', n: 'Duke', a: 'Cachorro caramelo', p: 'O cachorro do Seu Zé.', dog: 1},
{id: 'fred', n: 'Padre Frederico', a: 'Frederico Moisés · 58 anos', p: 'O pároco de São João dos Queiroz. O cansaço está no rosto.', img: 'ret_fred.svg'},
{id: 'quinzinho', n: 'Quinzinho', a: 'Joaquim F. dos Santos · 17 anos', p: 'Ajudante da paróquia. Gentil, prestativo.'},
{id: 'afonsa', n: 'Dona Afonsa', a: 'Casa paroquial', p: 'Cuida da casa do padre. Ajudou a criar o Augusto.', img: 'ret_afo.svg'},
{id: 'iracema', n: 'Dona Iracema', a: 'Rezadeira', p: 'A casa da porta azul.', img: 'ret_ira.svg'},
{id: 'socorro', n: 'Dona Socorro', a: '63 anos', p: 'Prepara os mortos para o velório desde moça.'},
{id: 'bento', n: 'Bento', a: '50 anos', p: 'Coveiro.'},
{id: 'rosa', n: 'Rosa', a: 'Tia do Caio', p: 'Cansada. Com medo.'},
{id: 'caio', n: 'Caio', a: 'Filho de Dorinha', p: 'Um menino pequeno.', kid: 1},
{id: 'augusto', n: 'Augusto', a: '1993 · 2018', p: 'O filho do padre.', img: 'ret_aug.svg'}
];
const LUG = {furna: ['Furna das Almas', 51.7, 23.9], cemalmas: ['Cemitério das Almas', 51.5, 32.5], slazaro: ['Cemitério S. Lázaro', 46.3, 42.2], igreja: ['Igreja', 53.7, 50.5], paroquial: ['Casa paroquial', 59.4, 52.7], praca: ['Praça', 53.8, 63.5], bodega: ['Bodega do Lindomar', 52.7, 69.5], dorinha: ['Casa da Dorinha', 23.6, 54.6], rosa: ['Casa da Rosa', 19.1, 54.6], joana: ['Casa da Joana', 38, 61.6], expedito: ['Casa do Expedito', 75.8, 53.8], iracema: ['A porta azul', 88, 54.6], ze: ['Casa do Seu Zé', 88, 79], acude: ['Açude seco', 17, 83], quixada: ['Estrada p/ Quixadá', 54.5, 93]};
const HANDS = {
h1: {n: 'Relatório VERITATIS', html: `<div class="s1-memo"><div class="s1-stamp">CONFIDENCIAL</div><h1>VERITATIS — ORDEM BRASILEIRA</h1><div class="s1-sm">Relatório preliminar de ocorrência · CE-040118 · Circulação restrita</div><p><b>Localidade:</b> São João dos Queiroz, zona rural de Quixadá.</p><table><tr><th>Vítima</th><th>Data</th><th>Informação preliminar</th></tr><tr><td>Toinho</td><td>24/12</td><td>Queda da torre da igreja</td></tr><tr><td>Dorinha</td><td>26/12</td><td>Morte violenta</td></tr><tr><td>Expedito</td><td>28/12</td><td>Doença terminal</td></tr><tr><td>Joana</td><td>29/12</td><td>Morte violenta</td></tr><tr><td>Raimundo</td><td>31/12</td><td>Circunstâncias inconclusivas</td></tr><tr><td>Augusto</td><td>02/01</td><td>Morte violenta</td></tr></table><p><b>Observações:</b> semelhanças entre determinadas lesões levantam suspeitas de atividade paranormal.</p><p><b>Objetivo operacional:</b> identificar a ameaça, proteger a população e investigar possíveis atividades ocultistas.</p><p><b>Agente designado:</b> Eos Callahan.</p></div>`},
h2: {n: 'As três fotografias', imgs: [['foto_rosto.jpg', 'foto 1'], ['foto_pulso.jpg', 'foto 2'], ['foto_caixao.jpg', 'foto 3']]},
h2a: {n: 'Foto 1', imgs: [['foto_rosto.jpg', 'foto 1']]},
h2b: {n: 'Foto 2', imgs: [['foto_pulso.jpg', 'foto 2']]},
h2c: {n: 'Foto 3', imgs: [['foto_caixao.jpg', 'foto 3']]},
h3: {n: 'O bilhete', html: `<div class="s1-bil">Isso não foi cachorro.</div>`},
h4: {n: 'Zé e Arnaldo, 1987', imgs: [['foto_ze_arnaldo_1987.jpg', 'Quixadá, 1987']]},
h5: {n: 'Fiado da paróquia', html: `<div class="s1-memo s1-fiado"><h1>BODEGA DO LINDOMAR · FIADO</h1><p><b>PARÓQUIA</b> (o padre pegou)</p><p>14/12 — 9 potes de barro c/ tampa ...... R$ 45,00<br>14/12 — 10 kg de sal grosso .......... R$ 18,00<br>14/12 — 9 velas vermelhas grossas ... R$ 63,00<br>14/12 — cera ......................... R$ 8,00</p><p><b>TOTAL ............................. R$ 134,00</b></p></div>`},
h6: {n: 'Caderno do Augusto', html: `<div class="s1-cad"><p>Setembro — Quinzinho trouxe um livro estranho. Disse que encontrou na Furna. Pai não quis me mostrar.</p><p>Outubro — Discutimos de novo. Ele fala de misericórdia como se fosse uma coisa completamente diferente.</p><p>Novembro — Vi o Quinzinho subindo pra pedra de madrugada. O que ele procura lá?</p><p>Dezembro — Toinho disse que precisava conversar comigo depois da missa.</p><p>2 de janeiro — Vou falar com Seu Zé depois da caçada. Gosto do Quinzinho, mas tem alguma coisa errada.</p></div>`},
l1: {n: 'Laudo · Toinho', laudo: 'toinho'}, l2: {n: 'Laudo · Dorinha', laudo: 'dorinha'}, l3: {n: 'Laudo · Joana', laudo: 'joana'}, l4: {n: 'Laudo · Augusto', laudo: 'augusto'}
};
const PISTAS = ['Marca no pulso diferente das outras lesões (cena 01)', 'Elemento Sangue nas lesões (Ocultismo 20)', 'O fotógrafo esteve perto do corpo, no preparo do velório', 'Fiado: 9 potes, sal grosso, 9 velas vermelhas (bodega)', 'Dois padrões de morte + algo feito depois em alguns corpos (Socorro)', 'O padre pede um momento sozinho com os corpos (Socorro)', 'Cova do Toinho mexida de dentro pra fora; rastros pra Furna', 'A criatura depende de figura materna pra entrar (Iracema)', 'Dorinha deixou a criatura entrar; porta sem arrombamento', 'Caderno do Augusto, escondido no violão', 'Augusto desconfiava do Quinzinho (Seu Zé)', 'Toinho não bebia'];
const SCENES = [['ab', '00', 'Recife, 03:30'], ['c1', '01', 'O envelope pardo'], ['c2', '02', 'Um velho conhecido'], ['c3', '03', 'A estrada'], ['c4', '04', 'A bodega de Lindomar'], ['c5', '05', 'Seu Zé e Duke'], ['c6', '06', 'Café com o diabo'], ['inv', 'IV', 'Investigação livre'], ['c7', '07', 'A chegada de Rebecca'], ['c8', '08', 'A cadeira vazia'], ['c9', '09', 'Antes da madrugada'], ['c10', '10', 'Mãe?']];
const CARDS = {ab: ['Recife', '03:30', 'Seu último dia no Brasil.'], c1: ['Fortaleza, Ceará', '06:00', 'Quinta-feira, 4 de janeiro de 2018'], c2: ['Escritório do Arnaldo', '', 'Quarta-feira, 3 de janeiro de 2018'], c3: ['Quixadá', '08:40', 'Rodoviária'], c4: ['São João dos Queiroz', '12:30', ''], c5: ['Parte alta', '13:30', 'Casa de José Firmino'], c6: ['Casa do Seu Zé', '14:30', ''], inv: ['São João dos Queiroz', '15:00', ''], c7: ['São João dos Queiroz', '17:00', ''], c8: ['Casa paroquial', '19:00', 'O jantar'], c9: ['São João dos Queiroz', '21:00', ''], c10: ['Sexta-feira, 5 de janeiro', '02:47', '']};
const CLOCK = {ab: ['Recife', '03:30'], c1: ['Qui 04/01/2018', '06:00'], c2: ['Qua 03/01/2018', '16:00'], c3: ['Qui 04/01/2018', '09:10'], c4: ['Qui 04/01/2018', '12:30'], c5: ['Qui 04/01/2018', '13:30'], c6: ['Qui 04/01/2018', '14:30'], inv: ['Qui 04/01/2018', '15:00'], c7: ['Qui 04/01/2018', '17:00'], c8: ['Qui 04/01/2018', '19:00'], c9: ['Qui 04/01/2018', '21:00'], c10: ['Sex 05/01/2018', '02:47']};
const SLOTS = [['ligacao', 'Áudio da ligação', 'Toca se atenderem a ligação das 03:33.'], ['voz1', 'Mensagem de voz', 'Chega depois da ligação.'], ['video1', 'Vídeo (0:47)', 'Aparece dentro do celular dos jogadores.'], ['voz2', 'Mensagem de voz em grego', ''], ['mae', 'Voz "Mãe?"', 'Criança dizendo "Mãe?". Toca na esquerda e depois na direita.'], ['choro', 'Choro de criança', 'Cena 05, cena 10 e porta.'], ['cachorros', 'Cachorros latindo e uivando', 'Sem arquivo, a Mesa faz o som.'], ['musica', 'Música livre', 'Toca no botão "Minha música".'], ...SCENES.map(x => ['trilha_' + x[0], 'Música da cena ' + x[1] + ' · ' + x[2], 'Opcional. Se tiver, toca sozinha no lugar da trilha da Mesa.'])];
const AMBS = [['quarto', 'Quarto 03h'], ['vent', 'Ventilador'], ['estrada', 'Estrada'], ['sertao', 'Sertão (dia)'], ['noite', 'Noite / grilos'], ['jantar', 'Jantar'], ['tensao', 'Tensão'], ['madru', 'Madrugada']];
const MUS = [['calma', 'Calma do Sertão', 'pad suave, pra conversa'], ['alvorada', 'Alvorada', 'manhã, viagem, estrada'], ['lamento', 'Lamento da Sanfona', 'sanfona lenta, sem percussão'], ['cantiga', 'Cantiga dos Inocentes', 'caixinha de música, baixinho'], ['pedra', 'Pedra do Cruzeiro', 'sino ao longe, mistério leve'], ['vigilia', 'Vigília', 'noite, quase silêncio'], ['quebrada', 'Caixinha Quebrada', 'o fim']];
const TRK = {
ab: [{t: 's', id: 'calma', n: 'Calma do Sertão', u: 'título e madrugada'}, {t: 'r', n: 'On the Nature of Daylight', a: 'Max Richter', u: 'antes da ligação'}],
c1: [{t: 's', id: 'alvorada', n: 'Alvorada', u: 'hotel de manhã'}, {t: 'r', n: 'A Palo Seco', a: 'Belchior', u: 'rádio do hotel, baixinho'}],
c2: [{t: 's', id: 'calma', n: 'Calma do Sertão', u: 'escritório'}, {t: 'r', n: 'Asa Branca (instrumental)', a: 'Luiz Gonzaga', u: 'rádio velho'}],
c3: [{t: 's', id: 'alvorada', n: 'Alvorada', u: 'estrada'}, {t: 'r', n: 'De Ushuaia a La Quiaca', a: 'Gustavo Santaolalla', u: 'viagem calada'}],
c4: [{t: 's', id: 'lamento', n: 'Lamento da Sanfona', u: 'chegada na vila'}, {t: 'r', n: 'Eu Só Quero um Xodó', a: 'Dominguinhos', u: 'rádio da bodega'}],
c5: [{t: 's', id: 'calma', n: 'Calma do Sertão', u: 'alpendre do Zé'}, {t: 'r', n: 'Do Romance ao Galope Nordestino', a: 'Quinteto Armorial', u: 'conversa com o Zé'}],
c6: [{t: 's', id: 'pedra', n: 'Pedra do Cruzeiro', u: 'a visita do padre'}, {t: 'r', n: 'Vichnaya Pamyat', a: 'Hildur Guðnadóttir', u: 'bem baixo'}],
inv: [{t: 's', id: 'pedra', n: 'Pedra do Cruzeiro', u: 'investigando'}, {t: 's', id: 'cantiga', n: 'Cantiga dos Inocentes', u: 'casa da Dorinha'}, {t: 'r', n: 'Heptapod B', a: 'Jóhann Jóhannsson', u: 'cemitério'}],
c7: [{t: 's', id: 'lamento', n: 'Lamento da Sanfona', u: 'fim de tarde'}, {t: 'r', n: 'Lamento Sertanejo', a: 'Dominguinhos e Gilberto Gil', u: 'Rebecca chegando'}],
c8: [{t: 's', id: 'cantiga', n: 'Cantiga dos Inocentes', u: 'o jantar'}, {t: 'r', n: 'Assum Preto', a: 'Luiz Gonzaga', u: 'rádio da cozinha'}],
c9: [{t: 's', id: 'vigilia', n: 'Vigília', u: 'noite'}],
c10: [{t: 'x', n: 'SILÊNCIO', u: 'a cena pede'}, {t: 's', id: 'quebrada', n: 'Caixinha Quebrada', u: 'encerramento'}]
};

const CSS = `
#s01v{position:fixed;inset:0;z-index:8500;pointer-events:none;overflow:hidden;font-family:Inter,system-ui,sans-serif;color:#ecebe8}
#s01v.host{position:absolute;z-index:40;border-radius:14px}
#s01v.on{pointer-events:auto}
#s01v .L{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity 1.1s,visibility 0s 1.1s}
#s01v .L.on{opacity:1;visibility:visible;transition:opacity 1.1s}
#s01v .bars::before,#s01v .bars::after{content:"";position:absolute;left:0;right:0;height:0;background:#000;z-index:5;transition:height 1.2s cubic-bezier(.7,0,.2,1)}
#s01v .bars::before{top:0}#s01v .bars::after{bottom:0}
#s01v .bars.on::before,#s01v .bars.on::after{height:11%}
#s01v .grn{position:absolute;inset:-50%;pointer-events:none;opacity:.08;z-index:60;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");animation:s1gr 1s steps(6) infinite;display:none}
#s01v.on .grn{display:block}
@keyframes s1gr{25%{transform:translate(-5%,3%)}50%{transform:translate(4%,-6%)}75%{transform:translate(-3%,5%)}}
#s01v .vig{position:absolute;inset:0;pointer-events:none;z-index:55;background:radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,.8) 100%);display:none}
#s01v.on .vig{display:block}
#s01v .vig.pulse{animation:s1vp 1.7s ease-in-out infinite}
@keyframes s1vp{50%{background:radial-gradient(ellipse at center,transparent 22%,rgba(50,0,4,.94) 100%)}}
#s01v .s1bg{background:#000 center/cover no-repeat;transition:opacity 2s}
#s01v .s1blk{background:#000}
#s01v .s1tit{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:radial-gradient(ellipse at center,#2a080b 0%,#09090b 62%,#000 100%)}
#s01v .s1tit .k{font:800 12px Inter;letter-spacing:9px;color:#c3161f;margin-bottom:14px}
#s01v .s1tit .t{font:400 clamp(54px,10vw,150px)/.88 "Bebas Neue",Inter;letter-spacing:4px;color:#efe7da;text-shadow:0 0 50px rgba(195,22,31,.45)}
#s01v .s1tit .s{font:22px "Special Elite",monospace;color:#9c958c;margin-top:18px;letter-spacing:3px}
#s01v .s1tit .ln{width:0;height:2px;background:#c3161f;margin:22px auto 0;animation:s1ln 2.4s .6s forwards}
@keyframes s1ln{to{width:180px}}
#s01v .s1card{display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.84);z-index:20}
#s01v .s1card .pl{font:400 clamp(48px,9vw,140px)/.9 "Bebas Neue",Inter;letter-spacing:8px;text-transform:uppercase;color:#f2ece2;min-height:.9em;text-shadow:0 0 40px rgba(0,0,0,.9)}
#s01v .s1card .tm{font:clamp(28px,4vw,58px) "Special Elite",monospace;color:#ff3b3b;margin-top:14px;letter-spacing:6px;min-height:1em;text-shadow:0 0 18px rgba(195,22,31,.7)}
#s01v .s1card .sb{font:italic clamp(17px,1.9vw,26px) Georgia,serif;color:#b9b0a4;margin-top:26px;opacity:0;transition:opacity 2s;min-height:1em}
#s01v .s1card .sb.on{opacity:1}
#s01v .cur{display:inline-block;width:.5em;border-bottom:4px solid currentColor;animation:s1bl 1s steps(1) infinite;margin-left:3px}
@keyframes s1bl{50%{opacity:0}}
#s01v .s1clk{position:absolute;right:20px;top:18px;z-index:58;font:15px "Special Elite",monospace;color:#d8cfc2;background:rgba(9,9,11,.72);border:1px solid #27272e;padding:7px 13px;border-radius:10px;letter-spacing:1px;opacity:0;transition:opacity 1s;pointer-events:none}
#s01v .s1clk.on{opacity:1}
#s01v .s1clk .bar{height:3px;background:#202026;margin-top:6px;border-radius:2px;overflow:hidden;display:none}
#s01v .s1clk .bar i{display:block;height:100%;background:#c3161f;transition:width 2s}
#s01v .s1clk.pr{color:#ff8a80;border-color:#c3161f;animation:s1pr 2s ease-in-out infinite}
#s01v .s1clk.pr .bar{display:block}
@keyframes s1pr{50%{box-shadow:0 0 22px rgba(195,22,31,.55)}}
#s01v .s1sub{position:absolute;bottom:13%;left:8%;right:8%;text-align:center;z-index:57;font:clamp(18px,2.2vw,30px)/1.4 "Special Elite",monospace;color:#f0e8dc;text-shadow:0 2px 14px #000,0 0 3px #000;opacity:0;transition:opacity 1s;pointer-events:none}
#s01v .s1sub.on{opacity:1}
#s01v .s1phw{display:flex;align-items:center;justify-content:center;z-index:30;background:radial-gradient(ellipse at 50% 55%,rgba(40,60,110,.22),rgba(0,0,0,.55) 60%)}
#s01v .ph{position:relative;height:min(84%,760px);aspect-ratio:9/19.3;border-radius:52px;background:#0b0b0d;padding:11px;box-shadow:0 0 0 2px #3a3a40,0 0 0 5px #111,0 40px 90px rgba(0,0,0,.85),0 0 160px rgba(150,180,255,.2);transform:translateY(50px) scale(.9) rotate(-2deg);opacity:0;transition:transform 1s cubic-bezier(.2,.9,.2,1),opacity 1s}
#s01v .s1phw.on .ph{transform:none;opacity:1}
#s01v .ph.ring{animation:s1vib .5s linear infinite}
@keyframes s1vib{0%,40%,100%{transform:translate(0,0)}5%{transform:translate(-3px,0) rotate(-.6deg)}10%{transform:translate(3px,0) rotate(.6deg)}15%{transform:translate(-3px,0) rotate(-.6deg)}20%{transform:translate(3px,0) rotate(.6deg)}25%{transform:translate(-2px,0)}30%{transform:translate(2px,0)}}
#s01v .scr{position:absolute;inset:11px;border-radius:42px;overflow:hidden;background:linear-gradient(160deg,#1b2433,#0b0e16 60%,#120c12);color:#fff;font-family:-apple-system,"SF Pro Display",Inter,sans-serif}
#s01v .scr.lit{animation:s1lit .7s}
@keyframes s1lit{from{filter:brightness(2.6)}}
#s01v .isl{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:31%;height:28px;background:#000;border-radius:20px;z-index:5}
#s01v .sb2{position:absolute;top:0;left:0;right:0;height:50px;display:flex;align-items:center;justify-content:space-between;padding:6px 28px 0;font-size:13px;font-weight:600;z-index:4}
#s01v .sig{display:inline-flex;gap:2px;align-items:flex-end;height:11px;margin-right:6px}
#s01v .sig i{width:3px;background:#fff;border-radius:1px}#s01v .sig i.off{background:rgba(255,255,255,.28)}
#s01v .bat{display:inline-block;width:23px;height:11px;border:1.5px solid rgba(255,255,255,.7);border-radius:4px;vertical-align:-1px;padding:1px}
#s01v .bat i{display:block;height:100%;background:#fff;border-radius:1px}#s01v .bat.low i{background:#ff453a}
#s01v .vw{position:absolute;inset:0;padding:58px 13px 18px;display:flex;flex-direction:column}
#s01v .lk-t{text-align:center;font-weight:300;font-size:clamp(46px,8vh,84px);line-height:1;margin-top:6%}
#s01v .lk-d{text-align:center;font-size:16px;font-weight:500;opacity:.85;margin-top:6px}
#s01v .nts{margin-top:auto;display:flex;flex-direction:column;gap:7px;overflow:hidden}
#s01v .nt{background:rgba(60,60,70,.55);backdrop-filter:blur(14px);border-radius:19px;padding:9px 11px;display:flex;gap:9px;align-items:flex-start;cursor:pointer;animation:s1nin .55s cubic-bezier(.2,.9,.3,1.2)}
@keyframes s1nin{from{transform:translateY(30px) scale(.9);opacity:0}}
#s01v .nt .ic{width:36px;height:36px;border-radius:9px;flex:none;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px}
#s01v .nt .tx{flex:1;min-width:0}
#s01v .nt .h{display:flex;justify-content:space-between;font-size:12px;opacity:.75}
#s01v .nt .tt{font-weight:700;font-size:14.5px}
#s01v .nt .bd{font-size:14px;opacity:.92;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#s01v .hint2{text-align:center;font-size:12.5px;opacity:.55;margin-top:10px}
#s01v .ban{position:absolute;left:9px;right:9px;top:52px;z-index:8;animation:s1ban .5s cubic-bezier(.2,.9,.3,1.15)}
@keyframes s1ban{from{transform:translateY(-140%)}}
#s01v .cl-n{text-align:center;margin-top:16%}
#s01v .cl-n .s{font-size:15px;opacity:.75}#s01v .cl-n .n{font-size:30px;font-weight:500;margin-top:8px}#s01v .cl-n .q{font-size:14px;opacity:.6;margin-top:6px}
#s01v .cl-b{margin-top:auto;display:flex;justify-content:space-around;padding-bottom:28px}
#s01v .cl-b button{border:0;width:72px;height:72px;border-radius:50%;color:#fff;font-size:28px;display:flex;align-items:center;justify-content:center;cursor:pointer}
#s01v .cl-b .no{background:#ff3b30}#s01v .cl-b .ys{background:#34c759;animation:s1pl 1.4s infinite}
@keyframes s1pl{50%{box-shadow:0 0 0 14px rgba(52,199,89,.25)}}
#s01v .cl-b label{display:block;text-align:center;font-size:12.5px;margin-top:6px;opacity:.85}
#s01v .tm2{font-size:17px;opacity:.75;margin-top:8px;font-variant-numeric:tabular-nums}
#s01v .ap-h{display:flex;align-items:center;gap:10px;padding:4px 2px 10px;border-bottom:1px solid rgba(255,255,255,.1)}
#s01v .ap-h .bk{background:none;border:0;color:#0a84ff;font-size:28px;line-height:1;padding:0 6px;cursor:pointer}
#s01v .ap-h .av{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700}
#s01v .ap-h b{font-size:15px}#s01v .ap-h small{display:block;font-size:11.5px;opacity:.6}
#s01v .ap-b{flex:1;overflow:auto;padding:12px 2px}
#s01v .bub{background:#2c2c2e;border-radius:18px 18px 18px 5px;padding:9px 12px;max-width:85%;font-size:15px;margin-bottom:8px;animation:s1nin .4s}
#s01v .bub small{display:block;text-align:right;opacity:.5;font-size:11px;margin-top:2px}
#s01v .vm{background:#2c2c2e;border-radius:18px;padding:12px;display:flex;align-items:center;gap:10px}
#s01v .vm button{width:42px;height:42px;border-radius:50%;border:0;background:#0a84ff;color:#fff;font-size:17px;flex:none;cursor:pointer}
#s01v .wv{flex:1;display:flex;gap:2px;align-items:center;height:32px}
#s01v .wv i{flex:1;background:rgba(255,255,255,.35);border-radius:2px}#s01v .wv i.p{background:#fff}
#s01v .vid{position:relative;background:#000;border-radius:14px;overflow:hidden;aspect-ratio:9/16;max-height:100%;display:flex;align-items:center;justify-content:center;cursor:pointer}
#s01v .vid video{width:100%;height:100%;object-fit:cover}
#s01v .vid .pp{position:absolute;width:62px;height:62px;border-radius:50%;background:rgba(255,255,255,.18);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;font-size:24px}
#s01v .vid .du{position:absolute;right:10px;bottom:8px;font-size:12px;opacity:.8}
#s01v .em{background:#fff;color:#111;border-radius:14px;padding:14px;font-size:14.5px;line-height:1.5}
#s01v .em .f{font-weight:700}#s01v .em .s{font-weight:700;font-size:16.5px;margin:6px 0}
#s01v .em .m{font-size:12px;color:#666;border-bottom:1px solid #ddd;padding-bottom:8px;margin-bottom:8px}
#s01v .em .c{white-space:pre-wrap}
#s01v .ic-ms{background:#30d158}#s01v .ic-wa{background:#25d366}#s01v .ic-em{background:#0a84ff}#s01v .ic-cl{background:#ff3b30}#s01v .ic-vm{background:#5e5ce6}#s01v .ic-vd{background:#ff9f0a}
#s01v .s1hw{display:flex;align-items:center;justify-content:center;z-index:25;background:radial-gradient(ellipse at center,#24180f 0%,#0b0806 70%,#000 100%)}
#s01v .s1hw .in{max-width:92%;max-height:88%;display:flex;gap:3vw;align-items:center;justify-content:center;flex-wrap:wrap}
#s01v .pol{background:#f6f1e6;padding:13px 13px 44px;box-shadow:0 26px 60px rgba(0,0,0,.8);position:relative;cursor:zoom-in;animation:s1drop .9s cubic-bezier(.2,.9,.3,1.1) both}
#s01v .pol:nth-child(2){animation-delay:.25s}#s01v .pol:nth-child(3){animation-delay:.5s}
@keyframes s1drop{from{opacity:0;transform:translateY(-40px) rotate(-8deg) scale(1.1)}}
#s01v .pol img{display:block;max-height:60vh;max-width:78vw}
#s01v .pol .cp{position:absolute;bottom:11px;left:15px;right:15px;font:20px Caveat,cursive;color:#2a2a2a}
#s01v .many .pol img{max-height:32vh;max-width:27vw}
#s01v .pol.big img{max-height:82vh;max-width:88vw}
#s01v .s1-memo{background:#f1ebdc;color:#1b1815;font:16px/1.5 "Special Elite",monospace;padding:38px 44px;box-shadow:0 26px 60px rgba(0,0,0,.8);max-width:760px;max-height:84vh;overflow:auto;transform:rotate(-.7deg);position:relative;animation:s1drop .9s both}
#s01v .s1-memo h1{font:400 30px "Bebas Neue",Inter;letter-spacing:2px;margin:0 0 4px}
#s01v .s1-memo .s1-sm{font-size:12.5px;margin-bottom:14px;opacity:.75}
#s01v .s1-memo table{border-collapse:collapse;width:100%;font-size:14px;margin:8px 0}
#s01v .s1-memo th{background:#1b1815;color:#f1ebdc;text-align:left;padding:4px 7px;font-weight:400}
#s01v .s1-memo td{border-bottom:1px dashed #9c8f7a;padding:4px 7px}
#s01v .s1-stamp{position:absolute;right:30px;top:24px;border:3px solid #c3161f;color:#c3161f;font:400 24px "Bebas Neue";letter-spacing:3px;padding:2px 10px;transform:rotate(9deg);opacity:.85}
#s01v .s1-fiado{transform:rotate(1deg)}
#s01v .s1-bil{background:#f7f3ea;padding:64px 84px;transform:rotate(-3deg);box-shadow:0 26px 60px rgba(0,0,0,.8);font:64px Caveat,cursive;color:#1d2a52;animation:s1drop 1s both}
#s01v .s1-cad{background:#fdfcf6 repeating-linear-gradient(#fdfcf6 0 33px,#9fc3e0 33px 34px);border-left:4px solid #d66;padding:18px 40px 18px 56px;font:25px/34px Caveat,cursive;color:#1d2a52;box-shadow:0 26px 60px rgba(0,0,0,.8);max-width:820px;transform:rotate(.6deg);animation:s1drop 1s both}
#s01v .s1nw{display:flex;align-items:center;justify-content:center;z-index:24;background:radial-gradient(ellipse at 35% 50%,#2a0d10 0%,#09090b 60%,#000 100%)}
#s01v .nc{display:flex;gap:44px;align-items:center;max-width:1100px;padding:0 30px}
#s01v .nc .pt{width:min(30vw,330px);aspect-ratio:60/72;background:#efe6d3;box-shadow:0 26px 60px rgba(0,0,0,.85);transform:rotate(-1.5deg);border:10px solid #efe6d3;animation:s1drop 1s both}
#s01v .nc .pt img,#s01v .nc .pt svg{width:100%;height:100%;display:block}
#s01v .nc h2{font:400 clamp(44px,7vw,100px)/.9 "Bebas Neue",Inter;margin:0;color:#f2ece2;letter-spacing:3px;animation:s1up 1s .3s both}
#s01v .nc .ag{font:16px "Special Elite",monospace;color:#ff3b3b;letter-spacing:2px;margin-top:10px;animation:s1up 1s .5s both}
#s01v .nc p{font:italic 22px/1.45 Georgia,serif;color:#c9bfb0;margin-top:18px;max-width:560px;animation:s1up 1s .7s both}
@keyframes s1up{from{opacity:0;transform:translateY(18px)}}
#s01v .s1mw{display:flex;align-items:center;justify-content:center;background:#0b0908;z-index:23}
#s01v .s1mw .mi{position:relative;width:min(94%,150vh);aspect-ratio:1800/1280}
#s01v .s1mw img{width:100%;height:100%;display:block;box-shadow:0 26px 70px rgba(0,0,0,.85);filter:sepia(.25) contrast(1.05)}
#s01v .pin{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:3px solid #c3161f;animation:s1pin 1.6s infinite;display:none}
#s01v .pin.on{display:block}
#s01v .pin b{position:absolute;left:50%;top:-36px;transform:translateX(-50%);white-space:nowrap;background:#09090b;color:#f3ece0;font:400 18px "Bebas Neue";letter-spacing:2px;padding:3px 9px;border-radius:4px;border:1px solid #c3161f}
@keyframes s1pin{0%{box-shadow:0 0 0 0 rgba(195,22,31,.7)}70%{box-shadow:0 0 0 26px rgba(195,22,31,0)}}
#s01v .s1vw{z-index:22;cursor:none}
#s01v .s1vw svg.sc{position:absolute;inset:0;width:100%;height:100%}
#s01v .dark{position:absolute;inset:0;background:radial-gradient(circle 190px at var(--x,50%) var(--y,62%),rgba(0,0,0,0) 0%,rgba(0,0,0,.3) 55%,rgba(0,0,0,.97) 100%);pointer-events:none}
#s01v .dark.off{background:rgba(0,0,0,.985)}
#s01v .fig{transition:opacity 2.2s}
#s01v .s1dw{z-index:26;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 42%,#1a1512,#000 70%)}
#s01v .door{position:relative;height:68%;aspect-ratio:1/2.05;perspective:1200px;margin-top:-5%}
#s01v .door .fr{position:absolute;inset:-18px -18px 0;border:18px solid #3b2d22;border-bottom:0;background:#000;box-shadow:inset 0 0 40px #000}
#s01v .door .lf{position:absolute;inset:0;background:linear-gradient(90deg,#2d4d74,#3a5f8c 50%,#2d4d74);transform-origin:left center;transition:transform 4s cubic-bezier(.3,0,.2,1);box-shadow:inset 0 0 60px rgba(0,0,0,.7)}
#s01v .door .lf::before{content:"";position:absolute;inset:7% 10%;border:6px solid rgba(0,0,0,.25)}
#s01v .door .lf::after{content:"";position:absolute;right:9%;top:50%;width:15px;height:15px;border-radius:50%;background:#8a7a5a}
#s01v .door.op .lf{transform:rotateY(-62deg)}
#s01v .door.kn .lf{animation:s1kn .35s}
@keyframes s1kn{30%{transform:translateX(3px)}60%{transform:translateX(-2px)}}
#s01v .abrir{position:absolute;bottom:7%;left:50%;transform:translateX(-50%);background:rgba(9,9,11,.6);border:2px solid #c3161f;color:#f0e6da;font:400 26px "Bebas Neue",Inter;letter-spacing:8px;padding:12px 38px;border-radius:6px;cursor:pointer;transition:all .3s}
#s01v .abrir:hover{background:#c3161f;box-shadow:0 0 50px rgba(195,22,31,.6)}
#s01v .s1dw .vz{position:absolute;top:12%;left:0;right:0;text-align:center;font:30px "Special Elite",monospace;color:#cfc5b6;opacity:0;transition:opacity 1.5s}
#s01v .s1dw .vz.on{opacity:1}
#s01v .s1jw{z-index:21;background:#120c08}
#s01v .s1jw svg{width:100%;height:100%}
#s01v .prato{transition:opacity 3s,transform 3s}
#s01v .prato.fora{opacity:0;transform:translate(0,-40px)}
#s01v .lamp{animation:s1lp 5s ease-in-out infinite}
@keyframes s1lp{50%{opacity:.8}}
#s01v .s1mae{z-index:35;background:#000}
#s01v .s1mae .mv{position:absolute;top:44%;font:clamp(28px,4vw,58px) "Special Elite",monospace;color:#e9e0d2;opacity:0;transition:opacity 1.8s;text-shadow:0 0 22px rgba(255,255,255,.25)}
#s01v .s1mae .mv.on{opacity:1}
#s01v .s1mae .l{left:9%}#s01v .s1mae .r{right:9%}
#s01v .s1mae .c{left:0;right:0;text-align:center;top:auto;bottom:15%;font:400 clamp(30px,3.6vw,54px) "Bebas Neue",Inter;letter-spacing:6px;color:#f2ece2}
#s01v .s1mae .info{position:absolute;top:28%;left:0;right:0;text-align:center;font:italic 24px Georgia,serif;color:#8f8579;opacity:0;transition:opacity 2s}
#s01v .s1mae .info.on{opacity:1}
#s01v .s1cw{z-index:27;display:flex;align-items:flex-end;justify-content:center;background:radial-gradient(ellipse at 50% 80%,#151a24 0%,#000 65%)}
#s01v .s1cw svg{height:92%}
#s01v .s1cw .lb,#s01v .s1cw .bd,#s01v .s1cw .hd{transition:transform 3.2s cubic-bezier(.6,0,.4,1)}
#s01v .s1cw.grow .bd{transform:scale(1.25,2.3)}
#s01v .s1cw.grow .al{transform:scale(1,3.1) rotate(9deg)}#s01v .s1cw.grow .ar{transform:scale(1,3.1) rotate(-9deg)}
#s01v .s1cw.grow .ll,#s01v .s1cw.grow .lr{transform:scale(1,2.6)}
#s01v .s1cw.grow .hd{transform:translateY(-122px) scale(1.15,1.35)}
#s01v .s1cw.grow svg{animation:s1jit .12s infinite 2.6s}
@keyframes s1jit{50%{transform:translateX(2px)}}
#s01v.flick{animation:s1fl 1.6s steps(1)}
@keyframes s1fl{0%,12%,30%,45%,60%{filter:none}6%,22%,38%,52%{filter:brightness(.08)}}
#s01v.shake{animation:s1sh .7s}
@keyframes s1sh{20%{transform:translate(-9px,4px)}40%{transform:translate(8px,-6px)}60%{transform:translate(-6px,-3px)}80%{transform:translate(5px,5px)}}
#s01v.glitch .L.on{animation:s1gl .9s steps(2)}
@keyframes s1gl{20%{filter:drop-shadow(6px 0 #f00) drop-shadow(-6px 0 #0ff);transform:translateX(-8px) skewX(4deg)}40%{filter:invert(1);transform:translateX(6px)}60%{filter:drop-shadow(-4px 0 #f00) drop-shadow(4px 0 #0ff) contrast(2);transform:skewX(-6deg)}80%{filter:none;transform:translateY(5px)}}
#s01v .red{position:absolute;inset:0;background:#6a0000;mix-blend-mode:multiply;opacity:0;transition:opacity .2s;z-index:54;pointer-events:none}
#s01v .red.on{opacity:.9;transition:opacity 4s}
#s01v .shd{position:absolute;top:0;bottom:0;width:30%;left:-40%;z-index:53;pointer-events:none;background:radial-gradient(ellipse 50% 60% at center,rgba(0,0,0,.94),transparent 70%);filter:blur(30px)}
#s01v .shd.go{animation:s1sw 2.4s ease-in}
@keyframes s1sw{to{left:120%}}
#s01v .s1full{position:absolute;right:12px;bottom:12px;z-index:70;background:rgba(9,9,11,.7);border:1px solid #27272e;color:#8e8b93;border-radius:8px;padding:5px 9px;font:700 11px Inter;cursor:pointer;display:none}
#s01v.on .s1full{display:none}#s01v.host.on .s1full,#s01v.hf.on .s1full{display:block}
#s01P{position:fixed;top:56px;right:0;bottom:0;width:min(440px,100vw);z-index:8600;background:var(--p1,#111114);border-left:1px solid var(--line,#27272e);display:flex;flex-direction:column;transform:translateX(102%);transition:transform .35s cubic-bezier(.2,.9,.2,1);box-shadow:-30px 0 60px #000a;font-family:Inter,system-ui,sans-serif;color:var(--ink,#ecebe8)}
#s01P.on{transform:none}
#s01P .hd{padding:12px 14px 10px;border-bottom:1px solid var(--line,#27272e);background:linear-gradient(180deg,#1a0709,var(--p1,#111114))}
#s01P .hd .k{font:800 10px Inter;letter-spacing:3px;color:var(--red2,#ff3b3b)}
#s01P .hd .t{font:400 28px/1 "Bebas Neue",Inter;letter-spacing:2px;margin-top:2px;display:flex;align-items:center;gap:8px}
#s01P .hd .t span{flex:1}
#s01P .x{width:30px;height:30px;border-radius:8px;border:1px solid var(--line,#27272e);background:var(--p2,#18181c);font-size:14px}
#s01P .scn{display:flex;gap:4px;overflow-x:auto;padding:9px 12px;border-bottom:1px solid var(--line,#27272e);scrollbar-width:thin}
#s01P .scn button{flex:none;min-width:36px;padding:6px 8px;border-radius:8px;border:1px solid var(--line,#27272e);background:var(--p2,#18181c);font:400 17px "Bebas Neue",Inter;letter-spacing:1px;color:var(--mut,#8e8b93)}
#s01P .scn button.at{background:var(--red,#c3161f);border-color:var(--red,#c3161f);color:#fff}
#s01P .tbs{display:flex;gap:2px;padding:6px 8px 0;border-bottom:1px solid var(--line,#27272e);overflow-x:auto}
#s01P button{color:inherit;font-family:inherit;cursor:pointer}#s01P .tbs button{background:none;border:0;border-bottom:2px solid transparent;padding:8px 9px;font-size:12px;font-weight:700;color:var(--mut,#8e8b93);border-bottom:2px solid transparent;white-space:nowrap}
#s01P .tbs button.at{color:var(--ink,#ecebe8)!important;border-bottom-color:var(--red,#c3161f)}
#s01P .bd{flex:1;overflow:auto;padding:12px 14px 30px}
#s01P .pg{display:none}#s01P .pg.at{display:block}
#s01P h5{font:800 10.5px Inter;letter-spacing:2px;color:var(--red2,#ff3b3b);text-transform:uppercase;margin:16px 0 8px}
#s01P h5:first-child{margin-top:0}
#s01P .bt{display:inline-flex;align-items:center;gap:6px;padding:7px 10px;border-radius:9px;background:var(--p3,#202026);border:1px solid var(--line,#27272e);font-size:12.5px;font-weight:700;margin:0 4px 5px 0;transition:background .15s,border-color .15s,box-shadow .2s;line-height:1.2;text-align:left}
#s01P .bt:hover{border-color:#4a4a55}
#s01P .bt.v{background:linear-gradient(90deg,#5a0b10,#3a0a0e);border-color:var(--red,#c3161f)}
#s01P .bt.v:hover{box-shadow:0 0 16px rgba(195,22,31,.45)}
#s01P .bt.on{border-color:var(--red2,#ff3b3b);box-shadow:0 0 0 1px var(--red2,#ff3b3b) inset}
#s01P .bt.w{width:100%}
#s01P .step{display:flex;gap:9px;align-items:center;width:100%;padding:9px 10px;margin-bottom:5px;border-radius:11px;border:1px solid var(--line,#27272e);border-left:3px solid #3a3a44;background:var(--p2,#18181c);font-size:13px;font-weight:600;text-align:left}
#s01P .step i{font:400 18px "Bebas Neue";color:var(--mut,#8e8b93);font-style:normal;width:20px}
#s01P .step.nx{border-left-color:var(--red,#c3161f);background:linear-gradient(90deg,#2a0a0d,var(--p2,#18181c));box-shadow:0 0 18px rgba(195,22,31,.2)}
#s01P .step.dn{opacity:.45}
#s01P .hint{font-size:12px;color:var(--mut,#8e8b93);margin:2px 0 9px;line-height:1.45}
#s01P input,#s01P select,#s01P textarea{background:var(--bg,#09090b);border:1px solid var(--line,#27272e);border-radius:8px;padding:6px 8px;font-size:13px;color:var(--ink,#ecebe8)}
#s01P textarea{width:100%;resize:vertical}
#s01P .row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:7px}
#s01P .row label{font-size:11.5px;color:var(--mut,#8e8b93)}
#s01P .g2{display:grid;grid-template-columns:1fr 1fr;gap:5px}
#s01P .g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px}
#s01P .g2 .bt,#s01P .g3 .bt{margin:0;justify-content:center;text-align:center}
#s01P .it{display:flex;gap:7px;align-items:center;padding:7px 8px;border:1px solid var(--line,#27272e);border-radius:9px;margin-bottom:5px;font-size:12.5px;background:var(--p2,#18181c)}
#s01P .it .tx{flex:1;min-width:0}
#s01P .it .tx small{display:block;color:var(--mut,#8e8b93);font-size:11px}
#s01P .it .bt{margin:0}
#s01P .yt{font:800 10px Inter;padding:3px 6px;border-radius:5px;background:#c3161f;color:#fff;text-decoration:none}
#s01P .sp{font:800 10px Inter;padding:3px 6px;border-radius:5px;background:#1d6b3a;color:#fff;text-decoration:none}
#s01P .npcs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
#s01P .npcs button{background:var(--p2,#18181c);border:1px solid var(--line,#27272e);border-radius:9px;padding:5px;font-size:11px;font-weight:700}
#s01P .npcs button img,#s01P .npcs button svg{width:100%;aspect-ratio:60/72;display:block;border-radius:5px;margin-bottom:3px;background:#efe6d3}
#s01P .pis label{display:flex;gap:8px;align-items:flex-start;font-size:12.5px;padding:5px 0;border-bottom:1px solid var(--line,#27272e)}
#s01P .rot{font:14.5px/1.6 Georgia,serif;color:#d9d3c9}
#s01P .rot .cena-h{display:none}
#s01P .rot .ctx{display:flex;flex-wrap:wrap;gap:2px 12px;font:600 11.5px Inter;color:var(--mut,#8e8b93);border-top:1px solid var(--red,#c3161f);border-bottom:1px solid var(--red,#c3161f);padding:5px 0;margin-bottom:10px}
#s01P .rot .ctx b{color:var(--red2,#ff3b3b)}
#s01P .rot .ler{background:#1d1b19;border:1px solid #3a342d;border-left:3px solid #d8a74a;padding:10px 12px 4px;margin:9px 0 12px;border-radius:0 10px 10px 0;color:#efe8dc;font-size:15.5px}
#s01P .rot .ler>.t,#s01P .rot .mestre>.t,#s01P .rot .atencao>.t{display:block;font:800 9.5px Inter;letter-spacing:2px;color:#d8a74a;margin-bottom:4px}
#s01P .rot .ler p{margin:0 0 8px}
#s01P .rot .fala{font-style:italic;color:#fff}
#s01P .rot .fala::before{content:"“ ";color:#d8a74a}
#s01P .rot .mestre{border-left:3px solid #555;background:#ffffff08;padding:6px 10px;margin:8px 0 10px;font:13px/1.5 Inter;color:#c8c3bb;border-radius:0 8px 8px 0}
#s01P .rot .mestre>.t{color:#9c958c}
#s01P .rot .atencao{border:1px solid var(--red,#c3161f);background:#c3161f14;padding:6px 10px;margin:8px 0 10px;font:13px/1.5 Inter;border-radius:8px}
#s01P .rot .atencao>.t{color:var(--red2,#ff3b3b)}
#s01P .rot .blk{margin:0 0 12px;font:13px/1.55 Inter;color:#cfc9c0}
#s01P .rot .blk>.k{display:block;font:800 10px Inter;letter-spacing:1.6px;color:var(--red2,#ff3b3b);border-bottom:1px solid var(--line,#27272e);margin-bottom:5px;padding-bottom:3px;text-transform:uppercase}
#s01P .rot .blk p{margin:0 0 6px}
#s01P .rot table{border-collapse:collapse;width:100%;font:12px Inter;margin:4px 0}
#s01P .rot th{background:#202026;text-align:left;padding:4px 6px;font-weight:700}
#s01P .rot td{border-bottom:1px solid var(--line,#27272e);padding:4px 6px;vertical-align:top}
#s01P .rot .preta{background:#000;padding:8px 10px;border-radius:8px;margin:8px 0}
#s01P .rot .teste{font:700 11px Inter;background:var(--red,#c3161f);color:#fff;padding:1px 5px;border-radius:4px;white-space:nowrap}
#s01P .rot .ib{font:700 10.5px Inter;background:var(--red,#c3161f);color:#fff;border-radius:5px;padding:2px 7px;margin-left:4px;vertical-align:middle}
#s01P .log{max-height:90px;overflow:auto;border-top:1px solid var(--line,#27272e);padding:6px 14px;font-size:11.5px;color:var(--mut,#8e8b93);background:#0b0b0d}
#s01P .log div.al{color:#ff8a80;font-weight:700}
#s01P .slot{padding:8px;border:1px solid var(--line,#27272e);border-radius:9px;margin-bottom:5px;background:var(--p2,#18181c)}
#s01P .slot b{font-size:12.5px}#s01P .slot small{display:block;color:var(--mut,#8e8b93);font-size:11px}
#s01P .slot .fn{font-size:11.5px;color:#9fd59a;margin-top:3px}#s01P .slot .fn.no{color:#a77}
#s01P .slot label.bt{cursor:pointer}
#s01P .au-top{display:flex;align-items:baseline;gap:8px;margin-bottom:6px}
#s01P .au-top b{font:400 30px/1 "Bebas Neue",Inter;color:var(--red2,#ff3b3b)}
#s01P .au-top span{flex:1;font:400 20px/1 "Bebas Neue",Inter;letter-spacing:1px}
#s01P .au-top small{color:var(--mut,#8e8b93);font-size:11px}
#s01P .au-pr{height:4px;background:var(--p3,#202026);border-radius:3px;overflow:hidden;margin-bottom:12px}
#s01P .au-pr i{display:block;height:100%;background:var(--red,#c3161f);transition:width .4s}
#s01P .au-nx{border:1px solid var(--line,#27272e);border-left:4px solid var(--red,#c3161f);border-radius:12px;padding:12px 14px;background:linear-gradient(90deg,#26090c,var(--p2,#18181c));margin-bottom:8px}
#s01P .au-nx small{font:800 10px Inter;letter-spacing:2px;color:var(--red2,#ff3b3b)}
#s01P .au-nx b{display:block;font-size:18px;margin-top:3px}
#s01P .au-nx p{margin:6px 0 0;font:italic 14px/1.45 Georgia,serif;color:#cfc8bd}
#s01P .au-go{width:100%;padding:16px;border-radius:12px;background:var(--red,#c3161f);border:0;color:#fff;font:400 26px/1 "Bebas Neue",Inter;letter-spacing:3px;box-shadow:0 8px 30px rgba(195,22,31,.35);margin-bottom:10px;transition:transform .1s,box-shadow .2s}
#s01P .au-go:hover{box-shadow:0 8px 40px rgba(195,22,31,.6)}
#s01P .au-go:active{transform:scale(.98)}
#s01P .au-go kbd{font:600 10px Inter;vertical-align:middle;margin-left:6px;background:#0005;border-color:#0003;color:#fff}
#s01P .au-ck{display:flex;gap:6px;align-items:center;font-size:12.5px;color:var(--ink,#ecebe8)!important;margin-right:10px}
#s01P .au-list{display:flex;flex-direction:column;gap:2px}
#s01P .au-h{font:400 16px "Bebas Neue",Inter;letter-spacing:1px;color:var(--red2,#ff3b3b);margin:10px 0 3px}
#s01P .au-it{text-align:left;padding:6px 9px;border-radius:8px;background:var(--p2,#18181c);border:1px solid transparent;font-size:12.5px}
#s01P .au-it:hover{border-color:var(--line,#27272e)}
#s01P .au-it.dn{opacity:.4}
#s01P .au-it.nx{border-color:var(--red,#c3161f);background:#2a0a0d;font-weight:700}
#s01v .s1-laudo{max-height:86vh;max-width:90vw;box-shadow:0 26px 60px rgba(0,0,0,.8);transform:rotate(-.6deg);animation:s1drop .9s both}
#s01P:not(.more) .tbs .mr,#s01P:not(.more) .scn{display:none}
#s01P .tbs .mrb{background:none;border:0;padding:8px 9px;font-size:12px;font-weight:700;color:var(--mut,#8e8b93);margin-left:auto;white-space:nowrap}
#s01P.more .tbs .mrb{color:var(--red2,#ff3b3b)}
#s01P .tr-now{border:1px solid var(--line,#27272e);border-left:4px solid var(--red,#c3161f);border-radius:12px;padding:10px 12px;background:linear-gradient(90deg,#26090c,var(--p2,#18181c));display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 10px;margin-bottom:10px}
#s01P .tr-now small{font:800 10px Inter;letter-spacing:2px;color:var(--red2,#ff3b3b)}
#s01P .tr-now b{grid-column:1;font-size:15px}
#s01P .tr-stop{grid-column:2;grid-row:1/3;padding:10px 12px;border-radius:10px;background:var(--red,#c3161f);border:0;color:#fff;font-weight:800;font-size:13px}
#s01P .tr-vol{display:grid;gap:6px;margin-bottom:6px}
#s01P .tr-vol label{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--ink,#ecebe8)}
#s01P .tr-vol input{flex:1;accent-color:#c3161f}
#s01P .tr-drop{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px;border:2px dashed #3a3a44;border-radius:12px;cursor:pointer;text-align:center}
#s01P .tr-drop.ov,#s01P .tr-drop:hover{border-color:var(--red,#c3161f);background:#c3161f10}
#s01P .tr-drop small{color:var(--mut,#8e8b93);font-size:11.5px}
#s01P .tr-grid{display:grid;grid-template-columns:1fr 1fr;gap:5px}
#s01P .tr-b{text-align:left;padding:10px;border-radius:10px;background:var(--p2,#18181c);border:1px solid var(--line,#27272e);font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%;min-width:0}
#s01P .tr-b.on{border-color:var(--red2,#ff3b3b);background:#2a0a0d;box-shadow:0 0 14px rgba(195,22,31,.3)}
#s01P .tr-it{display:flex;gap:4px;min-width:0}
#s01P .tr-x{flex:none;width:32px;border-radius:10px;background:var(--p2,#18181c);border:1px solid var(--line,#27272e);color:var(--mut,#8e8b93)}
#s01P kbd{background:#2a2521;border:1px solid #443a33;border-radius:4px;padding:0 4px;font-size:10.5px}
`;
function ensureCSS() { if ($('#s01css')) return; const s = document.createElement('style'); s.id = 's01css'; s.textContent = CSS; document.head.appendChild(s); }

function silh(o) {
const ink = '#141110', pap = '#efe6d3'; let b;
if (o.dog) b = `<path d="M8 72 C8 56 14 48 24 46 L30 34 C31 28 36 26 40 28 L46 24 L46 32 C50 34 52 40 48 44 C44 46 40 46 38 50 C42 56 44 64 44 72Z" fill="#6b4a2a"/><circle cx="41" cy="33" r="1" fill="${ink}"/>`;
else if (o.kid) b = `<path d="M17 72 C18 58 22 52 30 51 C38 52 42 58 43 72Z" fill="${ink}"/><path d="M23 40 C23 31 37 31 37 40 C37 47 34 51 30 51 C26 51 23 47 23 40Z" fill="${ink}"/>`;
else b = `<path d="M10 72 C12 54 18 46 30 45 C42 46 48 54 50 72Z" fill="${ink}"/><path d="M21 32 C21 21 39 21 39 32 C39 41 35 45 30 45 C25 45 21 41 21 32Z" fill="${ink}"/>`;
return `<svg viewBox="0 0 60 72" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="72" fill="${pap}"/><g opacity=".12">${Array.from({length: 40}, (_, i) => `<path d="M${i * 3 - 30} 0 L${i * 3 + 20} 72" stroke="#000" stroke-width=".5"/>`).join('')}</g>${b}<text x="54" y="9" font-family="Bebas Neue,Inter" font-size="8" text-anchor="end" fill="#c3161f">${esc(o.n[0])}</text></svg>`;
}
const por = o => o.img ? `<img src="${IMG + o.img}" alt="">` : silh(o);

let V = null, P = null, blobs = {}, callT = null, cardTok = 0;
const LAYERS = ['bg', 'blk', 'tit', 'vw', 'jw', 'mw', 'nw', 'hw', 'dw', 'cw', 'card', 'phw', 'mae'];
function build() {
if (V) return V;
ensureCSS();
V = document.createElement('div'); V.id = 's01v';
V.innerHTML = `<div class="L s1bg" data-l="bg"></div><div class="L s1blk" data-l="blk"></div>
<div class="L s1tit" data-l="tit"><div class="k">LOCKE &amp; KEY · ORDEM PARANORMAL</div><div class="t">O CHORO DOS<br>INOCENTES</div><div class="s">SESSÃO 01</div><div class="ln"></div></div>
<div class="L s1vw" data-l="vw"></div><div class="L s1jw" data-l="jw"></div>
<div class="L s1mw" data-l="mw"><div class="mi"><img src="${IMG}mapa.svg" alt=""><div class="pin"><b></b></div></div></div>
<div class="L s1nw" data-l="nw"></div><div class="L s1hw" data-l="hw"><div class="in"></div></div>
<div class="L s1dw" data-l="dw"><div class="vz"></div><div class="door"><div class="fr"></div><div class="lf"></div></div><button class="abrir">Abrir a porta</button></div>
<div class="L s1cw" data-l="cw"></div>
<div class="L s1card bars" data-l="card"><div class="pl"></div><div class="tm"></div><div class="sb"></div></div>
<div class="L s1phw" data-l="phw"><div class="ph"><div class="scr"></div></div></div>
<div class="L s1mae" data-l="mae"><div class="info"></div><div class="mv l">Mãe?</div><div class="mv r">Mãe?</div><div class="mv c"></div></div>
<div class="s1clk"><span class="d"></span> · <span class="h"></span><div class="bar"><i></i></div></div>
<div class="s1sub"></div><div class="shd"></div><div class="red"></div><div class="vig"></div><div class="grn"></div>
<button class="s1full">⤢ tela cheia</button>`;
mount();
$('.abrir', V).onclick = () => { netUp({ev: 'abrir'}); porta('open'); };
$('.scr', V).addEventListener('click', e => { const a = e.target.closest('[data-a]'), n = e.target.closest('.nt'); if (a) netUp({ev: 'phone', a: a.dataset.a, slot: a.dataset.slot}); else if (n) netUp({ev: 'phone', a: 'open', id: +n.dataset.id}); });
$('.s1full', V).onclick = () => { hostFull = !hostFull; mount(); };
return V;
}
let hostFull = false;
function mount() {
const st = $('#stage');
if (isH() && st && !hostFull) { V.classList.add('host'); if (V.parentNode !== st) st.appendChild(V); }
else { V.classList.remove('host'); V.classList.toggle('hf', isH()); if (V.parentNode !== document.body) document.body.appendChild(V); }
$('.s1full', V).textContent = hostFull ? '⤡ voltar pro palco' : '⤢ ver em tela cheia';
}
const L_ = k => $(`[data-l="${k}"]`, V);
function anyOn() { const on = LAYERS.some(k => L_(k).classList.contains('on')) || $('.s1clk', V).classList.contains('on') || $('.s1sub', V).classList.contains('on'); V.classList.toggle('on', LAYERS.some(k => L_(k).classList.contains('on'))); return on; }
function only(ids, keepBg = true) { LAYERS.forEach(l => { if (l === 'bg' && keepBg) return; L_(l).classList.toggle('on', ids.includes(l)); }); anyOn(); }
async function card(p, t, s) {
const tok = ++cardTok; only(['card']);
const c = L_('card'), pl = $('.pl', c), tm = $('.tm', c), sb = $('.sb', c);
pl.textContent = ''; tm.textContent = ''; sb.textContent = s || ''; sb.classList.remove('on');
await wait(1000);
for (const ch of p) { if (tok !== cardTok) return; pl.textContent += ch; await wait(90); }
await wait(380);
for (const ch of (t || '')) { if (tok !== cardTok) return; tm.innerHTML = esc(tm.textContent + ch) + '<span class="cur"></span>'; await wait(180); }
await wait(600); if (tok === cardTok) sb.classList.add('on');
}
function clock(c) {
const k = $('.s1clk', V); k.classList.toggle('on', !!c.show); k.classList.toggle('pr', !!c.pr);
$('.d', k).textContent = c.d; $('.h', k).textContent = c.h;
const [hh, mm] = String(c.h).split(':').map(Number); let m = hh * 60 + mm; if (m < 360) m += 1440;
$('.bar i', k).style.width = Math.min(100, Math.max(0, (m - 360) / 12)) + '%';
}
const PL = {gr: {call: 'Καλεί:', dec: 'Απόρριψη', acc: 'Αποδοχή', miss: 'Αναπάντητη κλήση', vm: 'Νέο φωνητικό μήνυμα', vd: 'Βίντεο', em: 'Νέο email', now: 'τώρα', sw: 'Σύρετε για ξεκλείδωμα', nos: 'Χωρίς υπηρεσία', end: 'Τέλος', tap: 'Πατήστε για αναπαραγωγή'},
pt: {call: 'Chamando:', dec: 'Recusar', acc: 'Atender', miss: 'Chamada perdida', vm: 'Nova mensagem de voz', vd: 'Vídeo', em: 'Novo e-mail', now: 'agora', sw: 'Deslize para desbloquear', nos: 'Sem serviço', end: 'Encerrar', tap: 'Toque para ouvir'}};
const ICO = {ms: ['ic-ms', '✉'], wa: ['ic-wa', '✆'], em: ['ic-em', '@'], cl: ['ic-cl', '✆'], vm: ['ic-vm', '◉'], vd: ['ic-vd', '▶']};
const sigH = n => `<span class="sig">${[4, 6, 9, 12].map((h, i) => `<i style="height:${h}px" class="${i < n ? '' : 'off'}"></i>`).join('')}</span>`;
function phone(s) {
P = s; const w = L_('phw'), ph = $('.ph', V), scr = $('.scr', V);
if (!s.show) { w.classList.remove('on'); ph.classList.remove('ring'); anyOn(); return; }
if (!w.classList.contains('on')) { w.classList.add('on'); anyOn(); }
const t = PL[s.lang] || PL.gr; ph.classList.toggle('ring', s.screen === 'call');
const sb = `<div class="isl"></div><div class="sb2"><span>${s.screen === 'lock' ? '' : esc(s.time)}</span><span>${s.signal > 0 ? sigH(s.signal) : `<small style="font-size:11px;opacity:.8">${t.nos}</small>`} <span class="bat ${s.bat < 20 ? 'low' : ''}"><i style="width:${s.bat}%"></i></span></span></div>`;
const nt = n => { const ic = ICO[n.app] || ICO.ms; return `<div class="nt" data-id="${n.id}"><div class="ic ${ic[0]}">${ic[1]}</div><div class="tx"><div class="h"><span>${esc(n.appn || '')}</span><span>${esc(n.time || t.now)}</span></div><div class="tt">${esc(n.title)}</div><div class="bd">${esc(n.text || '')}</div></div></div>`; };
let v = '';
if (s.screen === 'lock') v = `<div class="vw"><div class="lk-t">${esc(s.time)}</div><div class="lk-d">${esc(s.date)}</div><div class="nts">${s.notifs.slice().reverse().map(nt).join('')}</div><div class="hint2">${s.notifs.length ? '' : t.sw}</div></div>`;
else if (s.screen === 'call' || s.screen === 'incall') {
const inc = s.screen === 'call';
v = `<div class="vw"><div class="cl-n"><div class="s">${inc ? t.call : ''}</div><div class="n">${esc(s.call.name)}</div><div class="q">${esc(s.call.num || '')}</div>${inc ? '' : '<div class="tm2">00:00</div>'}</div><div class="cl-b">${inc ? `<div><button class="no" data-a="decline">✕</button><label>${t.dec}</label></div><div><button class="ys" data-a="accept">✆</button><label>${t.acc}</label></div>` : `<div><button class="no" data-a="hang">✕</button><label>${t.end}</label></div>`}</div></div>`;
} else if (s.screen === 'open') {
const n = s.notifs.find(x => x.id === s.open) || {}, ic = ICO[n.app] || ICO.ms; let body = '';
if (n.app === 'em') body = `<div class="em"><div class="f">${esc(n.title)}</div><div class="m">${esc(n.addr || '')}<br>${esc(n.time || '')}</div><div class="s">${esc(n.subj || '')}</div><div class="c">${esc(n.body || n.text || '')}</div></div>`;
else if (n.app === 'vm') body = `<div class="vm"><button data-a="play" data-slot="${esc(n.slot)}">${s.playing === n.slot ? '❚❚' : '▶'}</button><div class="wv">${Array.from({length: 34}, (_, i) => `<i style="height:${20 + Math.abs(Math.sin(i * 1.7 + n.id)) * 75}%" class="${s.playing === n.slot && i / 34 < (s.prog || 0) ? 'p' : ''}"></i>`).join('')}</div></div><div class="hint2">${t.tap}</div>`;
else if (n.app === 'vd') body = `<div class="vid" data-a="play" data-slot="${esc(n.slot)}">${blobs[n.slot] ? '<video playsinline muted></video>' : ''}<div class="pp" ${s.playing === n.slot ? 'style="opacity:0"' : ''}>▶</div><div class="du">${esc(n.dur || '')}</div></div>`;
else body = (n.msgs || [n.text]).map(m => `<div class="bub">${esc(m)}<small>${esc(n.time || '')}</small></div>`).join('');
v = `<div class="vw"><div class="ap-h"><button class="bk" data-a="back">‹</button><div class="av ${ic[0]}">${n.app === 'em' ? '@' : esc((n.title || '?')[0])}</div><div><b>${esc(n.title)}</b><small>${esc(n.appn || '')}</small></div></div><div class="ap-b">${body}</div></div>`;
}
scr.innerHTML = sb + v + (s.banner ? `<div class="ban">${nt(s.banner)}</div>` : '');
clearInterval(callT);
if (s.screen === 'incall') { const st = s.call.start || Date.now(); const up = () => { const e = $('.tm2', scr); if (!e) return clearInterval(callT); const d = Math.floor((Date.now() - st) / 1000); e.textContent = String(Math.floor(d / 60)).padStart(2, '0') + ':' + String(d % 60).padStart(2, '0'); }; up(); callT = setInterval(up, 500); }
const vid = $('video', scr); if (vid) { const n = s.notifs.find(x => x.id === s.open); vid.src = blobs[n.slot]; if (s.playing === n.slot) vid.play().catch(() => {}); }
if (s.flash) { scr.classList.remove('lit'); void scr.offsetWidth; scr.classList.add('lit'); }
}
function hand(k) {
const h = HANDS[k]; if (!h) return; const box = $('.s1hw .in', V);
if (h.laudo) { box.classList.remove('many'); fontsReady().then(() => { box.innerHTML = '<img class="s1-laudo" alt="" src="' + laudoImg(LAUDOS[h.laudo]).toDataURL('image/jpeg', .9) + '">'; }); only(['hw']); return; }
box.classList.toggle('many', !!(h.imgs && h.imgs.length > 1));
box.innerHTML = h.html || h.imgs.map((m, i) => `<div class="pol" style="transform:rotate(${[-2.5, 1.8, -1][i % 3]}deg)"><img src="${IMG + m[0]}" alt=""><div class="cp">${esc(m[1])}</div></div>`).join('');
$$('.pol', box).forEach(p => p.onclick = () => { const b = p.classList.toggle('big'); $$('.pol', box).forEach(q => { if (q !== p) q.style.display = b ? 'none' : ''; }); box.classList.toggle('many', !b && h.imgs.length > 1); });
only(['hw']);
}
function npc(id) { const o = NPCS.find(x => x.id === id); if (!o) return; L_('nw').innerHTML = `<div class="nc"><div class="pt">${por(o)}</div><div><h2>${esc(o.n)}</h2><div class="ag">${esc(o.a)}</div><p>${esc(o.p)}</p></div></div>`; only(['nw']); }
function mapa(k) { only(['mw']); const p = $('.pin', V); if (!k || !LUG[k]) { p.classList.remove('on'); return; } const l = LUG[k]; p.style.left = l[1] + '%'; p.style.top = l[2] + '%'; $('b', p).textContent = l[0]; p.classList.add('on'); }
let sweepT;
function vig() {
const r = (a, b) => a + Math.random() * (b - a);
L_('vw').innerHTML = `<svg class="sc" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="s1sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070d"/><stop offset="1" stop-color="#17161a"/></linearGradient></defs>
<rect width="1600" height="900" fill="url(#s1sk)"/>${Array.from({length: 120}, () => `<circle cx="${r(0, 1600)}" cy="${r(0, 420)}" r="${r(.3, 1.7)}" fill="#e9e3d6" opacity="${r(.2, .9)}"/>`).join('')}
<path d="M0 520 C200 470 320 380 470 390 C560 395 600 470 700 500 L1600 520 L1600 900 L0 900Z" fill="#0c0b0c"/>
<path d="M520 400 C540 300 640 290 680 390Z" fill="#111013"/><rect x="598" y="268" width="5" height="40" fill="#1b1a1d"/><rect x="585" y="280" width="31" height="5" fill="#1b1a1d"/>
<rect x="0" y="600" width="1600" height="300" fill="#2b241e"/>
${[[60, 430, 200, 170], [300, 450, 170, 150], [880, 440, 220, 160], [1140, 420, 190, 180], [1360, 445, 240, 155]].map(h => `<rect x="${h[0]}" y="${h[1]}" width="${h[2]}" height="${h[3]}" fill="#3e3630"/><path d="M${h[0] - 12} ${h[1]} L${h[0] + h[2] / 2} ${h[1] - 60} L${h[0] + h[2] + 12} ${h[1]}Z" fill="#2c2520"/><rect x="${h[0] + h[2] * .4}" y="${h[1] + h[3] - 95}" width="${h[2] * .22}" height="95" fill="#1c1915"/>`).join('')}
<rect x="1418" y="505" width="54" height="95" fill="#2d4d74"/>
<g class="fig caio" opacity="0"><path d="M915 600 C915 578 922 568 930 566 C938 568 945 578 945 600Z" fill="#c9c2b6"/><circle cx="930" cy="556" r="11" fill="#151311"/><path d="M922 566 h16 v22 h-16Z" fill="#b9b2a8"/></g>
<g class="fig algo" opacity="0"><path d="M232 600 C230 520 236 470 240 450 C244 470 250 520 248 600Z" fill="#000"/><circle cx="240" cy="440" r="9" fill="#000"/><path d="M236 470 L214 560 M244 470 L268 560" stroke="#000" stroke-width="4"/></g>
</svg><div class="dark"></div>`;
only(['vw']); const d = $('.dark', V), w = L_('vw');
const mv = (x, y) => { const b = w.getBoundingClientRect(); d.style.setProperty('--x', (x - b.left) + 'px'); d.style.setProperty('--y', (y - b.top) + 'px'); };
w.onmousemove = e => mv(e.clientX, e.clientY); w.ontouchmove = e => mv(e.touches[0].clientX, e.touches[0].clientY);
}
function vigCmd(a) {
const d = $('.dark', V); if (!d) return;
if (a === 'caio') $('.caio', V).setAttribute('opacity', 1); if (a === 'algo') $('.algo', V).setAttribute('opacity', .95);
if (a === 'limpa') { $('.caio', V).setAttribute('opacity', 0); $('.algo', V).setAttribute('opacity', 0); }
if (a === 'off') { let n = 0; const f = setInterval(() => { d.classList.toggle('off'); if (++n > 7) { clearInterval(f); d.classList.add('off'); } }, 120); }
if (a === 'on') d.classList.remove('off');
if (a === 'sweep') { clearInterval(sweepT); let t = 0; sweepT = setInterval(() => { t += .012; d.style.setProperty('--x', (50 + 38 * Math.sin(t)) + '%'); d.style.setProperty('--y', (62 + 6 * Math.sin(t * 2.3)) + '%'); if (t > 12) clearInterval(sweepT); }, 30); }
}
function porta(c) {
const dr = $('.door', V);
if (c === 'show') { dr.classList.remove('op'); $('.abrir', V).style.display = ''; $('.s1dw .vz', V).classList.remove('on'); only(['dw']); }
if (c === 'knock') [0, 420, 840].forEach(t => setTimeout(() => { dr.classList.remove('kn'); void dr.offsetWidth; dr.classList.add('kn'); }, t));
if (c === 'voz') { const v = $('.s1dw .vz', V); v.textContent = 'Mãe? Abre...'; v.classList.add('on'); }
if (c === 'open') { dr.classList.add('op'); $('.abrir', V).style.display = 'none'; }
}
function jantar() {
L_('jw').innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="s1lz" cx="50%" cy="30%" r="65%"><stop offset="0" stop-color="#6b4422"/><stop offset=".55" stop-color="#2a1a10"/><stop offset="1" stop-color="#0b0705"/></radialGradient></defs>
<rect width="1600" height="900" fill="url(#s1lz)" class="lamp"/>
<rect x="560" y="110" width="140" height="180" fill="#1c130c" stroke="#3b2a1b" stroke-width="8"/><rect x="900" y="120" width="120" height="160" fill="#1c130c" stroke="#3b2a1b" stroke-width="8"/>
<path d="M790 120 v120 M760 160 h60" stroke="#2a1c12" stroke-width="10"/>
<ellipse cx="800" cy="640" rx="560" ry="170" fill="#4b2f1b"/><ellipse cx="800" cy="625" rx="545" ry="160" fill="#e8dfcd"/>
${[[440, 560], [640, 520], [960, 520], [1160, 560], [560, 720]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="70" ry="24" fill="#f7f3ea" stroke="#c9bba3" stroke-width="3"/><ellipse cx="${p[0]}" cy="${p[1] - 3}" rx="38" ry="12" fill="#a0602c" opacity=".65"/>`).join('')}
<g class="prato"><ellipse cx="1040" cy="720" rx="70" ry="24" fill="#f7f3ea" stroke="#c9bba3" stroke-width="3"/></g>
<ellipse cx="800" cy="610" rx="90" ry="30" fill="#7a4a24"/><ellipse cx="800" cy="600" rx="70" ry="20" fill="#c08a4a"/>
<path d="M1000 760 L1000 900 M1080 760 L1080 900" stroke="#2a1a10" stroke-width="16"/><rect x="975" y="740" width="130" height="26" fill="#3a2414"/></svg>`;
only(['jw']);
}
function carente(c) {
const w = L_('cw');
if (c === 'show') { w.classList.remove('grow'); w.innerHTML = `<svg viewBox="0 0 400 900"><rect x="70" y="250" width="260" height="560" fill="#2d4d74" opacity=".55"/><rect x="0" y="810" width="400" height="90" fill="#0d0c0d"/>
<g transform="translate(200 810)" fill="#050505"><g class="lb ll" style="transform-origin:-10px -70px"><rect x="-16" y="-70" width="11" height="70" rx="4"/></g><g class="lb lr" style="transform-origin:10px -70px"><rect x="5" y="-70" width="11" height="70" rx="4"/></g>
<g class="bd" style="transform-origin:0 -70px"><path d="M-24 -70 C-26 -110 -18 -150 0 -152 C18 -150 26 -110 24 -70Z"/></g>
<g class="lb al" style="transform-origin:-20px -145px"><rect x="-31" y="-145" width="9" height="62" rx="4"/></g><g class="lb ar" style="transform-origin:20px -145px"><rect x="22" y="-145" width="9" height="62" rx="4"/></g>
<g class="hd" style="transform-origin:0 -170px"><circle cx="0" cy="-172" r="22"/></g></g></svg>`; only(['cw']); }
if (c === 'grow') w.classList.add('grow');
}
function mae(c) {
const m = L_('mae');
if (c === 'show') { only(['mae']); $$('.mv,.info', m).forEach(x => x.classList.remove('on')); }
if (c === 'info1') { const i = $('.info', m); i.textContent = 'Vocês escutam uma criança chorando.'; i.classList.add('on'); }
if (c === 'l') $('.l', m).classList.add('on');
if (c === 'r') $('.r', m).classList.add('on');
if (c === 'abre') { $('.l', m).textContent = 'Mãe? Abre...'; $('.r', m).textContent = 'Mãe? Abre...'; $('.l', m).classList.add('on'); setTimeout(() => $('.r', m).classList.add('on'), 1800); }
if (c === 'fim') { const e = $('.c', m); e.textContent = 'Rebecca. Eos. O que vocês fazem?'; e.classList.add('on'); }
if (c === 'limpa') { $$('.mv,.info', m).forEach(x => x.classList.remove('on')); setTimeout(() => { $('.l', m).textContent = 'Mãe?'; $('.r', m).textContent = 'Mãe?'; }, 1900); }
}
function fx(k) {
const re = c => { V.classList.remove(c); void V.offsetWidth; V.classList.add(c); setTimeout(() => V.classList.remove(c), 1700); };
if (['flick', 'shake', 'glitch'].includes(k)) re(k);
if (k === 'shadow') { const s = $('.shd', V); s.classList.remove('go'); void s.offsetWidth; s.classList.add('go'); }
if (k === 'red') { const r = $('.red', V); r.classList.add('on'); setTimeout(() => r.classList.remove('on'), 5000); }
if (k === 'vigon') $('.vig', V).classList.add('pulse'); if (k === 'vigoff') $('.vig', V).classList.remove('pulse');
}
const HIDE_PHONE = ['tit', 'card', 'hand', 'npc', 'map', 'vig', 'porta', 'jantar', 'carente', 'mae', 'black', 'clear'];
function view(m) {
build();
if (HIDE_PHONE.includes(m.c) && !(m.c === 'porta' && m.a !== 'show') && !(m.c === 'carente' && m.a !== 'show') && !(m.c === 'mae' && m.a !== 'show')) { L_('phw').classList.remove('on'); }
switch (m.c) {
case 'clear': only([], false); break;
case 'black': only(['blk']); break;
case 'tit': only(['tit']); break;
case 'bg': { const b = L_('bg'); if (!m.src) b.classList.remove('on'); else { b.style.backgroundImage = `url(${IMG + m.src})`; b.style.filter = m.f || ''; b.classList.add('on'); } anyOn(); break; }
case 'card': card(m.p, m.t, m.s); break;
case 'clock': clock(m); break;
case 'ph': phone(m.s); break;
case 'blob': if (m.buf) blobs[m.slot] = URL.createObjectURL(new Blob([m.buf], {type: m.type || 'video/mp4'})); if (P) phone(P); break;
case 'vstop': { const v = $('.scr video', V); if (v) v.pause(); break; }
case 'hand': hand(m.k); break;
case 'npc': npc(m.id); break;
case 'map': mapa(m.k); break;
case 'vig': vig(); break; case 'vigc': vigCmd(m.a); break;
case 'porta': porta(m.a); break;
case 'jantar': jantar(); break; case 'prato': { const p = $('.prato', V); if (p) p.classList.toggle('fora', m.a === 'fora'); break; }
case 'carente': carente(m.a); break;
case 'mae': mae(m.a); break;
case 'fx': fx(m.k); break;
case 'sub': { const s = $('.s1sub', V); s.textContent = m.t || ''; s.classList.toggle('on', !!m.t); break; }
case 'sync': if (m.clock) clock(m.clock); if (m.ph) phone(m.ph); if (m.last) m.last.forEach(view); break;
}
anyOn();
}

let lastViews = [];
function netDown(m) { const b = B(); if (!b) return; (b.roster() || []).forEach(p => { if (p && p.id && (!b.me() || p.id !== b.me().id)) b.sendTo(p.id, {s01: m}); }); }
function netUp(m) { if (isH()) { onHostMsg(null, m); return; } const b = B(); if (b) b.toHost({s01: m}); }
function cmd(c, o = {}) {
const m = Object.assign({c}, o);
if (['card', 'tit', 'black', 'hand', 'npc', 'map', 'vig', 'porta', 'jantar', 'carente', 'mae', 'clear', 'bg'].includes(c) && (!o.a || o.a === 'show')) { if (c === 'bg') lastViews = lastViews.filter(x => x.c !== 'bg'); else lastViews = lastViews.filter(x => x.c === 'bg'); if (c !== 'clear') lastViews.push(m); else lastViews = []; }
netDown(m); view(m);
}
function onPlayerMsg(m) { if (m && typeof m === 'object' && typeof m.c === 'string') view(m); }
function onHostMsg(id, m) {
if (!m || typeof m !== 'object') return;
if (m.ev === 'abrir') { log('⚠ UM JOGADOR CLICOU EM "ABRIR A PORTA"!', true); S.creak(); setTimeout(() => { S.sting(); cmd('fx', {k: 'red'}); }, 1800); cmd('porta', {a: 'open'}); }
if (m.ev === 'phone') {
const a = m.a; log('Tocaram no celular: ' + a);
if (a === 'accept') callAccept(); if (a === 'decline') callDecline(); if (a === 'hang') callEnd();
if (a === 'open') openN(+m.id); if (a === 'back') { Ph.screen = 'lock'; pushPh(); } if (a === 'play') playN(m.slot);
}
}
function hook() {
const b = B(); if (!b) return setTimeout(hook, 300);
if (b.__s01) return; b.__s01 = 1;
let inP = b.onPlayer, inH = b.onHost;
Object.defineProperty(b, 'onPlayer', {configurable: true, get: () => m => { if (m && m.s01) return onPlayerMsg(m.s01); if (inP) inP(m); }, set: f => { inP = f; }});
Object.defineProperty(b, 'onHost', {configurable: true, get: () => (id, m) => { if (m && m.s01) return isH() && onHostMsg(id, m.s01); if (inH) inH(id, m); }, set: f => { inH = f; }});
}
function dock() {
const X = window.MesaX; if (!X) return setTimeout(dock, 300);
if (X.__s01) return; X.__s01 = 1;
const dh = X.dockHTML, od = X.onDock;
X.dockHTML = cbw => (dh ? dh(cbw) : '') + (isH() ? cbw('s01', '<svg class="ic" viewBox="0 0 24 24"><path d="M4 5h16v12H4z"/><path d="M8 21h8M12 17v4"/><path d="M10 9l5 2-5 2z" fill="currentColor"/></svg>', 'Sessão 01', panOn ? 'act' : '') : '');
X.onDock = k => { if (k === 's01') { togglePanel(); return true; } return od ? od(k) : false; };
try { B().refresh(); } catch (e) {}
}
let known = new Set();
setInterval(() => {
if (!isH()) return; const b = B(); if (!b) return;
(b.roster() || []).forEach(p => { if (!p || !p.id || (b.me() && p.id === b.me().id) || known.has(p.id)) return; known.add(p.id);
setTimeout(() => { b.sendTo(p.id, {s01: {c: 'sync', clock: CK, ph: Object.assign({}, Ph, {date: dateStr()}), last: lastViews}}); }, 1500); });
}, 2500);

let AC, MUSB, FXB, AMBB, own = false;
function ac() {
const b = B();
if (!AC) {
let a = null; try { a = b && b.audio && b.audio(); } catch (e) {}
if (a && a.ctx) { AC = a.ctx; MUSB = AC.createGain(); MUSB.connect(a.music || a.sfx); FXB = AC.createGain(); FXB.connect(a.sfx || a.music); }
else { own = true; AC = new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createGain(); o.gain.value = .9; o.connect(AC.destination); MUSB = AC.createGain(); MUSB.connect(o); FXB = AC.createGain(); FXB.connect(o); }
AMBB = AC.createGain(); AMBB.gain.value = TV.amb; MUSB.gain.value = TV.mus; AMBB.connect(MUSB);
}
if (AC.state === 'suspended') AC.resume();
return AC;
}
const NB = {};
function nbuf(type) {
if (NB[type]) return NB[type]; const len = AC.sampleRate * 4, b = AC.createBuffer(2, len, AC.sampleRate);
for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let l = 0; const p = [0, 0, 0, 0, 0, 0, 0];
for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1;
if (type === 'brown') { l = (l + .02 * w) / 1.02; d[i] = l * 3.5; }
else if (type === 'pink') { p[0] = .99886 * p[0] + w * .0555179; p[1] = .99332 * p[1] + w * .0750759; p[2] = .969 * p[2] + w * .153852; p[3] = .8665 * p[3] + w * .3104856; p[4] = .55 * p[4] + w * .5329522; p[5] = -.7616 * p[5] - w * .016898; d[i] = (p[0] + p[1] + p[2] + p[3] + p[4] + p[5] + p[6] + w * .5362) * .11; p[6] = w * .115926; }
else d[i] = w; } }
return NB[type] = b;
}
function noise(type, dest, o = {}) { const s = AC.createBufferSource(); s.buffer = nbuf(type); s.loop = true; let n = s; if (o.f) { const f = AC.createBiquadFilter(); f.type = o.ft || 'lowpass'; f.frequency.value = o.f; f.Q.value = o.q || .7; n.connect(f); n = f; s._f = f; } const g = AC.createGain(); g.gain.value = o.g ?? .3; n.connect(g); g.connect(dest); s.start(); s._g = g; return s; }
function osc(type, freq, dest, g = .1) { const o = AC.createOscillator(); o.type = type; o.frequency.value = freq; const gg = AC.createGain(); gg.gain.value = g; o.connect(gg); gg.connect(dest); o.start(); o._g = gg; return o; }
function lfo(param, rate, depth) { const o = AC.createOscillator(); o.frequency.value = rate; const g = AC.createGain(); g.gain.value = depth; o.connect(g); g.connect(param); o.start(); return o; }
function env(dest, {type = 'sine', f = 440, f2, t = 0, a = .005, d = .3, g = .3, pan = 0, filt} = {}) { const now = AC.currentTime + t; const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, now); if (f2) o.frequency.exponentialRampToValueAtTime(f2, now + a + d); const gg = AC.createGain(); gg.gain.setValueAtTime(0, now); gg.gain.linearRampToValueAtTime(g, now + a); gg.gain.exponentialRampToValueAtTime(.0001, now + a + d); let n = o; if (filt) { const fl = AC.createBiquadFilter(); fl.frequency.value = filt; o.connect(fl); n = fl; } const p = AC.createStereoPanner(); p.pan.value = pan; n.connect(gg); gg.connect(p); p.connect(dest); o.start(now); o.stop(now + a + d + .05); }
function burst(dest, {t = 0, d = .15, g = .5, f = 800, ft = 'bandpass', q = 1, pan = 0} = {}) { const now = AC.currentTime + t; const s = AC.createBufferSource(); s.buffer = nbuf('white'); const fl = AC.createBiquadFilter(); fl.type = ft; fl.frequency.value = f; fl.Q.value = q; const gg = AC.createGain(); gg.gain.setValueAtTime(g, now); gg.gain.exponentialRampToValueAtTime(.0001, now + d); const p = AC.createStereoPanner(); p.pan.value = pan; s.connect(fl); fl.connect(gg); gg.connect(p); p.connect(dest); s.start(now, Math.random() * 3); s.stop(now + d + .05); }
let curAmb = null;
function stopAmb(fade = 2.5) { if (!curAmb) return; const a = curAmb; curAmb = null; const n = AC.currentTime; a.g.gain.cancelScheduledValues(n); a.g.gain.setValueAtTime(a.g.gain.value, n); a.g.gain.linearRampToValueAtTime(0, n + fade); setTimeout(() => { a.nodes.forEach(x => { try { x.stop(); } catch (e) {} }); a.timers.forEach(clearInterval); a.g.disconnect(); }, fade * 1000 + 200); markAmb(); }
function amb(id) {
ac(); stopAmb(); const g = AC.createGain(); g.gain.value = 0; g.connect(AMBB); const A = {id, g, nodes: [], timers: []}; const N = A.nodes, TM = A.timers;
const crick = (pan, f, every, v = .05) => TM.push(setInterval(() => { if (Math.random() < .7) for (let i = 0; i < 3; i++) env(g, {f, t: i * .05, a: .004, d: .03, g: v, pan}); }, every));
if (id === 'quarto') { N.push(noise('brown', g, {f: 220, g: .35}), osc('sine', 58, g, .015)); TM.push(setInterval(() => { if (Math.random() < .5) { const s = noise('pink', g, {f: 300, ft: 'bandpass', q: .8, g: 0}); const n = AC.currentTime; s._g.gain.linearRampToValueAtTime(.18, n + 2.5); s._g.gain.linearRampToValueAtTime(0, n + 5.5); s._f.frequency.linearRampToValueAtTime(900, n + 3); setTimeout(() => s.stop(), 6000); } }, 7000)); }
if (id === 'vent') { const s = noise('pink', g, {f: 700, ft: 'bandpass', q: .6, g: .12}); N.push(s, lfo(s._g.gain, 1.15, .06), osc('triangle', 118, g, .012), noise('brown', g, {f: 160, g: .15})); }
if (id === 'estrada') { const e = AC.createOscillator(); e.type = 'sawtooth'; e.frequency.value = 42; const f = AC.createBiquadFilter(); f.frequency.value = 170; const eg = AC.createGain(); eg.gain.value = .22; e.connect(f); f.connect(eg); eg.connect(g); e.start(); N.push(e, lfo(e.frequency, .3, 3), noise('brown', g, {f: 500, g: .45}), noise('pink', g, {f: 1800, ft: 'highpass', g: .03})); TM.push(setInterval(() => { if (Math.random() < .5) burst(g, {f: 120, ft: 'lowpass', d: .25, g: .6}); }, 1300)); }
if (id === 'sertao') { const w = noise('white', g, {f: 500, ft: 'bandpass', q: .5, g: .05}); N.push(w, lfo(w._f.frequency, .07, 250), lfo(w._g.gain, .11, .04)); const c = noise('white', g, {f: 6200, ft: 'bandpass', q: 4, g: 0}); N.push(c); TM.push(setInterval(() => { const n = AC.currentTime; c._g.gain.cancelScheduledValues(n); c._g.gain.setValueAtTime(0, n); c._g.gain.linearRampToValueAtTime(.025, n + 1.5); c._g.gain.linearRampToValueAtTime(.025, n + 5); c._g.gain.linearRampToValueAtTime(0, n + 7); }, 11000)); }
if (id === 'noite') { crick(-.6, 4400, 780); crick(.5, 4700, 930, .035); crick(.1, 4100, 1210, .025); const w = noise('brown', g, {f: 300, g: .12}); N.push(w, lfo(w._g.gain, .08, .08)); }
if (id === 'jantar') { crick(-.7, 4400, 1300, .02); crick(.7, 4600, 1700, .015); N.push(noise('brown', g, {f: 200, g: .12})); TM.push(setInterval(() => env(g, {type: 'square', f: 2400, a: .001, d: .015, g: .03, filt: 3000, pan: .3}), 1000)); }
if (id === 'tensao') { N.push(osc('sine', 55, g, .12), osc('sine', 55.6, g, .1), osc('triangle', 82.4, g, .035), osc('sine', 116.5, g, .02)); const n = noise('brown', g, {f: 400, g: .12}); N.push(n, lfo(n._g.gain, .05, .1)); }
if (id === 'madru') { const w = noise('white', g, {f: 350, ft: 'bandpass', q: .7, g: .06}); N.push(w, lfo(w._f.frequency, .05, 150), lfo(w._g.gain, .07, .05), osc('sine', 41, g, .05)); crick(.8, 4300, 2600, .012); }
g.gain.linearRampToValueAtTime(1, AC.currentTime + 3); curAmb = A; markAmb(); log('Ambiente: ' + (AMBS.find(x => x[0] === id) || [0, id])[1]);
}
function markAmb() { $$('#s01P [data-amb]').forEach(b => b.classList.toggle('on', !!curAmb && b.dataset.amb === curAmb.id)); }
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
let curMus = null;
function stopMus(fade = 3) { if (!curMus) return; const m = curMus; curMus = null; const n = AC.currentTime; m.g.gain.cancelScheduledValues(n); m.g.gain.setValueAtTime(m.g.gain.value, n); m.g.gain.linearRampToValueAtTime(0, n + fade); clearInterval(m.tm); setTimeout(() => { m.nodes.forEach(x => { try { x.stop(); } catch (e) {} }); m.g.disconnect(); }, fade * 1000 + 300); markMus(); }
function mbox(g, m, t, {det = 0, v = .12, d = 2.2, pan = 0} = {}) { const f = mtof(m) * (1 + det); env(g, {f, t, a: .003, d, g: v, pan}); env(g, {f: f * 4.01, t, a: .002, d: d * .3, g: v * .25, pan}); env(g, {f: f * 2, t, a: .002, d: d * .5, g: v * .2, pan}); }
function reed(g, m, t, dur, v = .05) { const now = AC.currentTime + t; const out = AC.createGain(); out.gain.setValueAtTime(0, now); out.gain.linearRampToValueAtTime(v, now + .25); out.gain.setValueAtTime(v, now + dur - .3); out.gain.linearRampToValueAtTime(0, now + dur); const f = AC.createBiquadFilter(); f.frequency.value = 1600; f.Q.value = 1.5; f.connect(out); out.connect(g); [0, .004, -.003].forEach((d, i) => { const o = AC.createOscillator(); o.type = i ? 'sawtooth' : 'square'; o.frequency.value = mtof(m) * (1 + d); const vi = AC.createOscillator(); vi.frequency.value = 5; const vg = AC.createGain(); vg.gain.value = mtof(m) * .004; vi.connect(vg); vg.connect(o.frequency); o.connect(f); o.start(now); vi.start(now); o.stop(now + dur + .05); vi.stop(now + dur + .05); }); }
function bell(g, m, t, pan) { [1, 2.76, 5.4, 8.93].forEach((r, i) => env(g, {f: mtof(m) * r, t, a: .004, d: 7 / (i + 1), g: .08 / (i + 1), pan})); }
function pad(g, ms, t, dur, v = .03) { const now = AC.currentTime + t; const out = AC.createGain(); out.gain.setValueAtTime(0, now); out.gain.linearRampToValueAtTime(v, now + Math.min(2.5, dur * .4)); out.gain.setValueAtTime(v, now + dur * .7); out.gain.linearRampToValueAtTime(0, now + dur + 2); const f = AC.createBiquadFilter(); f.frequency.value = 900; f.Q.value = .5; f.connect(out); out.connect(g); ms.forEach((m, j) => [0, .003].forEach((d, i) => { const o = AC.createOscillator(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = mtof(m) * (1 + d); const p = AC.createStereoPanner(); p.pan.value = (j - ms.length / 2) * .25; o.connect(p); p.connect(f); o.start(now); o.stop(now + dur + 2.2); })); }
function music(id) {
ac(); stopFileMus(1); stopPl(1); stopSlot('musica'); stopMus(2); const g = AC.createGain(); g.gain.value = 0; g.connect(MUSB); const M = {id, g, nodes: [], tm: null}; let step = 0;
const loop = (fn, ms) => { fn(step++); M.tm = setInterval(() => fn(step++), ms); };
if (id === 'calma') { const ch = [[57, 64, 67, 71], [53, 60, 64, 69], [48, 55, 64, 67], [55, 62, 66, 71]]; loop(k => { ch.forEach((c, i) => pad(g, c, i * 8, 8, .022)); if (k % 2) [76, 74, 72].forEach((m, i) => mbox(g, m, 6 + i * 9, {v: .035, d: 4})); }, 32000); }
if (id === 'alvorada') { const ch = [[50, 57, 62, 66], [48, 55, 62, 64], [43, 50, 59, 62], [45, 52, 61, 64]]; loop(() => { ch.forEach((c, i) => { pad(g, c, i * 7, 7, .02); [0, 1.5, 3, 4.5].forEach((o, j) => mbox(g, c[(j + 1) % 4] + 12, i * 7 + o + Math.random() * .1, {v: .028, d: 2.5, pan: (j - 1.5) * .3})); }); }, 28000); }
if (id === 'lamento' || id === 'sanfona') { const ch = [[57, 60, 64], [55, 59, 62], [53, 57, 60], [52, 56, 59]], b = 60 / 56; const mel = [[69, 2], [72, 1], [71, 1], [69, 2], [67, 2], [69, 4], [null, 2], [64, 2], [67, 2], [69, 3], [67, 1], [64, 6]]; loop(k => { ch.forEach((c, i) => { const t = i * 4 * b; c.forEach(m => reed(g, m, t, 4 * b, .012)); reed(g, c[0] - 12, t, 4 * b, .016); }); if (k % 2 === 1) { let t = 0; mel.forEach(([m, l]) => { if (m) reed(g, m + 12, t, l * b * .95, .014); t += l * b; }); } }, 16 * b * 1000); }
if (id === 'cantiga' || id === 'quebrada') { const mel = [[76, 1], [81, 1], [84, 2], [83, 1], [81, 1], [76, 2], [77, 1], [76, 1], [74, 2], [72, 1], [71, 1], [69, 2], [72, 1], [74, 1], [76, 1.5], [74, .5], [72, 1], [71, 1], [69, 4]]; const br = id === 'quebrada', sc = br ? 1.05 : .85;
loop(k => { let t = 0; const dt = br ? Math.min(.08 * k, .6) : 0; mel.forEach(([m, l], i) => { if (br && Math.random() < .12 + k * .05) { t += l; return; } mbox(g, m - (br && k % 3 === 2 ? 1 : 0), t * sc * (1 + dt), {det: br ? (Math.random() - .5) * .03 * (k + 1) : (Math.random() - .5) * .004, v: .065, d: 2.6, pan: Math.sin(i) * .3}); t += l; }); [45, 52, 57].forEach((m, i) => mbox(g, m, i * 3 * sc, {v: .035, d: 3})); }, 24 * sc * 1000 * (br ? 1.25 : 1.15)); }
if (id === 'pedra') { M.nodes.push(osc('sine', 49, g, .06), osc('sine', 73.5, g, .025), osc('sine', 49.3, g, .04)); const n = noise('brown', g, {f: 250, g: .05}); M.nodes.push(n, lfo(n._g.gain, .04, .04)); loop(k => { bell(g, [57, 55, 57, 52][k % 4], 0, (Math.random() - .5) * .8); pad(g, [45, 52, 57], 1, 9, .012); }, 11000); }
if (id === 'vigilia') { M.nodes.push(osc('sine', 55, g, .04)); loop(() => { pad(g, [45, 52, 60], 0, 10, .014); [88, 95, 91].forEach((m, i) => env(g, {f: mtof(m), t: 2 + i * 2.2 + Math.random(), a: 1.4, d: 3, g: .012, pan: Math.random() - .5})); }, 12000); }
g.gain.linearRampToValueAtTime(.8, AC.currentTime + 4); curMus = M; markMus(); log('Música: ' + ((MUS.find(x => x[0] === id) || [])[1] || id));
}
function markMus() { $$('#s01P [data-mu]').forEach(b => b.classList.toggle('on', !!curMus && b.dataset.mu === curMus.id)); }
let ringT = null, vibN = null, beatT = null;
const S = {
ring() { ac(); S.stopRing(); const mel = [[659, 0], [784, .15], [988, .3], [1319, .45], [988, .75], [1319, .9]]; const play = () => mel.forEach(([f, t]) => { env(FXB, {type: 'triangle', f, t, a: .005, d: .22, g: .16}); env(FXB, {f: f * 2, t, a: .005, d: .12, g: .04}); }); play(); ringT = setInterval(play, 2300);
const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 160; const f = AC.createBiquadFilter(); f.frequency.value = 300; const g = AC.createGain(); g.gain.value = .05; const lf = AC.createOscillator(); lf.type = 'square'; lf.frequency.value = .9; const lg = AC.createGain(); lg.gain.value = .05; lf.connect(lg); lg.connect(g.gain); o.connect(f); f.connect(g); g.connect(FXB); o.start(); lf.start(); vibN = [o, lf]; },
stopRing() { clearInterval(ringT); ringT = null; if (vibN) { vibN.forEach(x => { try { x.stop(); } catch (e) {} }); vibN = null; } },
fixo() { ac(); S.stopRing(); const play = () => { for (let i = 0; i < 20; i++) { env(FXB, {f: 425, t: i * .05, a: .003, d: .045, g: .12}); env(FXB, {f: 850, t: i * .05, a: .003, d: .04, g: .03}); } }; play(); ringT = setInterval(play, 4000); },
plim() { ac(); env(FXB, {type: 'triangle', f: 1318, a: .004, d: .18, g: .22}); env(FXB, {type: 'triangle', f: 1760, t: .11, a: .004, d: .35, g: .22}); },
email() { ac(); env(FXB, {f: 1046, a: .01, d: .4, g: .2}); env(FXB, {f: 784, t: .14, a: .01, d: .6, g: .2}); env(FXB, {f: 1568, t: .14, a: .01, d: .3, g: .04}); },
msg() { ac(); [1174, 1568, 2093].forEach((f, i) => env(FXB, {f, t: i * .09, a: .004, d: .2, g: .16})); },
perdida() { ac(); env(FXB, {f: 880, a: .01, d: .25, g: .15}); env(FXB, {f: 660, t: .22, a: .01, d: .4, g: .15}); },
knock() { ac(); [0, .42, .84].forEach(t => { env(FXB, {f: 95, f2: 55, t, a: .002, d: .18, g: .7}); burst(FXB, {t, f: 380, ft: 'lowpass', d: .09, g: .9}); }); },
type() { ac(); burst(FXB, {d: .03, g: .2, f: 2500, q: 1.5}); },
heart(on) { ac(); clearInterval(beatT); beatT = null; if (on === false) return; const b = () => { env(FXB, {f: 62, f2: 40, a: .01, d: .18, g: .8}); env(FXB, {f: 55, f2: 38, t: .24, a: .01, d: .22, g: .6}); }; b(); beatT = setInterval(b, 950); },
whisper() { ac(); for (let i = 0; i < 9; i++) burst(FXB, {t: i * .28 + Math.random() * .15, d: .22 + Math.random() * .2, g: .12, f: 2500 + Math.random() * 2500, q: 2.5, pan: Math.sin(i) * .9}); },
growl() { ac(); const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 68; const f = AC.createBiquadFilter(); f.frequency.value = 380; const g = AC.createGain(); g.gain.value = 0; o.connect(f); f.connect(g); g.connect(FXB); o.start(); const n = AC.currentTime; g.gain.linearRampToValueAtTime(.35, n + .4); g.gain.linearRampToValueAtTime(.3, n + 2.3); g.gain.linearRampToValueAtTime(0, n + 3); const l = lfo(g.gain, 23, .12), l2 = lfo(o.frequency, .7, 6); setTimeout(() => { o.stop(); l.stop(); l2.stop(); }, 3200); burst(FXB, {d: 2.8, g: .05, f: 300, q: 1}); },
bark(t, pan, p = 1) { [0, .17].forEach(dt => { env(FXB, {type: 'sawtooth', f: 520 * p, f2: 260 * p, t: t + dt, a: .008, d: .12, g: .25, pan, filt: 1400}); burst(FXB, {t: t + dt, d: .09, g: .25, f: 900 * p, q: 1.5, pan}); }); },
howl(t, pan, p = 1) { const now = AC.currentTime + t; const o = AC.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(420 * p, now); o.frequency.linearRampToValueAtTime(690 * p, now + .9); o.frequency.linearRampToValueAtTime(640 * p, now + 2.2); o.frequency.linearRampToValueAtTime(380 * p, now + 3.2); const v = AC.createOscillator(); v.frequency.value = 5.5; const vg = AC.createGain(); vg.gain.value = 9; v.connect(vg); vg.connect(o.frequency); const g = AC.createGain(); g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(.09, now + .6); g.gain.linearRampToValueAtTime(.07, now + 2.6); g.gain.linearRampToValueAtTime(0, now + 3.3); const pn = AC.createStereoPanner(); pn.pan.value = pan; o.connect(g); g.connect(pn); pn.connect(FXB); o.start(now); v.start(now); o.stop(now + 3.4); v.stop(now + 3.4); },
async dogs() { ac(); if (await getSlot('cachorros')) { playSlot('cachorros'); return; } S.bark(0, .3, 1); S.bark(1.1, -.6, .85); S.bark(1.7, .8, 1.15); S.howl(2.3, -.3, 1); S.bark(2.6, .5, .9); S.howl(3.2, .7, .85); S.bark(3.5, -.8, 1.2); S.howl(3.9, -.7, 1.1); for (let i = 0; i < 10; i++) S.bark(4 + i * .35, Math.random() * 2 - 1, .8 + Math.random() * .5); S.howl(4.6, .2, .95); S.howl(5.2, -.4, 1.2); },
zumbido() { ac(); const o = osc('sine', 7200, FXB, 0); const n = AC.currentTime; o._g.gain.linearRampToValueAtTime(.03, n + 2); o._g.gain.linearRampToValueAtTime(0, n + 5); setTimeout(() => o.stop(), 5200); },
boom() { ac(); env(FXB, {f: 70, f2: 28, a: .01, d: 2.2, g: .9}); burst(FXB, {d: 1.2, g: .4, f: 200, ft: 'lowpass'}); },
sting() { ac(); S.boom(); [1, 1.06, 1.5, 2.12].forEach((r, i) => env(FXB, {type: 'sawtooth', f: 220 * r, a: .02, d: 2.5, g: .05, filt: 1800, pan: i % 2 ? .5 : -.5})); },
creak() { ac(); const n = AC.currentTime; const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(70, n); o.frequency.linearRampToValueAtTime(160, n + 1.2); o.frequency.linearRampToValueAtTime(90, n + 2.6); const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 8; f.frequency.setValueAtTime(700, n); f.frequency.linearRampToValueAtTime(1400, n + 2.6); const g = AC.createGain(); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(.25, n + .3); g.gain.linearRampToValueAtTime(0, n + 2.8); const l = lfo(g.gain, 17, .1); o.connect(f); f.connect(g); g.connect(FXB); o.start(); o.stop(n + 3); setTimeout(() => l.stop(), 3100); }
};
let DB;
const db = () => DB || (DB = new Promise((r, j) => { const q = indexedDB.open('mesa-s01', 1); q.onupgradeneeded = () => q.result.createObjectStore('f'); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); }));
async function getSlot(k) { try { const d = await db(); return await new Promise(r => { const q = d.transaction('f').objectStore('f').get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(null); }); } catch (e) { return null; } }
async function setSlot(k, v) { const d = await db(); return new Promise(r => { const t = d.transaction('f', 'readwrite'); v ? t.objectStore('f').put(v, k) : t.objectStore('f').delete(k); t.oncomplete = r; }); }
const playing = {};
async function playSlot(k, {pan = 0, onEnd, onProg} = {}) {
ac(); const f = await getSlot(k);
if (!f) { log('Sem arquivo em "' + ((SLOTS.find(s => s[0] === k) || [])[1] || k) + '". Coloque na aba Arquivos.', true); return null; }
stopSlot(k); if (k === 'musica') { stopMus(1.5); stopFileMus(1.5); stopPl(1); } else Object.keys(playing).forEach(x => { if (x !== 'musica') stopSlot(x); }); const el = new Audio(URL.createObjectURL(f.blob)); const src = AC.createMediaElementSource(el); const p = AC.createStereoPanner(); p.pan.value = pan; src.connect(p); p.connect(FXB); el.play(); playing[k] = el;
el.ontimeupdate = () => onProg && onProg(el.currentTime / (el.duration || 1)); el.onended = () => { delete playing[k]; onEnd && onEnd(); }; return el;
}
function stopSlot(k) { if (playing[k]) { playing[k].pause(); delete playing[k]; } }
function stopAll() { ac(); stopFileMus(1); stopPl(1); stopAmb(1); stopMus(1); S.stopRing(); S.heart(false); Object.keys(playing).forEach(stopSlot); log('Sons da sessão parados.'); }

let CK = {show: false, pr: false, d: 'Qui 04/01/2018', h: '06:00'};
function sendClock() { cmd('clock', CK); const a = $('#s1ckD'), b = $('#s1ckH'); if (a) { a.value = CK.d; b.value = CK.h; } const s = $('#s1ckShow'), p = $('#s1ckPr'); if (s) { s.classList.toggle('on', CK.show); p.classList.toggle('on', CK.pr); } }
function addMin(m) { let [h, mi] = CK.h.split(':').map(Number); const t = (h * 60 + mi + m + 1440) % 1440; CK.h = String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); sendClock(); Ph.time = CK.h; pushPh(); }
let Ph = {show: false, lang: 'gr', time: '03:30', date: '', dateTxt: '', signal: 3, bat: 23, screen: 'lock', notifs: [], open: null, call: {}, playing: null, prog: 0, banner: null};
let nid = 1, banT;
const L2 = {gr: 'Πέμπτη 4 Ιανουαρίου', pt: 'quinta-feira, 4 de janeiro'};
const dateStr = () => Ph.dateTxt || L2[Ph.lang];
function pushPh(flash) { Ph.date = dateStr(); cmd('ph', {s: Object.assign({}, Ph, {flash})}); renderPhList(); }
let thr = 0; function pushPhThr() { const n = Date.now(); if (n - thr > 300) { thr = n; Ph.date = dateStr(); cmd('ph', {s: Object.assign({}, Ph)}); } }
const APPN = {gr: {ms: 'Μηνύματα', wa: 'WhatsApp', em: 'Mail', cl: 'Τηλέφωνο', vm: 'Τηλέφωνο', vd: 'WhatsApp'}, pt: {ms: 'Mensagens', wa: 'WhatsApp', em: 'E-mail', cl: 'Telefone', vm: 'Telefone', vd: 'WhatsApp'}};
function notify(n, {sound = true} = {}) {
n.id = nid++; n.appn = n.appn || APPN[Ph.lang][n.app]; n.time = n.time || Ph.time; Ph.notifs.push(n); Ph.show = true; Ph.banner = Ph.screen === 'lock' ? null : n;
if (sound) ({em: S.email, ms: S.msg, cl: S.perdida}[n.app] || S.plim)();
pushPh(true); clearTimeout(banT); if (Ph.banner) banT = setTimeout(() => { Ph.banner = null; pushPh(); }, 4500);
log('Celular: ' + n.title + ' — ' + (n.text || '')); return n;
}
function phShow(on) { Ph.show = on; pushPh(true); }
function callIn(name, num) { Ph.show = true; Ph.screen = 'call'; Ph.call = {name, num}; pushPh(true); S.ring(); log('Celular tocando: ' + name); }
function callAccept() { S.stopRing(); Ph.screen = 'incall'; Ph.call.start = Date.now(); pushPh(); log('Atenderam a ligação!', true); getSlot('ligacao').then(f => { if (f) playSlot('ligacao', {onEnd: callEnd}); }); }
function callDecline() { S.stopRing(); const c = Ph.call; Ph.screen = 'lock'; pushPh(); notify({app: 'cl', title: c.name || '?', text: PL[Ph.lang].miss}, {sound: false}); }
function callEnd() { S.stopRing(); stopSlot('ligacao'); Ph.screen = 'lock'; pushPh(); }
function openN(id) { const n = Ph.notifs.find(x => x.id === id); if (!n) return; Ph.screen = 'open'; Ph.open = id; Ph.banner = null; pushPh(); log('Abriram: ' + n.title); }
const sentBlob = new Set();
async function playN(slot) {
const n = Ph.notifs.find(x => x.slot === slot);
if (Ph.playing === slot) { stopSlot(slot); cmd('vstop'); Ph.playing = null; pushPh(); return; }
if (n && n.app === 'vd' && !sentBlob.has(slot)) { const f = await getSlot(slot); if (f) { const buf = await f.blob.arrayBuffer(); cmd('blob', {slot, buf, type: f.blob.type}); sentBlob.add(slot); await wait(600); } }
const el = await playSlot(slot, {onEnd: () => { Ph.playing = null; Ph.prog = 0; pushPh(); }, onProg: p => { Ph.prog = p; if (n && n.app === 'vm') pushPhThr(); }});
if (el) { Ph.playing = slot; Ph.prog = 0; pushPh(); }
}
const DEF = {email: {title: 'VERITATIS', addr: '', subj: '', body: '(Escreva aqui o texto do e-mail na aba Celular. Fica salvo.)'}, desconhecido: 'Άγνωστος Αριθμός', numero: '+30 21• ••• ••••',
msgs: [['Marcelo Vasconcelos', 'Damião confirmou. Ele espera o senhor na rodoviária de Quixadá.'], ['Marcelo Vasconcelos', 'A legista mandou mais dados. Ligo amanhã cedo.'], ['Arnaldo', 'Chegou? Me avisa quando encontrar o Zé.'], ['Arnaldo', 'Dá um abraço naquele velho por mim.'], ['Άγνωστος Αριθμός', 'Recebeu o e-mail?']]};
let CFG = Object.assign({}, DEF, ls('cfg', {}));
const saveCfg = () => lsSet('cfg', CFG);
function quickMsg(i) { const m = CFG.msgs[i]; if (m) notify({app: 'wa', title: m[0], text: m[1], msgs: [m[1]]}); }
function cardSend(p, t, s) { cmd('card', {p, t, s}); log('Cartão: ' + p + ' ' + (t || '')); [...p, ...(t || '')].forEach((_, i) => setTimeout(() => S.type(), 1000 + i * 110)); }
function sceneClock(k) { const c = CLOCK[k]; if (!c) return; CK.d = c[0]; CK.h = c[1]; sendClock(); Ph.time = c[1]; pushPh(); }
const npcS = id => { cmd('npc', {id}); log('Retrato: ' + NPCS.find(x => x.id === id).n); };
const handS = k => { cmd('hand', {k}); log('Item: ' + HANDS[k].n); S.type(); };
const mapS = k => { cmd('map', {k}); log('Mapa' + (k ? ': ' + LUG[k][0] : '')); };

const AB = [
['Escurecer + som do quarto', () => { cmd('black'); cmd('bg', {src: ''}); Ph = Object.assign(Ph, {show: false, notifs: [], screen: 'lock', lang: 'gr', time: '03:30', signal: 3, bat: 23, dateTxt: ''}); pushPh(); CK = {show: false, pr: false, d: 'Recife', h: '03:30'}; sendClock(); amb('quarto'); }],
['Cartão "RECIFE — 03:30"', () => { cmd('bg', {src: 'zap_ligacao.jpg', f: 'blur(14px) brightness(.22)'}); cardSend('Recife', '03:30', 'Seu último dia no Brasil.'); }],
['Mostrar o celular', () => { cmd('clear'); cmd('bg', {src: 'zap_ligacao.jpg', f: 'blur(14px) brightness(.22)'}); Ph.time = '03:32'; phShow(true); }],
['📞 O celular TOCA', () => { Ph.time = '03:33'; callIn(CFG.desconhecido, CFG.numero); }],
['Para de tocar (ignorou)', () => callDecline()],
['🔔 Plim! Mensagem de voz', () => { Ph.time = '03:36'; notify({app: 'vm', title: CFG.desconhecido, text: PL[Ph.lang].vm, slot: 'voz1'}); }],
['🎬 Chega o vídeo (0:47)', () => { Ph.time = '03:39'; notify({app: 'vd', title: CFG.desconhecido, text: '🎬 ' + PL[Ph.lang].vd + ' · 0:47', slot: 'video1', dur: '0:47'}); }],
['🔔 Mensagem de voz em grego', () => { Ph.time = '03:40'; notify({app: 'vm', title: CFG.desconhecido, text: PL[Ph.lang].vm, slot: 'voz2'}); }],
['📧 Chega o E-MAIL', () => { Ph.time = '03:41'; const e = CFG.email; notify({app: 'em', title: e.title, text: e.subj || PL[Ph.lang].em, addr: e.addr, subj: e.subj, body: e.body}); }],
['Abrir o e-mail na tela', () => { const n = [...Ph.notifs].reverse().find(x => x.app === 'em'); if (n) openN(n.id); }],
['Guardar celular + escuro', () => { phShow(false); cmd('black'); cmd('bg', {src: ''}); stopAmb(4); }]
];
let abI = ls('abI', 0);
function abNext() { if (abI >= AB.length) return; ac(); AB[abI][1](); abI++; lsSet('abI', abI); renderSteps(); }
const MAE = [
['Silêncio. Vento da madrugada', () => { stopMus(1); amb('madru'); cmd('black'); CK.pr = false; sceneClock('c10'); }],
['Duke rosna', () => { S.growl(); cmd('fx', {k: 'vigon'}); }],
['Os cachorros da vila latem e uivam', () => S.dogs()],
['SILÊNCIO total + piscada', () => { stopAmb(.05); stopSlot('cachorros'); cmd('fx', {k: 'flick'}); setTimeout(() => cmd('mae', {a: 'show'}), 300); }],
['"Vocês escutam uma criança chorando"', () => { cmd('mae', {a: 'info1'}); playSlot('choro', {pan: -.6}); }],
['"Mãe?" — ESQUERDA', () => { cmd('mae', {a: 'l'}); playSlot('mae', {pan: -.95}); }],
['"Mãe?" — DIREITA (a mesma voz)', () => { cmd('mae', {a: 'r'}); playSlot('mae', {pan: .95}); S.zumbido(); }],
['"Mãe? Abre..." dos dois lados', () => { cmd('mae', {a: 'abre'}); playSlot('mae', {pan: -.95}); setTimeout(() => playSlot('mae', {pan: .95}), 1800); }],
['"Rebecca. Eos. O que vocês fazem?"', () => { cmd('mae', {a: 'fim'}); S.heart(); amb('tensao'); }],
['Parar coração / limpar', () => { S.heart(false); cmd('mae', {a: 'limpa'}); cmd('fx', {k: 'vigoff'}); }]
];
let maeI = 0;
function maeNext() { if (maeI >= MAE.length) return; ac(); MAE[maeI][1](); log('Mãe?: ' + MAE[maeI][0]); maeI++; renderSteps(); }

const A = (l, f, v) => ({l, f, v});
const QA = {
ab: [],
c1: [A('🎬 Cartão Fortaleza 06:00', () => { sceneClock('c1'); cardSend(...CARDS.c1); }, 1), A('Som: quarto', () => amb('quarto')), A('☎ Telefone do hotel', () => S.fixo()), A('Parar telefone', () => S.stopRing()), A('Marcelo', () => npcS('marcelo')), A('📄 Relatório', () => handS('h1')), A('📷 3 fotos', () => handS('h2')), A('✉ Bilhete', () => handS('h3'))],
c2: [A('🎬 Cartão Escritório', () => { sceneClock('c2'); cardSend(...CARDS.c2); }, 1), A('Som: ventilador', () => amb('vent')), A('Arnaldo', () => npcS('arnaldo')), A('📷 Foto 1987', () => handS('h4'))],
c3: [A('🎬 Cartão Quixadá', () => { sceneClock('c3'); cardSend(...CARDS.c3); }, 1), A('Som: estrada', () => amb('estrada')), A('Damião', () => npcS('damiao')), A('🗺 Estrada', () => mapS('quixada')), A('🗺 Furna', () => mapS('furna')), A('💬 Msg do Marcelo', () => quickMsg(0))],
c4: [A('🎬 Cartão São João 12:30', () => { sceneClock('c4'); cardSend(...CARDS.c4); }, 1), A('Som: sertão', () => amb('sertao')), A('📶 Sinal fraco', () => { Ph.signal = 1; pushPh(); }), A('🗺 Bodega', () => mapS('bodega')), A('Lindomar', () => npcS('lindomar')), A('Gilberto', () => npcS('gilberto')), A('📄 Fiado', () => handS('h5'))],
c5: [A('🎬 Cartão Parte alta', () => { sceneClock('c5'); cardSend(...CARDS.c5); }, 1), A('🗺 Casa do Zé', () => mapS('ze')), A('Seu Zé', () => npcS('ze')), A('Duke', () => npcS('duke')), A('FLASHBACK: a criança', () => { amb('tensao'); cmd('carente', {a: 'show'}); playSlot('choro'); }), A('…ela CRESCE', () => { cmd('carente', {a: 'grow'}); S.sting(); setTimeout(() => cmd('fx', {k: 'shake'}), 2600); }, 1), A('Fim do flashback', () => { cmd('black'); stopSlot('choro'); amb('sertao'); })],
c6: [A('🎬 Cartão 14:30', () => { sceneClock('c6'); cardSend(...CARDS.c6); }, 1), A('Padre Frederico', () => npcS('fred')), A('Quinzinho', () => npcS('quinzinho'))],
inv: [A('🎬 Cartão 15:00', () => { sceneClock('inv'); cardSend(...CARDS.inv); }, 1), A('🗺 Mapa', () => mapS('')), A('Socorro', () => npcS('socorro')), A('Bento', () => npcS('bento')), A('Iracema', () => npcS('iracema')), A('Afonsa', () => npcS('afonsa')), A('🗺 Cemitério', () => mapS('slazaro')), A('🗺 Porta azul', () => mapS('iracema')), A('🗺 Dorinha', () => mapS('dorinha')), A('🗺 Paróquia', () => mapS('paroquial')), A('📓 Caderno Augusto', () => handS('h6')), A('💬 Helena manda os laudos', () => helSendAll())],
c7: [A('🎬 Cartão 17:00', () => { sceneClock('c7'); cardSend(...CARDS.c7); }, 1), A('📱 Celular da Rebecca', () => { Ph = Object.assign(Ph, {lang: 'pt', notifs: [], screen: 'lock', signal: 1, bat: 61, time: CK.h}); phShow(true); }), A('💬 Msg do Arnaldo', () => quickMsg(2)), A('Quinzinho', () => npcS('quinzinho')), A('⏱ Pressão ON', () => { CK.pr = true; CK.show = true; sendClock(); })],
c8: [A('🎬 Cartão Jantar', () => { sceneClock('c8'); cardSend(...CARDS.c8); }, 1), A('Som: jantar', () => amb('jantar')), A('🍽 A mesa (prato a mais)', () => { cmd('jantar'); cmd('prato', {a: 'volta'}); }), A('Quinzinho recolhe o prato', () => cmd('prato', {a: 'fora'}), 1), A('Afonsa', () => npcS('afonsa')), A('Padre', () => npcS('fred'))],
c9: [A('🎬 Cartão 21:00', () => { sceneClock('c9'); cardSend(...CARDS.c9); }, 1), A('Som: noite', () => amb('noite')), A('🔦 Vigília (lanterna)', () => { cmd('vig'); log('Lanterna: cada jogador mexe o mouse na própria tela.'); }), A('Lanterna sozinha', () => cmd('vigc', {a: 'sweep'})), A('Caio aparece', () => cmd('vigc', {a: 'caio'}), 1), A('Algo no açude', () => cmd('vigc', {a: 'algo'})), A('Lanterna falha', () => cmd('vigc', {a: 'off'})), A('Lanterna volta', () => cmd('vigc', {a: 'on'})), A('💬 Msg desconhecido', () => quickMsg(4))],
c10: [A('🚪 Porta + batidas', () => { cmd('porta', {a: 'show'}); setTimeout(() => { S.knock(); cmd('porta', {a: 'knock'}); }, 1500); }), A('Bater de novo', () => { S.knock(); cmd('porta', {a: 'knock'}); }), A('"Mãe? Abre..."', () => { cmd('porta', {a: 'voz'}); playSlot('mae', {pan: -.5}); }), A('🎬 Fim do episódio', () => { stopAll(); cardSend('Fim do primeiro episódio', '', ''); }, 1)]
};

let fileMus = null;
function stopFileMus(fade = 2) { if (!fileMus) return; const m = fileMus; fileMus = null; try { const n = AC.currentTime; m.g.gain.cancelScheduledValues(n); m.g.gain.setValueAtTime(m.g.gain.value, n); m.g.gain.linearRampToValueAtTime(0, n + fade); } catch (e) {} setTimeout(() => { m.el.pause(); try { m.g.disconnect(); } catch (e) {} }, fade * 1000 + 200); }
const AUTO = Object.assign({mus: true, amb: true}, ls('auto', {}));
async function sceneMus(k, id) {
ac(); if (!AUTO.mus) return;
const f = await getSlot('trilha_' + k);
if (f) { stopMus(2); stopFileMus(); stopPl(1); stopSlot('musica'); const el = new Audio(URL.createObjectURL(f.blob)); el.loop = true; const src = AC.createMediaElementSource(el); const g = AC.createGain(); g.gain.value = 0; src.connect(g); g.connect(MUSB); el.play(); g.gain.linearRampToValueAtTime(1, AC.currentTime + 3); fileMus = {el, g}; log('Música da cena: ' + f.name); return; }
stopFileMus(); stopPl(1); stopSlot('musica'); if (id) { if (!curMus || curMus.id !== id) music(id); } else stopMus(3);
}
function enter(k, ambId, musId) { cmd('clear'); S.stopRing(); Ph.show = false; Ph.screen = 'lock'; sceneClock(k); cardSend(...CARDS[k]); if (AUTO.amb) { if (ambId) amb(ambId); else stopAmb(); } sceneMus(k, musId); }
const BT = (s, t, n, go) => ({s, t, n, go});
const ABN = ['Narre: Recife, madrugada. O Eos sozinho no quarto.', 'O lugar e a hora aparecem letra por letra.', 'O celular surge no meio da tela.', 'Ele vibra e toca. O jogador pode atender ou recusar na própria tela.', 'Use se ele ignorar. Vira ligação perdida.', '', '', '', '', 'O e-mail abre no celular de todos.', 'Fim do prólogo.'];
const BEATS = [
BT('ab', 'Tela de título', 'Mostre enquanto todos chegam.', () => { cmd('tit'); sceneMus('ab', 'calma'); }),
...AB.map((a, i) => BT('ab', a[0], ABN[i] || '', a[1])),
BT('c1', 'Cena 01 · Fortaleza, 06:00', 'Hotel. O telefone vai tocar.', () => enter('c1', 'quarto', 'alvorada')),
BT('c1', '☎ Telefone do hotel toca', 'Deixe tocar umas vezes.', () => S.fixo()),
BT('c1', 'Atendem · Marcelo', 'O toque para e o Marcelo aparece.', () => { S.stopRing(); npcS('marcelo'); }),
BT('c1', '📄 Relatório VERITATIS', '', () => handS('h1')),
BT('c1', '📷 As três fotos', 'Cada jogador pode clicar pra ampliar.', () => handS('h2')),
BT('c1', '✉ O bilhete', '"Isso não foi cachorro."', () => handS('h3')),
BT('c1', 'Voltar pra mesa', 'Tira tudo da tela.', () => cmd('clear')),
BT('c2', 'Cena 02 · Escritório do Arnaldo', 'Flashback da Rebecca.', () => enter('c2', 'vent', 'calma')),
BT('c2', 'Arnaldo', '', () => npcS('arnaldo')),
BT('c2', '📷 Foto de 1987', 'Zé e Arnaldo jovens.', () => handS('h4')),
BT('c2', 'Voltar pra mesa', '', () => cmd('clear')),
BT('c3', 'Cena 03 · Quixadá', 'Rodoviária e estrada de terra com o Damião.', () => enter('c3', 'estrada', 'alvorada')),
BT('c3', 'Damião', '', () => npcS('damiao')),
BT('c3', '🗺 O caminho', '', () => mapS('quixada')),
BT('c3', '💬 Mensagem do Marcelo', '', () => { cmd('clear'); quickMsg(0); }),
BT('c3', 'Guardar celular', '', () => phShow(false)),
BT('c4', 'Cena 04 · São João dos Queiroz', 'Chegada. O sinal do celular cai.', () => { enter('c4', 'sertao', 'lamento'); Ph.signal = 1; pushPh(); }),
BT('c4', '🗺 A bodega', '', () => mapS('bodega')),
BT('c4', 'Lindomar', '', () => npcS('lindomar')),
BT('c4', 'Gilberto', 'Marido da Dorinha.', () => npcS('gilberto')),
BT('c4', '📄 Fiado da paróquia', 'Só se descobrirem.', () => handS('h5')),
BT('c4', 'Voltar pra mesa', '', () => cmd('clear')),
BT('c5', 'Cena 05 · Casa do Seu Zé', 'Parte alta. Duke na porta.', () => enter('c5', 'sertao', 'calma')),
BT('c5', 'Duke', '', () => npcS('duke')),
BT('c5', 'Seu Zé', '', () => npcS('ze')),
BT('c5', 'Flashback: a criança na porta', 'Quando o Zé contar a noite do ataque.', () => { stopFileMus(); stopMus(2); if (AUTO.amb) amb('tensao'); cmd('carente', {a: 'show'}); playSlot('choro'); }),
BT('c5', '…ela cresce', '', () => { cmd('carente', {a: 'grow'}); S.sting(); setTimeout(() => cmd('fx', {k: 'shake'}), 2600); }),
BT('c5', 'Fim do flashback', 'Volta ao alpendre.', () => { cmd('clear'); stopSlot('choro'); if (AUTO.amb) amb('sertao'); sceneMus('c5', 'calma'); }),
BT('c6', 'Cena 06 · 14:30, a visita', 'O padre e o Quinzinho chegam com bolo.', () => enter('c6', 'sertao', 'pedra')),
BT('c6', 'Padre Frederico', '', () => npcS('fred')),
BT('c6', 'Quinzinho', '', () => npcS('quinzinho')),
BT('c6', 'Voltar pra mesa', '', () => cmd('clear')),
BT('inv', 'Investigação livre · 15:00', 'Os jogadores escolhem. Use os extras abaixo.', () => { enter('inv', 'sertao', 'pedra'); setTimeout(() => mapS(''), 5500); }),
BT('c7', 'Cena 07 · 17:00, Rebecca chega', 'O relógio de pressão começa.', () => { enter('c7', 'sertao', 'lamento'); setTimeout(() => { CK.pr = true; CK.show = true; sendClock(); }, 5000); }),
BT('c7', '📱 Celular da Rebecca', '', () => { Ph = Object.assign(Ph, {lang: 'pt', notifs: [], screen: 'lock', signal: 1, bat: 61, time: CK.h}); phShow(true); }),
BT('c7', '💬 Mensagem do Arnaldo', '', () => quickMsg(2)),
BT('c7', 'Guardar celular', '', () => phShow(false)),
BT('c8', 'Cena 08 · O jantar', 'Casa paroquial, 19:00.', () => enter('c8', 'jantar', 'cantiga')),
BT('c8', '🍽 A mesa posta', 'Tem um prato a mais.', () => { cmd('jantar'); cmd('prato', {a: 'volta'}); }),
BT('c8', 'Quinzinho recolhe o prato', 'Devagar. Ninguém comenta.', () => cmd('prato', {a: 'fora'})),
BT('c8', 'Voltar pra mesa', '', () => cmd('clear')),
BT('c9', 'Cena 09 · 21:00', 'A vila dorme.', () => enter('c9', 'noite', 'vigilia')),
BT('c9', '🔦 Vigília com lanterna', 'Cada jogador mexe o mouse na própria tela.', () => cmd('vig')),
BT('c9', 'Caio aparece', '', () => cmd('vigc', {a: 'caio'})),
BT('c9', 'A lanterna falha', '', () => cmd('vigc', {a: 'off'})),
BT('c9', 'A lanterna volta', 'O Caio sumiu.', () => { cmd('vigc', {a: 'limpa'}); cmd('vigc', {a: 'on'}); }),
BT('c9', 'Voltar pra mesa', '', () => cmd('clear')),
...MAE.map((m, i) => BT('c10', m[0], i === 0 ? 'Cena 10 · madrugada. Narre devagar.' : '', () => { stopFileMus(1); m[1](); })),
BT('c10', '🚪 A porta e as batidas', '', () => { cmd('porta', {a: 'show'}); setTimeout(() => { S.knock(); cmd('porta', {a: 'knock'}); }, 1500); }),
BT('c10', '"Mãe? Abre..."', 'Se alguém clicar em ABRIR, você recebe um aviso.', () => { cmd('porta', {a: 'voz'}); playSlot('mae', {pan: -.5}); }),
BT('c10', '🎬 Fim do episódio', '', () => { stopAll(); setTimeout(() => { cardSend('Fim do primeiro episódio', '', ''); sceneMus('c10', 'quebrada'); }, 1200); })
];
let autoI = Math.min(ls('autoI', 0), BEATS.length);
function autoGo(i) { const b = BEATS[i]; if (!b) return; ac(); try { b.go(); } catch (e) { console.error(e); } autoI = i + 1; lsSet('autoI', autoI); log('▶ ' + b.t); renderAuto(); }
function renderAuto() {
const pg = $('[data-pg="auto"]', PN); if (!pg) return;
const nx = BEATS[autoI], pv = BEATS[autoI - 1], k = (nx || pv || BEATS[0]).s, sc = SCENES.find(s => s[0] === k);
$$('[data-sc]', PN).forEach(b => b.classList.toggle('at', b.dataset.sc === k));
let list = '', last = '';
BEATS.forEach((b, i) => { if (b.s !== last) { last = b.s; const s = SCENES.find(x => x[0] === b.s); list += `<div class="au-h">${s[1]} · ${esc(s[2])}</div>`; } list += `<button class="au-it ${i < autoI ? 'dn' : ''} ${i === autoI ? 'nx' : ''}" data-aj="${i}">${esc(b.t)}</button>`; });
pg.innerHTML = `<div class="au-top"><b>${sc[1]}</b><span>${esc(sc[2])}</span><small>${Math.min(autoI, BEATS.length)}/${BEATS.length}</small></div><div class="au-pr"><i style="width:${autoI / BEATS.length * 100}%"></i></div>
${nx ? `<div class="au-nx"><small>PRÓXIMO</small><b>${esc(nx.t)}</b>${nx.n ? `<p>${esc(nx.n)}</p>` : ''}</div><button class="au-go" data-ag="${autoI}">▶ PRÓXIMO <kbd>Espaço</kbd></button>` : `<div class="au-nx"><b>Sessão encerrada 🎬</b><p>Bom jogo, mestre.</p></div>`}
<div class="row au-row"><button class="bt" data-ab="1">◀ Voltar um</button><button class="bt" data-c="clear">✕ Limpar tela</button><button class="bt" data-x="stop">🔇 Silêncio</button></div>
${pv ? `<div class="hint">Acabou de rodar: <b>${esc(pv.t)}</b></div>` : ''}
<div class="row"><label class="au-ck"><input type="checkbox" data-au="mus" ${AUTO.mus ? 'checked' : ''}> Música automática</label><label class="au-ck"><input type="checkbox" data-au="amb" ${AUTO.amb ? 'checked' : ''}> Som ambiente automático</label></div>
${(QA[k] || []).length ? `<h5>Extras desta cena</h5>` + QA[k].map((q, i) => `<button class="bt" data-q="${k}:${i}">${esc(q.l)}</button>`).join('') : ''}
<h5>Trilha desta cena</h5>${trkHTML(k)}
<h5>Roteiro da sessão <small style="font-weight:400;letter-spacing:0;text-transform:none;color:var(--mut,#8e8b93)">clique pra pular até o passo</small></h5><div class="au-list">${list}</div>`;
const it = $('.au-it.nx', pg); if (it) it.scrollIntoView({block: 'nearest'});
}
function autoBind() {
PN.addEventListener('click', e => {
const g = e.target.closest('[data-ag]'); if (g) { autoGo(+g.dataset.ag); return; }
const j = e.target.closest('[data-aj]'); if (j) { autoI = +j.dataset.aj; lsSet('autoI', autoI); renderAuto(); return; }
if (e.target.closest('[data-ab]')) { autoI = Math.max(0, autoI - 1); lsSet('autoI', autoI); renderAuto(); }
});
PN.addEventListener('change', e => { const a = e.target.closest('[data-au]'); if (a) { AUTO[a.dataset.au] = a.checked; lsSet('auto', AUTO); if (a.dataset.au === 'mus' && !a.checked) { stopMus(2); stopFileMus(); } if (a.dataset.au === 'amb' && !a.checked) stopAmb(); } });
}
const LAUDOS = {
toinho: {nro: '1127/2017', vit: 'Antônio, "Toinho" · sacristão', data: '24/12/2017 · madrugada', loc: 'Igreja de São João dos Queiroz, base da torre', ach: ['Fratura da coluna cervical, compatível com queda de altura.', 'Hematoma em forma de palma de mão no lado esquerdo do peito, recente.', 'Dosagem de álcool no sangue: NEGATIVA (0,0 g/L). Sem odor de álcool.', 'Pulsos íntegros ao exame.'], conc: 'Queda acidental.', nota: 'Álcool ZERO. E a garrafa? Quem empurrou?'},
dorinha: {nro: '1131/2017', vit: 'Maria das Dores, "Dorinha"', data: '26/12/2017 · entre 2h e 4h', loc: 'Residência da vítima, junto à porta de entrada', ach: ['Perfuração na nuca (região occipital), com diâmetro de cerca de dois dedos. Causa da morte.', 'Abdome afundado, com ausência parcial de órgãos internos.', 'Sem marcas de arcada dentária. Pesquisa de saliva e pelos: negativa.', 'Sem lesões de defesa. Unhas íntegras. Pulsos íntegros ao exame.'], conc: 'Lesões compatíveis com ataque de animal.', nota: 'Não foi cão. Mandaram trocar a conclusão.'},
joana: {nro: '1138/2017', vit: 'Joana', data: '29/12/2017 · madrugada', loc: 'Residência da vítima, junto à porta de entrada', ach: ['Perfuração na nuca (região occipital), com diâmetro de cerca de dois dedos. Causa da morte.', 'Abdome afundado, com ausência parcial de órgãos internos.', 'Sem marcas de arcada dentária. Pesquisa de saliva e pelos: negativa.', 'Sem lesões de defesa. Pulsos íntegros ao exame.'], conc: 'Lesões compatíveis com ataque de animal.', nota: 'Igual à Dorinha. Exatamente igual.'},
augusto: {nro: '0004/2018', vit: 'Augusto Moisés, 24 anos', data: '02/01/2018 · cerca de 4h30', loc: 'Rua, perto da casa da porta azul', ach: ['Perfuração na nuca (região occipital), com diâmetro de cerca de dois dedos. Causa da morte.', 'Abdome afundado, com ausência parcial de órgãos internos.', 'Arranhões profundos no antebraço esquerdo (lesões de defesa).', 'Resíduo de disparo de arma: POSITIVO na mão direita. Pulsos íntegros ao exame.'], conc: 'Lesões compatíveis com ataque de animal.', nota: 'Ele atirou. Nenhum sangue de bicho no local.'}
};
function paper(w, h, tint) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = tint || '#f1ebdc'; g.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { g.fillStyle = `rgba(80,60,30,${Math.random() * .05})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } const gr = g.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, h * .85); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(90,60,20,.2)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#1b1815'; return [c, g]; }
function wrap(g, tx, x, y, mw, lh) { let line = ''; for (const w of String(tx).split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > mw && line) { g.fillText(line, x, y); y += lh; line = w; } else line = t; } if (line) { g.fillText(line, x, y); y += lh; } return y; }
const TY = s => s + 'px "Special Elite", "Courier New", monospace', BB = s => '400 ' + s + 'px "Bebas Neue", Impact, sans-serif', HW = s => s + 'px Caveat, "Segoe Print", cursive';
function stamp(g, x, y, tx, r) { g.save(); g.translate(x, y); g.rotate(r || -.1); g.strokeStyle = g.fillStyle = 'rgba(165,20,30,.78)'; g.lineWidth = 4; g.font = BB(30); const w = g.measureText(tx).width + 30; g.strokeRect(-w / 2, -30, w, 52); g.textAlign = 'center'; g.fillText(tx, 0, 7); g.restore(); g.fillStyle = '#1b1815'; }
function laudoImg(L) {
const [c, g] = paper(1000, 1300); g.font = BB(44); g.fillText('INSTITUTO MÉDICO LEGAL', 70, 100); g.font = TY(18); g.fillText('Núcleo Regional de Quixadá · Sertão Central', 70, 132); g.fillRect(70, 150, 860, 3);
g.font = BB(32); g.fillText('LAUDO DE EXAME CADAVÉRICO Nº ' + L.nro, 70, 205); g.font = TY(20); let y = 258;
[['Vítima', L.vit], ['Óbito', L.data], ['Local', L.loc], ['Perita', 'Dra. Helena Duarte, médica legista']].forEach(([a, b]) => { g.fillStyle = '#7a1c1c'; g.fillText(a + ':', 70, y); g.fillStyle = '#1b1815'; y = wrap(g, b, 210, y, 720, 28) + 8; });
g.fillRect(70, y, 860, 1); y += 48; g.font = BB(28); g.fillText('ACHADOS', 70, y); y += 38; g.font = TY(20); L.ach.forEach((a, i) => { y = wrap(g, (i + 1) + '. ' + a, 70, y, 860, 29) + 12; });
y += 10; g.font = BB(28); g.fillText('CONCLUSÃO', 70, y); y += 38; g.font = TY(21); y = wrap(g, L.conc, 70, y, 860, 30);
g.strokeStyle = '#1b1815'; g.lineWidth = 2; g.beginPath(); g.moveTo(600, 1205); g.bezierCurveTo(650, 1170, 690, 1230, 740, 1190); g.bezierCurveTo(780, 1165, 820, 1215, 880, 1195); g.stroke(); g.font = TY(16); g.fillText('Dra. Helena Duarte · CRM-CE', 610, 1235);
g.save(); g.translate(520, 1020); g.rotate(-.05); g.fillStyle = '#1d2a52'; g.font = HW(40); wrap(g, L.nota, 0, 0, 420, 42); g.restore(); stamp(g, 210, 1120, 'CÓPIA · RESERVADO', -.12); return c;
}
function memoImg(title, sub, lines, stp) { const [c, g] = paper(1000, 1300); g.font = BB(44); g.fillText(title, 70, 110); g.font = TY(17); wrap(g, sub, 70, 145, 860, 24); g.fillRect(70, 170, 860, 3); g.font = TY(21); let y = 230; lines.forEach(l => { if (l === '') { y += 18; return; } if (Array.isArray(l)) { g.font = TY(19); l.forEach((cell, i) => g.fillText(cell, 70 + [0, 230, 380][i], y)); y += 34; g.font = TY(21); return; } y = wrap(g, l, 70, y, 860, 31) + 6; }); if (stp) stamp(g, 760, 115, stp, .14); return c; }
function noteImg(tx) { const [c, g] = paper(1000, 640, '#f7f3ea'); g.save(); g.translate(500, 330); g.rotate(-.04); g.textAlign = 'center'; g.fillStyle = '#1d2a52'; g.font = HW(96); g.fillText(tx, 0, 0); g.restore(); return c; }
function cadImg(lines) { const c = document.createElement('canvas'); c.width = 1000; c.height = 1300; const g = c.getContext('2d'); g.fillStyle = '#fdfcf6'; g.fillRect(0, 0, 1000, 1300); g.fillStyle = '#9fc3e0'; for (let y = 120; y < 1300; y += 44) g.fillRect(0, y, 1000, 2); g.fillStyle = '#d66'; g.fillRect(90, 0, 3, 1300); g.fillStyle = '#1d2a52'; g.font = HW(34); let y = 158; lines.forEach(l => { y = wrap(g, l, 110, y, 840, 44) + 22; y = Math.ceil((y - 158) / 44) * 44 + 158; }); return c; }
function loadImg(src) { return new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = src; }); }
async function polImg(src, cap) { const i = await loadImg(src); const W = 1000, iw = W - 60, ih = Math.round(i.height * iw / i.width), c = document.createElement('canvas'); c.width = W; c.height = ih + 150; const g = c.getContext('2d'); g.fillStyle = '#f6f1e6'; g.fillRect(0, 0, W, c.height); g.drawImage(i, 30, 30, iw, ih); g.fillStyle = '#2a2a2a'; g.font = HW(46); g.fillText(cap, 50, ih + 105); return c; }
function jpg(c, max, q) { let cv = c; if (c.width > max) { cv = document.createElement('canvas'); cv.width = max; cv.height = Math.round(c.height * max / c.width); cv.getContext('2d').drawImage(c, 0, 0, cv.width, cv.height); } return cv.toDataURL('image/jpeg', q); }
async function fontsReady() { try { await Promise.all(['20px "Special Elite"', '40px Caveat', '40px "Bebas Neue"'].map(f => document.fonts.load(f))); } catch (e) {} }
async function buildDocs() {
await fontsReady(); const R = [];
const add = (id, name, kind, c) => R.push({id: 's01' + id, name, kind, c});
add('rel', 'Relatório VERITATIS', 'doc', memoImg('VERITATIS — ORDEM BRASILEIRA', 'Relatório preliminar de ocorrência · CE-040118 · Circulação restrita', ['Localidade: São João dos Queiroz, zona rural de Quixadá.', '', ['VÍTIMA', 'DATA', 'INFORMAÇÃO PRELIMINAR'], ['Toinho', '24/12', 'Queda da torre da igreja'], ['Dorinha', '26/12', 'Morte violenta'], ['Expedito', '28/12', 'Doença terminal'], ['Joana', '29/12', 'Morte violenta'], ['Raimundo', '31/12', 'Circunstâncias inconclusivas'], ['Augusto', '02/01', 'Morte violenta'], '', 'Observações: semelhanças entre determinadas lesões levantam suspeitas de atividade paranormal.', '', 'Objetivo operacional: identificar a ameaça, proteger a população e investigar possíveis atividades ocultistas.', '', 'Agente designado: Eos Callahan.'], 'CONFIDENCIAL'));
for (const [id, f, n, cap] of [['f1', 'foto_rosto.jpg', 'Foto 1 · o rosto', 'foto 1'], ['f2', 'foto_pulso.jpg', 'Foto 2 · o pulso', 'foto 2'], ['f3', 'foto_caixao.jpg', 'Foto 3 · o caixão', 'foto 3'], ['f87', 'foto_ze_arnaldo_1987.jpg', 'Zé e Arnaldo, 1987', 'Quixadá, 1987']]) { try { add(id, n, 'foto', await polImg(IMG + f, cap)); } catch (e) {} }
add('bil', 'O bilhete', 'bilhete', noteImg('Isso não foi cachorro.'));
add('fia', 'Fiado da paróquia', 'evidencia', memoImg('BODEGA DO LINDOMAR · FIADO', 'Caderno de fiado · dezembro', ['PARÓQUIA (o padre pegou)', '', '14/12 — 9 potes de barro c/ tampa ..... R$ 45,00', '14/12 — 10 kg de sal grosso ......... R$ 18,00', '14/12 — 9 velas vermelhas grossas .. R$ 63,00', '14/12 — cera ........................ R$ 8,00', '', 'TOTAL ............................ R$ 134,00']));
add('cad', 'Caderno do Augusto', 'evidencia', cadImg([...HANDS.h6.html.matchAll(/<p>(.*?)<\/p>/g)].map(m => m[1])));
Object.entries(LAUDOS).forEach(([k, L]) => add('l' + k.slice(0, 6), 'Laudo · ' + (k === 'toinho' ? 'Toinho' : k === 'dorinha' ? 'Dorinha' : k === 'joana' ? 'Joana' : 'Augusto'), 'doc', laudoImg(L)));
return R;
}
function mdb() { return new Promise(res => { try { const r = indexedDB.open('mesa-docs', 1); r.onupgradeneeded = () => { r.result.createObjectStore('lib', {keyPath: 'id'}); r.result.createObjectStore('got', {keyPath: 'k'}); }; r.onsuccess = () => res(r.result); r.onerror = () => res(null); } catch (e) { res(null); } }); }
async function installDocs() {
log('Preparando os arquivos da sessão…'); const docs = await buildDocs(), d = await mdb(); if (!d) { log('Não consegui abrir a biblioteca da Mesa.', true); return; }
await new Promise(r => { const t = d.transaction('lib', 'readwrite'), st = t.objectStore('lib'); docs.forEach((x, i) => st.put({id: x.id, name: x.name, kind: x.kind, img: jpg(x.c, 1000, .82), uvText: '', uvPos: 'mid', uvImg: '', back: '', uvBack: '', ts: Date.now() - i * 1000})); t.oncomplete = r; t.onerror = r; });
try { B().docsReload && await B().docsReload(); } catch (e) {}
lsSet('docsOk', 1); log('📁 ' + docs.length + ' arquivos da Sessão 01 estão na sua biblioteca de pistas.', true); fillItens();
}
const DOCS_LIST = [['rel', 'Relatório VERITATIS', 'h1'], ['f1', 'Foto 1 · o rosto', 'h2a'], ['f2', 'Foto 2 · o pulso', 'h2b'], ['f3', 'Foto 3 · o caixão', 'h2c'], ['f87', 'Zé e Arnaldo, 1987', 'h4'], ['bil', 'O bilhete', 'h3'], ['fia', 'Fiado da paróquia', 'h5'], ['cad', 'Caderno do Augusto', 'h6'], ['ltoinho', 'Laudo · Toinho', 'l1'], ['ldorinh', 'Laudo · Dorinha', 'l2'], ['ljoana', 'Laudo · Joana', 'l3'], ['laugust', 'Laudo · Augusto', 'l4']];
function fillItens() {
const pg = $('[data-pg="itens"]', PN); if (!pg) return; const ok = ls('docsOk', 0);
pg.innerHTML = `<h5>Arquivos da sessão</h5>${ok ? `<div class="hint">Estão na biblioteca de pistas da Mesa. <b>Entregar</b> abre a escolha de jogador: o arquivo fica no Inventário dele.</div>` : `<button class="au-go" data-inst="1" style="font-size:20px">📥 Pôr os arquivos na biblioteca da Mesa</button><div class="hint">Faça uma vez. Depois cada arquivo pode ser entregue pra um jogador e fica no Inventário dele.</div>`}
${DOCS_LIST.map(d => `<div class="it"><div class="tx">${esc(d[1])}</div><button class="bt" data-h="${d[2]}" title="Mostra em tela cheia pra todos">🎬 Mostrar</button>${ok ? `<button class="bt v" data-give="s01${d[0]}">Entregar ▸</button>` : ''}</div>`).join('')}
${ok ? '<button class="bt" data-inst="1" style="margin-top:6px">↻ Refazer os arquivos</button>' : ''}`;
}
const X = () => window.MesaX, HN = 'Dra. Helena Duarte';
const phx = () => { try { return X()._dbg().H.ph || null; } catch (e) { return null; } };
function helId() { const P = phx(); if (!P) return null; const f = Object.values(P.ids || {}).find(i => i && i.npc && i.name === HN); return f ? f.id : null; }
function agents() { const P = phx(); if (!P) return []; return Object.entries(P.phones || {}).map(([key, ph]) => ({key, id: ph.id, name: (P.ids[ph.id] || {}).name || key})); }
function helSetup() { if (!X() || !X()._send) { log('O celular da Mesa ainda não carregou.', true); return null; } let id = helId(); if (!id) { X()._send({k: 'p', op: 'mknpc', name: HN, num: '+55 88 9 9731-0417', bio: 'Médica legista · IML de Quixadá'}); id = helId(); } if (id) agents().forEach(a => X()._send({k: 'p', op: 'give', key: a.key, id})); return id; }
const HM = [
{tx: 'Agente? Aqui é a Helena Duarte, legista do IML de Quixadá. O Arnaldo me passou seu número.'},
{tx: 'Não dá pra falar por ligação daqui. Vou mandar o que eu tenho. Não repassa pra ninguém.'},
{l: 'toinho', tx: 'Toinho. Quebrou o pescoço na queda, sim. Mas tem marca de mão no peito e o álcool deu zero. Ele não estava bêbado.'},
{l: 'dorinha', tx: 'Dorinha. Furo na nuca, do tamanho de dois dedos. Faltando órgãos. Nenhuma mordida, nenhuma saliva. Não foi cachorro.'},
{l: 'joana', tx: 'Joana. Mesmo padrão. Exatamente o mesmo.'},
{l: 'augusto', tx: 'Augusto. Igual, mas ele brigou: atirou e se defendeu. Não tinha sangue de bicho nenhum no chão.'},
{tx: 'Expedito e Raimundo não passaram por mim. Morte em casa, atestado do posto. Ninguém pediu exame.'},
{tx: 'O que me tira o sono: quando esses corpos saíram daqui, os pulsos estavam limpos. Nas fotos do velório tem um corte fino no pulso. Alguém fez isso depois, na arrumação do corpo.'},
{tx: 'Mandaram eu escrever "ataque de animal". Eu escrevi. Mas guardei tudo. Apaga essas fotos depois.'}
];
let helT = [];
async function helSend(i, toKey) { const id = helSetup(); if (!id) return; const m = HM[i]; if (!m) return; const tgts = agents().filter(a => !toKey || a.key === toKey); if (!tgts.length) { log('Nenhum agente com celular conectado ainda.', true); return; } let img = ''; if (m.l) { await fontsReady(); img = jpg(laudoImg(LAUDOS[m.l]), 720, .72); } tgts.forEach(a => { if (img) X()._send({k: 'p', op: 'send', as: id, to: a.id, tx: '', img}); X()._send({k: 'p', op: 'send', as: id, to: a.id, tx: m.tx}); }); log('Helena → ' + tgts.map(a => a.name).join(', ') + ': ' + m.tx.slice(0, 40) + '…'); }
function helSendAll(toKey) { helT.forEach(clearTimeout); helT = HM.map((_, i) => setTimeout(() => helSend(i, toKey), i * 4500)); log('Helena vai mandar ' + HM.length + ' mensagens, uma a cada 4 segundos.'); }
function fillHel() {
const pg = $('[data-pg="hel"]', PN); if (!pg) return; const ag = agents();
pg.innerHTML = `<h5>WhatsApp da Dra. Helena</h5><div class="hint">Ela aparece como contato no celular dos agentes (o celular da Mesa). As mensagens e os laudos chegam como WhatsApp de verdade. Pra responder como ela, abra o <b>Celular</b> da Mesa e escolha "Falando como: ${HN}".</div>
<div class="row"><label>Mandar pra</label><select id="s1hTo"><option value="">Todos os agentes</option>${ag.map(a => `<option value="${esc(a.key)}">${esc(a.name)}</option>`).join('')}</select><button class="bt" data-hs="1">↻</button></div>
<button class="au-go" data-hall="1" style="font-size:20px">💬 Helena manda tudo</button>
<div class="row"><button class="bt" data-hset="1">Só criar o contato</button><button class="bt" data-hph="1">📱 Abrir o Celular da Mesa</button></div>
<h5>Ou uma mensagem por vez</h5>${HM.map((m, i) => `<div class="it"><div class="tx">${m.l ? '📎 <b>laudo</b> · ' : ''}${esc(m.tx)}</div><button class="bt" data-hm="${i}">Enviar</button></div>`).join('')}
<div class="hint">${ag.length ? ag.length + ' agente(s) com celular.' : 'Nenhum agente com celular ainda: eles precisam abrir o Celular uma vez.'}</div>`;
}
function docsBind() {
PN.addEventListener('click', e => {
if (e.target.closest('[data-inst]')) { installDocs(); return; }
const gv = e.target.closest('[data-give]'); if (gv) { try { B().docGive ? B().docGive(gv.dataset.give) : toast('Atualize a página (Ctrl+F5) pra liberar o Entregar.'); } catch (er) {} return; }
const to = () => { const s = $('#s1hTo'); return s ? s.value : ''; };
if (e.target.closest('[data-hall]')) { helSendAll(to()); return; }
const hm = e.target.closest('[data-hm]'); if (hm) { helSend(+hm.dataset.hm, to()); return; }
if (e.target.closest('[data-hset]')) { if (helSetup()) log('Contato da Helena criado e entregue aos agentes.'); fillHel(); return; }
if (e.target.closest('[data-hs]')) { fillHel(); return; }
if (e.target.closest('[data-hph]')) { try { X().openPhone(); } catch (er) {} }
});
}
let PLS = ls('pl', []), plCur = null;
const TV = Object.assign({mus: .8, amb: .65, loop: true}, ls('tv', {}));
function applyVol() { if (!AC) return; MUSB.gain.value = TV.mus; AMBB.gain.value = TV.amb; }
function stopPl(fade = 1.5) { if (!plCur) return; const m = plCur; plCur = null; try { const n = AC.currentTime; m.g.gain.cancelScheduledValues(n); m.g.gain.setValueAtTime(m.g.gain.value, n); m.g.gain.linearRampToValueAtTime(0, n + fade); } catch (e) {} setTimeout(() => { m.el.pause(); try { m.g.disconnect(); } catch (e) {} }, fade * 1000 + 150); markTr(); }
async function playPl(id) { ac(); if (plCur && plCur.id === id) { stopPl(); return; } const f = await getSlot('pl_' + id); if (!f) { log('Música não encontrada. Adicione de novo.', true); return; } stopMus(1.5); stopFileMus(1.5); stopSlot('musica'); stopPl(1); const el = new Audio(URL.createObjectURL(f.blob)); el.loop = !!TV.loop; const src = AC.createMediaElementSource(el); const g = AC.createGain(); g.gain.value = 0; src.connect(g); g.connect(MUSB); el.play(); g.gain.linearRampToValueAtTime(1, AC.currentTime + 2); el.onended = () => { if (plCur && plCur.el === el) { plCur = null; markTr(); } }; plCur = {id, el, g, name: f.name}; log('🎵 ' + f.name); markTr(); }
async function addPl(files) { let n = 0; for (const f of files) { if (!/^audio\//.test(f.type) && !/\.(mp3|wav|ogg|m4a|aac|flac|webm)$/i.test(f.name)) continue; const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); await setSlot('pl_' + id, {name: f.name, blob: f}); PLS.push({id, n: f.name.replace(/\.[^.]+$/, '')}); n++; } lsSet('pl', PLS); if (n) log(n + ' música(s) adicionada(s).'); fillTrilha(); }
async function delPl(id) { if (plCur && plCur.id === id) stopPl(.3); await setSlot('pl_' + id, null); PLS = PLS.filter(x => x.id !== id); lsSet('pl', PLS); fillTrilha(); }
function nowTxt() { const a = []; if (plCur) a.push('🎵 ' + plCur.name.replace(/\.[^.]+$/, '')); else if (fileMus) a.push('🎵 música da cena'); else if (curMus) a.push('🎼 ' + ((MUS.find(x => x[0] === curMus.id) || [])[1] || curMus.id)); else if (playing.musica) a.push('🎵 minha música'); if (curAmb) a.push('🌬 ' + ((AMBS.find(x => x[0] === curAmb.id) || [])[1] || '')); return a.join('  ·  ') || 'Silêncio'; }
function markTr() { if (!PN) return; const e = $('#s1now', PN); if (e) e.textContent = nowTxt(); $$('[data-pl]', PN).forEach(b => b.classList.toggle('on', !!plCur && b.dataset.pl === plCur.id)); markMus(); markAmb(); }
setInterval(() => { if (PN && tab === 'trilha') markTr(); }, 1000);
function fillTrilha() {
const pg = $('[data-pg="trilha"]', PN); if (!pg) return;
pg.innerHTML = `<div class="tr-now"><small>TOCANDO AGORA</small><b id="s1now">${esc(nowTxt())}</b><button class="tr-stop" data-trs="1">⏹ Parar tudo</button></div>
<div class="tr-vol"><label>🎵 Música <input type="range" min="0" max="1" step=".01" value="${TV.mus}" data-tv="mus"></label><label>🌬 Ambiente <input type="range" min="0" max="1" step=".01" value="${TV.amb}" data-tv="amb"></label></div>
<h5>Suas músicas</h5>
<label class="tr-drop" id="s1drop"><input type="file" accept="audio/*" multiple hidden data-pladd="1"><b>＋ Adicionar músicas</b><small>ou arraste os arquivos aqui (mp3, wav, ogg…)</small></label>
<div class="row" style="margin:6px 0"><label class="au-ck"><input type="checkbox" data-tloop="1" ${TV.loop ? 'checked' : ''}> Repetir a música</label></div>
<div class="tr-grid">${PLS.map(p => `<div class="tr-it"><button class="tr-b" data-pl="${p.id}" title="${esc(p.n)}">▶ ${esc(p.n)}</button><button class="tr-x" data-pld="${p.id}" title="Tirar">✕</button></div>`).join('') || '<div class="hint" style="grid-column:1/3">Nenhuma ainda. Quando você toca uma música nova, a anterior para sozinha.</div>'}</div>
<h5>Trilha da Mesa</h5><div class="tr-grid">${MUS.map(m => `<button class="tr-b" data-mu="${m[0]}" title="${esc(m[2])}">🎼 ${esc(m[1])}</button>`).join('')}</div>
<h5>Som ambiente</h5><div class="tr-grid">${AMBS.map(a => `<button class="tr-b" data-amb="${a[0]}">🌬 ${a[1]}</button>`).join('')}<button class="tr-b" data-ambo="1">🤫 Sem ambiente</button></div>`;
markTr();
const dz = $('#s1drop', pg); dz.ondragover = e => { e.preventDefault(); dz.classList.add('ov'); }; dz.ondragleave = () => dz.classList.remove('ov'); dz.ondrop = e => { e.preventDefault(); dz.classList.remove('ov'); addPl([...e.dataTransfer.files]); };
}
function trilhaBind() {
PN.addEventListener('click', e => {
const p = e.target.closest('[data-pl]'); if (p) { playPl(p.dataset.pl); return; }
const d = e.target.closest('[data-pld]'); if (d) { delPl(d.dataset.pld); return; }
if (e.target.closest('[data-trs]')) { stopAll(); setTimeout(markTr, 50); return; }
if (e.target.closest('[data-ambo]')) { ac(); stopAmb(); setTimeout(markTr, 50); return; }
if (e.target.closest('[data-more]')) { PN.classList.toggle('more'); lsSet('more', PN.classList.contains('more') ? 1 : 0); return; }
if (e.target.closest('[data-mu],[data-amb]')) setTimeout(markTr, 60);
});
PN.addEventListener('change', e => { if (e.target.matches('[data-pladd]')) { addPl([...e.target.files]); e.target.value = ''; } if (e.target.matches('[data-tloop]')) { TV.loop = e.target.checked; lsSet('tv', TV); if (plCur) plCur.el.loop = TV.loop; } });
PN.addEventListener('input', e => { const v = e.target.closest('[data-tv]'); if (v) { ac(); TV[v.dataset.tv] = +v.value; lsSet('tv', TV); applyVol(); } });
}
let PN = null, panOn = false, ROT = null, cur = ls('scene', 'ab'), tab = ls('tab2', 'auto');
function log(t, al) { if (!PN) return; const d = document.createElement('div'); if (al) d.className = 'al'; d.textContent = new Date().toLocaleTimeString().slice(0, 5) + '  ' + t; const L = $('.log', PN); L.prepend(d); while (L.children.length > 60) L.lastChild.remove(); if (al) toast(t); }
function togglePanel(on) { buildPanel(); panOn = on ?? !panOn; PN.classList.toggle('on', panOn); build(); mount(); try { B().refresh(); } catch (e) {} }
const yt = (n, a) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(n + ' ' + (a || ''));
const sp = (n, a) => 'https://open.spotify.com/search/' + encodeURIComponent(n + ' ' + (a || ''));
const TABS = [['auto', '▶ Sessão'], ['trilha', '🎵 Trilha'], ['itens', '📁 Arquivos'], ['hel', '💬 Helena'], ['cena', 'Roteiro', 1], ['ph', 'Celular', 1], ['tela', 'Tela', 1], ['som', 'Efeitos', 1], ['npc', 'Pessoas', 1], ['fx', 'Terror', 1], ['pis', 'Pistas', 1], ['arq', 'Áudios', 1]];
function buildPanel() {
if (PN) return; ensureCSS();
PN = document.createElement('aside'); PN.id = 's01P';
PN.innerHTML = `<div class="hd"><div class="k">LOCKE &amp; KEY · SESSÃO 01</div><div class="t"><span>O Choro dos Inocentes</span><button class="x" data-x="black" title="Tela preta (Esc)">⬛</button><button class="x" data-x="stop" title="Parar sons">🔇</button><button class="x" data-x="close" title="Fechar">✕</button></div></div>
<div class="scn">${SCENES.map(s => `<button data-sc="${s[0]}" title="${esc(s[2])}">${s[1]}</button>`).join('')}</div>
<div class="tbs">${TABS.map(t => `<button data-tb="${t[0]}" class="${t[2] ? 'mr' : ''}">${t[1]}</button>`).join('')}<button class="mrb" data-more="1">⋯ Mais</button></div>
<div class="bd">${TABS.map(t => `<div class="pg" data-pg="${t[0]}"></div>`).join('')}</div><div class="log"></div>`;
document.body.appendChild(PN);
PN.addEventListener('click', e => {
const x = e.target.closest('[data-x]'); if (x) { ac(); if (x.dataset.x === 'close') togglePanel(false); if (x.dataset.x === 'black') { cmd('black'); cmd('bg', {src: ''}); } if (x.dataset.x === 'stop') stopAll(); return; }
const sc = e.target.closest('[data-sc]'); if (sc) { goScene(sc.dataset.sc); return; }
const tb = e.target.closest('[data-tb]'); if (tb) { goTab(tb.dataset.tb); return; }
const q = e.target.closest('[data-q]'); if (q) { ac(); const [k, i] = q.dataset.q.split(':'); const it = (QA[k] || [])[+i]; if (it) it.f(); return; }
const st = e.target.closest('[data-st]'); if (st) { const [k, i] = st.dataset.st.split(':'); if (k === 'ab') { abI = +i; abNext(); } else { maeI = +i; maeNext(); } return; }
const mu = e.target.closest('[data-mu]'); if (mu) { ac(); curMus && curMus.id === mu.dataset.mu ? stopMus() : music(mu.dataset.mu); return; }
if (e.target.closest('[data-mx]')) { ac(); stopMus(); Object.keys(playing).filter(k => k === 'musica').forEach(stopSlot); return; }
const am = e.target.closest('[data-amb]'); if (am) { ac(); curAmb && curAmb.id === am.dataset.amb ? stopAmb() : amb(am.dataset.amb); return; }
const s = e.target.closest('[data-s]'); if (s) { ac(); const k = s.dataset.s; if (k === 'heartOff') S.heart(false); else S[k](); return; }
const f = e.target.closest('[data-f]'); if (f) { const k = f.dataset.f; if (k === 'maeR') playSlot('mae', {pan: .95}); else if (k === 'mae') playSlot('mae', {pan: -.95}); else playing[k] ? stopSlot(k) : playSlot(k); return; }
const h = e.target.closest('[data-h]'); if (h) { handS(h.dataset.h); return; }
const n = e.target.closest('[data-n]'); if (n) { npcS(n.dataset.n); return; }
const l = e.target.closest('[data-l]'); if (l) { mapS(l.dataset.l); return; }
const xf = e.target.closest('[data-xf]'); if (xf) { ac(); const k = xf.dataset.xf; cmd('fx', {k}); if (k === 'shake') S.boom(); if (k === 'red') S.sting(); if (k === 'shadow') S.whisper(); return; }
const y = e.target.closest('[data-y]'); if (y) { ac(); const k = y.dataset.y; if (k === 'vig') cmd('vig'); if (k === 'porta') cmd('porta', {a: 'show'}); if (k === 'jantar') cmd('jantar'); if (k === 'carente') cmd('carente', {a: 'show'}); if (k === 'grow') { cmd('carente', {a: 'grow'}); S.sting(); } if (k === 'mae') cmd('mae', {a: 'show'}); return; }
const c = e.target.closest('[data-c]'); if (c) { ac(); const k = c.dataset.c; if (k === 'tit') cmd('tit'); if (k === 'clear') cmd('clear'); if (k === 'bgoff') cmd('bg', {src: ''}); return; }
const cd = e.target.closest('[data-cd]'); if (cd) { ac(); const k = cd.dataset.cd; sceneClock(k); cardSend(...CARDS[k]); return; }
const m = e.target.closest('[data-m]'); if (m) { addMin(+m.dataset.m); return; }
const qm = e.target.closest('[data-qm]'); if (qm) { ac(); quickMsg(+qm.dataset.qm); return; }
const o = e.target.closest('[data-o]'); if (o) { openN(+o.dataset.o); return; }
const pl = e.target.closest('[data-p]'); if (pl) { playN(pl.dataset.p); return; }
const rm = e.target.closest('[data-r]'); if (rm) { Ph.notifs = Ph.notifs.filter(x => x.id !== +rm.dataset.r); if (Ph.open === +rm.dataset.r) Ph.screen = 'lock'; pushPh(); return; }
const tp = e.target.closest('[data-tp]'); if (tp) { const k = tp.dataset.tp; playing[k] ? stopSlot(k) : playSlot(k); return; }
const dl = e.target.closest('[data-del]'); if (dl) { setSlot(dl.dataset.del, null).then(renderSlots); return; }
const ib = e.target.closest('[data-do]'); if (ib) { const [t, v] = ib.dataset.do.split(':'); if (t === 'hand') handS(v); return; }
});
document.addEventListener('keydown', e => {
if (!panOn || !isH() || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
if (e.key === 'Escape' && V && V.classList.contains('on')) { cmd('clear'); }
if (e.key === ' ' && tab === 'auto') { e.preventDefault(); autoGo(autoI); return; }
if (e.key === ' ' && (cur === 'ab' || cur === 'c10') && tab === 'cena') { e.preventDefault(); cur === 'ab' ? abNext() : maeNext(); }
});
if (ls('more', 0)) PN.classList.add('more'); fillStatic(); autoBind(); docsBind(); trilhaBind(); fillItens(); goScene(cur); goTab(tab);
fetch(BASE + 'roteiro.html', {cache: 'no-cache'}).then(r => r.ok ? r.text() : '').then(t => { ROT = t; renderScene(); }).catch(() => {});
}
function goScene(k) { if (tab === 'auto' && PN) { const i = BEATS.findIndex(b => b.s === k); if (i >= 0) { autoI = i; lsSet('autoI', i); renderAuto(); } return; } cur = k; lsSet('scene', k); $$('[data-sc]', PN).forEach(b => b.classList.toggle('at', b.dataset.sc === k)); renderScene(); if (tab !== 'cena') goTab('cena'); }
function goTab(k) { tab = k; lsSet('tab2', k); if (k === 'auto') renderAuto(); if (k === 'hel') fillHel(); if (k === 'trilha') fillTrilha(); $$('[data-tb]', PN).forEach(b => b.classList.toggle('at', b.dataset.tb === k)); $$('[data-pg]', PN).forEach(p => p.classList.toggle('at', p.dataset.pg === k)); if (k === 'arq') renderSlots(); if (k === 'ph') renderPhList(); }
function trkHTML(k) {
return (TRK[k] || []).map(x => x.t === 's' ? `<div class="it"><div class="tx">🎼 <b>${esc(x.n)}</b><small>trilha da Mesa · ${esc(x.u)}</small></div><button class="bt" data-mu="${x.id}">▶</button></div>`
: x.t === 'x' ? `<div class="it"><div class="tx">🤫 <b>${esc(x.n)}</b><small>${esc(x.u)}</small></div><button class="bt" data-mx="1">⏹</button></div>`
: `<div class="it"><div class="tx">🎵 <b>${esc(x.n)}</b> · ${esc(x.a)}<small>${esc(x.u)}</small></div><a class="yt" href="${yt(x.n, x.a)}" target="_blank" rel="noopener">YouTube</a><a class="sp" href="${sp(x.n, x.a)}" target="_blank" rel="noopener">Spotify</a></div>`).join('')
+ `<div class="row" style="margin-top:6px"><button class="bt" data-f="musica">🎵 Minha música</button><button class="bt" data-mx="1">⏹ Parar música</button></div>`;
}
function renderSteps() {
$$('[data-st]', PN).forEach(b => { const [k, i] = b.dataset.st.split(':'); const n = k === 'ab' ? abI : maeI; b.classList.toggle('nx', +i === n); b.classList.toggle('dn', +i < n); });
}
function renderScene() {
const pg = $('[data-pg="cena"]', PN); if (!pg) return; const k = cur, sc = SCENES.find(s => s[0] === k);
let h = `<h5>${sc[1]} · ${esc(sc[2])}</h5>`;
if (k === 'ab' || k === 'c10') {
const L = k === 'ab' ? AB : MAE, n = k === 'ab' ? abI : maeI;
h += `<div class="hint">${k === 'ab' ? 'Abertura do Eos. Aperte em ordem' : 'O final. Narre devagar e aperte em ordem'} (ou <kbd>Espaço</kbd>).</div>` + L.map((s, i) => `<button class="step ${i === n ? 'nx' : ''} ${i < n ? 'dn' : ''}" data-st="${k}:${i}"><i>${i + 1}</i>${esc(s[0])}</button>`).join('') + `<button class="bt" data-st="${k}:0" style="margin-top:4px">↺ Recomeçar</button>`;
}
if ((QA[k] || []).length) h += `<h5>Na tela dos jogadores</h5>` + QA[k].map((q, i) => `<button class="bt ${q.v ? 'v' : ''}" data-q="${k}:${i}">${esc(q.l)}</button>`).join('');
h += `<h5>Trilha da cena</h5>` + trkHTML(k);
let rt = '';
if (ROT) { const d = new DOMParser().parseFromString(ROT, 'text/html'); const s = d.getElementById(k); if (s) { $$('.qa', s).forEach(x => x.remove()); rt = s.innerHTML; } }
h += `<h5>Roteiro</h5><div class="rot">${rt || '<div class="hint">Carregando o roteiro…</div>'}</div>`;
pg.innerHTML = h;
}
function fillStatic() {
$('[data-pg="ph"]', PN).innerHTML = `<h5>Celular no centro da tela</h5>
<div class="row"><button class="bt" id="s1phOn">Mostrar</button><button class="bt" id="s1phOff">Esconder</button><select id="s1phLang"><option value="gr">Celular do Eos (grego)</option><option value="pt">Celular da Rebecca</option></select></div>
<div class="row"><label>Hora</label><input id="s1phTime" style="width:64px"><label>Sinal</label><select id="s1phSig"><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option><option value="0">Sem sinal</option></select><label>Bateria</label><input id="s1phBat" type="number" min="1" max="100" style="width:56px"></div>
<h5>Ligação</h5><div class="g2" style="margin-bottom:6px"><input id="s1clN" placeholder="Nome"><input id="s1clU" placeholder="Número"></div>
<div class="row"><button class="bt v" id="s1clR">📞 Tocar</button><button class="bt" id="s1clA">Atender</button><button class="bt" id="s1clD">Recusar</button><button class="bt" id="s1clE">Encerrar</button></div>
<h5>Mandar notificação</h5><div class="g2" style="margin-bottom:6px"><select id="s1nA"><option value="wa">WhatsApp</option><option value="ms">SMS</option><option value="em">E-mail</option><option value="vm">Mensagem de voz</option><option value="vd">Vídeo</option><option value="cl">Ligação perdida</option></select><input id="s1nF" placeholder="De quem"></div>
<textarea id="s1nT" rows="2" placeholder="Texto"></textarea>
<div class="row" style="margin-top:6px"><select id="s1nS">${SLOTS.slice(0, 5).map(s => `<option value="${s[0]}">${esc(s[1])}</option>`).join('')}</select><button class="bt v" id="s1nGo">Enviar</button></div>
<h5>Mensagens prontas</h5><div id="s1qm"></div>
<h5>E-mail da abertura</h5><div class="g2" style="margin-bottom:6px"><input id="s1eT" placeholder="Remetente"><input id="s1eA" placeholder="Endereço"></div><input id="s1eS" placeholder="Assunto" style="width:100%;margin-bottom:6px"><textarea id="s1eB" rows="5"></textarea>
<div class="row" style="margin-top:6px"><label>Número grego</label><input id="s1cfN" style="flex:1"></div>
<h5>Notificações no celular</h5><div id="s1nl"></div><button class="bt" id="s1nClr">Limpar todas</button>`;
$('#s1phOn').onclick = () => { ac(); phShow(true); }; $('#s1phOff').onclick = () => phShow(false);
$('#s1phLang').onchange = e => { Ph.lang = e.target.value; pushPh(); };
$('#s1phTime').onchange = e => { Ph.time = e.target.value; pushPh(); }; $('#s1phSig').onchange = e => { Ph.signal = +e.target.value; pushPh(); }; $('#s1phBat').onchange = e => { Ph.bat = +e.target.value; pushPh(); };
$('#s1clR').onclick = () => callIn($('#s1clN').value || CFG.desconhecido, $('#s1clU').value); $('#s1clA').onclick = callAccept; $('#s1clD').onclick = callDecline; $('#s1clE').onclick = callEnd;
$('#s1nGo').onclick = () => { ac(); const app = $('#s1nA').value, from = $('#s1nF').value || '?', tx = $('#s1nT').value; const n = {app, title: from, text: tx, msgs: [tx]}; if (app === 'vm') { n.text = tx || PL[Ph.lang].vm; n.slot = $('#s1nS').value; } if (app === 'vd') { n.text = tx || '🎬 ' + PL[Ph.lang].vd; n.slot = $('#s1nS').value; } if (app === 'em') { n.subj = tx; n.body = tx; } if (app === 'cl') n.text = PL[Ph.lang].miss; notify(n); };
const e0 = CFG.email; $('#s1eT').value = e0.title; $('#s1eA').value = e0.addr; $('#s1eS').value = e0.subj; $('#s1eB').value = e0.body; $('#s1cfN').value = CFG.numero;
['s1eT', 's1eA', 's1eS', 's1eB'].forEach(id => $('#' + id).oninput = () => { CFG.email = {title: $('#s1eT').value, addr: $('#s1eA').value, subj: $('#s1eS').value, body: $('#s1eB').value}; saveCfg(); });
$('#s1cfN').oninput = e => { CFG.numero = e.target.value; saveCfg(); };
$('#s1nClr').onclick = () => { Ph.notifs = []; Ph.screen = 'lock'; pushPh(); };
renderQM();
$('[data-pg="tela"]', PN).innerHTML = `<h5>Tela dos jogadores</h5><div class="row"><button class="bt" data-c="clear">✕ Limpar (voltar pra Mesa)</button><button class="bt" data-x="black">⬛ Preta</button><button class="bt" data-c="tit">Título da sessão</button><button class="bt" data-c="bgoff">Tirar fundo</button></div>
<div class="hint">Tudo que aparece pros jogadores aparece também aqui no seu palco, em miniatura. <kbd>Esc</kbd> limpa a tela.</div>
<h5>Cartão de lugar e hora</h5><div class="g2"><input id="s1cdP" placeholder="Lugar"><input id="s1cdT" placeholder="Hora"></div><input id="s1cdS" placeholder="Frase de baixo (opcional)" style="width:100%;margin:6px 0"><button class="bt v" id="s1cdGo">🎬 Mostrar cartão</button>
<div style="margin-top:8px">${Object.keys(CARDS).map(k => `<button class="bt" data-cd="${k}">${esc(CARDS[k][0].split(',')[0])} ${CARDS[k][1]}</button>`).join('')}</div>
<h5>Relógio no canto</h5><div class="row"><input id="s1ckD" style="width:140px"><input id="s1ckH" style="width:64px"><button class="bt" id="s1ckShow">Mostrar</button><button class="bt" id="s1ckPr">Pressão</button></div>
<div class="row"><button class="bt" data-m="-30">−30 min</button><button class="bt" data-m="15">+15 min</button><button class="bt" data-m="30">+30 min</button><button class="bt" data-m="60">+1 h</button></div>
<div class="hint">Pressão: o relógio fica vermelho, com uma barra das 6h até as 2h da madrugada.</div>
<h5>Legenda</h5><div class="row"><input id="s1sub" style="flex:1" placeholder="Texto curto pros jogadores"><button class="bt" id="s1subGo">Mostrar</button><button class="bt" id="s1subOff">Tirar</button></div>`;
$('#s1cdGo').onclick = () => { ac(); cardSend($('#s1cdP').value, $('#s1cdT').value, $('#s1cdS').value); };
$('#s1ckShow').onclick = () => { CK.show = !CK.show; sendClock(); }; $('#s1ckPr').onclick = () => { CK.pr = !CK.pr; if (CK.pr) CK.show = true; sendClock(); };
$('#s1ckD').onchange = e => { CK.d = e.target.value; sendClock(); }; $('#s1ckH').onchange = e => { CK.h = e.target.value; sendClock(); };
$('#s1subGo').onclick = () => cmd('sub', {t: $('#s1sub').value}); $('#s1subOff').onclick = () => cmd('sub', {t: ''});
$('[data-pg="som"]', PN).innerHTML = `<div class="hint">Os sons saem pelo áudio da Mesa: você ouve e os jogadores também, no volume de "Música" e "Efeitos" dos Ajustes.</div>
<h5>Ambiente (troca devagar)</h5><div class="g2">${AMBS.map(a => `<button class="bt" data-amb="${a[0]}">${a[1]}</button>`).join('')}</div>
<h5>Trilha original da Mesa</h5>${MUS.map(m => `<div class="it"><div class="tx"><b>${esc(m[1])}</b><small>${esc(m[2])}</small></div><button class="bt" data-mu="${m[0]}">▶</button></div>`).join('')}
<div class="row"><button class="bt" data-f="musica">🎵 Minha música (arquivo)</button><button class="bt" data-mx="1">⏹ Parar música</button></div>
<h5>Efeitos</h5><div class="g3">${[['ring', 'Celular'], ['stopRing', 'Parar'], ['fixo', 'Tel. fixo'], ['plim', 'Plim'], ['msg', 'SMS'], ['email', 'E-mail'], ['knock', 'Batidas'], ['creak', 'Rangido'], ['growl', 'Rosnado'], ['dogs', 'Cachorros'], ['whisper', 'Sussurro'], ['zumbido', 'Zumbido'], ['heart', 'Coração'], ['heartOff', 'Parar ♥'], ['boom', 'Impacto'], ['sting', 'Susto']].map(s => `<button class="bt" data-s="${s[0]}">${s[1]}</button>`).join('')}</div>
<h5>Seus arquivos</h5><div class="g2"><button class="bt" data-f="choro">Choro</button><button class="bt" data-f="cachorros">Cachorros</button><button class="bt" data-f="mae">Mãe? (esquerda)</button><button class="bt" data-f="maeR">Mãe? (direita)</button></div>`;
$('[data-pg="itens"]', PN).innerHTML = `<h5>Mostrar aos jogadores</h5>${Object.entries(HANDS).map(([k, h]) => `<div class="it"><div class="tx">${esc(h.n)}</div><button class="bt" data-h="${k}">Mostrar</button></div>`).join('')}<div class="hint">Nas fotos, cada jogador pode clicar pra ampliar.</div>`;
$('[data-pg="npc"]', PN).innerHTML = `<h5>Retratos</h5><div class="npcs">${NPCS.map(o => `<button data-n="${o.id}">${por(o)}${esc(o.n)}</button>`).join('')}</div>
<h5>Mapa da vila</h5><button class="bt v" data-l="">🗺 Mostrar mapa</button><div class="g2" style="margin-top:6px">${Object.entries(LUG).map(([k, l]) => `<button class="bt" data-l="${k}">📍 ${esc(l[0])}</button>`).join('')}</div><div class="hint">O mapa dos jogadores não mostra a galeria do açude.</div>`;
$('[data-pg="fx"]', PN).innerHTML = `<h5>Terror sutil</h5><div class="g2">${[['flick', 'Luz pisca'], ['glitch', 'Imagem falha'], ['shake', 'Tremor'], ['shadow', 'Sombra + sussurro'], ['red', 'Tela vermelha'], ['vigon', 'Bordas pulsando'], ['vigoff', 'Bordas normais']].map(x => `<button class="bt" data-xf="${x[0]}">${x[1]}</button>`).join('')}</div>
<h5>Cenas especiais</h5><div class="g2"><button class="bt" data-y="vig">🔦 Vigília</button><button class="bt" data-y="porta">🚪 Porta + "Abrir"</button><button class="bt" data-y="jantar">🍽 Mesa do jantar</button><button class="bt" data-y="carente">Criança na porta</button><button class="bt v" data-y="grow">…ela CRESCE</button><button class="bt" data-y="mae">Tela "Mãe?"</button></div>
<div class="hint">Na porta aparece o botão ABRIR A PORTA pros jogadores. Se alguém clicar, você recebe um aviso.</div>`;
const PS = ls('pis', []);
$('[data-pg="pis"]', PN).innerHTML = `<h5>Pistas encontradas</h5><div class="pis">${PISTAS.map((p, i) => `<label><input type="checkbox" data-pi="${i}" ${PS[i] ? 'checked' : ''}> ${esc(p)}</label>`).join('')}</div><h5>Notas</h5><textarea id="s1notas" rows="7" placeholder="Anotações da sessão (ficam salvas)"></textarea>`;
$$('[data-pi]', PN).forEach(c => c.onchange = () => { PS[+c.dataset.pi] = c.checked; lsSet('pis', PS); });
$('#s1notas').value = ls('notas', ''); $('#s1notas').oninput = e => lsSet('notas', e.target.value);
sendClock();
}
function renderQM() { const b = $('#s1qm'); if (!b) return; b.innerHTML = CFG.msgs.map((m, i) => `<div class="it"><div class="tx"><b>${esc(m[0])}</b><small>${esc(m[1])}</small></div><button class="bt" data-qm="${i}">Enviar</button></div>`).join(''); }
function renderPhList() {
if (!PN) return; const L = $('#s1nl'); if (!L) return;
$('#s1phLang').value = Ph.lang; if (document.activeElement.id !== 's1phTime') $('#s1phTime').value = Ph.time; $('#s1phSig').value = Ph.signal; $('#s1phBat').value = Ph.bat;
L.innerHTML = Ph.notifs.slice().reverse().map(n => `<div class="it"><div class="tx"><b>${esc(n.title)}</b><small>${esc(n.text || '')}</small></div>${n.slot ? `<button class="bt" data-p="${esc(n.slot)}">${Ph.playing === n.slot ? '⏸' : '▶'}</button>` : ''}<button class="bt" data-o="${n.id}">Abrir</button><button class="bt" data-r="${n.id}">✕</button></div>`).join('') || '<div class="hint">Nenhuma.</div>';
}
async function renderSlots() {
const pg = $('[data-pg="arq"]', PN); const h = [];
for (const s of SLOTS) { const f = await getSlot(s[0]); h.push(`<div class="slot"><div class="row" style="margin:0"><b style="flex:1">${esc(s[1])}</b><label class="bt">Escolher<input type="file" accept="audio/*,video/*" data-up="${s[0]}" hidden></label>${f ? `<button class="bt" data-tp="${s[0]}">▶</button><button class="bt" data-del="${s[0]}">✕</button>` : ''}</div>${s[2] ? `<small>${esc(s[2])}</small>` : ''}<div class="fn ${f ? '' : 'no'}">${f ? '✔ ' + esc(f.name) : 'sem arquivo'}</div></div>`); }
pg.innerHTML = `<h5>Seus áudios e vídeos</h5><div class="hint">Escolha os arquivos do seu computador. Ficam guardados neste navegador. Os jogadores ouvem pelo áudio da Mesa; o vídeo é enviado pra eles quando você der play.</div>` + h.join('');
$$('[data-up]', pg).forEach(i => i.onchange = async () => { const f = i.files[0]; if (!f) return; await setSlot(i.dataset.up, {name: f.name, blob: f}); sentBlob.delete(i.dataset.up); log('Arquivo salvo: ' + f.name); renderSlots(); });
}

function boot() {
if (!window.MesaBridge) return setTimeout(boot, 300);
hook(); dock(); ensureCSS();
['Bebas Neue', 'Special Elite', 'Caveat'].forEach(f => { try { document.fonts.load('20px "' + f + '"'); } catch (e) {} });
setInterval(() => { if (V && isH()) mount(); }, 3000);
}
window.MesaS01 = {open: () => togglePanel(true), cmd, _v: () => V};
boot();
})();
