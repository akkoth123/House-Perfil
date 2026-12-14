import { createCanvas, loadImage } from '@napi-rs/canvas';

export default async function handler(req, res) {
  try {
    const {
      nome = 'Morador',
      avatar = 'https://discordapp.com',
      cakes = '0',
      sobremim = 'Olá! Amo o Própolis :3',
      insignias = '🏠,🍰',
      fundo = 'https://cdn.discordapp.com/attachments/1565567157180301352/1581901722568228864/4_out_23.png?ex=6b20cc48&is=6b1f7ac8&hm=9f42a1b3150f368c373eeecc1acc11e811bf6621f77a6cacbcc6efdcdc09cefe&',
      placa = 'https://cdn.discordapp.com/attachments/1565567157180301352/1581901708538413156/0ff906864c8cc802de170af3e9facf20.png?ex=6b20cc45&is=6b1f7ac5&hm=5d8cc91830ce112f74e09db255cab04ad6264b30ea4281a2ac859395b2ec82b6&'
    } = req.query;

    const width = 800;
    const height = 600;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // 1. Desenha o fundo (Turma do Problems)
    const bgImg = await loadImage(fundo);
    ctx.drawImage(bgImg, 0, 0, width, height);

    // 2. Placa de identificação superior (Logo Problems Raiz + camada escura para leitura)
    const placaImg = await loadImage(placa);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, 155);
    ctx.clip();
    ctx.drawImage(placaImg, 0, -120, width, 450);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(0, 0, width, 155);
    ctx.restore();

    // 3. Avatar no canto superior esquerdo
    const avatarImg = await loadImage(avatar);
    ctx.save();
    ctx.beginPath();
    ctx.arc(82, 77, 62, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatarImg, 20, 15, 124, 124);
    ctx.restore();

    // Borda rosa coquette no avatar
    ctx.strokeStyle = '#FFB6C1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(82, 77, 62, 0, Math.PI * 2);
    ctx.stroke();

    // 4. Nome, Cakes e Insígnias na placa de identificação
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 34px Sans';
    ctx.fillText(nome.slice(0, 24), 165, 58);

    ctx.fillStyle = '#FFB6C1';
    ctx.font = 'bold 20px Sans';
    ctx.fillText(`🍰 ${cakes} Cakes`, 165, 92);

    ctx.fillStyle = '#E0E0E0';
    ctx.font = '18px Sans';
    ctx.fillText(`Insígnias: ${insignias}`, 165, 126);

    // 5. Barra inferior "Sobre Mim" (também usando a placa Problems Raiz)
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 480, width, 120);
    ctx.clip();
    ctx.drawImage(placaImg, 0, 350, width, 450);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.fillRect(0, 480, width, 120);
    ctx.restore();

    ctx.fillStyle = '#FFB6C1';
    ctx.font = 'bold 22px Sans';
    ctx.fillText('Sobre Mim', 20, 512);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '19px Sans';
    const textoBio = sobremim.slice(0, 110);
    ctx.fillText(textoBio.slice(0, 58), 20, 545);
    if (textoBio.length > 58) {
      ctx.fillText(textoBio.slice(58), 20, 575);
    }

    const buffer = await canvas.encode('png');
    res.setHeader('Content-Type', 'image/png');
    res.status(200).send(buffer);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao gerar card', details: err.message });
  }
}
  
