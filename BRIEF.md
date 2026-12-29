# GoToDACH.com – Projekt-Briefing

Stand: 29.12.2026

## Worum es geht
GoToDACH füllt die DACH-Pipeline von B2B- und SaaS-Firmen mit qualifizierten Terminen.
Inhaber: Teimuraz „Temo“ Gogodze, Frankfurt am Main. Kontakt: temo@gotodach.com.

Zwei Angebote auf der Startseite:
- **Temo als Setter:** Er prüft und verschickt jede Nachricht selbst. Es gibt kein „GoToDACH-Team“, also auch keins behaupten.
- **Lassolo:** das Werkzeug für Firmen, deren eigenes Team schreibt.

Preis und Bedingungen dieser Angebote stehen in `src/data/home.ts`. Die Ratgeber übernehmen sie von dort.

## Seitenstruktur
| Englisch | Deutsch | Inhalt |
|---|---|---|
| `/` | `/de/` | Startseite: Problem, Angebot, FAQ, Gespräch buchen |
| `/go-to-market/` | `/de/go-to-market/` | Pakete für den ganzen Markteintritt |
| `/talent/` | `/de/talent/` | Vermittlung von B2B-Tech-Sales-Profis auf Erfolgsbasis |
| `/renewable-energy/` | `/de/renewable-energy/` | Brücke Deutschland → Zentralasien |
| `/choose-appointment-setter-germany/` | `/de/terminvereinbarung-auslagern/` | Ratgeber |
| `/sdr-cost-germany/` | `/de/sdr-kosten/` | Ratgeber |
| `/about/` | `/de/ueber-temo/` | Über Temo |
| `/contact/` | `/de/kontakt/` | Kontaktformular (Netlify, Kopie an HubSpot über `netlify/functions/submission-created.mjs`) |
| `/legal-notice/`, `/privacy/` | `/de/impressum/`, `/de/datenschutz/` | Pflichtseiten |
| `/thanks/` | `/de/danke/` | Danke-Seite nach dem Formular |

## Zielgruppen
- B2B- und SaaS-Firmen, die Termine in DACH wollen und dort noch kein Vertriebsteam haben
- Sekundär: Firmen in DACH, die Vertriebsleute suchen, und Sales-Kandidaten (für Talent)

## Sprache & Ton
- Nur Englisch und Deutsch. Jede Textänderung in beiden Sprachen machen.
- Klar, direkt, bodenständig, mit trockenem Humor. Kein Berater-Bullshit-Bingo, keine leeren Superlative.

## Design
- Farben, Schrift und Aufbau: siehe `DESIGN.md`
- Skill `frontend-design` für die Gestaltung nutzen; keine Template-Optik
- Mobile first; Lighthouse ≥ 90 in allen Kategorien anpeilen
- Schriften lokal einbinden (keine Google-Fonts-CDN-Aufrufe, DSGVO)
- Keine Tracking-Skripte ohne Rücksprache

## Harte Regeln
- **Nichts erfinden**: keine Kundenlogos, Referenzen, Testimonials, Zahlen, Erfolgsquoten oder Zertifikate.
  Wo Inhalte fehlen: sichtbarer Platzhalter `[TODO: …]` und am Ende auflisten.
- Preise/Honorare nur veröffentlichen, wenn Temo es freigibt.
- Eine Seite pro Arbeitsschritt; nach jeder Seite mit Playwright Screenshots (Desktop 1440px + Mobil 390px) prüfen.
- Vor dem Abschluss `npm run build` ausführen; muss fehlerfrei durchlaufen.

## Offene Punkte (von Temo zu liefern)
- Buchungslink für die Kontaktseite (`src/components/ContactView.astro`)
- URL für LinkedIn (`src/config/social.ts`). Humanity Update pausiert seit Dez. 2026, diese Links bleiben leer.
