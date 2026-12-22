/* Paramètres du vote : seul fichier à modifier (adresse du gardien, candidats).
   Ne plus le modifier une fois le vote ouvert. */
window.VOTE = {
  GARDIEN_URL: 'https://script.google.com/macros/s/AKfycbxkzuyfolbAcWkL1ujOqicFoIUA-LxMpVrvXGDOsIalXlbTwnIVYVXWjjkKerV0yp58/exec',
  NOM: 'Élection du Bureau National du SNPDEA',
  CONTACT: 'unsa-snpdea.syndicats@agriculture.gouv.fr',
  TEST: false,  // true seulement pour un vote d'essai (bandeau « candidats fictifs » et rappels de captures)

  METIERS: ["Directeur d'EPLEFPA", 'Directeur FIS', 'Directeur CFA/CFPPA', 'Dir EA/AT', 'Hors EPL'],
  REGIONS: ['Auvergne-Rhône-Alpes', 'Bourgogne-Franche-Comté', 'Bretagne', 'Centre-Val de Loire', 'Grand Est',
            'Hauts-de-France', 'Île-de-France', 'Normandie', 'Nouvelle-Aquitaine', 'Occitanie', 'PACA-Corse',
            'Pays de la Loire', 'DROM-COM'],
  POSTES_SANS_METIER: ['Autre (sans référent métier)', 'Retraité'],

  NATIONAUX: [
    { id: 'sg-f',   titre: 'Secrétaire générale',          sous: 'Poste réservé à une candidate', cands: [/* À COMPLÉTER */] },
    { id: 'sg-h',   titre: 'Secrétaire général',           sous: 'Poste réservé à un candidat',   cands: [/* À COMPLÉTER */] },
    { id: 'sga-f',  titre: 'Secrétaire générale adjointe', sous: 'Poste réservé à une candidate', cands: [/* À COMPLÉTER */] },
    { id: 'sga-h',  titre: 'Secrétaire général adjoint',   sous: 'Poste réservé à un candidat',   cands: [/* À COMPLÉTER */] },
    { id: 'tres',   titre: 'Trésorier ou trésorière',      sous: '', cands: [/* À COMPLÉTER */] },
    { id: 'tres-a', titre: 'Trésorier adjoint ou trésorière adjointe', sous: '', cands: [/* À COMPLÉTER */] }
  ],
  CANDIDATS_METIER: {
    "Directeur d'EPLEFPA": [/* À COMPLÉTER */],
    'Directeur FIS':       [/* À COMPLÉTER */],
    'Directeur CFA/CFPPA': [/* À COMPLÉTER */],
    'Dir EA/AT':           [/* À COMPLÉTER */],
    'Hors EPL':            [/* À COMPLÉTER */]
  },
  CANDIDATS_REGION: {
    'Auvergne-Rhône-Alpes':    [/* À COMPLÉTER */],
    'Bourgogne-Franche-Comté': [/* À COMPLÉTER */],
    'Bretagne':                [/* À COMPLÉTER */],
    'Centre-Val de Loire':     [/* À COMPLÉTER */],
    'Grand Est':               [/* À COMPLÉTER */],
    'Hauts-de-France':         [/* À COMPLÉTER */],
    'Île-de-France':           [/* À COMPLÉTER */],
    'Normandie':               [/* À COMPLÉTER */],
    'Nouvelle-Aquitaine':      [/* À COMPLÉTER */],
    'Occitanie':               [/* À COMPLÉTER */],
    'PACA-Corse':              [/* À COMPLÉTER */],
    'Pays de la Loire':        [/* À COMPLÉTER */],
    'DROM-COM':                [/* À COMPLÉTER */]
  }
};
