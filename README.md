# The NICE Guides

Ein zweisprachiges (Deutsch/Englisch), barrierearmes Fan-Projekt mit Guides zu
**Until Dawn**, **The Dark Pictures Anthology** (Man of Medan, Little Hope,
House of Ashes, The Devil in Me) und **The Quarry**. Enthält ein moderiertes
Gästebuch, lokal gespeicherten Guide-Fortschritt und einen geschützten
Adminbereich.

> Dies ist ein privates Fan-Projekt ohne Verbindung zu Supermassive Games,
> Sony, Bandai Namco, 2K oder anderen Rechteinhabern.

## Inhaltsverzeichnis

1. [Voraussetzungen](#1-voraussetzungen)
2. [Lokale Installation](#2-lokale-installation)
3. [Verfügbare Befehle](#3-verfügbare-befehle)
4. [Umgebungsvariablen](#4-umgebungsvariablen)
5. [Supabase-Projekt anlegen](#5-supabase-projekt-anlegen)
6. [Migrationen anwenden](#6-migrationen-anwenden)
7. [Row Level Security prüfen](#7-row-level-security-prüfen)
8. [Erstes Admin-Konto anlegen](#8-erstes-admin-konto-anlegen)
9. [Anwendung lokal starten](#9-anwendung-lokal-starten)
10. [Tests ausführen](#10-tests-ausführen)
11. [Produktions-Build](#11-produktions-build)
12. [GitHub-Repository vorbereiten](#12-github-repository-vorbereiten)
13. [Deployment auf Vercel](#13-deployment-auf-vercel)
14. [Eigene Domain verbinden](#14-eigene-domain-verbinden-optional)
15. [Ko-fi-Link ersetzen](#15-ko-fi-link-ersetzen)
16. [Spielinformationen ergänzen](#16-spielinformationen-ergänzen)
17. [Neue Spiele anlegen](#17-neue-spiele-anlegen)
18. [Spätere Guides ergänzen](#18-spätere-guides-ergänzen)
19. [Medien- und Bildquellen](#19-medien--und-bildquellen)
20. [Rechtliche Platzhalter prüfen](#20-rechtliche-platzhalter-prüfen)
21. [Architektur-Überblick](#21-architektur-überblick)
22. [Bekannte Einschränkungen](#22-bekannte-einschränkungen)

---

## 1. Voraussetzungen

- Node.js 20 oder neuer (getestet mit Node 24)
- npm 10 oder neuer
- Ein kostenloses [Supabase](https://supabase.com)-Projekt (für Gästebuch und Admin-Login)
- Ein GitHub-Account (für Deployment über Vercel)

## 2. Lokale Installation

```bash
npm install
cp .env.example .env.local
```

Trage in `.env.local` mindestens `NEXT_PUBLIC_SUPABASE_URL` und
`NEXT_PUBLIC_SUPABASE_ANON_KEY` ein (siehe Abschnitt 4 und 5). Ohne gültige
Supabase-Zugangsdaten startet die Seite trotzdem, aber Gästebuch-Formular und
Admin-Login funktionieren nicht.

## 3. Verfügbare Befehle

| Befehl                 | Zweck                                        |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Entwicklungsserver (Turbopack) auf Port 3000 |
| `npm run build`        | Produktions-Build                            |
| `npm run start`        | Produktions-Server (nach `build`)            |
| `npm run lint`         | ESLint                                       |
| `npm run typecheck`    | TypeScript-Prüfung ohne Ausgabe              |
| `npm run format`       | Prettier, schreibt Änderungen                |
| `npm run format:check` | Prettier, prüft nur                          |
| `npm run test`         | Vitest-Unit-Tests (einmalig)                 |
| `npm run test:watch`   | Vitest im Watch-Modus                        |
| `npm run test:e2e`     | Playwright End-to-End-Tests                  |

## 4. Umgebungsvariablen

Siehe [`.env.example`](.env.example) für alle Variablen mit Beschreibung:

| Variable                         | Pflicht | Beschreibung                                                               |
| -------------------------------- | ------- | -------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`       | ja      | Projekt-URL aus Supabase → Project Settings → API                          |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`  | ja      | Öffentlicher „anon"-Key, niemals der `service_role`-Key                    |
| `NEXT_PUBLIC_SITE_URL`           | ja      | Basis-URL für Metadaten, Sitemap, hreflang                                 |
| `NEXT_PUBLIC_KOFI_URL`           | ja      | Ziel-URL des Ko-fi-Buttons                                                 |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | nein    | Aktiviert das Cloudflare-Turnstile-CAPTCHA im Gästebuch-Formular           |
| `TURNSTILE_SECRET_KEY`           | nein    | Server-seitiger Turnstile-Schlüssel; ohne ihn läuft die Seite ohne CAPTCHA |

**Es gibt keinen `service_role`-Schlüssel im Projekt und keine Geheimnisse im
Repository.** Admin-Aktionen laufen ausschließlich über die Supabase-Session
der eingeloggten Admin-Person plus Row Level Security (siehe Abschnitt 7).

## 5. Supabase-Projekt anlegen

1. Neues Projekt auf [supabase.com](https://supabase.com) erstellen.
2. Unter **Project Settings → API** die `Project URL` und den `anon public`
   Key kopieren und in `.env.local` eintragen.
3. Unter **Authentication → Providers** sicherstellen, dass „Email" aktiviert
   ist (Standard).

## 6. Migrationen anwenden

Die SQL-Migration liegt unter [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql)
und legt alle Tabellen, Indizes und RLS-Policies an:

- `admin_profiles`, `games`, `game_characters`, `game_relationships`,
  `content_warnings`, `guides`, `guide_chapters`, `guide_steps`,
  `guestbook_entries`

**Ausführen im Supabase SQL-Editor:**

1. Supabase-Dashboard öffnen → **SQL Editor** → **New query**.
2. Inhalt von `supabase/migrations/0001_init.sql` einfügen und ausführen.

**Alternativ mit der Supabase CLI:**

```bash
npx supabase login
npx supabase link --project-ref DEIN-PROJEKT-REF
npx supabase db push
```

> Hinweis: Die Spiele- und Guide-Tabellen sind für eine spätere
> Content-Migration vorbereitet. Aktuell liest die Anwendung Spiele und
> Guides aus statischen, zweisprachigen TypeScript-Dateien unter `src/data/`
> (siehe Abschnitt 16-18) - das Gästebuch ist die einzige Funktion, die
> bereits vollständig über Supabase läuft.

## 7. Row Level Security prüfen

Alle Tabellen haben RLS aktiviert. Kurz-Check im SQL-Editor:

```sql
select tablename, rowsecurity from pg_tables where schemaname = 'public';
```

Alle Zeilen sollten `rowsecurity = true` zeigen. Die wichtigsten Regeln:

- **`guestbook_entries`**: Öffentliche Nutzer sehen nur `status = 'approved'`.
  Neue Einträge werden serverseitig immer als `pending` eingefügt (zusätzlich
  durch eine `WITH CHECK`-Regel abgesichert). Nur Admin-Accounts (Zeile in
  `admin_profiles`) dürfen den Status ändern; ein `DELETE` ist über keine
  Policy erlaubt.
- **`admin_profiles`**: Eine Person kann nur ihre eigene Zeile lesen; es gibt
  keine öffentliche Insert/Update-Policy - das erste Admin-Konto wird manuell
  angelegt (siehe Abschnitt 8).
- **Content-Tabellen** (`games`, `guides`, …): öffentlich lesbar, nur
  Admin-Accounts dürfen schreiben.

## 8. Erstes Admin-Konto anlegen

Es gibt **kein** hartcodiertes Passwort. Ein Admin-Konto besteht aus einem
normalen Supabase-Auth-Nutzer **plus** einer Zeile in `admin_profiles`:

1. Supabase-Dashboard → **Authentication → Users → Add user** → E-Mail und
   Passwort vergeben (oder „Send invite" nutzen).
2. Die neue User-ID kopieren (UUID in der Nutzerliste).
3. Im SQL-Editor:
   ```sql
   insert into admin_profiles (id) values ('DIE-KOPIERTE-USER-ID');
   ```
4. Unter `/admin/login` mit E-Mail/Passwort anmelden.

Ohne Eintrag in `admin_profiles` kann sich die Person zwar bei Supabase
anmelden, wird aber sofort zurück zu `/admin/login` geleitet (siehe
`src/middleware.ts` und `src/lib/supabase/server.ts#getAdminUser`).

## 9. Anwendung lokal starten

```bash
npm run dev
```

Öffnet unter `http://localhost:3000` (leitet automatisch auf `/de` oder `/en`
je nach Browsersprache weiter). Admin-Bereich: `http://localhost:3000/admin`.

## 10. Tests ausführen

```bash
npm run test        # Vitest: Unit-Tests für Progress-Hook, Filter, Sanitizing, Formularfelder
npm run test:e2e     # Playwright: Navigation/i18n, Guide-Fortschritt, Gästebuch-Formular
```

Die E2E-Tests starten den Dev-Server automatisch (`playwright.config.ts`).
Der Gästebuch-Test stubbt `/api/guestbook`, damit er ohne echte
Supabase-Zugangsdaten läuft.

## 11. Produktions-Build

```bash
npm run build
npm run start
```

## 12. GitHub-Repository vorbereiten

```bash
git init   # falls noch nicht geschehen (create-next-app hat dies bereits getan)
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/DEIN-ACCOUNT/DEIN-REPO.git
git push -u origin main
```

`.env.local` wird durch `.gitignore` ausgeschlossen - nur `.env.example` wird
committet.

## 13. Deployment auf Vercel

1. Auf [vercel.com](https://vercel.com) „Add New Project" → GitHub-Repository
   auswählen.
2. Framework wird automatisch als „Next.js" erkannt.
3. Unter **Environment Variables** alle Variablen aus Abschnitt 4 eintragen
   (mindestens `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_KOFI_URL`).
4. Deploy auslösen.

## 14. Eigene Domain verbinden (optional)

Vercel-Projekt → **Settings → Domains** → Domain hinzufügen und laut Anleitung
DNS-Einträge beim Domain-Anbieter setzen. Danach `NEXT_PUBLIC_SITE_URL` auf
die neue Domain aktualisieren und neu deployen (wichtig für Sitemap/hreflang).

## 15. Ko-fi-Link ersetzen

`NEXT_PUBLIC_KOFI_URL` in den Vercel-Umgebungsvariablen (und lokal in
`.env.local`) auf die eigene Ko-fi-Seite setzen, z. B.
`https://ko-fi.com/deinname`. Die Komponente
[`src/components/kofi/KofiButton.tsx`](src/components/kofi/KofiButton.tsx)
verwendet ausschließlich diese Variable - kein Ko-fi-Tracking-Skript wird
eingebunden.

## 16. Spielinformationen ergänzen

Alle sechs Spiele sind in [`src/data/games.ts`](src/data/games.ts) als
strukturierte, zweisprachige Objekte hinterlegt. **Verifizierbare Fakten**
(Erscheinungsdatum, Plattformen, Entwickler, Publisher, Spielzeit,
Altersfreigabe, Trophäenzahlen, Trailer-ID) stehen absichtlich auf `null` und
werden im UI als „Platzhalter" angezeigt, bis echte, geprüfte Daten ergänzt
werden:

```ts
releaseDate: "2024-10-25",           // ISO-Datum statt null
platforms: ["PlayStation 5", "PC"],  // statt null
developer: "Supermassive Games",     // statt null
ageRating: { system: "USK", rating: "18" },
trailerId: "dQw4w9WgXcQ",            // YouTube-Video-ID
```

Charakter- und Beziehungstexte (`summary`, `role`) sind ebenfalls als
Platzhalter markiert und sollten vor Veröffentlichung durch redaktionelle
Inhalte ersetzt werden.

## 17. Neue Spiele anlegen

1. Neuen `Game`-Eintrag in `src/data/games.ts` ergänzen (Typ in
   [`src/types/game.ts`](src/types/game.ts)).
2. Einen eindeutigen `theme`-Schlüssel wählen und in
   [`src/app/globals.css`](src/app/globals.css) einen passenden
   `[data-game="…"]`-Block mit Akzentfarben (hell + dunkel) ergänzen.
3. Fertig - Spielseite, Startseiten-Karte und Guide-Filter erkennen das neue
   Spiel automatisch.

## 18. Spätere Guides ergänzen

Guides liegen in [`src/data/guides.ts`](src/data/guides.ts), Typ in
[`src/types/guide.ts`](src/types/guide.ts). Der bestehende Eintrag
(`isDemo: true`) dient als Vorlage für Kapitel, Schritte, optionale Schritte,
Warnhinweise und Spoiler-Schritte (`isSpoiler: true`). Neue Guides:

1. Neues `Guide`-Objekt mit eindeutigem `slug` und passender `gameSlug`
   anlegen.
2. Zum `guides`-Array in derselben Datei hinzufügen.
3. `isDemo: false` setzen, sobald der Inhalt redaktionell final ist.

## 19. Medien- und Bildquellen

Es sind **keine** Cover, Screenshots oder Logos im Repository enthalten.
Cover werden aktuell als gestaltete Platzhalter angezeigt
(`GameCard`/`GameHero`). Sobald rechtmäßig nutzbare Bild-URLs vorliegen:

1. Bildhost-Domain in `next.config.ts` unter `images.remotePatterns`
   eintragen.
2. `Game`-Typ um ein `coverImageUrl`-Feld erweitern und in `GameCard`/
   `GameHero` per `next/image` einbinden.
3. Quelle in [`/legal/sources`](src/app/[locale]/legal/sources/page.tsx)
   dokumentieren.

Trailer werden ausschließlich als offizielle, einbettbare YouTube-Videos
(`youtube-nocookie.com`) über die `trailerId` eingebunden; ohne ID erscheint
ein gestalteter Platzhalter.

## 20. Rechtliche Platzhalter prüfen

Die Seiten unter `/legal/*` (Impressum, Datenschutz, Gästebuchregeln,
Quellen) enthalten **ausdrücklich als Platzhalter markierte** Texte. Sie
ersetzen keine Rechtsberatung und müssen vor einer echten Veröffentlichung
von fachkundigen Personen geprüft und vervollständigt werden - insbesondere
die Datenschutzerklärung (Supabase als Auftragsverarbeiter, Cookies,
lokaler Guide-Fortschritt).

## 21. Architektur-Überblick

```
src/
  app/
    [locale]/         # öffentliche, zweisprachige Seiten (App Router)
    admin/             # geschützter Adminbereich (außerhalb der i18n-Routen)
    api/guestbook/     # öffentliche Submit-/List-API-Route
  components/
    ui/                # Designsystem (Button, Card, Badge, Dialog, Toast, Field, Callout)
    layout/            # Header, Footer, Sprach-/Theme-Umschaltung
    games/, guides/     # Spiel- und Guide-spezifische Komponenten
    guestbook/          # Formular, Rich-Text-Editor, Liste
    spoiler/            # wiederverwendbare Spoiler-Komponenten
    admin/              # Login, Moderationstabelle
  data/                # statische, zweisprachige Spiele-/Guide-Daten
  types/               # geteilte TypeScript-Typen
  lib/                 # Supabase-Clients, Validierung, Sanitizing, Rate-Limit, Suche, Fortschritt
i18n/, messages/        # next-intl-Konfiguration und Übersetzungsdateien
supabase/migrations/    # SQL-Schema und RLS-Policies
tests/unit, tests/e2e    # Vitest- und Playwright-Tests
```

**Warum kein `app/layout.tsx` an der Wurzel?** `src/app/[locale]/layout.tsx`
übernimmt diese Rolle für alle öffentlichen Seiten (Standardmuster von
next-intl); `src/app/admin/layout.tsx` ist ein eigenständiges zweites
Root-Layout für den Adminbereich, der bewusst außerhalb der
Locale-Präfix-Routen liegt.

**Sprachen:** Deutsch (`de`) ist Standard- und Fallback-Sprache, Englisch
(`en`) die zweite unterstützte Sprache (`src/i18n/routing.ts`). Übersetzungen
liegen strukturiert nach Themenbereich in `messages/de.json` /
`messages/en.json`.

**Lokaler Fortschritt:** `src/lib/progress/useGuideProgress.ts` speichert
abgehakte Schritte versioniert in `localStorage`, komplett getrennt von
Supabase. Spoiler-Zustände (`src/components/spoiler/SpoilerContext.tsx`)
funktionieren nach demselben Prinzip, pro Seite.

## 22. Bekannte Einschränkungen

- **Rate Limiting** für das Gästebuch-Formular ist ein einfacher,
  In-Memory-Zähler (`src/lib/rateLimit.ts`) - er schützt nur innerhalb eines
  einzelnen, langlebigen Serverprozesses. Für produktiven Schutz gegen
  verteilte Serverless-Instanzen sollte er durch Vercel KV oder Upstash
  Redis ersetzt werden.
- **CAPTCHA** ist vorbereitet (Cloudflare Turnstile), aber standardmäßig
  deaktiviert - ohne die beiden Turnstile-Umgebungsvariablen läuft das
  Formular ohne CAPTCHA.
- **Admin-Oberfläche** ist bewusst einsprachig Deutsch (internes Werkzeug für
  die Betreiberin), während die öffentliche Seite vollständig zweisprachig
  ist.
- **Spiel- und Guide-Inhalte** sind aktuell statische TypeScript-Daten, keine
  Live-Daten aus Supabase (siehe Abschnitt 6 und 16-18).
- **Bild-/Trailer-Daten** sind Platzhalter; es wurden keine automatisiert
  heruntergeladenen oder geschützten Bilder eingebunden.
