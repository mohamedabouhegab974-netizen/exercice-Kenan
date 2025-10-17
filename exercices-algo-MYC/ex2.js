function genererPaires(joueurs) {

  for (let i = joueurs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [joueurs[i], joueurs[j]] = [joueurs[j], joueurs[i]];
  }

  const paires = [];

  for (let i = 0; i + 1 < joueurs.length; i += 2) {
    paires.push([joueurs[i], joueurs[i + 1]]);
  }

  if (joueurs.length % 2 !== 0) {
    paires.push({ exempt: joueurs[joueurs.length - 1] });
  }

  return paires;
}

console.log(genererPaires(["Alice", "Bob", "Charlie", "David", "Eve", "Frank"]));
console.log(genererPaires(["Alice", "Bob", "Charlie", "David", "Eve"]));