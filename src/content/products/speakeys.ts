import type { OrgProductConfig } from './types';

export const speakeysProduct: OrgProductConfig = {
  layoutKind: 'org-product',
  slug: 'speakeys',
  name: 'Speakeys',
  tagline: 'Dyktowanie, edycja tekstu głosem z AI i Akcje dnia na macOS (Mistral w UE lub własny klucz API)',
  shortDescription:
    'Natywna aplikacja macOS dla zespołów sprzedaży, zarządu, prawników i konsultantów. Zamienia mowę w gotowy tekst w miejscu kursora — w Speakeys Cloud (Mistral w UE) albo na własnym kluczu API (Mistral w UE lub Groq poza UE), z lokalnym maskowaniem danych przed edycją AI.',
  category: 'ProductivityApplication',
  externalUrl: 'https://speakeys.app/pl/',
  noindex: false,
  contactRecipientEmail: 'hello@finarena.pl',
  deploymentBadges: [
    'macOS (Apple Silicon & Intel)',
    'Mistral w UE (Cloud / BYOK)',
    'Maskowanie przed edycją AI',
    'Monthly (Cloud) / Lifetime (BYOK)',
  ],
  audienceSummary: 'Zespoły pracujące na Macach: sprzedaż, zarząd, prawnicy, konsultanci i obsługa klienta',
  deploymentSummary:
    'Indywidualne klucze dla każdego pracownika (Monthly ze Speakeys Cloud w UE lub Lifetime z własnym kluczem Mistral EU / Groq), które pomagamy dobrać i zamówić + słownik firmowy',
  securitySummary:
    'Speakeys Cloud i BYOK Mistral w UE (api.eu.mistral.ai), BYOK Groq poza UE; maskowanie danych działa lokalnie przed edycją AI (nie dotyczy nagrania i nazwisk)',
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
    title: 'Speakeys — Wdrożenie dyktowania i edycji AI na macOS w organizacji | Finarena',
    description:
      'Natywna aplikacja macOS do dyktowania, edycji tekstu z AI i obsługi kalendarza głosem dla zespołów B2B. Speakeys Cloud w UE (Mistral) lub własny klucz API (Mistral UE / Groq), lokalne maskowanie danych przed edycją AI oraz firmowy słownik.',
    canonicalPath: '/produkty/speakeys',
    ogTitle: 'Speakeys dla zespołów na Macu. Gotowy tekst tam, gdzie stoi kursor.',
    ogSubtitle:
      'Dyktowanie (prawy ⌘), edycja AI i Akcje dnia (lewy ⌥). Speakeys Cloud w UE (Mistral) lub BYOK (Mistral UE / Groq) oraz maskowanie danych przed edycją AI.',
    ogHighlights: [
      { label: 'Speakeys Cloud', value: 'Mistral UE', note: 'Voxtral Small 3 + edycja AI' },
      { label: 'Maskowanie AI', value: 'Lokalnie', note: 'Przed edycją AI (bez audio i nazwisk)' },
      { label: 'Licencje', value: 'Do 3 Maców', note: 'Monthly (Cloud) lub Lifetime (BYOK)' },
      { label: 'Wdrożenie', value: 'BYOK / Cloud', note: 'Klucze indywidualne + słownik' },
    ],
  },
  hero: {
    eyebrow: 'Produkt własny Finarena · AI i produktywność',
    h1: 'Dyktowanie i edycja tekstu głosem w każdej aplikacji na Macu — gotowe do wdrożenia w zespole.',
    lead: 'Speakeys mieszka w pasku menu macOS. Pracownicy dyktują maile, notatki ze spotkań i odpowiedzi w CRM dokładnie tam, gdzie stoi kursor, w trybie Speakeys Cloud (Mistral w UE) albo z własnym kluczem API (Mistral w UE lub Groq).',
    primaryCtaLabel: 'Zapytaj o wdrożenie w firmie',
    externalCtaLabel: 'Zobacz stronę speakeys.app',
    trustFacts: [
      'Speakeys Cloud i własny klucz Mistral w UE (klucz Groq przetwarza dane poza UE)',
      'Lokalne maskowanie PESEL, NIP, kont i e-maili przed edycją AI (nie dotyczy nagrania i nazwisk)',
      '1 klucz działa na maksymalnie 3 Macach (Monthly z Cloud / Lifetime z własnym kluczem)',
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
        title: 'Mniejsza ekspozycja danych wrażliwych przy edycji tekstu przez AI',
        description:
          'Przed edycją AI (lewy ⌥) e-maile, telefony, PESEL, NIP, REGON, numery kont, numery kart oraz adresy są maskowane lokalnie na Macu i przywracane w wyniku. Uwaga: maskowanie dotyczy tekstu w edycji AI — nie obejmuje nagrania wysyłanego do transkrypcji ani imion i nazwisk.',
      },
      {
        id: 'it-dpo',
        roleTag: 'IT i Compliance / RODO',
        title: 'Alternatywa dla wklejania firmowej korespondencji do publicznych czatów',
        description:
          'Zespół może pracować na Speakeys Cloud w UE (Mistral, bez zapisywania nagrań i treści) albo podpiąć własne firmowe konto API: Mistral w UE lub Groq (poza UE).',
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
    h2: 'Jak uruchamiamy Speakeys dla zespołu w Twojej firmie',
    intro:
      'Każdy indywidualny klucz działa na maksymalnie 3 Macach. Przy wdrożeniu w firmie Finarena pomaga dobrać odpowiednią liczbę kluczy (Monthly z Cloud albo Lifetime z własnym kluczem API), przygotować słownik i przeprowadzić onboarding.',
    options: [
      {
        id: 'cloud-eu',
        badge: 'Wariant 01 · Licencje Monthly (Cloud w UE)',
        name: 'Klucze Monthly ze Speakeys Cloud (Mistral UE)',
        forWhom: 'Zespoły chcące wystartować bez zakładania i utrzymywania własnych kluczy API',
        highlights: [
          'Transkrypcja (Voxtral Small 3) i edycja AI działają w UE (Mistral, api.eu.mistral.ai)',
          'Brak przechowywania nagrań audio i treści tekstowych na serwerze Speakeys',
          'Indywidualne klucze Monthly (1 klucz na maks. 3 Maki), które pomagamy dobrać i zamówić',
        ],
        ctaLabel: 'Wybierz Monthly (Cloud UE)',
        formOptionValue: 'Klucze Monthly ze Speakeys Cloud (Mistral UE)',
      },
      {
        id: 'b2b-rollout',
        name: 'Wdrożenie zespołowe z konfiguracją i słownikiem',
        badge: 'Rekomendowane dla zespołów',
        forWhom: 'Działy sprzedaży, kancelarie, zespoły doradcze i zarządy pracujące na macOS',
        highlights: [
          'Pomoc w doborze i zamówieniu indywidualnych kluczy dla zespołu (Monthly z Cloud albo Lifetime pod BYOK)',
          'Przygotowanie wspólnego słownika firmowego (nazwy produktów, klienci, żargon) w dictionary.txt',
          'Uruchomienie na stanowiskach macOS oraz krótki warsztat nawyków pracy głosowej',
        ],
        ctaLabel: 'Zamów wdrożenie dla zespołu',
        formOptionValue: 'Wdrożenie zespołowe + słownik firmowy',
        featured: true,
      },
      {
        id: 'byok',
        badge: 'Wariant 02 · Licencje Lifetime + BYOK',
        name: 'Własny klucz API organizacji (Mistral UE lub Groq)',
        forWhom: 'Organizacje preferujące licencje bez subskrypcji i własną umowę z dostawcą AI',
        highlights: [
          'Licencja Lifetime nie zawiera Speakeys Cloud — działa wyłącznie z własnym kluczem API (BYOK)',
          'Ruch trafia z Maca bezpośrednio do API dostawcy, bez pośrednictwa serwerów Speakeys',
          'Klucz Mistral przetwarza dane w UE (api.eu.mistral.ai); klucz Groq przetwarza dane poza UE',
        ],
        ctaLabel: 'Skonsultuj wariant Lifetime + BYOK',
        formOptionValue: 'Klucze Lifetime + własny klucz API (BYOK)',
      },
    ],
    pricingNote:
      'Każdy klucz indywidualny (Monthly z dostępem do Speakeys Cloud lub Lifetime pod własny klucz API) obsługuje do 3 Maców. Finarena przygotowuje zamówienie kluczy, słownik firmowy i wdrożenie zespołu.',
  },
  security: {
    eyebrow: 'Prywatność i bezpieczeństwo (RODO / IT)',
    h2: 'Jasne zasady przetwarzania danych w Speakeys Cloud i trybie BYOK',
    intro:
      'Organizacja decyduje, czy korzysta ze Speakeys Cloud (Mistral w UE), czy z własnego klucza API (Mistral w UE albo Groq poza UE) — i dokładnie wie, co chroni lokalne maskowanie.',
    points: [
      {
        id: 'eu-mistral',
        title: 'Speakeys Cloud: wyłącznie Mistral w UE (api.eu.mistral.ai)',
        description:
          'W trybie Speakeys Cloud (trial i Monthly) zarówno rozpoznawanie mowy (Voxtral Small 3), jak i edycja AI działają w UE, bez zapisywania nagrań i tekstu. Gdy Cloud jest niedostępny, aplikacja może przełączyć się na własny klucz użytkownika (jeśli jest wpisany) — przy kluczu Groq dane mogą wówczas trafić poza UE.',
      },
      {
        id: 'local-masking',
        title: 'Lokalne maskowanie danych przed edycją AI',
        description:
          'Przed wysłaniem zaznaczonego tekstu do edycji AI (lewy ⌥) e-maile, telefony, PESEL, NIP, REGON, numery kont/kart i adresy są zamieniane lokalnie na tokeny i przywracane w wyniku. Nie dotyczy nagrania wysyłanego do transkrypcji ani imion i nazwisk.',
      },
      {
        id: 'local-calendar',
        title: 'Plan dnia składany lokalnie',
        description:
          'Przy pytaniach o kalendarz („Co mam dziś?”) zestawienie dnia i dopasowanie wpisów powstaje wyłącznie lokalnie na Macu — tytuły wydarzeń nie trafiają do modelu AI.',
      },
      {
        id: 'byok-disclosure',
        title: 'BYOK: Mistral (UE) albo Groq (poza UE)',
        description:
          'Klucze API są zapisywane w systemowym Keychainie macOS, a ruch idzie z Maca wprost do API dostawcy (bez serwerów Speakeys). Własny klucz Mistral przetwarza dane w UE, natomiast wybór Groq oznacza przetwarzanie danych poza UE.',
      },
    ],
    rodoNote:
      'Przetwarzanie w UE dotyczy Speakeys Cloud (api.eu.mistral.ai) oraz własnego klucza Mistral EU. Wybór własnego klucza Groq (BYOK) przekazuje dane do dostawcy poza UE. Lokalne maskowanie chroni identyfikatory wyłącznie przy edycji AI (nie dotyczy audio do transkrypcji ani imion i nazwisk).',
  },
  rollout: {
    eyebrow: 'Uruchomienie w firmie',
    h2: 'Wdrożenie Speakeys w zespole w 4 krokach',
    intro:
      'Bez integracji z bazami danych i bez przerywania bieżącej pracy zespołu.',
    steps: [
      {
        step: 'Krok 01',
        title: 'Dobór wariantu kluczy i dostawcy AI',
        description:
          'Ustalamy liczbę stanowisk (1 klucz na maks. 3 Maki) oraz model: klucze Monthly ze Speakeys Cloud (Mistral UE) czy klucze Lifetime z własnym kluczem Mistral UE / Groq.',
      },
      {
        step: 'Krok 02',
        title: 'Budowa słownika firmowego',
        description:
          'Zbieramy nazwy produktów, marek, klientów, nazwiska oraz skróty branżowe do pliku dictionary.txt z regułami odmiany.',
      },
      {
        step: 'Krok 03',
        title: 'Przekazanie kluczy i konfiguracja na Macach',
        description:
          'Pomagamy zamówić i rozdzielić indywidualne klucze dla zespołu oraz przeprowadzamy konfigurację uprawnień systemowych na Macach (mikrofon, Dostępność, Kalendarz).',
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
      'Podaj wielkość zespołu i preferowany wariant kluczy oraz dostawcy AI — wrócimy z propozycją startu.',
    deploymentFieldLabel: 'Preferowany model wdrożenia w firmie',
    deploymentOptions: [
      'Klucze Monthly ze Speakeys Cloud (Mistral UE)',
      'Wdrożenie zespołowe + słownik firmowy',
      'Klucze Lifetime + własny klucz API (BYOK)',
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
        question: 'Jakie są modele licencji dla zespołu?',
        answer:
          'Dostępne są indywidualne klucze w dwóch wariantach: Monthly (zawiera Speakeys Cloud w UE) oraz Lifetime (działa wyłącznie z własnym kluczem API Mistral lub Groq, bez Speakeys Cloud). Jeden klucz działa na maksymalnie 3 Macach. Przy wdrożeniu w firmie Finarena pomaga zamówić odpowiednią liczbę kluczy i przygotować konfigurację zespołu.',
      },
      {
        question: 'Czy wszystkie dane zawsze zostają w UE?',
        answer:
          'W Speakeys Cloud oraz przy użyciu własnego klucza Mistral przetwarzanie odbywa się w UE (api.eu.mistral.ai) i serwer Speakeys nie zapisuje nagrań ani tekstu. Jeśli natomiast użytkownik wybierze własny klucz Groq (BYOK), dane są przetwarzane przez Groq poza UE.',
      },
      {
        question: 'Co dokładnie obejmuje lokalne maskowanie danych wrażliwych?',
        answer:
          'Maskowanie zamienia e-maile, telefony, PESEL, NIP, REGON, numery kont/kart oraz adresy na tokeny lokalnie na Macu przed wysłaniem tekstu do edycji AI (lewy ⌥). Nie dotyczy nagrania głosu wysyłanego do transkrypcji ani imion i nazwisk.',
      },
    ],
  },
  finalCta: {
    h2: 'Przyspiesz codzienną komunikację zespołu na Macu z pełną jasnością co do danych.',
    subtitle:
      'Porozmawiajmy o doborze kluczy (Monthly z Cloud UE albo Lifetime + BYOK) oraz konfiguracji słownika firmowego dla Twojego zespołu.',
    ctaLabel: 'Zapytaj o wdrożenie w firmie',
  },
  featureList: [
    'Natywna aplikacja macOS 14+ (Swift, Apple Silicon i Intel) w pasku menu, działająca w miejscu kursora w każdej aplikacji',
    'Dyktowanie prawym ⌘ oraz edycja zaznaczenia i generowanie tekstu poleceniem głosowym pod lewym ⌥',
    'Akcje dnia i pamięć dnia: głosowe operacje w Kalendarzu i Przypomnieniach z kartą potwierdzenia i lokalnym składaniem planu dnia',
    'Speakeys Cloud w UE (Mistral Voxtral Small 3 + mistral-small-latest) bez zapisu audio i treści albo własny klucz API (Mistral w UE lub Groq poza UE)',
    'Lokalne maskowanie danych wrażliwych przed edycją AI (nie dotyczy nagrania ani imion i nazwisk) oraz firmowy słownik dictionary.txt z odmianą',
  ],
};
