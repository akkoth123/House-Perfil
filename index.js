import express from 'express';
import { createCanvas, loadImage } from '@napi-rs/canvas';

const app = express();
const DISCORD_CDN = 'https://discordapp.com';
const AVATAR_PADRAO = DISCORD_CDN + '/embed/avatars/0.png';

const EMOJI_CAKE  = DISCORD_CDN + '/emojis/1579027740848562218.png';
const EMOJI_PAW   = DISCORD_CDN + '/emojis/1579028048446099589.png';
const EMOJI_SMUG  = DISCORD_CDN + '/emojis/1579742347627864084.png';
const EMOJI_SOB   = DISCORD_CDN + '/emojis/1579027742777942056.png';
const EMOJI_PLUSH = DISCORD_CDN + '/emojis/1579028037129740489.png';

const BASE_ATTACH = DISCORD_CDN + '/attachments/1579026900934983860/';

const CATALOGO = {
  fundos: [
    { id: 'bg_1', nome: 'Mercado Noturno Stardew', preco: 42000, url: BASE_ATTACH + '1582608228217528480/IMG_1b57ec61-3b55-4791-80e5-bc90d894dab0.jpg?ex=6b235e45&is=6b220cc5&hm=1e20634c06ccacea2155bef727bad0ec0db79177146e735651724b9506514c84&' },
    { id: 'bg_2', nome: 'Plano de Fundo #2', preco: 25000, url: BASE_ATTACH + '1582608227902824540/IMG_73192833-2dab-4f1c-bee2-77b483bc33f5.gif?ex=6b235e44&is=6b220cc4&hm=53b4c2a50dd95bd96b9f9ca7e77728b5e5868b2a2002bb3a64e731d22a18c0b4&' },
    { id: 'bg_3', nome: 'Plano de Fundo #3', preco: 25000, url: BASE_ATTACH + '1582608227110097078/IMG_d57982bf-0621-415d-8a82-b388b352d2e1.jpg?ex=6b235e44&is=6b220cc4&hm=48e5e962e6647c3588585335d87256894a99773ce69d0c5a7d417a42931c7e06&' },
    { id: 'bg_4', nome: 'Plano de Fundo #4', preco: 25000, url: BASE_ATTACH + '1582608226674016397/IMG_6a3acbb6-2a5b-4b5e-b6d8-cbad7ca7d23e.gif?ex=6b235e44&is=6b220cc4&hm=41eee6a621b1b6a2c503bee03c67b0200d4095d4435e0305cce1fed77d58c71a&' },
    { id: 'bg_5', nome: 'Plano de Fundo #5', preco: 10000, url: BASE_ATTACH + '1582608226053267589/IMG_8421412a-8af9-4a11-9c99-6088c29a6474.jpg?ex=6b235e44&is=6b220cc4&hm=458eb01f51ab2d52aae1bca4afa7e5e042a6484269d931b6350eb92be5cdd87d&' }
  ],
  faixas: [
    { id: 'faixa_1', nome: 'Faixa de Identificação #1', preco: 20000, url: BASE_ATTACH + '1582608229668757607/IMG_ebbbee1e-c56f-439d-9233-e5fe9e5c27bb.jpg?ex=6b235e45&is=6b220cc5&hm=bbb67ad235aa0f1ed620053b6809bd63bfd3ebe661b027b43c73cf3ba953d22d&' },
    { id: 'faixa_2', nome: 'Faixa de Identificação #2', preco: 10000, url: BASE_ATTACH + '1582608229186150440/IMG_1a3ef4e3-6299-4f8d-9411-3fc44e94435b.jpg?ex=6b235e45&is=6b220cc5&hm=2b153d87d10be5dc62ac0734fa0f175db8f1fa969c371aa05c1d9d27c4ee8ac1&' },
    { id: 'faixa_3', nome: 'Faixa de Identificação #3', preco: 5000, url: BASE_ATTACH + '1582608228666183701/IMG_c1962784-7854-4652-86c5-3922666c0911.jpg?ex=6b235e45&is=6b220cc5&hm=d2840a914176787013e695fa065bbc29b67399c9a93aa18bc786dd9e1e310de1&' }
  ],
  decoracoes: [
    { id: 'deco_07', nome: 'Decoração #07', preco: 45000, url: BASE_ATTACH + '1582603092254265405/07.png?ex=6b23597c&is=6b2207fc&hm=49b4e7b8197c3db28f141be8b6a21f0b51c1a5bd3eda8c97f5b4c1d0a761005c&' },
    { id: 'deco_20', nome: 'Decoração #20', preco: 45000, url: BASE_ATTACH + '1582603092556259400/20.png?ex=6b23597c&is=6b2207fc&hm=19a7f4e1b1710ee82fddb22ec06eb33f7f0ca2370dfea3018a94aa279f1739ad&' },
    { id: 'deco_21', nome: 'Decoração #21', preco: 45000, url: BASE_ATTACH + '1582603092887736350/21.png?ex=6b23597c&is=6b2207fc&hm=9048d0e2cf5a94fa0f0967439d4fc8226b7ce66923bbcdb7a15798be6944441b&' },
    { id: 'deco_22', nome: 'Decoração #22', preco: 45000, url: BASE_ATTACH + '1582603093210832906/22.png?ex=6b23597c&is=6b2207fc&hm=fc050c8fdde86e9e2e07a8c7cdca80fdf6993d91ebddea090edf2090f8ff668d&' },
    { id: 'deco_23', nome: 'Decoração #23', preco: 45000, url: BASE_ATTACH + '1582603093554626601/23.png?ex=6b23597c&is=6b2207fc&hm=bd5eb299bafdd61fa42326890914d79b5ea7aaae32b4df0fcac274e74ef51ead&' },
    { id: 'deco_30', nome: 'Decoração #30', preco: 45000, url: BASE_ATTACH + '1582603093881659464/30.png?ex=6b23597c&is=6b2207fc&hm=0d000e8e872daa53974c697e91d470092f72fd93054f3962f3080cf33baa1e5e&' },
    { id: 'deco_31', nome: 'Decoração #31', preco: 38000, url: BASE_ATTACH + '1582603094200557628/31.png?ex=6b23597d&is=6b2207fd&hm=4189321b4cd00a4eacf7a5c8ee57293d7526b7589d341fb512c829cacead8ae5&' },
    { id: 'deco_32', nome: 'Decoração #32', preco: 38000, url: BASE_ATTACH + '1582603094527709334/32.png?ex=6b23597d&is=6b2207fd&hm=b8a69f165881a8280d3c854321f6fe2171bc8a2ed7f016249e095d4bbd4d18ee&' },
    { id: 'deco_33', nome: 'Decoração #33', preco: 38000, url: BASE_ATTACH + '1582603094863384666/33.png?ex=6b23597d&is=6b2207fd&hm=8efee6ff8b74c11fc6e9f5786dd62f23bedc97f8d49b5bcf13d49b6be5dd3eed&' },
    { id: 'deco_34', nome: 'Decoração #34', preco: 38000, url: BASE_ATTACH + '1582603095165112382/34.png?ex=6b23597d&is=6b2207fd&hm=8041664bebc4b9cb5e66aa9b8c1212c0cbf8011dd72f5395f382d7a4bd9ad433&' },
    { id: 'deco_35', nome: 'Decoração #35', preco: 38000, url: BASE_ATTACH + '1582607113111347321/35.png?ex=6b235d3b&is=6b220bbb&hm=bb11271cd51f77f0ccf367afe8f16874efce93e3d910f9349442997801837f6c&' },
    { id: 'deco_41', nome: 'Decoração #41', preco: 26000, url: BASE_ATTACH + '1582607113392492754/41.png?ex=6b235d3b&is=6b220bbb&hm=006562684c7fb301529ead14d7fa10e0433934e57ce7d11bc46ea45bcfc19c67&' },
    { id: 'deco_42', nome: 'Decoração #42', preco: 26000, url: BASE_ATTACH + '1582607113685827594/42.png?ex=6b235d3b&is=6b220bbb&hm=561bb870bb1aba083280456fc0c9abdd62a52f5fe4a1c285a7b1d58ae7a8efd1&' },
    { id: 'deco_50', nome: 'Decoração #50', preco: 26000, url: BASE_ATTACH + '1582607113941684325/50.png?ex=6b235d3b&is=6b220bbb&hm=dad901b5d7400a56d26fdc1197c51ecdb43407cee4aace02c0ca4a7a3052f734&' },
    { id: 'deco_51', nome: 'Decoração #51', preco: 12000, url: BASE_ATTACH + '1582607114243809380/51.png?ex=6b235d3b&is=6b220bbb&hm=f99389e10de43f51a3685facd5369d7b951df48f0100e039add2446730523d6b&' },
    { id: 'deco_52', nome: 'Decoração #52', preco: 12000, url: BASE_ATTACH + '1582607114516570202/52.png?ex=6b235d3b&is=6b220bbb&hm=cd9af54062fc7dc649f1f20b6ce7cae99e5013a33878954e3e37736488b06fd4&' },
    { id: 'deco_53', nome: 'Decoração #53', preco: 12000, url: BASE_ATTACH + '1582607114948579420/53.png?ex=6b235d3b&is=6b220bbb&hm=9aaacaa4f511d79d59cc0c9a4bc66eea18531fad2afeea7396a5586b419aa2f0&' }
  ],
  utilitarios: [
    { id: 'util_vara', nome: 'Vara de Pesca', preco: 20000, desc: 'Útil para usar o comando de pescar.' },
    { id: 'util_bombom', nome: 'Caixa de Bombom', preco: 5000, desc: 'Unidade — aumenta 3 de afinidade com seu parceiro.' },
    { id: 'util_alianca', nome: 'Aliança', preco: 58000, desc: 'Usada para você se casar com alguém.' }
  ]
};
function gerarLojaDoDia() {
  const dataBrasilia = new Date().toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  let seed = 0;
  for (let i = 0; i < dataBrasilia.length; i++) {
    seed = ((seed << 5) - seed) + dataBrasilia.charCodeAt(i);
    seed |= 0;
  }
  const rand = (max, offset) => Math.abs((seed * (offset + 1) * 9301 + 49297) % 233280) % max;

  const f1Idx = rand(CATALOGO.fundos.length, 1);
  let f2Idx = rand(CATALOGO.fundos.length, 2);
  if (f2Idx === f1Idx) f2Idx = (f1Idx + 1) % CATALOGO.fundos.length;

  const fx1Idx = rand(CATALOGO.faixas.length, 3);
  let fx2Idx = rand(CATALOGO.faixas.length, 4);
  if (fx2Idx === fx1Idx) fx2Idx = (fx1Idx + 1) % CATALOGO.faixas.length;

  const decIdx = rand(CATALOGO.decoracoes.length, 5);

  const todosItens = [
    ...CATALOGO.fundos.map(i => ({ ...i, tipo: 'bg' })),
    ...CATALOGO.faixas.map(i => ({ ...i, tipo: 'faixa' })),
    ...CATALOGO.decoracoes.map(i => ({ ...i, tipo: 'deco' })),
    ...CATALOGO.utilitarios.map(i => ({ ...i, tipo: 'util' }))
  ];

  const d1Idx = rand(todosItens.length, 6);
  let d2Idx = rand(todosItens.length, 7);
  if (d2Idx === d1Idx) d2Idx = (d1Idx + 1) % todosItens.length;

  const pcts = Array.of(10, 15, 20, 30);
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

app.get('/loja', (req, res) => {
  res.json(gerarLojaDoDia());
});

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
      bg = '',
      fundo = '',
      faixa = '',
      deco = ''
    } = req.query;

    const width = 800;
    const height = 600;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    const urlFundo = bg || fundo;

    if (urlFundo && urlFundo.startsWith('http')) {
      try {
        const bgImg = await loadImage(urlFundo);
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
      avatarImg = await loadImage(avatar);
    } catch {
      try { avatarImg = await loadImage(AVATAR_PADRAO); } catch {}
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

    if (deco && deco.startsWith('http')) {
      try {
        const decoImg = await loadImage(deco);
        ctx.drawImage(decoImg, 8, 8, 114, 114);
      } catch {}
    }

    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 30px Sans';
    ctx.fillText(nome.slice(0, 24), 125, 48);

    const textoCakes = cakes + ' Cakes';
    ctx.font = 'bold 21px Sans';
    const larguraCakes = ctx.measureText(textoCakes).width;

    const gradCakes = ctx.createLinearGradient(125, 58, 125 + larguraCakes, 82);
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
      const cakeBadge = await loadImage(EMOJI_CAKE);
      ctx.drawImage(cakeBadge, badgeX, 132, 32, 32);
      badgeX += 42;
    } catch { badgeX += 42; }

    if (['true', 'sim', '1', 'yes'].includes(String(staff).toLowerCase())) {
      try {
        const pawBadge = await loadImage(EMOJI_PAW);
        ctx.drawImage(pawBadge, badgeX, 132, 32, 32);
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

    if (faixa && faixa.startsWith('http')) {
      try {
        const faixaImg = await loadImage(faixa);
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
    let x = 20, y = 547;
    for (const palavra of palavras) {
      const temPropolis = palavra.toLowerCase().includes('própolis') || palavra.toLowerCase().includes('propolis');
      ctx.font = temPropolis ? 'bold 20px Sans' : '19px Sans';
      const largura = ctx.measureText(palavra + ' ').width;
      if (x + largura > width - 20) { x = 20; y = 577; }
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
    res.status(200).send(buffer);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao gerar card', details: err.message });
  }
});

function obterRankPorCakes(cakes) {
  if (cakes >= 10000) return 'Realeza da House';
  if (cakes >= 5000) return 'Confeiteiro Mestre';
  if (cakes >= 1000) return 'Morador Veterano';
  if (cakes >= 250) return 'Morador Ativo';
  return 'Novato';
}

async function desenharFundoVazio(ctx, width, height) {
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#FFF59D');
  grad.addColorStop(1, '#FBC02D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  let smugImg = null, plushImg = null, sobImg = null;
  try { smugImg = await loadImage(EMOJI_SMUG); } catch {}
  try { plushImg = await loadImage(EMOJI_PLUSH); } catch {}
  try { sobImg = await loadImage(EMOJI_SOB); } catch {}

  if (smugImg || plushImg) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    let contador = 0;
    for (let y = 175; y < 480; y += 75) {
      for (let x = 20; x < width; x += 75) {
        const posX = x + ((Math.floor(y / 75) % 2) * 35);
        if (posX > 220 && posX < 550 && y > 280 && y < 380) continue;
        const imgAtual = (contador % 2 === 0 ? smugImg : plushImg) || smugImg || plushImg;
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
  if (sobImg) ctx.drawImage(sobImg, 405, 314, 48, 48);
  if (plushImg) ctx.drawImage(plushImg, 460, 314, 48, 48);
  ctx.restore();
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Rodando na porta ' + PORT));
