import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getProductBySlug } from '@/content/products';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function asTrimmedString(value: unknown, maxLen?: number): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  return typeof maxLen === 'number' ? trimmed.slice(0, maxLen) : trimmed;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9 +()\-]{0,40}$/;

const ipSubmissionTimestamps = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minut
const RATE_LIMIT_MAX_SUBMISSIONS = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = ipSubmissionTimestamps.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

  // Czyszczenie wygasłych wpisów, aby mapa nie rosła w nieskończoność
  if (validTimestamps.length === 0) {
    ipSubmissionTimestamps.delete(ip);
  } else {
    ipSubmissionTimestamps.set(ip, validTimestamps);
  }

  // Okresowe czyszczenie starych kluczy przy dużej liczbie IP
  if (ipSubmissionTimestamps.size > 500) {
    ipSubmissionTimestamps.forEach((storedTimestamps, storedIp) => {
      if (storedTimestamps.every((t: number) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        ipSubmissionTimestamps.delete(storedIp);
      }
    });
  }

  if (validTimestamps.length >= RATE_LIMIT_MAX_SUBMISSIONS) {
    return false;
  }

  validTimestamps.push(now);
  ipSubmissionTimestamps.set(ip, validTimestamps);
  return true;
}

const DEMO_ENTITIES_OPTIONS = ['1', '2–3', '4–10', '10+'] as const;
const DEMO_USERS_OPTIONS = ['do 10', '11–50', '51–200', '200+'] as const;
const DEMO_HOSTING_OPTIONS = ['Chmura', 'Dedykowany VPS', 'Własny serwer', 'Nie wiem'] as const;

const BETA_INDUSTRY_OPTIONS = [
  'Elektryka',
  'HVAC',
  'Sanitarne',
  'Automatyka i BMS',
  'Fit-out',
  'Inna',
] as const;
const BETA_TEAM_OPTIONS = ['1–4', '5–15', '16–50', '50+'] as const;
const BETA_PAIN_OPTIONS = [
  'Aneksy',
  'Odbiory',
  'Fakturowanie etapów',
  'Kaucje',
  'Dokumentacja zdjęciowa',
  'Spory',
] as const;

export async function POST(req: Request) {
  try {
    const clientIp =
      req.headers.get('cf-connecting-ip')?.trim() ||
      req.headers.get('x-real-ip')?.trim() ||
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    if (!checkRateLimit(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'Zbyt wiele zgłoszeń z Twojego adresu IP. Odczekaj chwilę przed kolejną próbą.',
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { ok: false, message: 'Nieprawidłowy format zapytania JSON.' },
        { status: 400 }
      );
    }

    // 1. Honeypot protection
    const honeypot = asTrimmedString(body.website) || asTrimmedString(body.companyWebsite);
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true, message: 'Zgłoszenie przyjęte.' }, { status: 200 });
    }

    // 2. Common fields validation
    const productSlug = asTrimmedString(body.productSlug) || 'izzyday';
    const product = getProductBySlug(productSlug);
    const isProd = process.env.NODE_ENV === 'production';
    if (!product || (product.noindex && isProd)) {
      return NextResponse.json(
        { ok: false, message: 'Nieznany lub niedostępny produkt.' },
        { status: 400 }
      );
    }

    const formType =
      body.formType === 'beta'
        ? 'beta'
        : body.formType === 'demo'
          ? 'demo'
          : body.formType === 'org'
            ? 'org'
            : null;
    const h1Variant = body.h1Variant === 'b' ? 'b' : 'a';

    const name = asTrimmedString(body.name);
    const email = asTrimmedString(body.email);
    const phone = asTrimmedString(body.phone);
    const company = asTrimmedString(body.company);

    if (body.rodoConsent !== true) {
      return NextResponse.json(
        { ok: false, message: 'Wymagana jest zgoda na przetwarzanie danych osobowych (RODO).' },
        { status: 400 }
      );
    }

    if (!formType) {
      return NextResponse.json(
        { ok: false, message: 'Wybierz poprawny typ zgłoszenia.' },
        { status: 400 }
      );
    }

    if (formType === 'org' && product.layoutKind !== 'org-product') {
      return NextResponse.json(
        { ok: false, message: 'Nieobsługiwany wariant formularza dla tego produktu.' },
        { status: 400 }
      );
    }
    if ((formType === 'demo' || formType === 'beta') && product.layoutKind === 'org-product') {
      return NextResponse.json(
        { ok: false, message: 'Nieobsługiwany wariant formularza dla tego produktu.' },
        { status: 400 }
      );
    }

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, message: 'Podaj imię (minimum 2 znaki).' },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email) || email.length > 180) {
      return NextResponse.json(
        { ok: false, message: 'Podaj poprawny służbowy adres e-mail.' },
        { status: 400 }
      );
    }

    if (phone.length > 40 || (phone.length > 0 && !PHONE_RE.test(phone))) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'Nieprawidłowy format numeru telefonu (maks. 40 znaków, dozwolone cyfry, spacje i znaki + - ()).',
        },
        { status: 400 }
      );
    }

    if (company.length < 2 || company.length > 160) {
      return NextResponse.json(
        { ok: false, message: 'Podaj nazwę firmy lub grupy spółek.' },
        { status: 400 }
      );
    }

    // 3. Variant-specific validation
    let variantDetailsHtml = '';
    let subjectPrefix = '';

    if (formType === 'demo') {
      const entitiesCount = String(body.entitiesCount || '').trim();
      const usersCount = String(body.usersCount || '').trim();
      const hostingPreference = String(body.hostingPreference || '').trim();
      const currentTools = String(body.currentTools || '').trim().slice(0, 1000);

      if (!DEMO_ENTITIES_OPTIONS.includes(entitiesCount as (typeof DEMO_ENTITIES_OPTIONS)[number])) {
        return NextResponse.json(
          { ok: false, message: 'Wybierz liczbę spółek w grupie.' },
          { status: 400 }
        );
      }
      if (!DEMO_USERS_OPTIONS.includes(usersCount as (typeof DEMO_USERS_OPTIONS)[number])) {
        return NextResponse.json(
          { ok: false, message: 'Wybierz orientacyjną liczbę użytkowników.' },
          { status: 400 }
        );
      }
      if (!DEMO_HOSTING_OPTIONS.includes(hostingPreference as (typeof DEMO_HOSTING_OPTIONS)[number])) {
        return NextResponse.json(
          { ok: false, message: 'Wybierz preferowany model hostingu.' },
          { status: 400 }
        );
      }

      subjectPrefix = `[${product.name} Enterprise] ${company} (${entitiesCount} spółek, ${hostingPreference})`;
      variantDetailsHtml = `
        <h3>Szczegóły wariantu: Wdrożenie Enterprise (${escapeHtml(product.name)})</h3>
        <ul>
          <li><strong>Liczba spółek:</strong> ${escapeHtml(entitiesCount)}</li>
          <li><strong>Liczba użytkowników:</strong> ${escapeHtml(usersCount)}</li>
          <li><strong>Preferowany hosting:</strong> ${escapeHtml(hostingPreference)}</li>
          <li><strong>Obecne narzędzia / procesy:</strong> ${escapeHtml(currentTools || 'Nie podano')}</li>
        </ul>
      `;
    } else if (formType === 'org' && product.layoutKind === 'org-product') {
      const usersCount = String(body.usersCount || '').trim();
      const deploymentModel = String(body.deploymentModel || '').trim();
      const notes = String(body.notes || '').trim().slice(0, 1000);

      if (!DEMO_USERS_OPTIONS.includes(usersCount as (typeof DEMO_USERS_OPTIONS)[number])) {
        return NextResponse.json(
          { ok: false, message: 'Wybierz orientacyjną liczbę osób w organizacji.' },
          { status: 400 }
        );
      }
      if (!product.formSection.deploymentOptions.includes(deploymentModel)) {
        return NextResponse.json(
          { ok: false, message: 'Wybierz model wdrożenia produktu.' },
          { status: 400 }
        );
      }

      subjectPrefix = `[${product.name} · Wdrożenie w firmie] ${company} (${usersCount} os.)`;
      variantDetailsHtml = `
        <h3>Szczegóły wariantu: Wdrożenie w organizacji (${escapeHtml(product.name)})</h3>
        <ul>
          <li><strong>Liczba osób:</strong> ${escapeHtml(usersCount)}</li>
          <li><strong>Preferowany model:</strong> ${escapeHtml(deploymentModel)}</li>
          ${notes ? `<li><strong>Kontekst wdrożenia:</strong> ${escapeHtml(notes)}</li>` : ''}
        </ul>
      `;
    } else {
      const industry = String(body.industry || '').trim();
      const teamSize = String(body.teamSize || '').trim();
      const rawPainPoints: string[] = Array.isArray(body.painPoints)
        ? body.painPoints.map((x: unknown) => String(x).trim())
        : [];
      const painPoints = rawPainPoints.filter((p) =>
        BETA_PAIN_OPTIONS.includes(p as (typeof BETA_PAIN_OPTIONS)[number])
      );
      const notes = String(body.currentTools || body.notes || '').trim().slice(0, 1000);

      if (!BETA_INDUSTRY_OPTIONS.includes(industry as (typeof BETA_INDUSTRY_OPTIONS)[number])) {
        return NextResponse.json(
          { ok: false, message: 'Wybierz branżę wykonawczą.' },
          { status: 400 }
        );
      }
      if (!BETA_TEAM_OPTIONS.includes(teamSize as (typeof BETA_TEAM_OPTIONS)[number])) {
        return NextResponse.json(
          { ok: false, message: 'Wybierz liczbę osób w firmie.' },
          { status: 400 }
        );
      }
      if (painPoints.length === 0) {
        return NextResponse.json(
          { ok: false, message: 'Zaznacz przynajmniej jeden obszar, który boli najbardziej.' },
          { status: 400 }
        );
      }

      subjectPrefix = `[${product.name} Pilotaż] ${company} (${industry}, ${teamSize} osób)`;
      variantDetailsHtml = `
        <h3>Szczegóły wariantu: Pilotaż branżowy (${escapeHtml(product.name)})</h3>
        <ul>
          <li><strong>Branża:</strong> ${escapeHtml(industry)}</li>
          <li><strong>Liczba osób:</strong> ${escapeHtml(teamSize)}</li>
          <li><strong>Co boli najbardziej:</strong> ${painPoints.map(escapeHtml).join(', ')}</li>
          ${notes ? `<li><strong>Dodatkowy kontekst:</strong> ${escapeHtml(notes)}</li>` : ''}
        </ul>
      `;
    }

    const utmSource = String(body.utmSource || '').trim().slice(0, 120);
    const utmMedium = String(body.utmMedium || '').trim().slice(0, 120);
    const utmCampaign = String(body.utmCampaign || '').trim().slice(0, 120);
    const referrer = String(body.referrer || '').trim().slice(0, 300);

    const htmlBody = `
      <h2>Nowe zgłoszenie ze strony produktu: ${escapeHtml(product.name)}</h2>
      <p><strong>Wariant formularza:</strong> ${
        formType === 'demo'
          ? 'Wdrożenie Enterprise'
          : formType === 'org'
            ? 'Wdrożenie w organizacji'
            : 'Pilotaż branżowy'
      }</p>
      <p><strong>Imię:</strong> ${escapeHtml(name)}</p>
      <p><strong>E-mail służbowy:</strong> ${escapeHtml(email)}</p>
      <p><strong>Telefon:</strong> ${escapeHtml(phone || 'Nie podano')}</p>
      <p><strong>Firma / grupa:</strong> ${escapeHtml(company)}</p>
      <p><strong>Zgoda RODO:</strong> Tak</p>
      ${variantDetailsHtml}
      <hr />
      <h4>Metadane analityczne</h4>
      <ul>
        <li><strong>Wariant nagłówka H1:</strong> ${escapeHtml(h1Variant.toUpperCase())}</li>
        <li><strong>UTM source / medium / campaign:</strong> ${escapeHtml(utmSource || '-')} / ${escapeHtml(utmMedium || '-')} / ${escapeHtml(utmCampaign || '-')}</li>
        <li><strong>Referrer:</strong> ${escapeHtml(referrer || 'bezpośrednie wejście')}</li>
      </ul>
    `;

    const isDryRunEnabled =
      process.env.LEAD_DRY_RUN_ENABLED === '1' || process.env.NODE_ENV === 'development';
    const isDryRunHeader = isDryRunEnabled && req.headers.get('x-test-dry-run') === '1';
    const hasSmtpCredentials = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

    if (isDryRunHeader) {
      return NextResponse.json(
        {
          ok: true,
          message: 'Zgłoszenie zostało przyjęte (tryb testowy dry-run).',
          formType,
          h1Variant,
          delivery: 'dry-run-header',
        },
        { status: 200 }
      );
    }

    if (!hasSmtpCredentials) {
      console.error(
        '[products/lead] Błąd: brak konfiguracji SMTP (GMAIL_USER / GMAIL_APP_PASSWORD). Formularz nie może wysłać leada:',
        {
          productSlug,
          formType,
          h1Variant,
        }
      );
      return NextResponse.json(
        {
          ok: false,
          message:
            'Serwer pocztowy jest chwilowo niedostępny. Prosimy o bezpośredni kontakt mailowy na adres hello@finarena.pl.',
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const targetEmail =
      process.env.GROUPOS_LEAD_RECEIVER ||
      process.env.GMAIL_RECEIVER ||
      process.env.GMAIL_USER ||
      'hello@finarena.pl';

    const senderName = process.env.GMAIL_SENDER_NAME || `${product.name} · Finarena`;

    await transporter.sendMail({
      from: `"${senderName}" <${process.env.GMAIL_USER}>`,
      to: targetEmail,
      replyTo: email,
      subject: subjectPrefix.replace(/[\r\n]+/g, ' '),
      html: htmlBody,
    });

    return NextResponse.json(
      {
        ok: true,
        message: 'Zgłoszenie zostało wysłane.',
        formType,
        h1Variant,
        delivery: 'smtp',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[products/lead] Błąd podczas obsługi zgłoszenia:', error);
    return NextResponse.json(
      {
        ok: false,
        message: 'Wystąpił błąd podczas wysyłania formularza. Napisz bezpośrednio na hello@finarena.pl.',
      },
      { status: 500 }
    );
  }
}
