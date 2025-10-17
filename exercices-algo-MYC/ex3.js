function analyserProduits(produits, seuil) {
  let somme = 0, compteur = 0, categories = {};

  for (let p of produits) {
    if (p.p > seuil) {
      somme += p.p;
      compteur++;
      categories[p.c] = categories[p.c] + 1;
    }
  }

  let moyenne = produits.length > 0 ? somme / produits.length : 0;

  let categorieMax = null, max = 0;

  for (let cat in categories) {
    if (categories[cat] > max) {
      max = categories[cat];
      categorieMax = cat;
    }
  }

  console.log("Prix moyen :", moyenne, "Catégorie la plus fréquente :", categorieMax);
}

analyserProduits([
  { p: 50, c: "tech" },
  { p: 120, c: "clothes" },
  { p: 300, c: "tech" },
  { p: 90, c: "home" },
  { p: 500, c: "tech" },
], 100);