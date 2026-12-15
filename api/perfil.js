import { createCanvas, loadImage } from '@napi-rs/canvas';

export default async function handler(req, res) {
  try {
    const {
      nome = 'Morador',
      avatar = 'https://discordapp.com',
      cakes = '0',
      sobremim = 'Olá! Amo o própolis :3',
      insignias = 'Morador, Confeiteiro',
      fundo = 'https://i.imgur.com/N3A8Mkv.jpeg'
    } = req.query;

    const width = 800;
    const height = 600;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // 1. Desenha o fundo (Turma do Problems)
    const bgImg = await loadImage(fundo);
    ctx.drawImage(bgImg, 0, 0, width, height);

    // 2. Placa branca superior com o degrau diagonal estilo Loritta
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width, 0);
    ctx.lineTo(width, 130);
    ctx.lineTo(310, 130);
    ctx.lineTo(265, 175);
    ctx.lineTo(0, 175);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Linha em Amarelo Banana acompanhando o contorno diagonal da Loritta
    ctx.beginPath();
    ctx.moveTo(0, 175);
    ctx.lineTo(265, 175);
    ctx.lineTo(310, 130);
    ctx.lineTo(width, 130);
    ctx.strokeStyle = '#FFE135';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();

    // 3. Avatar no canto superior esquerdo (encaixado no degrau)
    const avatarImg = await loadImage(avatar);
    ctx.save();
    ctx.beginPath();
    ctx.arc(85, 88, 66, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatarImg, 19, 22, 132, 132);
    ctx.restore();

    // Borda Amarelo Banana no avatar
    ctx.strokeStyle = '#FFE135';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(85, 88, 66, 0, Math.PI * 2);
    ctx.stroke();

    // 4. Nome, Cakes e Insígnias na placa superior
    ctx.fillStyle = '#1E1E1E';
    ctx.font = 'bold 34px Sans';
    ctx.fillText(nome.slice(0, 24), 170, 56);

    // Cakes em Amarelo Banana com contorno escuro para leitura
    ctx.font = 'bold 21px Sans';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#2B2B2B';
    ctx.strokeText(`★ ${cakes} Cakes`, 170, 90);
    ctx.fillStyle = '#FFE135';
    ctx.fillText(`★ ${cakes} Cakes`, 170, 90);

    // Insígnias posicionadas na parte mais baixa do degrau
    ctx.fillStyle = '#4A4A4A';
    ctx.font = 'bold 17px Sans';
    ctx.fillText(`Insígnias: ${insignias}`, 165, 152);

    // 5. Faixa branca inferior ("Sobre Mim")
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 480, width, 120);

    // Linha divisória superior em Amarelo Banana
    ctx.fillStyle = '#FFE135';
    ctx.fillRect(0, 480, width, 4);

    // Título "Sobre Mim" em Amarelo Banana com contorno
    ctx.font = 'bold 22px Sans';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#2B2B2B';
    ctx.strokeText('Sobre Mim', 20, 514);
    ctx.fillStyle = '#FFE135';
    ctx.fillText('Sobre Mim', 20, 514);

    // 6. Texto do Sobre Mim com destaque amarelo na palavra "própolis"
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
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#2B2B2B';
        ctx.strokeText(palavra, x, y);
        ctx.fillStyle = '#FFE135';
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
