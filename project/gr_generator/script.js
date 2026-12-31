
let input = document.getElementById('url');
let btn = document.getElementById('btn');
let QR = document.getElementById('qrImage');

function generator() {

    let st = input.value.trim();

    if (st.trim() === "") {
        alert("Please enter Text or URL");
        return;
    }

    let output = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(st)}`;

    QR.src = output;
}




//  https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example