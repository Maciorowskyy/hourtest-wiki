# The Rake Hour Test Wiki

Strona działa bez instalowania czegokolwiek. Treść jest w pliku `data.js`, wygląd w `style.css`.

## Pierwsze wrzucenie na GitHub

1. Zaloguj się na github.com, kliknij **+** i **New repository**.
2. Nazwa: `hourtest-wiki`. Zaznacz **Public** i kliknij **Create repository**.
3. Kliknij **uploading an existing file** i przeciągnij tam **całą zawartość** tego folderu (razem z folderami `img` i `fonts`), nie sam folder.
4. Kliknij **Commit changes**.
5. Wejdź w **Settings**, potem **Pages**. W **Branch** wybierz `main` i `/ (root)`, kliknij **Save**.
6. Po 1-2 minutach strona będzie pod adresem `https://TWOJ-NICK.github.io/hourtest-wiki/`.

Edytować może tylko właściciel repozytorium i osoby, które sam dodasz w **Settings > Collaborators**.

## Jak coś zmienić

1. Otwórz `data.js` na GitHubie i kliknij ołówek.
2. Zmień tekst albo liczbę. Pilnuj przecinków i cudzysłowów.
3. Kliknij **Commit changes**. Strona odświeży się po chwili.

Nowy hour, item albo odznaka: skopiuj istniejącą linijkę i zmień dane.
Nowa aktualizacja: dodaj ją na początku listy `updates`.
Nowa ikona: plik `.webp` do `img/icons`, a jego nazwa bez końcówki do pola `icon`. Ikona odznaki musi się nazywać `badge-nazwa-odznaki.webp`.
Koniec podwójnego expa: ustaw `xpMultiplier: 1`.

Poradnik i wstępy na stronach są w plikach `.html`.
