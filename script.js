// Canvas Setup
const canvas = document.getElementById('monalisaCanvas');
const ctx = canvas.getContext('2d');

// Cores originais da Mona Lisa
const colors = {
    background: '#F5E6D3',
    skin: '#D4A574',
    skinDark: '#C89968',
    skinDarker: '#B8885C',
    hair: '#3D2817',
    hairDark: '#2C1810',
    eyes: '#4A3728',
    iris: '#5D4E37',
    pupil: '#1A1410',
    lips: '#A67C52',
    lipsDark: '#8B6339',
    dress: '#2C3E50',
    background_painting: '#8B7355',
    landscape: '#6B8E7A'
};

// Posição do mouse
let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

// Event listener para acompanhar o mouse
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Função para desenhar a Mona Lisa
function drawMonaLisa() {
    // Limpar canvas
    ctx.fillStyle = colors.background_painting;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Desenhar cenário de fundo (paisagem)
    drawBackground();
    
    // Desenhar corpo/vestido
    drawDress();
    
    // Desenhar pescoço
    drawNeck();
    
    // Desenhar rosto
    drawFace();
    
    // Desenhar cabelo
    drawHair();
    
    // Desenhar orelhas
    drawEars();
    
    // Desenhar olhos com rastreamento do mouse
    drawEyes();
    
    // Desenhar sobrancelhas
    drawEyebrows();
    
    // Desenhar nariz
    drawNose();
    
    // Desenhar boca (sorriso)
    drawMouth();
    
    // Desenhar mãos
    drawHands();
}

// Desenhar cenário de fundo
function drawBackground() {
    // Céu
    const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.5);
    skyGradient.addColorStop(0, '#87CEEB');
    skyGradient.addColorStop(1, '#E0F6FF');
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.5);
    
    // Paisagem
    ctx.fillStyle = colors.landscape;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.5);
    ctx.quadraticCurveTo(canvas.width * 0.25, canvas.height * 0.35, canvas.width * 0.5, canvas.height * 0.45);
    ctx.quadraticCurveTo(canvas.width * 0.75, canvas.height * 0.55, canvas.width, canvas.height * 0.5);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.fill();
    
    // Ponte (elemento típico da pintura)
    ctx.fillStyle = '#8B7355';
    ctx.fillRect(canvas.width * 0.65, canvas.height * 0.48, canvas.width * 0.25, 20);
}

// Desenhar vestido
function drawDress() {
    ctx.fillStyle = colors.dress;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height * 0.65, 120, 180, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Detalhe do vestido
    ctx.strokeStyle = '#1A1410';
    ctx.lineWidth = 2;
    ctx.stroke();
}

// Desenhar pescoço
function drawNeck() {
    ctx.fillStyle = colors.skin;
    ctx.fillRect(canvas.width / 2 - 30, canvas.height * 0.4, 60, 70);
    
    // Sombreado do pescoço
    ctx.fillStyle = colors.skinDark;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 30, canvas.height * 0.4);
    ctx.quadraticCurveTo(canvas.width / 2 - 35, canvas.height * 0.55, canvas.width / 2 - 30, canvas.height * 0.51);
    ctx.lineTo(canvas.width / 2 + 30, canvas.height * 0.51);
    ctx.quadraticCurveTo(canvas.width / 2 + 35, canvas.height * 0.55, canvas.width / 2 + 30, canvas.height * 0.4);
    ctx.fill();
}

// Desenhar rosto
function drawFace() {
    // Rosto principal
    ctx.fillStyle = colors.skin;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height * 0.3, 100, 130, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Sombreamento do lado esquerdo
    ctx.fillStyle = colors.skinDark;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 75, canvas.height * 0.3, 40, 100, 0.3, 0, Math.PI * 2);
    ctx.fill();
    
    // Sombreamento do lado direito (mais leve)
    ctx.fillStyle = colors.skinDarker;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 85, canvas.height * 0.25, 20, 80, 0.2, 0, Math.PI * 2);
    ctx.fill();
}

// Desenhar cabelo
function drawHair() {
    // Cabelo principal
    ctx.fillStyle = colors.hairDark;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height * 0.22, 105, 80, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Franja
    ctx.fillStyle = colors.hair;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 100, canvas.height * 0.2);
    ctx.quadraticCurveTo(canvas.width / 2 - 50, canvas.height * 0.1, canvas.width / 2, canvas.height * 0.12);
    ctx.quadraticCurveTo(canvas.width / 2 + 50, canvas.height * 0.1, canvas.width / 2 + 100, canvas.height * 0.2);
    ctx.quadraticCurveTo(canvas.width / 2 + 80, canvas.height * 0.22, canvas.width / 2, canvas.height * 0.25);
    ctx.quadraticCurveTo(canvas.width / 2 - 80, canvas.height * 0.22, canvas.width / 2 - 100, canvas.height * 0.2);
    ctx.fill();
    
    // Cabelo na lateral direita
    ctx.fillStyle = colors.hairDark;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 + 95, canvas.height * 0.25);
    ctx.quadraticCurveTo(canvas.width / 2 + 120, canvas.height * 0.35, canvas.width / 2 + 110, canvas.height * 0.5);
    ctx.quadraticCurveTo(canvas.width / 2 + 105, canvas.height * 0.35, canvas.width / 2 + 95, canvas.height * 0.25);
    ctx.fill();
}

// Desenhar orelhas
function drawEars() {
    // Orelha esquerda
    ctx.fillStyle = colors.skin;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 105, canvas.height * 0.3, 20, 35, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Orelha direita
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 + 105, canvas.height * 0.3, 20, 35, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Detalhes da orelha
    ctx.fillStyle = colors.skinDark;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 105, canvas.height * 0.3, 10, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 + 105, canvas.height * 0.3, 10, 20, 0, 0, Math.PI * 2);
    ctx.fill();
}

// Desenhar olhos com rastreamento do mouse
function drawEyes() {
    // Olho esquerdo
    drawEye(canvas.width / 2 - 35, canvas.height * 0.28, 'left');
    
    // Olho direito
    drawEye(canvas.width / 2 + 35, canvas.height * 0.28, 'right');
}

// Função para desenhar um único olho com rastreamento
function drawEye(eyeX, eyeY, side) {
    // Branco do olho
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(eyeX, eyeY, 18, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Contorno do olho
    ctx.strokeStyle = colors.eyes;
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Calcular o ângulo para rastrear o mouse
    const canvasRect = canvas.getBoundingClientRect();
    const eyeCanvasX = eyeX;
    const eyeCanvasY = eyeY;
    
    // Converter coordenadas do mouse para coordenadas do canvas
    const mouseCanvasX = (mouseX - canvasRect.left) * (canvas.width / canvasRect.width);
    const mouseCanvasY = (mouseY - canvasRect.top) * (canvas.height / canvasRect.height);
    
    // Calcular ângulo
    const angle = Math.atan2(mouseCanvasY - eyeCanvasY, mouseCanvasX - eyeCanvasX);
    
    // Posição da íris (pupilas)
    const irisDistance = 8;
    const irisX = eyeCanvasX + Math.cos(angle) * irisDistance;
    const irisY = eyeCanvasY + Math.sin(angle) * irisDistance;
    
    // Desenhar íris
    ctx.fillStyle = colors.iris;
    ctx.beginPath();
    ctx.ellipse(irisX, irisY, 10, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Desenhar pupila
    ctx.fillStyle = colors.pupil;
    ctx.beginPath();
    ctx.ellipse(irisX, irisY - 2, 6, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Brilho nos olhos
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.beginPath();
    ctx.ellipse(irisX - 3, irisY - 4, 3, 3, 0, 0, Math.PI * 2);
    ctx.fill();
}

// Desenhar sobrancelhas
function drawEyebrows() {
    ctx.strokeStyle = colors.hairDark;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    
    // Sobrancelha esquerda
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 55, canvas.height * 0.23);
    ctx.quadraticCurveTo(canvas.width / 2 - 35, canvas.height * 0.2, canvas.width / 2 - 15, canvas.height * 0.23);
    ctx.stroke();
    
    // Sobrancelha direita
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 + 15, canvas.height * 0.23);
    ctx.quadraticCurveTo(canvas.width / 2 + 35, canvas.height * 0.2, canvas.width / 2 + 55, canvas.height * 0.23);
    ctx.stroke();
}

// Desenhar nariz
function drawNose() {
    ctx.fillStyle = colors.skinDark;
    
    // Corpo do nariz
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height * 0.28);
    ctx.lineTo(canvas.width / 2 - 8, canvas.height * 0.38);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.42, canvas.width / 2 + 8, canvas.height * 0.38);
    ctx.closePath();
    ctx.fill();
    
    // Narinas
    ctx.fillStyle = colors.eyes;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 6, canvas.height * 0.4, 3, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 + 6, canvas.height * 0.4, 3, 4, 0, 0, Math.PI * 2);
    ctx.fill();
}

// Desenhar boca (sorriso característico)
function drawMouth() {
    // Contorno dos lábios
    ctx.strokeStyle = colors.lipsDark;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Sorriso superior
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 25, canvas.height * 0.48);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.52, canvas.width / 2 + 25, canvas.height * 0.48);
    ctx.stroke();
    
    // Preenchimento dos lábios
    ctx.fillStyle = colors.lips;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 25, canvas.height * 0.48);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.52, canvas.width / 2 + 25, canvas.height * 0.48);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.5, canvas.width / 2 - 25, canvas.height * 0.48);
    ctx.fill();
    
    // Linha entre lábios
    ctx.strokeStyle = colors.lipsDark;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 25, canvas.height * 0.48);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.51, canvas.width / 2 + 25, canvas.height * 0.48);
    ctx.stroke();
}

// Desenhar mãos
function drawHands() {
    // Mão esquerda
    ctx.fillStyle = colors.skin;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 110, canvas.height * 0.55, 35, 40, -0.3, 0, Math.PI * 2);
    ctx.fill();
    
    // Dedos da mão esquerda
    ctx.fillStyle = colors.skin;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 135, canvas.height * 0.5, 12, 20, -0.4, 0, Math.PI * 2);
    ctx.fill();
    
    // Mão direita (mais visível na pintura original)
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 + 110, canvas.height * 0.58, 40, 45, 0.3, 0, Math.PI * 2);
    ctx.fill();
    
    // Dedos da mão direita
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 + 140, canvas.height * 0.52, 14, 22, 0.4, 0, Math.PI * 2);
    ctx.fill();
    
    // Sombreado das mãos
    ctx.fillStyle = colors.skinDark;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 - 115, canvas.height * 0.6, 25, 30, -0.3, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2 + 115, canvas.height * 0.65, 30, 35, 0.3, 0, Math.PI * 2);
    ctx.fill();
}

// Animation loop
function animate() {
    drawMonaLisa();
    requestAnimationFrame(animate);
}

// Iniciar animação
animate();