function formGonderWhatsApp(e) {
    e.preventDefault();
    const isim = document.getElementById('isim').value.trim();
    const telefon = document.getElementById('telefon').value.trim();
    const adres = document.getElementById('adres').value.trim();

    if(isim && telefon && adres) {
        const mesaj = `Yeni taksi talebi:%0AAd: ${isim}%0ATelefon: ${telefon}%0AAdres: ${adres}`;
        window.open(`https://wa.me/905303944602?text=${mesaj}`, '_blank');
        document.querySelector('form').reset();
    }
}