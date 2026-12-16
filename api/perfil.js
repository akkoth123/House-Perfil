import { createCanvas, loadImage } from '@napi-rs/canvas';

const DISCORD_CDN = 'https://cdn.' + 'discordapp.com';
const AVATAR_PADRAO = `${DISCORD_CDN}/embed/avatars/0.png`;
const EMOJI_CAKE = `${DISCORD_CDN}/emojis/1579027740848562218.png`;
const EMOJI_SMUG = `${DISCORD_CDN}/emojis/1579742347627864084.png`;
const EMOJI_SOB = `${DISCORD_CDN}/emojis/1579027742777942056.png`;

export default async function handler(req, res) {
  try {
    const {
      nome = 'Morador',
      avatar = AVATAR_PADRAO,
      cakes = '0',
      rank = '?',
      sobremim = 'Olá! Amo o própolis :3',
      fundo = ''
    } = req.query;

    const width = 800;
    const height = 600;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // 1. Fundo: usa imagem personalizada se enviada na URL, senão desenha o fundo "Vazio :("
    if (fundo && fundo.startsWith('http')) {
      try {
        const bgImg = await loadImage(fundo);
        ctx.drawImage(bgImg, 0, 0, width, height);
      } catch {
        await desenharFundoVazio(ctx, width, height);
      }
    } else {
      await desenharFundoVazio(ctx, width, height);
    }

    // 2. Placa branca superior com degrau diagonal estilo Loritta
    ctx.save();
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

    // 4. Nome, Cakes e Ranking ao lado do Avatar
    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 30px Sans';
    ctx.fillText(nome.slice(0, 24), 125, 50);

    ctx.fillStyle = '#FF8C00';
    ctx.font = 'bold 20px Sans';
    ctx.fillText(`${cakes} Cakes`, 125, 78);

    ctx.fillStyle = '#555555';
    ctx.font = 'bold 16px Sans';
    ctx.fillText(`Ranking: #${rank}`, 125, 102);

    // 5. Linha cinza claro SUPERIOR separando o Ranking das Insígnias
    ctx.beginPath();
    ctx.moveTo(0, 122);
    ctx.lineTo(295, 122);
    ctx.lineTo(340, 72);
    ctx.lineTo(width, 72);
    ctx.strokeStyle = '#DCDCDC';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Texto "Insígnias:" bem recuado para a esquerda + Emoji mappy_cake
    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 18px Sans';
    ctx.fillText('Insígnias:', 18, 156);

    try {
      const badgeImg = await loadImage(EMOJI_CAKE);
      ctx.drawImage(badgeImg, 108, 133, 30, 30);
    } catch {
      ctx.fillText('🧁', 108, 156);
    }

    // Linha cinza claro INFERIOR fechando a caixa de Insígnias
    ctx.beginPath();
    ctx.moveTo(0, 176);
    ctx.lineTo(295, 176);
    ctx.lineTo(340, 126);
    ctx.lineTo(width, 126);
    ctx.strokeStyle = '#DCDCDC';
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
    ctx.restore();

    // 6. Faixa branca inferior ("Sobre Mim")
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 480, width, 120);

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

async function desenharFundoVazio(ctx, width, height) {
  // Base em degradê amarelo banana
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#FFF59D');
  grad.addColorStop(1, '#FBC02D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Carrega os emojis diretamente pelo ID do Discord
  let smugImg = null;
  let sobImg = null;
  try {
    smugImg = await loadImage(EMOJI_SMUG);
  } catch {}
  try {
    sobImg = await loadImage(EMOJI_SOB);
  } catch {}

  // Lota o fundo com mappy_smug em padrão inclinado
  if (smugImg) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    const espacoX = 75;
    const espacoY = 75;
    for (let y = 180; y < 480; y += espacoY) {
      for (let x = 20; x < width; x += espacoX) {
        const offsetX = (Math.floor(y / espacoY) % 2) * 35;
        if (x + offsetX > 230 && x + offsetX < 540 && y > 280 && y < 380) continue;

        ctx.save();
        ctx.translate(x + offsetX + 24, y + 24);
        ctx.rotate(-0.2);
        ctx.drawImage(smugImg, -24, -24, 48, 48);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // Caixa suave no meio para destacar o "Vazio :(" + mappy_sob
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  ctx.roundRect(245, 305, 310, 65, 20);
  ctx.fill();
  ctx.strokeStyle = '#FFE135';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Texto "Vazio :("
  ctx.fillStyle = '#1E1E1E';
  ctx.font = 'bold 32px Sans';
  ctx.fillText('Vazio :(', 280, 349);

  // Emoji mappy_sob ao lado do texto
  if (sobImg) {
    ctx.drawImage(sobImg, 465, 313, 48, 48);
  }
  ctx.restore();
      }
  
