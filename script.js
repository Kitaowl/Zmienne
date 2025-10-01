// Wszystkie zmienne z zadania
const tablica = ["jeden", "dwa", "trzy"];
const objekt = [];
const ciągZnakow = "uhdifjiud";
const Numeryczny = 1;
const Nummeryczny = 1.2;
const logiczny = true;
const nic = null;
let niezdefiniowany;
const htmlElement = document.createElement("tr");
const nodeElement = document.createElement("OTOTOTOOT");
const referencjaDoElementuHTML = document.body;

// Tworzymy tabelę - to będzie nasza główna tabela na stronie
const tabela = document.createElement("table");
tabela.style.border = "1px solid black"; // Dodajemy ramkę żeby było widać tabelę
tabela.style.width = "100%"; // Tabela ma zajmować całą szerokość

// Tworzymy nagłówek tabeli (pierwszy wiersz z tytułami kolumn)
const wierszNaglowka = document.createElement("tr");

// Trzy kolumny: Nazwa zmiennej, Wartość, Typ
const naglowek1 = document.createElement("th");
naglowek1.textContent = "Nazwa zmiennej";
const naglowek2 = document.createElement("th");
naglowek2.textContent = "Wartość";
const naglowek3 = document.createElement("th");
naglowek3.textContent = "Typ";

// Dodajemy nagłówki do wiersza
wierszNaglowka.appendChild(naglowek1);
wierszNaglowka.appendChild(naglowek2);
wierszNaglowka.appendChild(naglowek3);

// Dodajemy wiersz nagłówka do tabeli
tabela.appendChild(wierszNaglowka);

// Teraz dodajemy wiersze dla każdej zmiennej
// Tablica ze wszystkimi zmiennymi - każda zmienna to para [nazwa, wartość]
const wszystkieZmienne = [
    ["tablica", tablica],
    ["objekt", objekt],
    ["ciągZnakow", ciągZnakow],
    ["Numeryczny", Numeryczny],
    ["Nummeryczny", Nummeryczny],
    ["logiczny", logiczny],
    ["nic", nic],
    ["niezdefiniowany", niezdefiniowany],
    ["htmlElement", htmlElement],
    ["nodeElement", nodeElement],
    ["referencjaDoElementuHTML", referencjaDoElementuHTML]
];

// Dla każdej zmiennej tworzymy nowy wiersz w tabeli
wszystkieZmienne.forEach(zmienna => {
    const nazwa = zmienna[0];  // Pierwszy element to nazwa zmiennej
    const wartosc = zmienna[1]; // Drugi element to wartość zmiennej
    
    // Tworzymy nowy wiersz
    const wiersz = document.createElement("tr");
    
    // Komórka z nazwą zmiennej
    const komorkaNazwa = document.createElement("td");
    komorkaNazwa.textContent = nazwa;
    komorkaNazwa.style.border = "1px solid black"; // Ramka wokół komórki
    komorkaNazwa.style.padding = "5px"; // Odstęp wewnątrz komórki
    
    // Komórka z wartością zmiennej
    const komorkaWartosc = document.createElement("td");
    
    // Formatujemy wartość żeby była czytelna
    if (wartosc === null) {
        komorkaWartosc.textContent = "null"; // Dla wartości null
    } else if (wartosc === undefined) {
        komorkaWartosc.textContent = "undefined"; // Dla undefined
    } else if (Array.isArray(wartosc)) {
        // Dla tablic pokazujemy zawartość w nawiasach kwadratowych
        komorkaWartosc.textContent = "[" + wartosc.join(", ") + "]";
    } else {
        // Dla innych wartości używamy toString()
        komorkaWartosc.textContent = wartosc.toString();
    }
    
    komorkaWartosc.style.border = "1px solid black";
    komorkaWartosc.style.padding = "5px";
    
    // Komórka z typem zmiennej - używamy typeof do sprawdzenia typu
    const komorkaTyp = document.createElement("td");
    komorkaTyp.textContent = typeof wartosc; // typeof zwraca typ zmiennej
    komorkaTyp.style.border = "1px solid black";
    komorkaTyp.style.padding = "5px";
    
    // Dodajemy wszystkie komórki do wiersza
    wiersz.appendChild(komorkaNazwa);
    wiersz.appendChild(komorkaWartosc);
    wiersz.appendChild(komorkaTyp);
    
    // Dodajemy wiersz do tabeli
    tabela.appendChild(wiersz);
});

// Na koniec dodajemy gotową tabelę do strony
document.body.appendChild(tabela);