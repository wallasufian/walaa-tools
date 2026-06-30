// ===============================
// Calculator
// ===============================

function calc(op) {

    const a = Number(document.getElementById("a").value);
    const b = Number(document.getElementById("b").value);

    if (isNaN(a) || isNaN(b)) {
        document.getElementById("res").innerHTML = "⚠️ أدخل رقمين";
        return;
    }

    let result = 0;

    switch (op) {

        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":

            if (b === 0) {

                result = "لا يمكن القسمة على صفر";

            } else {

                result = (a / b).toFixed(2);

            }

            break;

    }

    document.getElementById("res").innerHTML = result;

}


// ===============================
// Angle Type
// ===============================

function angleType() {

    const angle = Number(document.getElementById("angle").value);

    let type = "";

    if (isNaN(angle) || angle < 0 || angle > 360) {

        type = "⚠️ أدخل زاوية بين 0 و 360";

    } else if (angle < 90) {

        type = "🔺 زاوية حادة";

    } else if (angle === 90) {

        type = "📐 زاوية قائمة";

    } else if (angle < 180) {

        type = "📏 زاوية منفرجة";

    } else if (angle === 180) {

        type = "➖ زاوية مستقيمة";

    } else if (angle < 360) {

        type = "🔄 زاوية منعكسة";

    } else {

        type = "⭕ زاوية كاملة";

    }

    document.getElementById("atype").innerHTML = type;

}



// ===============================
// Canvas
// ===============================

const canvas = document.getElementById("c");

let ctx;

const SCALE = 10; // 1 سم = 10 بكسل

if (canvas) {

    ctx = canvas.getContext("2d");

    clearCanvas();

}



function clearCanvas() {

    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.lineWidth = 4;

    ctx.strokeStyle = "#00BCD4";

    ctx.fillStyle = "rgba(0,188,212,.2)";

}



// ===============================
// Rectangle
// ===============================

function drawRect() {

    const width = Number(document.getElementById("w").value);
    const height = Number(document.getElementById("h").value);

    if (width <= 0 || height <= 0) {

        alert("أدخل الطول والعرض بالسنتيمتر.");

        return;

    }

    clearCanvas();

    const w = width * SCALE;
    const h = height * SCALE;

    const x = (canvas.width - w) / 2;
    const y = (canvas.height - h) / 2;

    ctx.fillRect(x, y, w, h);
    ctx.strokeRect(x, y, w, h);

}



// ===============================
// Square
// ===============================

function drawSquare() {

    const side = Number(document.getElementById("s").value);

    if (side <= 0) {

        alert("أدخل طول الضلع.");

        return;

    }

    clearCanvas();

    const size = side * SCALE;

    const x = (canvas.width - size) / 2;
    const y = (canvas.height - size) / 2;

    ctx.fillRect(x, y, size, size);
    ctx.strokeRect(x, y, size, size);

}



// ===============================
// Circle
// ===============================

function drawCircle() {

    const radius = Number(document.getElementById("r").value);

    if (radius <= 0) {

        alert("أدخل نصف القطر.");

        return;

    }

    clearCanvas();

    const r = radius * SCALE;

    ctx.beginPath();

    ctx.arc(canvas.width / 2, canvas.height / 2, r, 0, Math.PI * 2);

    ctx.fill();

    ctx.stroke();

}



// ===============================
// Triangle
// ===============================

function drawTriangle() {

    const base = Number(document.getElementById("b").value);
    const height = Number(document.getElementById("triangleHeight").value);

    if (base <= 0 || height <= 0) {

        alert("أدخل القاعدة والارتفاع.");

        return;

    }

    clearCanvas();

    const b = base * SCALE;
    const h = height * SCALE;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    ctx.beginPath();

    ctx.moveTo(centerX, centerY - h / 2);

    ctx.lineTo(centerX - b / 2, centerY + h / 2);

    ctx.lineTo(centerX + b / 2, centerY + h / 2);

    ctx.closePath();

    ctx.fill();

    ctx.stroke();

}