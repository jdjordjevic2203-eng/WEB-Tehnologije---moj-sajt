window.addEventListener('load', function () {
    const traka = document.getElementById('portfolio-traka');
    const slideShow = document.querySelector('.slide-show');

    if (!traka || !slideShow) return;

    let brojac = 0;
    const ukupnoSlika = 6;
    const slikePoEkranu = 2;
    const maxIndex = ukupnoSlika / slikePoEkranu; 
    const gap = 20; // Razmak definisan u CSS-u

    function pomeriSlajder() {
        brojac++;
        if (brojac >= maxIndex) {
            brojac = 0;
        }

        // Pomeramo za širinu kontejnera + gap
        const sirinaEkrana = slideShow.offsetWidth;
        // Dodajemo gap u računicu da bi slike uvek bile savršeno centrirane
        const pomeraj = brojac * (sirinaEkrana + gap);

        traka.style.transform = `translateX(-${pomeraj}px)`;
    }

    setInterval(pomeriSlajder, 3000);
    console.log("Slajder pokrenut sa 'contain' prikazom!");
});

window.addEventListener('load', function() {
    // Ovde upiši tačna imena tvojih 4 slika
    const slikeZaSlajd = [
        'img/nas_tim.jpg', 
        'img/nastim2.jpg', 
        'img/nastim3.jpg', 
        'img/nastim4.jpg'
    ];

    let brojac = 0;
    const prikazanaSlika = document.getElementById('tim-slika');

    // Provera da li slika postoji na ovoj stranici
    if (!prikazanaSlika) return;

    function promeniSliku() {
        // Prvo lagano sakrijemo sliku
        prikazanaSlika.style.opacity = '0';

        setTimeout(function() {
            brojac++;
            if (brojac >= slikeZaSlajd.length) {
                brojac = 0;
            }
            
            // Promenimo izvor slike
            prikazanaSlika.src = slikeZaSlajd[brojac];
            
            // Vratimo vidljivost slike
            prikazanaSlika.style.opacity = '1';
        }, 500); // Pola sekunde traje "nestajanje"
    }

    // Podesi na koliko sekundi želiš da se slika menja (npr. 4000 = 4 sekunde)
    setInterval(promeniSliku, 4000);
});