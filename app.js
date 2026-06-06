// HTML elementlarini JS ga bog'lab olamiz
const numberInput = document.getElementById('numberInput');
const checkBtn = document.getElementById('checkBtn');
const resultDiv = document.getElementById('result');

// Tugma bosilganda ishga tushadigan funksiya
checkBtn.addEventListener('click', function() {
    const qiymat = numberInput.value;

    // Kiritish maydoni bo'sh bo'lsa ogohlantiramiz
    if (qiymat === '') {
        resultDiv.style.display = 'block';
        resultDiv.className = 'result-box'; // Eski klasslarni tozalash
        resultDiv.style.backgroundColor = '#fff3cd';
        resultDiv.style.color = '#856404';
        resultDiv.innerText = 'Iltimos, son kiriting!';
        return;
    }

    const son = Number(qiymat);
    resultDiv.style.display = 'block';

    // Juft yoki toqlik mantiqiy tekshiruvi
    if (son % 2 === 0) {
        resultDiv.className = 'result-box even';
        resultDiv.innerText = `${son} — Juft son`;
    } else {
        resultDiv.className = 'result-box odd';
        resultDiv.innerText = `${son} — Toq son`;
    }
});
