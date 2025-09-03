const maisons = [
  {
    titre: 'Villa Bord de Mer',
    image: 'https://source.unsplash.com/featured/?beach-house',
    prix: 120,
    description: 'Profitez de la mer depuis cette villa moderne.',
  },
  {
    titre: 'Chalet Montagne',
    image: 'https://source.unsplash.com/featured/?mountain-cabin',
    prix: 90,
    description: 'Ambiance chaleureuse au coeur des montagnes.',
  },
  {
    titre: 'Maison de Campagne',
    image: 'https://source.unsplash.com/featured/?country-house',
    prix: 75,
    description: 'Repos et nature dans cette maison authentique.',
  },
];

const container = document.querySelector('.listings');
maisons.forEach((m) => {
  const card = document.createElement('article');
  card.className = 'maison';
  card.innerHTML = `
    <img src="${m.image}" alt="${m.titre}">
    <h3>${m.titre}</h3>
    <p>${m.description}</p>
    <p class="prix">${m.prix} € / nuit</p>
    <button>Réserver</button>
  `;
  container.appendChild(card);
});
