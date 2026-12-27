![Kuchnia na obcasach](./ss_readme.png)

# Kuchnia na obcasach
Food blog in React using WordPress API as headless CMS.

## Table of contents
* [Live](#live)
* [Technologies](#technologies)
* [Setup](#setup)

## Live
[kuchnianaobcasach.com.pl](https://kuchnianaobcasach.com.pl/)

## Technologies
Project is created with:
* React
* SASS
* WordPress API

## Setup
This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).
To run this project, install it locally using [npm](https://www.npmjs.com):

### Available Scripts

In the project directory, you can run:

```
$ npm i
```

Installs the necessary packages

```
$ npm start
```

Runs the app in the development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Zmiana hostingu WordPressa

Frontend i domena czytelników pozostają na GitHub Pages. Domyślny adres
WordPressa to `https://cms.kuchnianaobcasach.com.pl`. Przed zmianą sprawdź zajęte miejsce
(pliki z miniaturami, baza i ewentualna poczta), wersję PHP, wtyczki oraz
to, czy w opłacie są też domena lub inne usługi.

1. Zrób niezależną kopię bazy i plików. Odtwórz cały WordPress na nowym
   serwerze z HTTPS, np. pod własną subdomeną `cms.kuchnianaobcasach.com.pl`.
   Ustaw tylko rekord subdomeny. Zachowaj DNS bloga i poczty. Przenieś także
   wtyczki, użytkowników, szkice i konfigurację. Na kopii zaktualizuj adresy
   WordPressa i linki w bazie narzędziem obsługującym dane serializowane.
2. Uruchom z Node 18+ `node scripts/check-wordpress.mjs https://cms.kuchnianaobcasach.com.pl`
   (podstaw rzeczywisty adres). Skrypt porównuje publiczne dane REST i CORS.
   Różnice wymagają sprawdzenia. Nie kontroluje plików binarnych ani danych
   prywatnych. Porównaj też sumy kontrolne katalogu uploads i sprawdź panel,
   szkice oraz zapis próbnego szkicu.
3. Aby przetestować inny serwer, ustaw `REACT_APP_WORDPRESS_URL`
   w ignorowanym pliku `.env.local` przed uruchomieniem lub kompilacją.
   Podaj publiczny adres instalacji bez wp-admin i wp-json. Sprawdź listę,
   stare i nowe wpisy, zdjęcia, wyszukiwanie, kategorie oraz komentarze.
   Sprawdź w sieci przeglądarki, czy nie ma zapytań do starego hosta.
4. Przed przełączeniem wstrzymaj edycje i komentarze, zsynchronizuj zmiany
   i powtórz kontrolę. Po akceptacji ustaw nowy adres na stałe w konfiguracji
   produkcyjnej (również dla kolejnych buildów), przebuduj statyczne strony
   z zachowaniem wszystkich tras i CNAME i dopiero wtedy opublikuj gh-pages.
   Sprawdź bezpośrednie linki i przeglądarkę z poprzednim service workerem.
5. Zachowaj poprzednie wdrożenie i netart do zakończenia testów. W razie
   problemu przywróć poprzednią wersję gh-pages. Jeśli wznowiono zapisy,
   najpierw zabezpiecz i przenieś nowe wpisy oraz komentarze.
