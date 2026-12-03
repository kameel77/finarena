import type { ProductConfig } from './types';

export const DEMO_BOOKING_URL =
  process.env.NEXT_PUBLIC_IZZYDAY_DEMO_BOOKING_URL ||
  process.env.NEXT_PUBLIC_GROUPOS_DEMO_BOOKING_URL ||
  undefined;

export const izzydayProduct: ProductConfig = {
  layoutKind: 'enterprise-suite',
  slug: 'izzyday',
  name: 'izzyDAY',
  tagline: 'CRM, projekty, umowy i asystent AI (MCP) dla grup spółek i firm B2B',
  shortDescription:
    'System operacyjny dla firm i grup spółek: CRM, projekty, dokumenty, umowy, ryzyka oraz asystent AI przez MCP. Wdrażany w modelu Enterprise z dopasowaniem do procesów organizacji.',
  category: 'BusinessApplication',
  externalUrl: 'https://izzyday.app',
  noindex: false,
  demoBookingUrl: DEMO_BOOKING_URL,
  contactRecipientEmail: 'hello@finarena.pl',
  deploymentBadges: ['Wdrożenie Enterprise', 'Dedykowany serwer / VPS UE', 'Integracja z procesami', 'Asystent AI (MCP)'],
  audienceSummary: 'Grupy spółek, holdingi i organizacje B2B z własnymi procesami i wymogami IT',
  deploymentSummary: 'Wdrożenie Enterprise na dedykowanym VPS w UE lub infrastrukturze klienta (Docker Compose + Caddy) z integracją procesów',
  securitySummary: 'Izolacja PostgreSQL RLS, szyfrowanie plików AES-256, MFA (TOTP), dziennik audytu, brak dostępu MCP do plików Poufne',
  theme: {
    bgDark: '#0B0F17',
    bgDarkElevated: '#121826',
    bgDarkCard: '#171F30',
    bgLight: '#F6F4EF',
    bgLightSubtle: '#ECE9E1',
    surfaceLight: '#FFFFFF',
    textOnDark: '#F8FAFC',
    textMutedOnDark: '#94A3B8',
    textOnLight: '#0F172A',
    textMutedOnLight: '#475569',
    accent: '#4F6BFF',
    accentOnLight: '#2E4AE6',
    accentHover: '#2844D8',
    accentSoftDark: 'rgba(79, 107, 255, 0.16)',
    accentSoftLight: 'rgba(46, 74, 230, 0.10)',
    borderDark: 'rgba(148, 163, 184, 0.16)',
    borderLight: 'rgba(15, 23, 42, 0.11)',
    statusGreen: '#15803D',
    statusGreenBg: '#DCFCE7',
    statusAmber: '#B45309',
    statusAmberBg: '#FEF3C7',
    statusRed: '#B91C1C',
    statusRedBg: '#FEE2E2',
    fontSans: 'var(--font-sans), system-ui, -apple-system, sans-serif',
    fontMono: 'var(--font-mono), ui-monospace, SFMono-Regular, monospace',
    radiusCard: '14px',
    radiusButton: '10px',
  },
  seo: {
    title: 'izzyDAY — Wdrożenie Enterprise dla firm i grup spółek | Finarena',
    description:
      'CRM, projekty, dokumenty, umowy i asystent AI (MCP) w jednym systemie dla firm i grup wielu spółek. Wdrożenie Enterprise z integracją procesów na dedykowanym VPS w UE lub na infrastrukturze organizacji.',
    canonicalPath: '/produkty/izzyday',
    ogTitle: 'Cała grupa firm. Jeden system. Wdrożenie dopasowane do organizacji.',
    ogSubtitle:
      'CRM, projekty, dokumenty, umowy, ryzyka i bezpieczny asystent AI (MCP). Dedykowany serwer w UE albo instalacja na infrastrukturze klienta.',
  },
  navAnchors: [
    { id: 'problem', label: 'Problem' },
    { id: 'jak-dziala', label: 'Jak to działa' },
    { id: 'pulpit', label: 'Pulpit zarządu' },
    { id: 'dla-kogo', label: 'Dla kogo' },
    { id: 'bezpieczenstwo', label: 'Bezpieczeństwo i AI' },
    { id: 'wdrozenie', label: 'Wdrożenie Enterprise' },
    { id: 'faq', label: 'FAQ' },
  ],
  hero: {
    eyebrow: 'Produkt własny Finarena · Wdrożenie Enterprise',
    h1Variants: {
      a: 'Cała organizacja i grupa spółek. Jeden system dopasowany do Waszych procesów.',
      b: 'Zarządzaj grupą spółek i procesami w jednym systemie, bez mieszania danych.',
    },
    lead: 'Relacje z klientami, projekty, zadania, dokumenty, umowy i bezpieczny asystent AI (MCP) w jednym miejscu. Wdrażamy izzyDAY w modelu Enterprise — na dedykowanym serwerze w UE lub własnej infrastrukturze, z integracją pod procesy Twojej organizacji.',
    primaryCta: {
      label: 'Omów wdrożenie Enterprise',
      href: '#formularz',
    },
    secondaryCta: {
      label: 'Zobacz architekturę bezpieczeństwa',
      href: '#bezpieczenstwo',
    },
    microcopy:
      'Wdrożenie Enterprise · integracja z procesami organizacji · dedykowany serwer w UE · asystent AI (MCP) z RLS',
  },
  references: {
    heading: 'Pierwsze wdrożenie dedykowane:',
    items: [
      {
        name: 'East Gate Group',
        label: 'East Gate Group',
        role: 'Wdrożenie dedykowane dla grupy kapitałowej',
        logoSvg: 'east-gate',
        logoPath: '/products/izzyday/egg-wordmark.svg',
      },
    ],
  },
  problem: {
    eyebrow: 'Diagnoza operacyjna',
    h2: 'Kilka spółek, kilka działów, a procesy żyją w osobnych narzędziach.',
    intro:
      'Gdy zarząd prowadzi kilka podmiotów lub złożoną organizację, standardowe narzędzia pudełkowe wymuszają pracę na oddzielnych kontach albo mieszają dane wszystkich zespołów.',
    cards: [
      {
        id: 'scattered-tools',
        symptomTag: 'Rozproszony obraz',
        title: 'CRM w jednym dziale, Excel w drugim, ustalenia na komunikatorze. Zarząd nie widzi całości.',
        description:
          'Każda spółka lub dział raportuje w innym formacie. Zanim dane o szansach sprzedaży, zaległych zadaniach i wygasających umowach trafią na spotkanie zarządu, trzeba je ręcznie sklejać.',
      },
      {
        id: 'mixed-data',
        symptomTag: 'Brak izolacji',
        title: 'Wspólne konto w typowym CRM miesza dane podmiotów i daje za szerokie dostępy.',
        description:
          'W standardowych narzędziach wrzucenie kilku spółek lub partnerstw do jednego workspace’u oznacza, że zespoły widzą klientów, umowy i stawki, do których nie powinny mieć dostępu.',
      },
      {
        id: 'rigid-saas',
        symptomTag: 'Sztywny model poza kontrolą',
        title: 'Pudełkowe narzędzia nie dopasowują się do procesów firmy i trzymają dane poza Twoim serwerem.',
        description:
          'Organizacja dopasowuje swój proces do ograniczeń abonamentowego systemu w chmurze, nie ma kontroli nad serwerem ani nad tym, jak bezpiecznie podłączyć AI do firmowych danych.',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'Jak to działa',
    h2: 'Cztery obszary operacyjne oraz asystent AI w jednym modelu danych.',
    intro:
      'izzyDAY łączy strukturę spółek, CRM, pracę projektową, repozytorium umów i ryzyk oraz kontrolowany dostęp dla asystentów AI przez MCP.',
    steps: [
      {
        id: 'struktura',
        stepNumber: '01',
        label: 'Organizacja i uprawnienia',
        title: 'Spółki, marki i jednostki operacyjne w jednej strukturze. Każda z własnymi danymi i uprawnieniami.',
        bullets: [
          'Podmioty (spółki, JDG, fundacje) i jednostki operacyjne (działy, marki, partnerstwa) z hierarchią oraz widokiem całej grupy.',
          'Silnik uprawnień z domyślną odmową (organizacja → podmiot → projekt → rekord) i izolacją w bazie PostgreSQL (RLS).',
          'Własny branding organizacji, role systemowe oraz bezpłatne miejsca dla obserwatorów i gości.',
        ],
        mockupId: 'M1-M5',
      },
      {
        id: 'crm',
        stepNumber: '02',
        label: 'CRM, wyceny i sprzedaż',
        title: 'Firmy, osoby i szanse w lejkach per podmiot. Z wyceną, pilnowaniem następnego kroku i modułem Ofertomat.',
        bullets: [
          'Firmy i osoby jako osobne obiekty — jedna osoba może pełnić role w wielu firmach powiązanych z różnymi spółkami grupy.',
          'Szanse sprzedaży w lejkach Kanban per podmiot, wycena i zakres prac na szansie, wymagany następny krok oraz widok „Wymaga uwagi”.',
          'Opcjonalny moduł Ofertomat (wyceny i ankiety z automatycznym pobraniem danych po NIP) z dwukierunkową synchronizacją z lejkiem CRM.',
        ],
        mockupId: 'M2',
      },
      {
        id: 'praca',
        stepNumber: '03',
        label: 'Projekty i asystent AI (MCP)',
        title: 'Od wygranej szansy do projektu z zadaniami. Zespół pracuje w aplikacji, a zarząd może rozmawiać z danymi przez MCP.',
        bullets: [
          'Projekty → etapy → zadania → podzadania → checklisty, szablony branżowe, zadania cykliczne, „Moja praca” i kalendarz (ICS).',
          'Asystent AI przez protokół MCP (ChatGPT, Claude, Copilot) z uwierzytelnianiem OAuth 2.1 + PKCE: podsumowania tygodnia, statusy szans i dodawanie zadań z czatu.',
          'Asystent działa wyłącznie w uprawnieniach użytkownika, nie widzi dokumentów „Poufne”, nie może usuwać rekordów i ma główny wyłącznik dla całej organizacji.',
        ],
        mockupId: 'M3',
      },
      {
        id: 'dokumenty',
        stepNumber: '04',
        label: 'Dokumenty, umowy, ryzyka',
        title: 'Szyfrowane pliki, klauzula „Poufne” z audytem pobrań, rejestr umów z alertami i rejestr ryzyk.',
        bullets: [
          'Repozytorium dokumentów (podmiot, projekt, rekord CRM) z indywidualnym szyfrowaniem plików AES-256 i sumami SHA-256.',
          'Klasyfikacja „Poufne”: oddzielne nadawanie dostępu, wyłączony dostęp przez MCP oraz wpis do dziennika audytu przy każdym pobraniu.',
          'Rejestr umów z alertami terminów wygasania oraz rejestr ryzyk i obserwacji przypisanych do właścicieli.',
        ],
        mockupId: 'M4',
      },
    ],
  },
  executiveDashboard: {
    eyebrow: 'Pulpit zarządu',
    h2: 'Zarząd widzi całą organizację. Bez raportów sklejanych w Excelu.',
    description:
      'Szanse, projekty, zaległości, ryzyka i terminy umów wszystkich spółek i działów na jednym pulpicie. Zespoły widzą tylko swój zakres.',
    highlights: [
      {
        label: 'Zagregowany widok grupy i porównanie spółek',
        detail:
          'Jednym przełącznikiem przechodzisz między zagregowanymi wskaźnikami całej grupy a widokiem pojedynczej spółki, marki lub działu.',
      },
      {
        label: 'Alerty umów, ryzyk i zaległości',
        detail:
          'Wygasające umowy, otwarte ryzyka, zadania po terminie i szanse wymagające uwagi w jednym uporządkowanym miejscu.',
      },
      {
        label: 'Wyszukiwanie globalne, eksport i pytania do AI',
        detail:
          'Szybkie wyszukiwanie z poszanowaniem uprawnień, eksport widoków oraz podsumowania zarządcze przez bezpieczne połączenie MCP.',
      },
    ],
  },
  forWhom: {
    eyebrow: 'Dla kogo (struktury i branże)',
    h2: 'Dla organizacji wielopodmiotowych i firm wymagających dopasowanego wdrożenia',
    orgTypesTitle: 'Typy organizacji',
    orgTypes: [
      'Holdingi i grupy kapitałowe',
      'Firmy wielomarkowe i oddziałowe',
      'Partnerstwa i joint venture',
      'Organizacje z wymogami compliance i własnym IT',
      'Grupy spółek i JDG wokół jednego zarządu',
    ],
    industriesTitle: 'Obszary wdrożeń',
    industries: [
      {
        id: 'energia-oze',
        title: 'Energia i OZE',
        pain: 'Wiele spółek celowych i wykonawczych, kontrakty długoterminowe, rygorystyczne terminy umowne i dokumentacja techniczna.',
        solution:
          'Osobne uprawnienia dla każdej spółki, rejestr umów z alertami terminów oraz integracja obiegu dokumentów i ryzyk.',
        iconName: 'Wrench',
      },
      {
        id: 'nieruchomosci-deweloperka',
        title: 'Nieruchomości i deweloperka',
        pain: 'Osobne spółki celowe dla inwestycji, dziesiątki umów z wykonawcami i konieczność nadzoru właścicielskiego nad harmonogramami.',
        solution:
          'Struktura grupy z podziałem na podmioty, poufne foldery dokumentów z audytem pobrań i wspólny pulpit zarządu.',
        iconName: 'Building2',
      },
      {
        id: 'motoryzacja',
        title: 'Motoryzacja (dealerzy, leasing, wynajem)',
        pain: 'Równoległe spółki handlowe, flotowe i usługowe obsługujące tych samych klientów biznesowych.',
        solution:
          'Firmy i osoby jako osobne obiekty (jedna osoba w wielu firmach), lejki szans per spółka i pilnowanie kolejnego kroku.',
        iconName: 'Car',
      },
      {
        id: 'eventy-sport',
        title: 'Eventy i sport',
        pain: 'Wiele marek projektowych, równoległe wydarzenia, dziesiątki partnerów i napięte terminy realizacji.',
        solution:
          'Projekty z etapami i checklistami, kalendarz, zadania cykliczne i dopasowane szablony realizacji.',
        iconName: 'CalendarRange',
      },
      {
        id: 'handel-marki',
        title: 'Handel i grupy marek',
        pain: 'Kilka marek i kanałów sprzedaży pod jednym właścicielem, rozproszone ustalenia i brak wspólnego obrazu pracy zespołów.',
        solution:
          'Jednostki operacyjne (marki) w jednej strukturze, widok „Moja praca” i raportowanie w czasie rzeczywistym.',
        iconName: 'Cpu',
      },
      {
        id: 'uslugi-profesjonalne',
        title: 'Biura rachunkowe, kancelarie i doradztwo',
        pain: 'Wrażliwe dokumenty klientów, powtarzalne wyceny i wymóg ścisłego odseparowania zespołów.',
        solution:
          'Uprawnienia per projekt i dokument, pliki „Poufne” z audytem pobrań oraz integracja z ankietami i wycenami (Ofertomat).',
        iconName: 'Briefcase',
      },
      {
        id: 'inwestycje-pe',
        title: 'Inwestycje i private equity',
        pain: 'Nadzór nad portfelem spółek operacyjnych bez spójnego widoku ryzyk, kluczowych umów i postępu inicjatyw.',
        solution:
          'Pulpit zarządu agregujący aktywne szanse, projekty, zaległości, ryzyka i umowy wygasające w 30 dni.',
        iconName: 'ShieldCheck',
      },
    ],
    profileNote:
      'Wdrożenie Enterprise kierujemy do organizacji, które potrzebują nie tylko licencji, ale też odwzorowania swojej struktury, integracji z wewnętrznymi procesami i pełnej kontroli nad infrastrukturą.',
    betaCard: {
      badge: 'Wariant branżowy · Pilotaż',
      title:
        'Firmy wykonawcze i instalacyjne: umowa → zadania dla brygady → zdjęcia z budowy → protokół odbioru → rozliczenie etapów.',
      subtitle: 'Wdrożenia pilotażowe',
      description:
        'Konfigurujemy wariant branżowy dla firm wykonawczych B2B (elektryka, HVAC, instalacje sanitarne, automatyka i BMS, fit-out), łączący pracę w terenie z kontrolą odbiorów, aneksów i kaucji.',
      painPoints: [
        'Zadania dla ekipy powiązane z konkretnym etapem umowy wykonawczej.',
        'Dokumentacja zdjęciowa i checklista wykonania przed zgłoszeniem odbioru.',
        'Uporządkowana ścieżka od protokołu odbioru do fakturowania etapów i pilnowania kaucji.',
      ],
      ctaLabel: 'Zgłoś firmę do wdrożenia',
      ctaHref: '#formularz',
    },
    notForNote: {
      title: 'Uczciwie „nie dla”',
      description:
        'izzyDAY nie jest programem księgowym, nie wystawia faktur i nie zastępuje systemu FK ani ERP — integruje się z procesami operacyjnymi wokół nich.',
    },
  },
  security: {
    eyebrow: 'Bezpieczeństwo danych, RODO, własny serwer i AI (MCP)',
    h2: 'Architektura Enterprise: izolacja w bazie, własny serwer i kontrolowane AI.',
    intro:
      'Wdrażamy izzyDAY na dedykowanym serwerze w UE lub na infrastrukturze Twojej organizacji — z fizyczną izolacją danych i ścisłą kontrolą nad kanałem AI (MCP).',
    comparisonCards: [
      {
        id: 'cloud',
        badge: 'Wariant 01 · Dedykowana instancja w UE',
        title: 'Dedykowany serwer VPS w UE (zarządzany)',
        subtitle:
          'Fizycznie odseparowana instancja wyłącznie dla Twojej organizacji — w wybranej lokalizacji w UE, utrzymywana i aktualizowana przez zespół Finarena.',
        points: [
          'Osobny serwer i osobna baza PostgreSQL (RLS) tylko dla Twojej firmy',
          'Wybór lokalizacji serwera na terenie UE (EOG)',
          'Codzienne szyfrowane kopie zapasowe (S3) z cotygodniowym testem odtworzenia',
          'Aktualizacje w uzgodnionych oknach serwisowych',
        ],
      },
      {
        id: 'vps',
        badge: 'Wariant 02 · Własna infrastruktura klienta',
        title: 'Instalacja na infrastrukturze organizacji (On-premise)',
        subtitle:
          'Identyczny kod produktu uruchamiany na serwerach Twojej organizacji (Docker Compose + Caddy, podpisana licencja), pod kontrolą własnego działu IT.',
        points: [
          'Pełna suwerenność danych wewnątrz sieci i polityk IT klienta',
          'Integracja z wewnętrznymi procesami i systemami przez API v1',
          'Kontrolowane aktualizacje z możliwością wycofania',
          'Wsparcie wdrożeniowe i SLA zespołu Finarena',
        ],
        highlighted: true,
      },
    ],
    whyVpsTitle: 'Dlaczego organizacje wybierają wdrożenie dedykowane izzyDAY',
    whyVpsBullets: [
      'Brak współdzielonej bazy między klientami: incydent u innej firmy nie dotyka Twoich danych.',
      'Jasna lokalizacja danych i pełna zgodność z wewnętrznymi wymogami IT, banków, inwestorów i audytorów.',
      'Kanał AI (MCP) działa wyłącznie przez OAuth 2.1 + PKCE na uprawnieniach użytkownika, nigdy nie udostępnia plików „Poufne” i może być wyłączony dla całej organizacji.',
      'Każdy dostęp, zmiana (także wykonana z czatu AI) oraz pobranie poufnego dokumentu trafia do pełnego dziennika audytu.',
      'Mniejsze ryzyko uzależnienia od zewnętrznego dostawcy chmurowego: system i kopie zapasowe działają pod Twoją kontrolą.',
    ],
    featuresTitle: 'Sześć warstw zabezpieczeń w standardzie',
    features: [
      {
        id: 'mfa-totp',
        title: 'MFA (TOTP) i kontrola sesji',
        description:
          'Uwierzytelnianie dwuskładnikowe TOTP (z możliwością wymuszenia w całej organizacji), hasła argon2id, limity prób logowania i zdalne zarządzanie sesjami.',
        iconName: 'KeyRound',
      },
      {
        id: 'granular-permissions',
        title: 'Domyślna odmowa i PostgreSQL RLS',
        description:
          'Silnik polityk na poziomach organizacji, podmiotu, projektu i rekordu połączony z Row-Level Security w bazie danych.',
        iconName: 'Shield',
      },
      {
        id: 'confidential-files',
        title: 'Pliki AES-256 i klauzula „Poufne”',
        description:
          'Indywidualne szyfrowanie plików AES-256 i sumy SHA-256. Dokumenty „Poufne” mają oddzielny dostęp, rejestr pobrań i blokadę w MCP.',
        iconName: 'Lock',
      },
      {
        id: 'audit-log',
        title: 'Pełny dziennik zmian (w tym akcje MCP)',
        description:
          'Historia operacji z wartościami przed i po, oznaczeniem źródła (np. akcja przez asystenta MCP) i eksportem audytu.',
        iconName: 'History',
      },
      {
        id: 'trash-restore',
        title: 'Kosz i przywracanie',
        description:
          'Ochrona przed przypadkowym usunięciem danych — usunięte rekordy trafiają do kosza z możliwością kontrolowanego przywrócenia.',
        iconName: 'FileSpreadsheet',
      },
      {
        id: 'daily-backup-restore',
        title: 'Szyfrowany backup S3 z testem odtworzenia',
        description:
          'Codzienne kopie zapasowe bazy i plików poza serwer aplikacji (HKDF/AES-256-GCM), co tydzień weryfikowane automatycznym testem odtworzenia.',
        iconName: 'DatabaseBackup',
      },
    ],
    rodoBlock: {
      title: 'RODO, zgodność i dostawca',
      bullets: [
        'Dane przetwarzane w UE (EOG) lub bezpośrednio w infrastrukturze klienta.',
        'Umowa powierzenia przetwarzania danych (art. 28 RODO) przy wdrożeniu zarządzanym.',
        'Właściciel konta decyduje, czy asystent MCP jest włączony dla organizacji.',
        'Dostawca: Finarena Sp. z o.o., zespół inżynierski z Polski.',
      ],
    },
  },
  cooperationModels: {
    eyebrow: 'Model wdrożenia Enterprise',
    h2: 'Wdrażamy izzyDAY jako projekt dopasowany do procesów Twojej organizacji.',
    intro:
      'W Finarenie nie sprzedajemy samego dostępu do pustej aplikacji. Łączymy konfigurację systemu, integrację z procesami wewnątrz firmy oraz uruchomienie z zespołem.',
    cards: [
      {
        id: 'enterprise-vps',
        name: 'Wdrożenie na dedykowanym VPS (UE)',
        badge: 'Zarządzane przez Finarena',
        forWhom: 'Grupy spółek i organizacje bez własnego zespołu utrzymania serwerów',
        highlights: [
          'Dedykowany serwer i baza wyłącznie dla Twojej organizacji',
          'Mapowanie struktury spółek, ról, lejków i obiegów dokumentów',
          'Integracje z procesami i narzędziami firmy przez API',
        ],
        ctaLabel: 'Omów wdrożenie VPS',
        hostingPreferenceValue: 'Dedykowany VPS',
      },
      {
        id: 'enterprise-onprem',
        name: 'Wdrożenie na infrastrukturze klienta',
        badge: 'Pełna suwerenność IT',
        forWhom: 'Organizacje z własnym działem IT, politykami bezpieczeństwa lub wieloma podmiotami',
        highlights: [
          'Instalacja na własnym serwerze (Docker Compose + Caddy)',
          'Integracja z procesami wewnętrznymi, migracja danych i API v1',
          'Szkolenie administratorów, zarządu i zespołów operacyjnych',
        ],
        ctaLabel: 'Omów instalację u klienta',
        hostingPreferenceValue: 'Własny serwer',
        featured: true,
      },
      {
        id: 'enterprise-custom',
        name: 'Rozszerzenie dedykowane (Finarena Build)',
        badge: 'System + custom integracje',
        forWhom: 'Firmy łączące gotowy rdzeń izzyDAY z dedykowanymi modułami lub automatyzacjami',
        highlights: [
          'Wszystko z wdrożenia Enterprise (VPS lub On-prem)',
          'Dedykowane konektory (ERP, księgowość, portale, Ofertomat)',
          'Ciągły rozwój procesów i wsparcie zespołu po starcie',
        ],
        ctaLabel: 'Porozmawiajmy o zakresie',
        hostingPreferenceValue: 'Nie wiem',
      },
    ],
    pricingNote:
      'Wdrożenia izzyDAY w ramach Finarena realizujemy w modelu Enterprise — zakres, integracje z procesami i warunki wyceniamy indywidualnie po rozmowie diagnostycznej.',
  },
  onboarding: {
    eyebrow: 'Proces wdrożenia w organizacji',
    h2: 'Od audytu procesów do działającego systemu w 4 krokach',
    intro:
      'Każde wdrożenie izzyDAY prowadzimy tak, aby system odzwierciedlał realną pracę firmy i został przyjęty przez zespół.',
    steps: [
      {
        step: 'Krok 01',
        title: 'Audyt struktury i procesów',
        description:
          'Mapujemy spółki, działy, procesy sprzedaży, realizacji projektów i obiegu umów oraz określamy punkty styku z innymi systemami.',
      },
      {
        step: 'Krok 02',
        title: 'Konfiguracja, migracja i integracje',
        description:
          'Ustawiamy podmioty, role, uprawnienia i szablony, przenosimy dane z obecnych narzędzi i łączymy izzyDAY z procesami organizacji.',
      },
      {
        step: 'Krok 03',
        title: 'Uruchomienie na wybranej infrastrukturze',
        description:
          'Wdrażamy dedykowane środowisko w UE lub na serwerach klienta, konfigurujemy MFA, kopie zapasowe oraz polityki asystenta AI (MCP).',
      },
      {
        step: 'Krok 04',
        title: 'Szkolenie zespołu i przejęcie pracy',
        description:
          'Prowadzimy warsztat wdrożeniowy dla zarządu i liderów, tak aby nawyki pracy w nowym systemie utrzymały się od pierwszego tygodnia.',
      },
    ],
  },
  formSection: {
    eyebrow: 'Wdrożenie w organizacji',
    h2: 'Porozmawiajmy o wdrożeniu izzyDAY w Twojej firmie',
    intro:
      'Wybierz „Wdrożenie Enterprise”, aby omówić konfigurację pod strukturę i procesy Twojej organizacji, albo „Pilotaż branżowy”, jeśli prowadzisz firmę wykonawczą.',
    tabs: {
      demo: {
        label: 'Wdrożenie Enterprise',
        badge: 'Organizacje, grupy spółek i integracja procesów',
        submitLabel: 'Wyślij zapytanie o wdrożenie',
      },
      beta: {
        label: 'Pilotaż branżowy',
        badge: 'Firmy wykonawcze i instalacyjne',
        submitLabel: 'Zgłoś firmę do pilotażu',
      },
    },
    rodoConsentText:
      'Wyrażam zgodę na przetwarzanie moich danych osobowych przez Finarena Sp. z o.o. w celu kontaktu i przygotowania propozycji wdrożenia zgodnie z',
    thankYou: {
      title: 'Dziękujemy za zgłoszenie.',
      message:
        'Twoja wiadomość trafiła do zespołu Finarena. Odezwiemy się, aby omówić strukturę organizacji, procesy i model wdrożenia izzyDAY.',
      bookingPrompt:
        'Możesz też od razu wybrać dogodny termin rozmowy w kalendarzu:',
      bookingCtaLabel: 'Wybierz termin rozmowy',
      betaMessage:
        'Dziękujemy za zgłoszenie do wdrożenia pilotażowego. Skontaktujemy się z Tobą, aby omówić specyfikę procesów Twojej firmy.',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Najczęściej zadawane pytania o wdrożenie Enterprise',
    items: [
      {
        question: 'Czym wdrożenie Enterprise izzyDAY przez Finarena różni się od zwykłego konta w chmurze?',
        answer:
          'W modelu Enterprise w Finarena nie zostajesz z pustą aplikacją: mapujemy strukturę spółek i działów, konfigurujemy uprawnienia i szablony, integrujemy izzyDAY z wewnętrznymi procesami firmy (przez API lub dedykowane konektory) i uruchamiamy całość na dedykowanym serwerze VPS w UE lub infrastrukturze klienta.',
      },
      {
        question: 'Jak bezpiecznie działa asystent AI (ChatGPT / Claude / Copilot) przez MCP?',
        answer:
          'Połączenie korzysta z OAuth 2.1 + PKCE i działa wyłącznie na uprawnieniach zalogowanego użytkownika oraz izolacji PostgreSQL RLS. Dokumenty oznaczone jako „Poufne” są wyłączone z MCP, asystent nie może usuwać rekordów ani wysyłać e-maili, a właściciel organizacji może wyłączyć kanał MCP jednym przełącznikiem.',
      },
      {
        question: 'Czy można zainstalować izzyDAY na naszych własnych serwerach?',
        answer:
          'Tak. Ten sam kod aplikacji uruchamiamy jako instalację dedykowaną (Docker Compose + Caddy, podpisana licencja) na własnej infrastrukturze organizacji lub na dedykowanym serwerze VPS w wybranej lokalizacji w UE.',
      },
      {
        question: 'Czy izzyDAY zastępuje księgowość lub system ERP?',
        answer:
          'Nie. Nie wystawiamy faktur i nie prowadzimy księgowości — porządkujemy sprzedaż, projekty, dokumenty, umowy i ryzyka, a z systemami finansowymi łączymy procesy przez API.',
      },
      {
        question: 'Czy jest dostępna integracja dla biur rachunkowych (Ofertomat)?',
        answer:
          'Tak. Moduł Ofertomat automatyzuje ankiety klientów i wyliczenia wycen po numerze NIP oraz synchronizuje zgłoszenia bezpośrednio z lejkiem szans w izzyDAY CRM.',
      },
      {
        question: 'Jak szybko organizacja przechodzi od rozmowy do startu?',
        answer:
          'Zależy to od liczby podmiotów, zakresu migracji danych i integracji z procesami wewnętrznymi. Po 30-minutowej rozmowie diagnostycznej przedstawiamy konkretny harmonogram i wariant wdrożenia.',
      },
    ],
  },
  finalCta: {
    h2: 'Wdróż izzyDAY w strukturze i procesach swojej organizacji.',
    subtitle:
      'Porozmawiajmy o strukturze Twojej firmy lub grupy spółek, wymaganych integracjach procesowych i wyborze między dedykowanym VPS w UE a instalacją na własnym serwerze.',
    ctaLabel: 'Omów wdrożenie Enterprise',
    ctaHref: '#formularz',
  },
  featureList: [
    'Podmioty (spółki/JDG) i jednostki operacyjne (działy, marki, partnerstwa), hierarchia i widok grupy bez mieszania danych',
    'CRM: firmy i osoby jako osobne obiekty (osoba w wielu firmach), szanse w lejkach per podmiot, wycena na szansie, wymagany następny krok i moduł Ofertomat',
    'Praca: projekty → etapy → zadania → podzadania → checklisty, „Moja praca”, kalendarz (ICS), szablony i projekt tworzony z wygranej szansy',
    'Asystent AI przez MCP (OAuth 2.1 + PKCE) dla ChatGPT, Claude i Copilot z poszanowaniem uprawnień, RLS i wykluczeniem plików Poufne',
    'Dokumenty, umowy i ryzyka: szyfrowanie AES-256, sumy SHA-256, klauzula „Poufne” z audytem pobrań, rejestr umów z alertami i rejestr ryzyk',
    'Bezpieczeństwo Enterprise: MFA (TOTP), argon2id, PostgreSQL RLS, pełny dziennik audytu, codzienne kopie zapasowe S3 z testem odtworzenia, dedykowany VPS lub instalacja On-premise',
  ],
};
