
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createCanvas, loadImage } from '@napi-rs/canvas';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ASSETS_DIR = path.join(__dirname, 'assets');

const app = express();
const DISCORD_CDN = 'https://discordapp.com';
const AVATAR_PADRAO = DISCORD_CDN + '/embed/avatars/0.png';

const asset = (arquivo) => path.join(ASSETS_DIR, arquivo);

const EMOJI_CAKE = asset('1579027740848562218.webp');
const EMOJI_PAW = asset('1579028037129740489.webp');
const EMOJI_SMUG = asset('1579742347627864084.webp');
const EMOJI_PLUSH = asset('1579028037129740489.webp');
const EMOJI_SUNGLASSES = asset('1579028054104211587.webp');
const EMOJI_SOB = asset('1579027742777942056.webp');
const EMOJI_RING = asset('1074979580676419585.png');

const cacheImagens = new Map();

async function carregarImagem(source) {
  if (!source) return null;

  if (cacheImagens.has(source)) {
    return cacheImagens.get(source);
  }

  if (source.startsWith('http')) {
    const resp = await fetch(source, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!resp.ok) {
      throw new Error('HTTP ' + resp.status);
    }

    const buffer = Buffer.from(await resp.arrayBuffer());
    const img = await loadImage(buffer);

    if (!source.includes('avatars')) {
      cacheImagens.set(source, img);
    }

    return img;
  }

  const img = await loadImage(source);
  cacheImagens.set(source, img);

  return img;
}

// ==========================================
// CATÁLOGO
// ==========================================

const CATALOGO = {
  fundos: [
    {
      id: 'bg_1',
      nome: 'Mercado Noturno Stardew',
      preco: 42000,
      url: asset('IMG_1b57ec61-3b55-4791-80e5-bc90d894dab0.jpg')
    },
    {
      id: 'bg_2',
      nome: 'Nuvens em Movimento',
      preco: 25000,
      url: asset('IMG_6a3acbb6-2a5b-4b5e-b6d8-cbad7ca7d23e.gif')
    },
    {
      id: 'bg_3',
      nome: 'Neve e Árvores',
      preco: 25000,
      url: asset('IMG_73192833-2dab-4f1c-bee2-77b483bc33f5.gif')
    },
    {
      id: 'bg_4',
      nome: 'Montanha Nevada',
      preco: 25000,
      url: asset('IMG_8421412a-8af9-4a11-9c99-6088c29a6474.jpg')
    },
    {
      id: 'bg_5',
      nome: 'Cactos e Plantas',
      preco: 10000,
      url: asset('IMG_c1962784-7854-4652-86c5-3922666c0911.jpg')
    }
  ],

  faixas: [
    {
      id: 'faixa_1',
      nome: 'Faixa de Identificação #1',
      preco: 20000,
      url: asset('IMG_ebbbee1e-c56f-439d-9233-e5fe9e5c27bb.jpg')
    },
    {
      id: 'faixa_2',
      nome: 'Faixa de Identificação #2',
      preco: 10000,
      url: asset('IMG_1a3ef4e3-6299-4f8d-9411-3fc44e94435b.jpg')
    },
    {
      id: 'faixa_3',
      nome: 'Faixa de Identificação #3',
      preco: 5000,
      url: asset('IMG_d57982bf-0621-415d-8a82-b388b352d2e1.jpg')
    }
  ],

  decoracoes: [
    { id: 'deco_07', nome: 'Decoração #07', preco: 45000, url: asset('07.png') },
    { id: 'deco_20', nome: 'Decoração #20', preco: 45000, url: asset('20.png') },
    { id: 'deco_21', nome: 'Decoração #21', preco: 45000, url: asset('21.png') },
    { id: 'deco_22', nome: 'Decoração #22', preco: 45000, url: asset('22.png') },
    { id: 'deco_23', nome: 'Decoração #23', preco: 45000, url: asset('23.png') },
    { id: 'deco_30', nome: 'Decoração #30', preco: 45000, url: asset('30.png') },
    { id: 'deco_31', nome: 'Decoração #31', preco: 38000, url: asset('31.png') },
    { id: 'deco_32', nome: 'Decoração #32', preco: 38000, url: asset('32.png') },
    { id: 'deco_33', nome: 'Decoração #33', preco: 38000, url: asset('33.png') },
    { id: 'deco_34', nome: 'Decoração #34', preco: 38000, url: asset('34.png') },
    { id: 'deco_35', nome: 'Decoração #35', preco: 38000, url: asset('35.png') },
    { id: 'deco_41', nome: 'Decoração #41', preco: 26000, url: asset('41.png') },
    { id: 'deco_42', nome: 'Decoração #42', preco: 26000, url: asset('42.png') },
    { id: 'deco_50', nome: 'Decoração #50', preco: 26000, url: asset('50.png') },
    { id: 'deco_51', nome: 'Decoração #51', preco: 12000, url: asset('51.png') },
    { id: 'deco_52', nome: 'Decoração #52', preco: 12000, url: asset('52.png') },
    { id: 'deco_53', nome: 'Decoração #53', preco: 12000, url: asset('53.png') }
  ],

  utilitarios: [
    {
      id: 'util_vara',
      nome: 'Vara de Pesca',
      preco: 20000,
      desc: 'Útil para usar o comando de pescar.'
    },
    {
      id: 'util_bombom',
      nome: 'Caixa de Bombom',
      preco: 5000,
      desc: 'Unidade — aumenta 3 de afinidade com seu parceiro.'
    },
    {
      id: 'util_alianca',
      nome: 'Aliança',
      preco: 58000,
      desc: 'Usada para você se casar com alguém.'
    }
  ]
};

// ==========================================
// ITENS COM IMAGEM
// ==========================================

const ITENS_COM_IMAGEM = [
  ...CATALOGO.fundos,
  ...CATALOGO.faixas,
  ...CATALOGO.decoracoes
];

const MAPA_ITENS = new Map(
  ITENS_COM_IMAGEM.map(item => [item.id, item.url])
);

function resolverImagem(valor) {
  if (!valor) return null;

  if (MAPA_ITENS.has(valor)) {
    return MAPA_ITENS.get(valor);
  }

  return valor;
}

// ==========================================
// LOJA DIÁRIA
// ==========================================

function gerarLojaDoDia() {
  const dataBrasilia = new Date().toLocaleDateString('pt-BR', {
    timeZone: 'America/Sao_Paulo'
  });

  let seed = 0;

  for (let i = 0; i < dataBrasilia.length; i++) {
    seed = ((seed << 5) - seed) + dataBrasilia.charCodeAt(i);
    seed |= 0;
  }

  const rand = (max, offset) =>
    Math.abs((seed * (offset + 1) * 9301 + 49297) % 233280) % max;

  const f1Idx = rand(CATALOGO.fundos.length, 1);

  let f2Idx = rand(CATALOGO.fundos.length, 2);

  if (f2Idx === f1Idx) {
    f2Idx = (f1Idx + 1) % CATALOGO.fundos.length;
  }

  const fx1Idx = rand(CATALOGO.faixas.length, 3);

  let fx2Idx = rand(CATALOGO.faixas.length, 4);

  if (fx2Idx === fx1Idx) {
    fx2Idx = (fx1Idx + 1) % CATALOGO.faixas.length;
  }

  const decIdx = rand(CATALOGO.decoracoes.length, 5);

  const todosItens = [
    ...CATALOGO.fundos.map(i => ({ ...i, tipo: 'bg' })),
    ...CATALOGO.faixas.map(i => ({ ...i, tipo: 'faixa' })),
    ...CATALOGO.decoracoes.map(i => ({ ...i, tipo: 'deco' })),
    ...CATALOGO.utilitarios.map(i => ({ ...i, tipo: 'util' }))
  ];

  const d1Idx = rand(todosItens.length, 6);

  let d2Idx = rand(todosItens.length, 7);

  if (d2Idx === d1Idx) {
    d2Idx = (d1Idx + 1) % todosItens.length;
  }

  const pcts = [10, 15, 20, 30];

  const desc1Pct = pcts[rand(4, 8)];
  const desc2Pct = pcts[rand(4, 9)];

  const itemD1 = todosItens[d1Idx];
  const itemD2 = todosItens[d2Idx];

  return {
    data: dataBrasilia,
    fundo1: CATALOGO.fundos[f1Idx],
    fundo2: CATALOGO.fundos[f2Idx],
    faixa1: CATALOGO.faixas[fx1Idx],
    faixa2: CATALOGO.faixas[fx2Idx],
    deco1: CATALOGO.decoracoes[decIdx],

    desconto1: {
      ...itemD1,
      porcentagem: desc1Pct,
      precoFinal: Math.floor(itemD1.preco * (1 - desc1Pct / 100))
    },

    desconto2: {
      ...itemD2,
      porcentagem: desc2Pct,
      precoFinal: Math.floor(itemD2.preco * (1 - desc2Pct / 100))
    }
  };
}

// ==========================================
// ROTA DAS IMAGENS DOS ITENS
// ==========================================

app.get('/item/:id', (req, res) => {
  const id = req.params.id;

  const item = ITENS_COM_IMAGEM.find(i => i.id === id);

  if (!item || !item.url) {
    return res.status(404).send('Item não encontrado no catálogo');
  }

  const arquivo = path.resolve(item.url);
  const pastaAssets = path.resolve(ASSETS_DIR) + path.sep;

  if (!arquivo.startsWith(pastaAssets)) {
    return res.status(403).send('Acesso não permitido');
  }

  if (!fs.existsSync(arquivo)) {
    console.error(`[LOJA] Arquivo não encontrado: ${arquivo}`);
    return res.status(404).send('Imagem não encontrada na pasta assets');
  }

  res.sendFile(arquivo, err => {
    if (err && !res.headersSent) {
      console.error(`[LOJA] Erro ao enviar ${id}:`, err.message);
      res.status(500).send('Erro ao carregar imagem');
    }
  });
});

// ==========================================
// ROTA DA LOJA
// ==========================================

app.get('/loja', (req, res) => {
  res.json(gerarLojaDoDia());
});

// ==========================================
// ROTA DO PERFIL
// ==========================================

app.get(['/', '/api/perfil'], async (req, res) => {
  try {
    const {
      nome = 'Morador',
      avatar = AVATAR_PADRAO,
      cakes = '0',
      rank = '?',
      titulo = '',
      sobremim = 'Olá! Amo o própolis :3',
      staff = 'false',
      decos = '0',
      casado = 'false',
      bg = '',
      fundo = '',
      faixa = '',
      deco = ''
    } = req.query;

    const width = 800;
    const height = 600;

    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    const imgFundo = resolverImagem(bg || fundo);

    if (imgFundo) {
      try {
        const bgImg = await carregarImagem(imgFundo);
        ctx.drawImage(bgImg, 0, 145, width, 340);
      } catch {
        await desenharFundoVazio(ctx, width, height);
      }
    } else {
      await desenharFundoVazio(ctx, width, height);
    }

    ctx.save();

    ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 5;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    ctx.lineTo(width, 150);
    ctx.lineTo(340, 150);
    ctx.lineTo(295, 200);
    ctx.lineTo(0, 200);
    ctx.closePath();

    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();

    let avatarImg = null;

    try {
      avatarImg = await carregarImagem(avatar);
    } catch {
      try {
        avatarImg = await carregarImagem(AVATAR_PADRAO);
      } catch {}
    }

    ctx.save();

    ctx.beginPath();
    ctx.arc(65, 65, 45, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    if (avatarImg) {
      ctx.drawImage(avatarImg, 20, 20, 90, 90);
    } else {
      ctx.fillStyle = '#FFF59D';
      ctx.fillRect(20, 20, 90, 90);
    }

    ctx.restore();

    ctx.strokeStyle = '#FFE135';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(65, 65, 45, 0, Math.PI * 2);
    ctx.stroke();

    const imgDeco = resolverImagem(deco);

    if (imgDeco) {
      try {
        const decoImg = await carregarImagem(imgDeco);
        ctx.drawImage(decoImg, 8, 8, 114, 114);
      } catch {}
    }

    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 30px Sans';
    ctx.fillText(nome.slice(0, 24), 125, 48);

    const textoCakes = cakes + ' Cakes';

    ctx.font = 'bold 21px Sans';

    const larguraCakes = ctx.measureText(textoCakes).width;

    const gradCakes = ctx.createLinearGradient(
      125,
      58,
      125 + larguraCakes,
      82
    );

    gradCakes.addColorStop(0, '#D90429');
    gradCakes.addColorStop(0.5, '#EF233C');
    gradCakes.addColorStop(1, '#FF758F');

    ctx.save();

    ctx.shadowColor = 'rgba(239, 35, 60, 0.55)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = gradCakes;
    ctx.fillText(textoCakes, 125, 77);

    ctx.restore();

    const rankTexto = titulo
      ? 'Ranking: #' + rank + ' • ' + titulo
      : 'Ranking: #' + rank + ' (' + obterRankPorCakes(Number(cakes)) + ')';

    ctx.fillStyle = '#555555';
    ctx.font = 'bold 16px Sans';
    ctx.fillText(rankTexto, 125, 102);

    ctx.beginPath();
    ctx.moveTo(0, 122);
    ctx.lineTo(365, 122);

    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 18px Sans';
    ctx.fillText('Insígnias:', 18, 156);

    let badgeX = 142;

    try {
      const cakeBadge = await carregarImagem(EMOJI_CAKE);
      ctx.drawImage(cakeBadge, badgeX, 132, 32, 32);
      badgeX += 42;
    } catch {
      badgeX += 42;
    }

    if (['true', 'sim', '1', 'yes'].includes(String(staff).toLowerCase())) {
      try {
        const pawBadge = await carregarImagem(EMOJI_PAW);
        ctx.drawImage(pawBadge, badgeX, 132, 32, 32);
        badgeX += 42;
      } catch {
        badgeX += 42;
      }
    }

    if (Number(decos) >= 5) {
      try {
        const sunBadge = await carregarImagem(EMOJI_SUNGLASSES);
        ctx.drawImage(sunBadge, badgeX, 132, 32, 32);
        badgeX += 42;
      } catch {
        badgeX += 42;
      }
    }

    if (!['false', 'nao', 'não', '0', ''].includes(String(casado).toLowerCase())) {
      try {
        const ringBadge = await carregarImagem(EMOJI_RING);
        ctx.drawImage(ringBadge, badgeX, 132, 32, 32);
        badgeX += 42;
      } catch {}
    }

    ctx.beginPath();
    ctx.moveTo(0, 176);
    ctx.lineTo(316, 176);

    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 200);
    ctx.lineTo(295, 200);
    ctx.lineTo(340, 150);
    ctx.lineTo(width, 150);

    ctx.strokeStyle = '#FFE135';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.save();

    ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = -5;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 480, width, 120);

    ctx.restore();

    const imgFaixa = resolverImagem(faixa);

    if (imgFaixa) {
      try {
        const faixaImg = await carregarImagem(imgFaixa);
        ctx.drawImage(faixaImg, 0, 480, width, 120);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.fillRect(0, 480, width, 120);
      } catch {}
    }

    ctx.fillStyle = '#FFE135';
    ctx.fillRect(0, 480, width, 4);

    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 22px Sans';
    ctx.fillText('Sobre Mim', 20, 514);

    const palavras = sobremim.slice(0, 110).split(' ');

    let x = 20;
    let y = 547;

    for (const palavra of palavras) {
      const temPropolis =
        palavra.toLowerCase().includes('própolis') ||
        palavra.toLowerCase().includes('propolis');

      ctx.font = temPropolis ? 'bold 20px Sans' : '19px Sans';

      const largura = ctx.measureText(palavra + ' ').width;

      if (x + largura > width - 20) {
        x = 20;
        y = 577;
      }

      if (temPropolis) {
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#333333';
        ctx.strokeText(palavra, x, y);

        ctx.fillStyle = '#F7DC6F';
        ctx.fillText(palavra, x, y);
      } else {
        ctx.fillStyle = '#1E1E1E';
        ctx.fillText(palavra, x, y);
      }

      x += largura;
    }

    const buffer = await canvas.encode('png');

    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).send(buffer);

  } catch (err) {
    console.error('[PERFIL] Erro ao gerar card:', err);

    res.status(500).json({
      error: 'Erro ao gerar card',
      details: err.message
    });
  }
});

// ==========================================
// RANKING
// ==========================================

function obterRankPorCakes(cakes) {
  if (cakes >= 10000) return 'Realeza da House';
  if (cakes >= 5000) return 'Confeiteiro Mestre';
  if (cakes >= 1000) return 'Morador Veterano';
  if (cakes >= 250) return 'Morador Ativo';

  return 'Novato';
}

// ==========================================
// FUNDO VAZIO
// ==========================================

async function desenharFundoVazio(ctx, width, height) {
  const grad = ctx.createLinearGradient(0, 0, width, height);

  grad.addColorStop(0, '#FFF59D');
  grad.addColorStop(1, '#FBC02D');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  let smugImg = null;
  let plushImg = null;
  let sobImg = null;

  try {
    smugImg = await carregarImagem(EMOJI_SMUG);
  } catch {}

  try {
    plushImg = await carregarImagem(EMOJI_PLUSH);
  } catch {}

  try {
    sobImg = await carregarImagem(EMOJI_SOB);
  } catch {}

  if (smugImg || plushImg) {
    ctx.save();
    ctx.globalAlpha = 0.35;

    let contador = 0;

    for (let y = 175; y < 480; y += 75) {
      for (let x = 20; x < width; x += 75) {
        const posX =
          x + ((Math.floor(y / 75) % 2) * 35);

        if (posX > 220 && posX < 550 && y > 280 && y < 380) {
          continue;
        }

        const imgAtual =
          (contador % 2 === 0 ? plushImg : smugImg) ||
          plushImg ||
          smugImg;

        if (imgAtual) {
          ctx.save();

          ctx.translate(posX + 24, y + 24);
          ctx.rotate(contador % 2 === 0 ? -0.2 : 0.2);

          ctx.drawImage(imgAtual, -24, -24, 48, 48);

          ctx.restore();
        }

        contador++;
      }
    }

    ctx.restore();
  }

  ctx.save();

  ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;

  ctx.fillStyle = '#1E1E1E';
  ctx.font = 'bold 34px Sans';
  ctx.fillText('Vazio :(', 275, 350);

  if (sobImg) {
    ctx.drawImage(sobImg, 405, 314, 48, 48);
  }

  if (plushImg) {
    ctx.drawImage(plushImg, 460, 314, 48, 48);
  }

  ctx.restore();
}

// ==========================================
// SERVIDOR
// ==========================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('Rodando na porta ' + PORT);
});
