import { createCanvas, loadImage } from '@napi-rs/canvas';

export default async function handler(req, res) {
  try {
    const {
      nome = 'Morador',
      avatar = 'https://discordapp.com',
      cakes = '0',
      rank = '?',
      sobremim = 'Olá! Amo o própolis :3',
      fundo = 'https://imgur.com'
    } = req.query;

    const width = 800;
    const height = 600;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // 1. Desenha o fundo (Turma do Problems)
    const bgImg = await loadImage(fundo);
    ctx.drawImage(bgImg, 0, 0, width, height);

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
    const avatarImg = await loadImage(avatar);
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

    // 4. Nome, Cakes (alaranjado) e Ranking ao lado do Avatar
    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 30px Sans';
    ctx.fillText(nome.slice(0, 24), 125, 50);

    ctx.fillStyle = '#FF8C00';
    ctx.font = 'bold 20px Sans';
    ctx.fillText(`${cakes} Cakes`, 125, 78);

    ctx.fillStyle = '#555555';
    ctx.font = 'bold 16px Sans';
    ctx.fillText(`Ranking: #${rank}`, 125, 102);

    // 5. Linhas cinza claro (#DCDCDC) acompanhando a diagonal até o final
    ctx.beginPath();
    ctx.moveTo(0, 124);
    ctx.lineTo(295, 124);
    ctx.lineTo(340, 74);
    ctx.lineTo(width, 74);
    ctx.strokeStyle = '#DCDCDC';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Texto "Insígnias:" + Emoji mappy_cake em tamanho razoável (32x32)
    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 18px Sans';
    ctx.fillText('Insígnias:', 20, 158);

    try {
      const badgeImg = await loadImage('https://discordapp.com');
      ctx.drawImage(badgeImg, 110, 134, 32, 32);
    } catch (e) {
      ctx.fillText('Cake', 110, 158);
    }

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

    // 7. Texto do Sobre Mim com "própolis" em amarelo fraco (#F7DC6F)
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
  
