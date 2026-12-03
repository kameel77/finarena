import type { OrgProductConfig } from './types';

export const talentpilotProduct: OrgProductConfig = {
  layoutKind: 'org-product',
  slug: 'talentpilot',
  name: 'TalentPilot',
  tagline: 'Żywa mapa 34 talentów CliftonStrengths® dla zespołów i liderów',
  shortDescription:
    'Platforma HR tech zamieniająca statyczne raporty PDF z badania CliftonStrengths® w codzienne narzędzie lidera: matryca zespołu, luki kompetencyjne, krytyczne zależności, pary komplementarne i asystent AI.',
  category: 'BusinessApplication',
  externalUrl: 'https://talentpilot.io',
  caseStudySlug: 'talentpilot',
  noindex: false,
  contactRecipientEmail: 'hello@finarena.pl',
  deploymentBadges: ['CliftonStrengths® (34 talenty)', 'Matryca i luki zespołu', 'Warsztat Finarena Leadership', 'Role i ochrona prywatności'],
  audienceSummary: 'Zarządy, działy HR, menedżerowie zespołów i liderzy budujący organizacje oparte o mocne strony',
  deploymentSummary: 'Wdrożenie platformy w organizacji samodzielnie lub w pakiecie z praktyką doradczą Finarena Leadership (sesje 1:1 i warsztat)',
  securitySummary: 'Dostęp oparty o role (Admin / Manager / User), ukrycie ryzyk i nazwisk w linkach prezentacyjnych, brak otwartego wglądu całej firmy',
  theme: {
    bgDark: '#13161C',
    bgDarkElevated: '#1A1F28',
    bgDarkCard: '#222834',
    bgLight: '#F6F3ED',
    bgLightSubtle: '#EFEBE3',
    surfaceLight: '#FFFFFF',
    textOnDark: '#F8FAFC',
    textMutedOnDark: '#9CA3AF',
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
    title: 'TalentPilot — Matryca talentów zespołu CliftonStrengths® dla firm | Finarena',
    description:
      'Wdróż w organizacji platformę TalentPilot: pełne profile 34 talentów, matryca zespołu, analiza luk i krytycznych zależności, pary komplementarne oraz asystent AI — opcjonalnie z warsztatem Finarena Leadership.',
    canonicalPath: '/produkty/talentpilot',
    ogTitle: 'TalentPilot dla organizacji. Od raportów PDF do żywej mapy zespołu.',
    ogSubtitle:
      'Pełny ranking 34 talentów, matryca całego zespołu, analiza luk, pojedynczych punktów zależności i asystent AI dla liderów.',
    ogHighlights: [
      { label: 'Model talentów', value: '34', note: 'Pełny ranking i 4 domeny' },
      { label: 'Analiza zespołu', value: 'Matryca', note: 'Luki i krytyczne zależności' },
      { label: 'Współpraca', value: 'Pary', note: 'Zestawienia komplementarne' },
      { label: 'Wdrożenie', value: 'SaaS + HR', note: 'Z praktyką Finarena Leadership' },
    ],
  },
  hero: {
    eyebrow: 'Produkt własny Finarena · HR & Leadership Tech',
    h1: 'Zamień raporty talentów, do których nikt nie wraca, w codzienne narzędzie lidera.',
    lead: 'TalentPilot zbudowaliśmy najpierw dla własnej praktyki doradczej CliftonStrengths® (ponad 420 sesji 1:1), a dziś wdrażamy go w organizacjach — jako samodzielną platformę dla HR i menedżerów albo w komplecie z warsztatem i mentoringiem Finarena Leadership.',
    primaryCtaLabel: 'Zapytaj o wdrożenie w organizacji',
    externalCtaLabel: 'Zobacz stronę talentpilot.io',
    trustFacts: [
      'Pełny ranking wszystkich 34 talentów w 4 domenach',
      'Analiza luk i pojedynczych punktów zależności w zespole',
      'Opcjonalne połączenie z certyfikowanym zespołem Finarena Leadership',
    ],
  },
  scenarios: {
    eyebrow: 'Dlaczego organizacje go wdrażają',
    h2: 'Wiedza o talentach nie powinna kończyć się w szufladzie po jednym warsztacie',
    intro:
      'Firmy inwestują w badania CliftonStrengths®, ale po kilku tygodniach menedżerowie nie pamiętają profili swoich ludzi i dalej przydzielają role na wyczucie.',
    items: [
      {
        id: 'leaders',
        roleTag: 'Menedżerowie i liderzy zespołów',
        title: 'Decyzje o obsadzie ról i delegowaniu oparte na danych o zespole',
        description:
          'Zamiast porównywać dziesięć plików PDF, lider widzi cały zespół na jednej matrycy i od razu wie, komu powierzyć dany typ zadań oraz z kim połączyć go w parę.',
      },
      {
        id: 'hr-people',
        roleTag: 'Działy HR i People',
        title: 'Wykrywanie luk i pojedynczych punktów zależności zanim zaczną boleć',
        description:
          'Analiza wskazuje obszary, w których cały zespół polega na jednej osobie, oraz domeny, które wymagają wsparcia przy rekrutacji lub dzieleniu ról.',
      },
      {
        id: 'teams',
        roleTag: 'Zespoły projektowe i działy',
        title: 'Wspólny język współpracy dostępny jednym linkiem (z ochroną prywatności)',
        description:
          'Zespół może przeglądać swoją mapę przez nieindeksowany link prezentacyjny (z możliwością ukrycia nazwisk i domyślnie wyłączoną analizą ryzyk).',
      },
      {
        id: 'board',
        roleTag: 'Zarząd i transformacja',
        title: 'Połączenie technologii z realną zmianą nawyków liderów',
        description:
          'Platformę można wdrożyć razem z zespołem Finarena Leadership: diagnozą 1:1, mapą kompetencji organizacji i follow-upem po 6–12 tygodniach.',
      },
    ],
  },
  modules: {
    eyebrow: 'Zakres platformy',
    h2: 'Wszystko, czego potrzebuje lider między sesjami rozwojowymi',
    intro:
      'Zaprojektowane z perspektywy codziennej pracy menedżera i doradcy, a nie kolejnego generatora statycznych raportów.',
    items: [
      {
        id: 'full-34',
        badge: 'Profile',
        title: 'Pełny ranking 34 talentów z podziałem na 4 domeny',
        description:
          'Przełączanie widoku Top 5, Top 15 oraz wszystkich 34 talentów dla każdej osoby — z łatwym importem gotowych raportów PDF i obsługą profili osób bez kont.',
      },
      {
        id: 'matrix',
        badge: 'Zespół',
        title: 'Matryca talentów i rozkład domen całego zespołu',
        description:
          'Jeden ekran porównujący cały zespół lub dział w podziale na domeny (Wykonywanie, Wpływanie, Budowanie relacji, Myślenie strategiczne).',
      },
      {
        id: 'risks-gaps',
        badge: 'Analiza',
        title: 'Luki kompetencyjne i krytyczne zależności',
        description:
          'Automatyczne wskazanie pojedynczych punktów zależności oraz nadreprezentacji i braków talentowych w strukturze zespołu.',
      },
      {
        id: 'pairs',
        badge: 'Współpraca',
        title: 'Pary komplementarne',
        description:
          'Zestawienia osób, których talenty wzajemnie się uzupełniają przy projektach, negocjacjach lub prowadzeniu zmian.',
      },
      {
        id: 'ai-copilot',
        badge: 'AI',
        title: 'Asystent AI znający profil zespołu',
        description:
          'Wsparcie w przygotowaniu rozmowy 1:1, podziale odpowiedzialności i doborze sposobu komunikacji z konkretną osobą lub zespołem.',
      },
      {
        id: 'presentation-link',
        badge: 'Udostępnianie',
        title: 'Prezentacja zespołu przez bezpieczny link',
        description:
          'Nieindeksowany link dla zespołu do szybkiej prezentacji na warsztacie lub spotkaniu, z opcją anonimizacji nazwisk.',
      },
    ],
  },
  deployments: {
    eyebrow: 'Wdrożenie w organizacji',
    h2: 'Dwie ścieżki wdrożenia TalentPilot w Twojej firmie',
    intro:
      'Możesz uruchomić samą platformę dla posiadanych już wyników CliftonStrengths® albo połączyć wdrożenie systemu z programem rozwojowym Finarena Leadership.',
    options: [
      {
        id: 'platform-org',
        badge: 'Ścieżka 01 · Platforma dla organizacji',
        name: 'TalentPilot dla zespołów i HR',
        forWhom: 'Organizacje, które mają już wykonane badania CliftonStrengths® i chcą je uporządkować',
        highlights: [
          'Środowisko wielozespołowe z podziałem na działy i rolami (Admin, Manager, User)',
          'Import dotychczasowych raportów PDF pracowników do jednej matrycy',
          'Wsparcie startowe przy konfiguracji struktury zespołów',
        ],
        ctaLabel: 'Wdróż platformę w firmie',
        formOptionValue: 'Platforma TalentPilot dla organizacji',
      },
      {
        id: 'platform-plus-leadership',
        badge: 'Rekomendowane · Technologia + Ludzie',
        name: 'TalentPilot + Finarena Leadership',
        forWhom: 'Firmy chcące przeprowadzić badanie, zmapować zespoły i utrwalić zmianę u liderów',
        highlights: [
          'Certyfikowane sesje indywidualne 1:1 (CliftonStrengths®) dla liderów i kluczowych osób',
          'Konfiguracja matryc zespołów w TalentPilot oraz analiza luk i ryzyk obsady ról',
          'Warsztat wdrożeniowy dla zespołu + follow-up po 6–12 tygodniach',
        ],
        ctaLabel: 'Omów wdrożenie z warsztatem',
        formOptionValue: 'TalentPilot + warsztat Finarena Leadership',
        featured: true,
      },
      {
        id: 'pilot-team',
        badge: 'Ścieżka 03 · Pilotaż w jednym dziale',
        name: 'Pilotaż dla wybranego zespołu',
        forWhom: 'Zarządy i HR chcące sprawdzić narzędzie na jednym zespole przed skalowaniem na firmę',
        highlights: [
          'Uruchomienie na jednym zespole (np. 6–20 osób) w kilka dni',
          'Wspólne omówienie matrycy i krytycznych zależności z perspektywy biznesowej',
          'Jasne kryteria decyzji o rozszerzeniu na kolejne działy',
        ],
        ctaLabel: 'Uruchom pilotaż zespołu',
        formOptionValue: 'Pilotaż dla wybranego zespołu',
      },
    ],
    pricingNote:
      'Zakres i model rozliczenia dobieramy w zależności od liczby zespołów oraz tego, czy wdrożenie obejmuje sesje i warsztaty Finarena Leadership.',
  },
  security: {
    eyebrow: 'Prywatność i uprawnienia',
    h2: 'Wrażliwe dane o talentach i ryzykach widzą tylko uprawnione osoby',
    intro:
      'Profile talentów i analiza krytycznych zależności w zespole to dane, których nie należy udostępniać bez kontroli całej firmie.',
    points: [
      {
        id: 'roles',
        title: 'Dostęp oparty o role (Admin / Manager / User)',
        description:
          'Analizę ryzyk zespołu, luk i krytycznych zależności widzą wyłącznie lider zespołu, coach oraz administrator organizacji.',
      },
      {
        id: 'safe-links',
        title: 'Bezpieczne linki prezentacyjne',
        description:
          'Link do prezentacji zespołu nie jest indeksowany w wyszukiwarkach, pozwala ukryć nazwiska i ma domyślnie wyłączoną sekcję ryzyk.',
      },
      {
        id: 'multi-tenant',
        title: 'Izolacja organizacji',
        description:
          'Dane każdej organizacji są odseparowane na poziomie architektury wielopodmiotowej (FastAPI + PostgreSQL).',
      },
      {
        id: 'no-accounts-needed',
        title: 'Profile osób bez konieczności zakładania kont',
        description:
          'Możesz budować pełną matrycę zespołu bez wymuszania rejestracji na każdym pracowniku — dostęp nadajesz tam, gdzie jest potrzebny.',
      },
    ],
    rodoNote:
      'Finarena Sp. z o.o. zapewnia obsługę wdrożeniową w modelu zgodnym z RODO oraz wsparcie merytoryczne certyfikowanego praktyka CliftonStrengths®.',
  },
  rollout: {
    eyebrow: 'Proces wdrożenia',
    h2: 'Jak uruchamiamy TalentPilot w organizacji',
    intro:
      'Od zebrania wyników i struktury zespołów do narzędzia, z którego menedżerowie korzystają co tydzień.',
    steps: [
      {
        step: 'Krok 01',
        title: 'Struktura zespołów i cel wdrożenia',
        description:
          'Ustalamy, jakie zespoły mapujemy, jakie wyzwania decyzyjne ma wspierać matryca oraz czy włączamy sesje 1:1 Finarena Leadership.',
      },
      {
        step: 'Krok 02',
        title: 'Import wyników lub realizacja badań',
        description:
          'Importujemy istniejące raporty PDF CliftonStrengths® albo przeprowadzamy badania i indywidualne sesje dla nowych osób.',
      },
      {
        step: 'Krok 03',
        title: 'Analiza matrycy, luk i zależności',
        description:
          'Konfigurujemy role dostępu i wspólnie z HR/zarządem przeglądamy mapę domen, luki oraz pary komplementarne.',
      },
      {
        step: 'Krok 04',
        title: 'Warsztat zespołu i follow-up',
        description:
          'Przekazujemy gotowe narzędzie liderom i zespołom wraz z warsztatem pracy na wspólnym języku mocnych stron.',
      },
    ],
  },
  formSection: {
    eyebrow: 'Wdrożenie w organizacji',
    h2: 'Porozmawiajmy o wdrożeniu TalentPilot w Twojej firmie',
    intro:
      'Napisz, ile zespołów chcesz zmapować i czy organizacja posiada już raporty CliftonStrengths®.',
    deploymentFieldLabel: 'Interesujący model wdrożenia',
    deploymentOptions: [
      'Platforma TalentPilot dla organizacji',
      'TalentPilot + warsztat Finarena Leadership',
      'Pilotaż dla wybranego zespołu',
      'Nie wiem — pomóżcie dobrać',
    ],
    submitLabel: 'Wyślij zapytanie o TalentPilot',
    thankYouTitle: 'Dziękujemy za zgłoszenie.',
    thankYouMessage:
      'Twoje zapytanie o wdrożenie TalentPilot trafiło do zespołu Finarena. Wrócimy z propozycją startu w ciągu jednego dnia roboczego.',
  },
  faq: {
    eyebrow: 'FAQ',
    h2: 'Najczęstsze pytania o wdrożenie TalentPilot',
    items: [
      {
        question: 'Czy musimy już mieć wykonane testy CliftonStrengths® w firmie?',
        answer:
          'Nie jest to warunek konieczny. Jeśli zespół ma już raporty PDF, zaimportujemy je w kilka minut. Jeśli nie — możemy przeprowadzić cały proces razem z sesjami 1:1 i warsztatem w ramach Finarena Leadership.',
      },
      {
        question: 'Czy potrzebne są pełne wyniki 34 talentów, czy wystarczy Top 5?',
        answer:
          'Platforma obsługuje zarówno Top 5, Top 15, jak i pełny ranking 34 talentów — jednak pełny ranking pozwala najlepiej wykrywać luki oraz słabiej wspierane domeny.',
      },
      {
        question: 'Kto w organizacji widzi analizę ryzyk i krytycznych zależności?',
        answer:
          'Domyślnie wyłącznie lider zespołu, coach oraz administrator organizacji. W publicznym lub warsztatowym linku prezentacyjnym sekcja ryzyk jest ukryta.',
      },
      {
        question: 'Czy możemy zacząć od jednego zespołu?',
        answer:
          'Tak. Najczęściej zaczynamy od pilotażu na zarządzie lub jednym zespole operacyjnym, zanim organizacja rozszerzy mapowanie na kolejne działy.',
      },
    ],
  },
  finalCta: {
    h2: 'Podejmuj decyzje o rolach i zespołach na podstawie danych, nie przeczucia.',
    subtitle:
      'Porozmawiajmy o wdrożeniu TalentPilot w Twojej organizacji — samodzielnie lub razem z zespołem Finarena Leadership.',
    ctaLabel: 'Zapytaj o wdrożenie w organizacji',
  },
  footnote:
    'CliftonStrengths® jest znakiem towarowym Gallup, Inc. TalentPilot nie jest powiązany z Gallup ani przez niego rekomendowany.',
  featureList: [
    'Profile wszystkich 34 talentów CliftonStrengths® z przełączaniem widoków Top 5, Top 15 i 34 oraz podziałem na 4 domeny',
    'Matryca talentów całego zespołu, analiza rozkładu domen, luk kompetencyjnych i krytycznych zależności',
    'Pary komplementarne, import raportów PDF oraz obsługa profili osób bez konieczności tworzenia kont',
    'Prezentacja zespołu przez nieindeksowany link z opcją ukrycia nazwisk i domyślną ochroną analizy ryzyk',
    'Asystent AI odpowiadający na pytania o zespół oraz kontrola dostępu oparta o role (Admin / Manager / User)',
  ],
};
