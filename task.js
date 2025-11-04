function calculateX() {
    const A = parseFloat(document.getElementById('aInput').value);
    
    let x;
    if (A > 100) {
        x = 0;
    } else if (A < 61) {
        x = A;
    } else {
        x = Math.pow(A, 4);
    }

    document.getElementById('result').innerHTML = `<strong>Результат: x = ${x.toFixed(2)}</strong>`;
}