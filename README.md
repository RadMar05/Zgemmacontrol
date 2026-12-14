# ZgemmaControl

Aplikacja mobilna React Native / Expo do obsługi dekoderów Enigma2 z OpenATV i OpenWebif.

## Funkcje przygotowane w tej wersji
* Lista wielu dekoderów i lokalizacji.
* Formularz dodawania dekodera.
* Przechowywanie konfiguracji w Expo SecureStore.
* Test połączenia z OpenWebif.
* Podstawowy pilot z kodami klawiszy Enigma2.
* Ekrany kanałów, EPG i nagrań z próbą pobrania danych z OpenWebif.
* Ekran plików jako miejsce na integrację zależną od wersji OpenATV.

## Uruchomienie
W środowisku Codespaces:
```bash
npm install
npx expo install --fix
npx expo start --tunnel
```

## Ważne
Aplikacja wymaga włączonego OpenWebif na dekoderze. Dostęp zdalny zalecamy realizować przez VPN, np. WireGuard lub Tailscale, a nie przez publiczne przekierowanie portu HTTP.
Pierwsze połączenie należy przetestować w tej samej sieci co dekoder. W zależności od ustawień OpenWebif może być konieczne włączenie uwierzytelniania lub dostosowanie uprawnień.
To jest pierwsza wersja robocza. Interfejsy list kanałów, EPG i nagrań różnią się między wersjami OpenWebif i wymagają testu na rzeczywistym dekoderze.
