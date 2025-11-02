// Mengambil elemen layar (display) dari HTML
const display = document.getElementById('display');

/**
 * Menambahkan nilai (angka atau operator) ke layar.
 * @param {string} value - Nilai yang akan ditambahkan.
 */
function appendToDisplay(value) {
    // Memastikan tidak ada dua operator berturut-turut kecuali jika salah satunya adalah minus sebagai tanda negatif
    const lastChar = display.value.slice(-1);
    const isOperator = (char) => ['+', '-', '*', '/'].includes(char);

    if (isOperator(lastChar) && isOperator(value) && value !== '-') {
        // Jika karakter terakhir adalah operator dan nilai baru juga operator (bukan minus), ganti operator terakhir
        display.value = display.value.slice(0, -1) + value;
    } else {
        display.value += value;
    }
}

/**
 * Menghapus semua isi di layar.
 */
function clearDisplay() {
    display.value = '';
}

/**
 * Menghapus satu karakter terakhir dari layar.
 */
function deleteLastChar() {
    display.value = display.value.slice(0, -1);
}

/**
 * Menghitung hasil dari ekspresi matematika di layar.
 */
function calculateResult() {
    try {
        // eval() adalah fungsi bawaan JavaScript untuk mengevaluasi string sebagai kode.
        // Di sini, ia menghitung string matematika (misal "5*2+1").
        const result = eval(display.value);
        
        // Memastikan hasil ditampilkan dengan presisi yang masuk akal
        if (Number.isFinite(result) && Math.abs(result) < 1e10) { // Batasi angka besar untuk display
            display.value = parseFloat(result.toFixed(8)); // Membulatkan hingga 8 desimal
        } else {
            display.value = result; // Untuk angka yang sangat besar atau tak terbatas
        }
        
    } catch (error) {
        // Jika pengguna memasukkan ekspresi yang salah (misal "5++" atau "abc")
        display.value = 'Error';
    }
}