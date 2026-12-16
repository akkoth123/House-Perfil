import { createCanvas, loadImage } from '@napi-rs/canvas';

const DISCORD_CDN = 'https://cdn.' + 'discordapp.com';
const AVATAR_PADRAO = `${DISCORD_CDN}/embed/avatars/0.png`;

// Emojis da House
const EMOJI_CAKE  = `${DISCORD_CDN}/emojis/1579027740848562218.png`;
const EMOJI_PAW   = `${DISCORD_CDN}/emojis/1579028048446099589.png`; // Staff
const EMOJI_SMUG  = `${DISCORD_CDN}/emojis/1579742347627864084.png`;
const EMOJI_SOB   = `${DISCORD_CDN}/emojis/1579027742777942056.png`;
const EMOJI_PLUSH = `${DISCORD_CDN}/emojis/1579028037129740489.png`;

export default async function handler(req, res) {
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
      fundo = ''
    } = req.query;

    const width = 800;
    const height = 600;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    const urlFundo = bg || fundo;

    // 1. Plano de Fundo (&bg= customizado ou padrão "Vazio :(")
    if (urlFundo && urlFundo.startsWith('http')) {
      try {
        const bgImg = await loadImage(urlFundo);
        ctx.drawImage(bgImg, 0, 0, width, height);
      } catch {
        await desenharFundoVazio(ctx, width, height);
      }
    } else {
      await desenharFundoVazio(ctx, width, height);
    }

    // 2. Placa branca superior com sombra suave estilo Loritta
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

    // 3. Avatar no canto superior esquerdo
    let avatarImg;
    try {
      avatarImg = await loadImage(avatar);
    } catch {
      avatarImg = await loadImage(AVATAR_PADRAO);
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(65, 65, 45, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatarImg, 20, 20, 90, 90);
    ctx.restore();

    // Borda Amarelo Banana no avatar
    ctx.strokeStyle = '#FFE135';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(65, 65, 45, 0, Math.PI * 2);
    ctx.stroke();

    // 4. Nome limpo (sem selo VIP), Cakes com Gradiente Avermelhado + Brilho e Ranks
    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 30px Sans';
    ctx.fillText(nome.slice(0, 24), 125, 48);

    // Cakes com gradiente avermelhado/coral e brilho suave
    const textoCakes = `${cakes} Cakes`;
    ctx.font = 'bold 21px Sans';
    const larguraCakes = ctx.measureText(textoCakes).width;

    const gradCakes = ctx.createLinearGradient(125, 58, 125 + larguraCakes, 82);
    gradCakes.addColorStop(0, '#D90429'); // Vermelho intenso
    gradCakes.addColorStop(0.5, '#EF233C'); // Vermelho vibrante
    gradCakes.addColorStop(1, '#FF758F'); // Coral avermelhado claro

    ctx.save();
    ctx.shadowColor = 'rgba(239, 35, 60, 0.55)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = gradCakes;
    ctx.fillText(textoCakes, 125, 77);
    ctx.restore();

    // Exibição do Ranking + Rank/Título da House
    const rankTexto = titulo ? `Ranking: #${rank} • ${titulo}` : `Ranking: #${rank} (${obterRankPorCakes(Number(cakes))})`;
    ctx.fillStyle = '#555555';
    ctx.font = 'bold 16px Sans';
    ctx.fillText(rankTexto, 125, 102);

    // 5. Linha cinza claro SUPERIOR (encosta apenas no contorno da placa branca)
    ctx.beginPath();
    ctx.moveTo(0, 122);
    ctx.lineTo(365, 122);
    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Texto "Insígnias:" com bastante espaço até os ícones
    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 18px Sans';
    ctx.fillText('Insígnias:', 18, 156);

    let badgeX = 142; // Bem afastado do texto "Insígnias:"

    // Insígnia padrão (mappy_cake)
    try {
      const cakeBadge = await loadImage(EMOJI_CAKE);
      ctx.drawImage(cakeBadge, badgeX, 132, 32, 32);
      badgeX += 42;
    } catch {
      ctx.fillText('🧁', badgeX, 156);
      badgeX += 42;
    }

    // Insígnia exclusiva de Staff (mappy_paw)
    const isStaff = ['true', 'sim', '1', 'yes'].includes(String(staff).toLowerCase());
    if (isStaff) {
      try {
        const pawBadge = await loadImage(EMOJI_PAW);
        ctx.drawImage(pawBadge, badgeX, 132, 32, 32);
        badgeX += 42;
      } catch {
        ctx.fillText('🐾', badgeX, 156);
        badgeX += 42;
      }
    }

    // Linha cinza claro INFERIOR (encosta apenas no contorno da placa branca)
    ctx.beginPath();
    ctx.moveTo(0, 176);
    ctx.lineTo(316, 176);
    ctx.strokeStyle = '#E0E0E0';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Borda externa em Amarelo Banana
    ctx.beginPath();
    ctx.moveTo(0, 200);
    ctx.lineTo(295, 200);
    ctx.lineTo(340, 150);
    ctx.lineTo(width, 150);
    ctx.strokeStyle = '#FFE135';
    ctx.lineWidth = 4;
    ctx.stroke();

    // 6. Faixa branca inferior ("Sobre Mim") com sombra suave
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = -5;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 480, width, 120);
    ctx.restore();

    ctx.fillStyle = '#FFE135';
    ctx.fillRect(0, 480, width, 4);

    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 22px Sans';
    ctx.fillText('Sobre Mim', 20, 514);

    // 7. Texto do Sobre Mim com destaque em "própolis"
    const palavras = sobremim.slice(0, 110).split(' ');
    let x = 20;
    let y = 547;

    for (const palavra of palavras) {
      const temPropolis = palavra.toLowerCase().includes('própolis') || palavra.toLowerCase().includes('propolis');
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
    res.status(200).send(buffer);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao gerar card', details: err.message });
  }
}

// Calcula um Rank automático baseado na quantidade de Cakes (caso &titulo= não seja enviado)
function obterRankPorCakes(cakes) {
  if (cakes >= 10000) return 'Realeza da House';
  if (cakes >= 5000) return 'Confeiteiro Mestre';
  if (cakes >= 1000) return 'Morador Veterano';
  if (cakes >= 250) return 'Morador Ativo';
  return 'Novato';
}

async function desenharFundoVazio(ctx, width, height) {
  // Base em degradê amarelo banana
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#FFF59D');
  grad.addColorStop(1, '#FBC02D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  let smugImg = null;
  let plushImg = null;
  let sobImg = null;

  try { smugImg = await loadImage(EMOJI_SMUG); } catch {}
  try { plushImg = await loadImage(EMOJI_PLUSH); } catch {}
  try { sobImg = await loadImage(EMOJI_SOB); } catch {}

  // Lota o fundo intercalando mappy_smug e mappy_plush
  if (smugImg || plushImg) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    const espacoX = 75;
    const espacoY = 75;
    let contador = 0;

    for (let y = 175; y < 480; y += espacoY) {
      for (let x = 20; x < width; x += espacoX) {
        const offsetX = (Math.floor(y / espacoY) % 2) * 35;
        const posX = x + offsetX;

        // Deixa espaço livre no centro para o "Vazio :(" + mappy_sob + mappy_plush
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

  // Centro sem fundo branco: "Vazio :(" + mappy_sob + mappy_plush próximos e flutuando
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
      
