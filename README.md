# E-handelsapplikation

## Om projektet
Jag har byggt en webbshop med HTML, CSS och JavaScript.

Webbshoppen hämtar produkter från DummyJSON och visar produktbild, namn, kategori och pris.

## Funktioner
- Hämta produkter från ett API
- Filtrera produkter efter kategori
- Sortera produkter efter pris och namn
- Lägga till och ta bort produkter i varukorgen
- Öka och minska antal
- Räkna totalsumma
- Bekräfta en beställning
- Visa laddning och felmeddelanden

## Så startar du projektet

1. Ladda ner projektet från GitHub och packa upp ZIP-filen.
2. Behåll index.html, style.css och app.js i samma mapp.
3. Öppna index.html i en webbläsare.

Internetanslutning behövs för att hämta produkter och produktbilder.
Ingen installation av paket behövs.

## Tekniker och mina val

Jag använder HTML för sidans innehåll, CSS för utseendet
och JavaScript för funktionerna.

### Produktdata och felhantering
Jag använder fetch() och async/await för att hämta produkter
från DummyJSON. Det gör att jag kan invänta svaret innan
produkterna visas.

Jag kontrollerar response.ok och använder try/catch för
att hantera fel. Kunden får ett felmeddelande och kan
trycka på "Försök igen" om hämtningen misslyckas.

### map()
Jag använder map() för att omvandla produkter till
produktkort och varukorgens innehåll till HTML-rader.

### filter()
Jag använder filter() för att välja produkter i en kategori.
Metoden skapar en ny lista som jag sedan sorterar.
Därför ändras inte originalets ordning.

Jag använder också filter() för att ta bort varor
ur varukorgen.

### find()
Jag använder find() för att hitta en produkt som redan
finns i varukorgen. Då ökar jag antalet i stället för
att skapa en extra rad för samma produkt.

### Kodens struktur
Jag har separata funktioner för att hämta data,
filtrera och sortera, räkna totalsumman och visa HTML.
Det gör det lättare att förstå och felsöka en del i taget.

## Begränsningar

Det här är en demobutik. Ingen riktig beställning skickas
och ingen betalning genomförs.

Varukorgen sparas bara medan sidan är öppen.
Den töms när sidan laddas om.

## Manuella tester

Jag markerar en ruta först när jag själv har testat funktionen.

- [x] Produkter visas och kan filtreras och sorteras samtidigt.
- [x] Samma produkt får ökat antal, inte dubbla varukorgsrader.
- [x] Plus, minus, borttagning och totalsumma fungerar.
- [x] Beställning tömmer varukorgen och visar en bekräftelse.
- [x] Beställning med tom varukorg visar ett meddelande.
- [x] API-fel visar felmeddelande och "Försök igen" fungerar.

## Git och GitHub

Jag använder Git för att spara projektets utveckling med commits
och GitHub för att publicera koden.

Jag har arbetat med "Försök igen"-knappen i en separat
feature-branch. När ändringen var klar slog jag ihop
branchen med main.