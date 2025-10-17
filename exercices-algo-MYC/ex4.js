function analyserScores(utilisateurs, seuil) {
  let topUtilisateur = null;
  let totalMax = 0;

  for (let i = 0; i < utilisateurs.length; i++) {
    const utilisateur = utilisateurs[i];
    const total = calculerTotal(utilisateur.s);

    if (total >= totalMax) {
      totalMax = total;
      topUtilisateur = utilisateur.n;
    }
  }

  console.log("Top :", topUser); 

  return topUtilisateur;
}

function calculerTotal(scores, seuil) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] > seuil) {
      total += scores[i];
    }
  }
  return total;
}