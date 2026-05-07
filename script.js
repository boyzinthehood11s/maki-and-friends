const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const studioBox = document.getElementById('studioBox');
const fullBtn = document.getElementById('fullScreenBtn');
let isDrawing = false;
let currentTool = 'pen';
let color = '#3498db';

function init() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
window.addEventListener('load', init);

canvas.onmousedown = (e) => {
    isDrawing = true;
    document.getElementById('placeholderTxt').style.display = 'none';
    ctx.beginPath();
};
canvas.onmouseup = () => isDrawing = false;
canvas.onmousemove = (e) => {
    if (!isDrawing) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = currentTool === 'eraser' ? 20 : 3;
    ctx.strokeStyle = currentTool === 'eraser' ? '#ffffff' : color;
    ctx.lineCap = 'round';
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
};

function setTool(t) { currentTool = t; }
function setColor(c) { color = c; currentTool = 'pen'; }

fullBtn.onclick = () => {
    studioBox.classList.toggle('full');
    setTimeout(init, 350);
};