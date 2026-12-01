/**
 * Rozšíření webu, která zatím neschválil zadavatel.
 *
 * Každé rozšíření má vlastní přepínač. Dokud je v `approved` hodnota false,
 * rozšíření je vidět jen:
 *   - při lokálním vývoji (`npm run dev`),
 *   - ve vývojovém náhledu: `PUBLIC_KRAAU_EXTENSIONS_PREVIEW=true npm run build`.
 * Na živém webu (deploy workflow tuto proměnnou nenastavuje) se web chová jako dřív.
 *
 * Schválení:  v `approved` přepněte dané rozšíření na true.
 * Odmítnutí:  nechte false, nebo rozšíření úplně odstraňte příkazem
 *             `git revert <commit>` (každé rozšíření je samostatný commit, viz docs/rozsireni.md).
 */
const approved = {
  /** 1 · Moje reflexe (mapa reflexe): stránka /moje-reflexe/, položka „Moje reflexe“ v menu a odkaz u kritéria. */
  reflectionMap: false,
  /** 2 · Cyklus výuky: pohled na oblasti jako cyklus v sekci „Jak je rámec uspořádaný“ na stránce Jak nástroj použít. */
  teachingCycle: false,
  /** 3 · Přehledová mapa: pohled „Všechna kritéria“ (61 dlaždic na jedné ploše), tamtéž. */
  overviewMap: false,
};

const preview = import.meta.env.DEV || import.meta.env.PUBLIC_KRAAU_EXTENSIONS_PREVIEW === 'true';

export const features = Object.fromEntries(
  Object.entries(approved).map(([key, value]) => [key, value || preview]),
) as Record<keyof typeof approved, boolean>;
