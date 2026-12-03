import type { OrgProductConfig } from './types';

export const speakeysProduct: OrgProductConfig = {
  layoutKind: 'org-product',
  slug: 'speakeys',
  name: 'Speakeys',
  tagline: 'Dyktowanie, edycja tekstu głosem z AI i Akcje dnia na macOS — z danymi w UE',
  shortDescription:
    'Natywna aplikacja macOS dla zespołów sprzedaży, zarządu, prawników i konsultantów. Zamienia mowę w gotowy tekst dokładnie tam, gdzie stoi kursor, z przetwarzaniem w UE i lokalnym maskowaniem danych wrażliwych.',
  category: 'ProductivityApplication',
  externalUrl: 'https://speakeys.app/pl/',
  noindex: false,
  contactRecipientEmail: 'hello@finarena.pl',
  deploymentBadges: ['macOS (Apple Silicon & Intel)', 'Przetwarzanie w UE (Mistral)', 'Maskowanie RODO na Macu', 'Pakiety firmowe / BYOK'],
  audienceSummary: 'Zespoły pracujące na Macach: sprzedaż, zarząd, prawnicy, konsultanci i obsługa klienta',
  deploymentSummary: 'Speakeys Cloud (Mistral EU), własny klucz firmowy (BYOK) lub pakiet wdrożeniowy dla firmy z firmowym słownikiem',
  securitySummary: 'Przetwarzanie mowy i edycji AI w UE (api.eu.mistral.ai) bez zapisu treści; lokalne maskowanie PESEL/NIP/kont/maili przed AI',
  theme: {
    bgDark: '#101418',
    bgDarkElevated: '#171D23',
    bgDarkCard: '#1F262E',
    bgLight: '#F6F3ED',
    bgLightSubtle: '#EFEBE3',
    surfaceLight: '#FFFFFF',
    textOnDark: '#F8FAFC',
    textMutedOnDark: '#A1AAB3',
    textOnLight: '#14181B',
    textMutedOnLight: '#3E464C',
    accent: '#C24A26',
    accentOnLight: '#C24A26',
    accentHover: '#E05C31',
    accentSoftDark: 'rgba(224, 92, 49, 0.16)',
    accentSoftLight: 'rgba(194, 74, 38, 0.09)',
    borderDark: 'rgba(255, 255, 255, 0.12)',
    borderLight: 'rgba(20, 24, 27, 0.11)',
    statusGreen: '#15803D',
    statusGreenBg: '#DCFCE7',
    statusAmber: '#B45309',
    statusAmberBg: '#FEF3C7',
    statusRed: '#B91C1C',
    statusRedBg: '#FEE2E2',
    fontSans: 'var(--font-sans), system-ui, sans-serif',
    fontMono: 'var(--font-mono), monospace',
    radiusCard: '4px',
    radiusButton: '3px',
  },
  seo: {
    title: 'Speakeys — Wdrożenie głosowego dyktowania i edycji AI w organizacji | Finarena',
    description:
      'Natywna aplikacja macOS do dyktowania, edycji tekstu z AI i obsługi kalendarza głosem dla zespołów B2B. Przetwarzanie w UE (Mistral), lokalne maskowanie danych wrażliwych i firmowy słownik.',
    canonicalPath: '/produkty/speakeys',
    ogTitle: 'Speakeys dla zespołów na Macu. Gotowy tekst tam, gdzie stoi kursor.',
    ogSubtitle:
      'Dyktowanie (prawy ⌘), edycja AI i Akcje dnia (lewy ⌥) w każdej aplikacji. Przetwarzanie w UE, lokalne maskowanie RODO i wdrożenie firmowe.',
    ogHighlights: [
      { label: 'Rozpoznawanie mowy', value: 'UE', note: 'Mistral Voxtral Small 3' },
      { label: 'Maskowanie danych', value: 'Lokalnie', note: 'PESEL, NIP, e-mail, konta' },
      { label: 'Obsługa aplikacji', value: '100%', note: 'W miejscu kursora na Macu' },
      { label: 'Tryb firmowy', value: 'Cloud / BYOK', note: 'Własny słownik i licencje B2B' },
    ],
  },
  hero: {
    eyebrow: 'Produkt własny Finarena · AI i produktywność',
    h1: 'Dyktowanie i edycja tekstu głosem w każdej aplikacji na Macu — bezpieczne dla firmy.',
    lead: 'Speakeys mieszka w pasku menu macOS. Pracownicy dyktują maile, notatki ze spotkań i odpowiedzi w CRM dokładnie tam, gdzie stoi kursor, bez przełączania okien i bez wysyłania wrażliwych danych bez kontroli.',
    primaryCtaLabel: 'Zapytaj o wdrożenie w firmie',
    externalCtaLabel: 'Zobacz stronę speakeys.app',
    trustFacts: [
      'Przetwarzanie mowy i AI w UE (Mistral)',
      'Lokalne maskowanie PESEL, NIP, kont i e-maili',
      'Działa w każdym polu tekstowym na macOS',
    ],
  },
  scenarios: {
    eyebrow: 'Zastosowanie w organizacji',
    h2: 'Gdzie zespoły tracą dziś najwięcej czasu przy klawiaturze',
    intro:
      'Większość osób mówi kilka razy szybciej, niż pisze. Wbudowane dyktowanie nie radzi sobie z językiem polskim i żargonem firmowym, a kopiowanie tekstów do otwartego czatu AI tworzy ryzyko wycieku danych.',
    items: [
      {
        id: 'sales-crm',
        roleTag: 'Sprzedaż i Account Management',
        title: 'Notatki po rozmowach i maile ofertowe bez zaległości w CRM',
        description:
          'Handlowiec dyktuje podsumowanie spotkania wprost do karty szansy lub maila, a lewym ⌥ skraca albo porządkuje wypowiedź w punkty gotowe do wysłania.',
      },
      {
        id: 'executives',
        roleTag: 'Zarząd i kadra kierownicza',
        title: 'Szybkie decyzje, odpowiedzi i planowanie kalendarza głosem',
        description:
          'Sprawdzenie planu dnia, wstawienie wolnych okien z kalendarza do pisanego maila czy dodanie przypomnienia odbywa się bez odrywania wzroku od dokumentu.',
      },
      {
        id: 'legal-consulting',
        roleTag: 'Prawnicy, doradcy i operacje',
        title: 'Praca z tekstem i nazwami własnymi bez obaw o poufne identyfikatory',
        description:
          'Przed edycją AI dane wrażliwe (PESEL, NIP, REGON, numery kont i kart, telefony, e-maile) są maskowane lokalnie na Macu i przywracane dopiero w gotowej odpowiedzi.',
      },
      {
        id: 'it-dpo',
        roleTag: 'IT i Compliance / RODO',
        title: 'Alternatywa dla niekontrolowanego wklejania firmowych maili do publicznych czatów',
        description:
          'Organizacja może pracować na Speakeys Cloud w UE (bez zapisywania nagrań i tekstów) albo podpiąć własne firmowe konto API Mistral EU lub Groq (BYOK).',
      },
    ],
  },
  modules: {
    eyebrow: 'Możliwości aplikacji',
    h2: 'Dwa klawisze, które działają w każdym programie na macOS',
    intro:
      'Zero kolejnego panelu webowego i zero migracji narzędzi. Speakeys współpracuje z Mail, Slackiem, przeglądarką, CRM-em, edytorami tekstu i narzędziami deweloperskimi.',
    items: [
      {
        id: 'dictation',
        badge: 'Prawy ⌘',
        title: 'Dyktowanie dokładnie tam, gdzie stoi kursor',
        description:
          'Przytrzymujesz prawy ⌘, mówisz naturalnie po polsku lub angielsku i puszczasz — tekst pojawia się w aktywnym polu z zachowaniem schowka systemowego.',
      },
      {
        id: 'ai-edit',
        badge: 'Lewy ⌥',
        title: 'Edycja zaznaczonego tekstu poleceniem głosowym',
        description:
          'Zaznaczasz roboczy szkic i mówisz „skróć do trzech zdań”, „przetłumacz na angielski” albo „zrób z tego profesjonalnego maila” — wynik zastępuje zaznaczenie.',
      },
      {
        id: 'day-actions',
        badge: 'Kalendarz i Przypomnienia',
        title: 'Akcje dnia i pamięć dnia z kartą potwierdzenia',
        description:
          'Głosowe tworzenie i przesuwanie spotkań lub zadań („było → będzie”), pytanie o plan dnia oraz wstawianie wolnych terminów do maila — z planem dnia składanym lokalnie.',
      },
      {
        id: 'dictionary',
        badge: 'dictionary.txt',
        title: 'Firmowy słownik nazw własnych i żargonu (z odmianą)',
        description:
          'Lista terminów branżowych i reguły zamiany automatycznie korygujące nazwy produktów, klientów i nazwiska we wszystkich odmianach.',
      },
      {
        id: 'audio-reliability',
        badge: 'Hardware Mac',
        title: 'Wbudowany mikrofon jako domyślny i filtracja ciszy',
        description:
          'Domyślne użycie wbudowanego mikrofonu Maca eliminuje ucinanie pierwszych słów przez słuchawki Bluetooth oraz odrzuca puste nagrania.',
      },
      {
        id: 'native-swift',
        badge: 'macOS 14+',
        title: 'Natywna aplikacja w Swifcie (Apple Silicon i Intel)',
        description:
          'Lekka aplikacja w pasku menu bez Electrona i bez ikony w Docku, z lokalnym zarządzaniem uprawnieniami i diagnostyką.',
      },
    ],
  },
  deployments: {
    eyebrow: 'Wdrożenie w organizacji',
    h2: 'Trzy sposoby uruchomienia Speakeys w Twojej firmie',
    intro:
      'Dopasowujemy model wdrożenia do wielkości zespołu na Macach oraz wewnętrznych wymogów działu IT i bezpieczeństwa.',
    options: [
      {
        id: 'cloud-eu',
        badge: 'Model 01 · Chmura w UE',
        name: 'Speakeys Cloud (EU)',
        forWhom: 'Zespoły chcące wystartować od razu bez własnych kluczy API',
        highlights: [
          'Transkrypcja i edycja AI działają w UE (Mistral, api.eu.mistral.ai)',
          'Brak przechowywania nagrań audio i treści tekstowych na serwerze',
          'Rozliczenie B2B na pule stanowisk w firmie',
        ],
        ctaLabel: 'Wybierz Speakeys Cloud',
        formOptionValue: 'Speakeys Cloud (UE) dla zespołu',
      },
      {
        id: 'b2b-rollout',
        name: 'Pakiet wdrożeniowy dla organizacji',
        badge: 'Rekomendowane dla firm 10+',
        forWhom: 'Działy sprzedaży, kancelarie, zespoły doradcze i zarządy na macOS',
        highlights: [
          'Zestaw licencji firmowych na fakturę (1 licencja do 3 Maców)',
          'Przygotowanie i wdrożenie wspólnego słownika firmowego (nazwy, klienci, żargon)',
          'Dystrybucja paczki na firmowe Maki oraz krótki warsztat nawyków zespołu',
        ],
        ctaLabel: 'Zamów wdrożenie zespołowe',
        formOptionValue: 'Pakiet wdrożeniowy + słownik firmowy',
        featured: true,
      },
      {
        id: 'byok',
        badge: 'Model 02 · Własny klucz API (BYOK)',
        name: 'Własne konto API organizacji',
        forWhom: 'Organizacje z własną umową lub polityką bezpośrednich połączeń do dostawcy AI',
        highlights: [
          'Ruch trafia z Maca bezpośrednio do wybranego dostawcy (Mistral EU lub Groq)',
          'Zero pośrednictwa serwerów chmurowych w transkrypcji i edycji',
          'Pełna kontrola limitów i rozliczeń bezpośrednio u dostawcy AI',
        ],
        ctaLabel: 'Skonsultuj wariant BYOK',
        formOptionValue: 'Własny klucz firmowy (BYOK)',
      },
    ],
    pricingNote:
      'Dla organizacji przygotowujemy pule licencji B2B, konfigurację słownika firmowego oraz wdrożenie dopasowane do liczby stanowisk macOS.',
  },
  security: {
    eyebrow: 'Prywatność i bezpieczeństwo (RODO / IT)',
    h2: 'Architektura zaprojektowana pod firmy, które dbają o poufność korespondencji',
    intro:
      'Głos i treść maili to dane wrażliwe. Dlatego oddzieliliśmy przetwarzanie w UE od lokalnej warstwy ochrony na urządzeniu pracownika.',
    points: [
      {
        id: 'eu-mistral',
        title: 'Przetwarzanie w UE (Mistral)',
        description:
          'W Speakeys Cloud zarówno rozpoznawanie mowy (Voxtral Small 3), jak i edycja AI działają przez endpoint w UE (api.eu.mistral.ai). Serwer nie zapisuje nagrań ani tekstu.',
      },
      {
        id: 'local-masking',
        title: 'Lokalne maskowanie danych wrażliwych',
        description:
          'Przed wysłaniem tekstu do edycji AI e-maile, telefony, numery PESEL, NIP, REGON, numery kont bankowych i kart oraz adresy są zamieniane lokalnie na tokeny i przywracane w wyniku.',
      },
      {
        id: 'local-calendar',
        title: 'Plan dnia składany lokalnie',
        description:
          'Przy pytaniach o kalendarz („Co mam dziś?”) zestawienie dnia i dopasowanie wpisów powstaje wyłącznie lokalnie na Macu — tytuły wydarzeń nie trafiają do modelu AI.',
      },
      {
        id: 'no-lockin',
        title: 'Brak uzależnienia (BYOK + Keychain)',
        description:
          'Klucze API i tokeny przechowywane są w systemowym Keychainie macOS, a firma w każdej chwili może przełączyć zespół na własny klucz Mistral EU lub Groq.',
      },
    ],
    rodoNote:
      'Speakeys działa wyłącznie po stronie klienta macOS oraz (w trybie Cloud) przez europejskie API Mistral — bez budowania bazy nagrań pracowników i bez trenowania modeli na danych klientów.',
  },
  rollout: {
    eyebrow: 'Uruchomienie w firmie',
    h2: 'Wdrożenie Speakeys w zespole w 4 krokach',
    intro:
      'Bez integracji z bazami danych i bez przerywania bieżącej pracy zespołu.',
    steps: [
      {
        step: 'Krok 01',
        title: 'Dobór modelu i zakresu zespołu',
        description:
          'Określamy liczbę stanowisk macOS i wybieramy tryb pracy: Speakeys Cloud w UE albo własne konto API organizacji (BYOK).',
      },
      {
        step: 'Krok 02',
        title: 'Budowa słownika firmowego',
        description:
          'Zbieramy nazwy produktów, marek, klientów, nazwiska oraz skróty branżowe do pliku dictionary.txt z regułami odmiany.',
      },
      {
        step: 'Krok 03',
        title: 'Instalacja i konfiguracja uprawnień',
        description:
          'Wydajemy pulę licencji firmowych i instrukcję uruchomienia aplikacji na firmowych Macach (mikrofon, Dostępność, Kalendarz).',
      },
      {
        step: 'Krok 04',
        title: 'Krótka sesja nawyków dla zespołu',
        description:
          'Pokazujemy 3 najczęstsze scenariusze w codziennej pracy (maile, notatki CRM, kalendarz), żeby narzędzie faktycznie weszło w nawyk.',
      },
    ],
  },
  formSection: {
    eyebrow: 'Wdrożenie w organizacji',
    h2: 'Zapytaj o wdrożenie Speakeys dla zespołu',
    intro:
      'Podaj wielkość zespołu i preferowany model przetwarzania — wrócimy z propozycją pilotażu lub pakietu B2B.',
    deploymentFieldLabel: 'Preferowany model wdrożenia w firmie',
    deploymentOptions: [
      'Speakeys Cloud (UE) dla zespołu',
      'Pakiet wdrożeniowy + słownik firmowy',
      'Własny klucz firmowy (BYOK)',
      'Nie wiem — pomóżcie dobrać',
    ],
    submitLabel: 'Wyślij zapytanie o Speakeys dla firmy',
    thankYouTitle: 'Dziękujemy za zgłoszenie.',
    thankYouMessage:
      'Twoje zapytanie dotyczące wdrożenia Speakeys w organizacji trafiło do zespołu Finarena. Odezwiemy się w ciągu jednego dnia roboczego.',
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Częste pytania działów biznesowych i IT',
    items: [
      {
        question: 'Na jakich komputerach działa Speakeys?',
        answer:
          'Speakeys jest natywną aplikacją dla macOS 14+ (Universal Binary dla Apple Silicon oraz Intel). Obecnie nie ma wersji na Windows ani Linux.',
      },
      {
        question: 'Czy nagrania głosu lub treść maili są gdzieś zapisywane?',
        answer:
          'Nie. Serwer Speakeys Cloud przekazuje audio i tekst do europejskiego API Mistral i nie przechowuje ich treści (loguje wyłącznie metadane użycia i limity).',
      },
      {
        question: 'Czy musimy udostępniać pracownikom indywidualne klucze API?',
        answer:
          'Nie. W modelu Speakeys Cloud (UE) pracownicy nie muszą konfigurować żadnego klucza API — wystarczy aktywacja licencji firmowej. Własny klucz (BYOK) jest opcją dla firm, które wolą własną umowę z dostawcą AI.',
      },
      {
        question: 'Jak działają dane wrażliwe podczas edycji tekstu przez AI?',
        answer:
          'Lokalny mechanizm na Macu przed wysłaniem tekstu do edycji AI zamienia m.in. adresy e-mail, numery telefonów, PESEL, NIP, REGON, numery kont/kart i adresy na neutralne tokeny, a po otrzymaniu wyniku przywraca oryginalne wartości lokalnie.',
      },
    ],
  },
  finalCta: {
    h2: 'Przyspiesz codzienną komunikację zespołu na Macu bez kompromisu w RODO.',
    subtitle:
      'Porozmawiajmy o pilotażu Speakeys dla wybranego zespołu w Twojej organizacji oraz konfiguracji słownika firmowego.',
    ctaLabel: 'Zapytaj o wdrożenie w firmie',
  },
  featureList: [
    'Natywna aplikacja macOS 14+ (Swift, Apple Silicon i Intel) w pasku menu, działająca w miejscu kursora w każdej aplikacji',
    'Dyktowanie prawym ⌘ oraz edycja zaznaczenia i generowanie tekstu poleceniem głosowym pod lewym ⌥',
    'Akcje dnia i pamięć dnia: głosowe operacje w Kalendarzu i Przypomnieniach z kartą potwierdzenia i lokalnym składaniem planu dnia',
    'Speakeys Cloud w UE (Mistral Voxtral Small 3 + mistral-small-latest) bez przechowywania audio i treści oraz opcja BYOK (Mistral EU / Groq)',
    'Lokalne maskowanie danych wrażliwych (PESEL, NIP, REGON, e-mail, telefon, konta i karty, adresy) oraz firmowy słownik dictionary.txt z odmianą',
  ],
};
