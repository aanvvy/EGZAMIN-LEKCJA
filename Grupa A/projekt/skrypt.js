
function dodajWzor() {
    let plikInput = document.getElementById("plik");
    let kolor = document.getElementById("kolor").value;
    let cena = document.getElementById("cena").value;

    let pelnaSciezka = plikInput.value;
    let nazwaPliku = pelnaSciezka.split("\\").pop();

    alert("Wzór: " + nazwaPliku + ", kolor " + kolor + " w cenie " + cena + " zł");

    let img = document.createElement("img");
    img.src = nazwaPliku;
    img.alt = nazwaPliku;
    img.className = "miniatury";

    document.getElementById("sekcja").appendChild(img);
}