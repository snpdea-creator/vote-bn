/* Paramètres du vote : seul fichier à modifier (adresse du gardien, candidats).
   Ne plus le modifier une fois le vote ouvert. */
window.VOTE = {
  GARDIEN_URL: 'https://script.google.com/macros/s/AKfycbxkzuyfolbAcWkL1ujOqicFoIUA-LxMpVrvXGDOsIalXlbTwnIVYVXWjjkKerV0yp58/exec',
  NOM: 'Vote test du Bureau national',
  CONTACT: 'unsa-snpdea.syndicats@agriculture.gouv.fr',
  TEST: true,   // affiche la mention « candidats fictifs »

  METIERS: ["Directeur d'EPLEFPA", 'Directeur FIS', 'Directeur CFA/CFPPA', 'Dir EA/AT', 'Hors EPL'],
  REGIONS: ['Auvergne-Rhône-Alpes', 'Bourgogne-Franche-Comté', 'Bretagne', 'Centre-Val de Loire', 'Grand Est',
            'Hauts-de-France', 'Île-de-France', 'Normandie', 'Nouvelle-Aquitaine', 'Occitanie', 'PACA-Corse',
            'Pays de la Loire', 'DROM-COM'],
  POSTES_SANS_METIER: ['Autre (sans référent métier)', 'Retraité'],

  NATIONAUX: [
    { id: 'sg-f',   titre: 'Secrétaire générale',          sous: 'Poste réservé à une candidate', cands: ['FONTAINE Claire', 'MARCHAND Hélène'] },
    { id: 'sg-h',   titre: 'Secrétaire général',           sous: 'Poste réservé à un candidat',   cands: ['ROUSSEL Julien', 'DELAUNAY Marc'] },
    { id: 'sga-f',  titre: 'Secrétaire générale adjointe', sous: 'Poste réservé à une candidate', cands: ['BERTIN Sophie', 'CHERIF Nadia'] },
    { id: 'sga-h',  titre: 'Secrétaire général adjoint',   sous: 'Poste réservé à un candidat',   cands: ['LACOMBE Pierre', 'LE GOFF Yann'] },
    { id: 'tres',   titre: 'Trésorier ou trésorière',      sous: '', cands: ['VIDAL Isabelle', 'BRUN Olivier'] },
    { id: 'tres-a', titre: 'Trésorier adjoint ou trésorière adjointe', sous: '', cands: ['MOULIN Agnès', 'BENSALEM Karim'] }
  ],
  CANDIDATS_METIER: {
    "Directeur d'EPLEFPA": ['GIRARD Anne-Sophie', 'COLAS Bertrand'],
    'Directeur FIS':       ['ROCHE Céline', 'FAURE Damien'],
    'Directeur CFA/CFPPA': ['PERRIN Émilie', 'LEDUC Franck'],
    'Dir EA/AT':           ['TESSIER Gaëlle', 'BARRAL Hugo'],
    'Hors EPL':            ['CARON Inès', 'VALLET Jérôme']
  },
  CANDIDATS_REGION: {
    'Auvergne-Rhône-Alpes':    ['BONNET Laure', 'REY Mathieu'],
    'Bourgogne-Franche-Comté': ['GUYOT Nathalie', 'PERRET Olivier'],
    'Bretagne':                ['LE ROUX Pauline', 'KERGOAT Quentin'],
    'Centre-Val de Loire':     ['MOREL Rachel', 'DUVAL Simon'],
    'Grand Est':               ['KLEIN Tiphaine', 'MULLER Ugo'],
    'Hauts-de-France':         ['DUPRÉ Valérie', 'DELATTRE William'],
    'Île-de-France':           ['NOËL Xavier', 'HADDAD Yasmine'],
    'Normandie':               ['LEMOINE Zoé', 'HAMEL Alain'],
    'Nouvelle-Aquitaine':      ['LABORDE Béatrice', 'DARRIGRAND Cédric'],
    'Occitanie':               ['ESTÈVE Delphine', 'SABATHÉ Étienne'],
    'PACA-Corse':              ['ORSINI Florence', 'BLANC Grégoire'],
    'Pays de la Loire':        ['GOURAUD Hortense', 'TESSON Lucas'],
    'DROM-COM':                ['RIVIÈRE Josiane', 'PAYET Kévin']
  }
};
