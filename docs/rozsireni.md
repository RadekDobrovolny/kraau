# Neschválená rozšíření webu

Větev `rozsireni/neschvalena`. Rozšíření čekají na rozhodnutí zadavatele. Každé má vlastní
přepínač v [`src/lib/features.ts`](../src/lib/features.ts).

| # | Rozšíření | Kde se projeví | Přepínač |
|---|---|---|---|
| 1 | Moje reflexe (mapa reflexe) | stránka `/moje-reflexe/`, položka „Moje reflexe“ v menu (mezi 821 a 1000 px se kvůli ní používá mobilní nabídka), odkaz „Všechny moje reflexe“ u kritéria | `reflectionMap` |
| 2 | Cyklus výuky | sekce „Jak je rámec uspořádaný“ na stránce Jak nástroj použít, pohled „Cyklus výuky“ | `teachingCycle` |
| 3 | Přehledová mapa | tamtéž, pohled „Všechna kritéria“ (61 dlaždic; tečka u kritérií s poznámkou) | `overviewMap` |

Úvodní stránka a stránka Rámec zůstávají beze změny (seznam oblastí). Sekce na stránce
Jak nástroj použít se ukáže, jen když je zapnutý aspoň jeden z přepínačů 2 a 3.

Rozšíření „Co se mezi úrovněmi mění“ bylo odstraněno; z jeho patche
zůstala jen redakční oprava 6.3.2 (viz níže).

## Kde jsou rozšíření vidět

- `npm run dev`: všechna zapnutá.
- Náhled: `PUBLIC_KRAAU_EXTENSIONS_PREVIEW=true npm run build`, pak `npm run preview`.
- Živý web: od 1. 12. 2026 jsou všechna tři zapnutá (`approved` = `true` ve `features.ts`); zadavatel je zatím neschválil. Vypnutí: přepnout na `false` a pushnout.
  nenastavuje, takže sloučení větve do `main` živý web nezmění (stránka `/moje-reflexe/`
  se nepostaví, sekce na stránce Jak nástroj použít se nevykreslí).

## Rozhodnutí zadavatele

- **Schválit:** v `src/lib/features.ts` přepnout dané rozšíření v `approved` na `true`.
- **Odmítnout:** nechat `false`. Pro úplné odstranění kódu smazat přepínač a místa, kde se
  používá (`grep -rn "features\." src`): Moje reflexe = stránka `src/pages/moje-reflexe/`,
  položka v `SiteLayout.astro`, odkaz v `kriteria/[slug].astro` a blok stylů „Mapa reflexe“
  v `global.css`; Cyklus a Mapa = `src/components/FrameworkOverview.astro`, sekce
  v `jak-pracovat/index.astro` a bloky stylů „Cyklus výuky“ / „Přehledová mapa“ v `global.css`.

## Co platí vždy (není za přepínačem)

- Oprava překlepu převzatého z PDF: 6.3.2, úroveň 1, „zvládání“ (data i skript převodu).
- Poznámky k reflexi u kritéria ukládají i datum poslední úpravy (využívá ho Mapa reflexe).
