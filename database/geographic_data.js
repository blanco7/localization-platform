// Données géographiques du Togo
// Source: Données administratives du Togo

const regions = [
  { id: 1, name: 'Région Maritime' },
  { id: 2, name: 'Région des Plateaux' },
  { id: 3, name: 'Région Centrale' },
  { id: 4, name: 'Région de la Kara' },
  { id: 5, name: 'Région des Savanes' }
];

const prefectures = [
  // Région Maritime
  { id: 1, name: 'Préfecture du Golfe', regionId: 1 },
  { id: 2, name: 'Préfecture de l\'Ave', regionId: 1 },
  { id: 3, name: 'Préfecture du Bas-Mono', regionId: 1 },
  { id: 4, name: 'Préfecture du Zio', regionId: 1 },
  { id: 5, name: 'Préfecture de Yoto', regionId: 1 },
  { id: 6, name: 'Préfecture de Vo', regionId: 1 },
  
  // Région des Plateaux
  { id: 7, name: 'Préfecture d\'Amou', regionId: 2 },
  { id: 8, name: 'Préfecture de Danyi', regionId: 2 },
  { id: 9, name: 'Préfecture d\'Est-Mono', regionId: 2 },
  { id: 10, name: 'Préfecture d\'Haho', regionId: 2 },
  { id: 11, name: 'Préfecture de Kloto', regionId: 2 },
  { id: 12, name: 'Préfecture de Moyen-Mono', regionId: 2 },
  { id: 13, name: 'Préfecture d\'Ogou', regionId: 2 },
  { id: 14, name: 'Préfecture de Wawa', regionId: 2 },
  
  // Région Centrale
  { id: 15, name: 'Préfecture de Blitta', regionId: 3 },
  { id: 16, name: 'Préfecture de Sotouboua', regionId: 3 },
  { id: 17, name: 'Préfecture de Tchamba', regionId: 3 },
  { id: 18, name: 'Préfecture de Tchaoudjo', regionId: 3 },
  
  // Région de la Kara
  { id: 19, name: 'Préfecture de l\'Assoli', regionId: 4 },
  { id: 20, name: 'Préfecture de Bassar', regionId: 4 },
  { id: 21, name: 'Préfecture de la Binah', regionId: 4 },
  { id: 22, name: 'Préfecture de Dankpen', regionId: 4 },
  { id: 23, name: 'Préfecture de Doufelgou', regionId: 4 },
  { id: 24, name: 'Préfecture de la Kéran', regionId: 4 },
  { id: 25, name: 'Préfecture de Kozah', regionId: 4 },
  
  // Région des Savanes
  { id: 26, name: 'Préfecture de l\'Oti', regionId: 5 },
  { id: 27, name: 'Préfecture de l\'Oti-Sud', regionId: 5 },
  { id: 28, name: 'Préfecture de Tandjoaré', regionId: 5 },
  { id: 29, name: 'Préfecture de Tône', regionId: 5 },
  { id: 30, name: 'Préfecture de Cinkassé', regionId: 5 }
];

const communes = [
  // Préfecture du Golfe (Lomé)
  { id: 1, name: 'Commune de Lomé', prefectureId: 1 },
  { id: 2, name: 'Commune d\'Agoè-Nyivé', prefectureId: 1 },
  { id: 3, name: 'Commune de Bè', prefectureId: 1 },
  { id: 4, name: 'Commune de Golfe', prefectureId: 1 },
  
  // Préfecture de l'Ave
  { id: 5, name: 'Commune d\'Ave', prefectureId: 2 },
  { id: 6, name: 'Commune de Kévé', prefectureId: 2 },
  
  // Préfecture du Bas-Mono
  { id: 7, name: 'Commune d\'Aného', prefectureId: 3 },
  { id: 8, name: 'Commune de Tabligbo', prefectureId: 3 },
  
  // Préfecture du Zio
  { id: 9, name: 'Commune de Tsévié', prefectureId: 4 },
  { id: 10, name: 'Commune de Zio', prefectureId: 4 },
  
  // Préfecture de Yoto
  { id: 11, name: 'Commune de Yoto', prefectureId: 5 },
  { id: 12, name: 'Commune de Tohoun', prefectureId: 5 },
  
  // Préfecture de Vo
  { id: 13, name: 'Commune de Vogan', prefectureId: 6 },
  { id: 14, name: 'Commune de Vo', prefectureId: 6 },
  
  // Préfecture d'Amou
  { id: 15, name: 'Commune d\'Amou', prefectureId: 7 },
  { id: 16, name: 'Commune d\'Atakpamé', prefectureId: 7 },
  
  // Préfecture de Danyi
  { id: 17, name: 'Commune de Danyi', prefectureId: 8 },
  { id: 18, name: 'Commune de Kpalimé', prefectureId: 8 },
  
  // Préfecture d'Est-Mono
  { id: 19, name: 'Commune d\'Est-Mono', prefectureId: 9 },
  { id: 20, name: 'Commune d\'Elavagnon', prefectureId: 9 },
  
  // Préfecture d'Haho
  { id: 21, name: 'Commune d\'Haho', prefectureId: 10 },
  { id: 22, name: 'Commune de Notsè', prefectureId: 10 },
  
  // Préfecture de Kloto
  { id: 23, name: 'Commune de Kloto', prefectureId: 11 },
  { id: 24, name: 'Commune de Kpalimé', prefectureId: 11 },
  
  // Préfecture de Moyen-Mono
  { id: 25, name: 'Commune de Moyen-Mono', prefectureId: 12 },
  { id: 26, name: 'Commune de Tohoun', prefectureId: 12 },
  
  // Préfecture d'Ogou
  { id: 27, name: 'Commune d\'Ogou', prefectureId: 13 },
  { id: 28, name: 'Commune d\'Atakpamé', prefectureId: 13 },
  
  // Préfecture de Wawa
  { id: 29, name: 'Commune de Wawa', prefectureId: 14 },
  { id: 30, name: 'Commune de Badou', prefectureId: 14 }
];

const cantons = [
  // Commune de Lomé
  { id: 1, name: 'Canton de Lomé-Centre', communeId: 1 },
  { id: 2, name: 'Canton de Lomé-Bè', communeId: 1 },
  { id: 3, name: 'Canton de Lomé-Agoè', communeId: 1 },
  { id: 4, name: 'Canton de Lomé-Golfe', communeId: 1 },
  
  // Commune d'Agoè-Nyivé
  { id: 5, name: 'Canton d\'Agoè', communeId: 2 },
  { id: 6, name: 'Canton de Nyivé', communeId: 2 },
  
  // Commune de Bè
  { id: 7, name: 'Canton de Bè', communeId: 3 },
  { id: 8, name: 'Canton de Bè-Kpota', communeId: 3 },
  
  // Commune de Golfe
  { id: 9, name: 'Canton du Golfe', communeId: 4 },
  { id: 10, name: 'Canton de Gbétsogbé', communeId: 4 },
  
  // Commune d'Ave
  { id: 11, name: 'Canton d\'Ave', communeId: 5 },
  { id: 12, name: 'Canton d\'Ave-Hounkpatin', communeId: 5 },
  
  // Commune de Kévé
  { id: 13, name: 'Canton de Kévé', communeId: 6 },
  { id: 14, name: 'Canton de Kévé-Agbétiko', communeId: 6 },
  
  // Commune d'Aného
  { id: 15, name: 'Canton d\'Aného', communeId: 7 },
  { id: 16, name: 'Canton d\'Aného-Glidji', communeId: 7 },
  
  // Commune de Tabligbo
  { id: 17, name: 'Canton de Tabligbo', communeId: 8 },
  { id: 18, name: 'Canton de Tabligbo-Agbétiko', communeId: 8 },
  
  // Commune de Tsévié
  { id: 19, name: 'Canton de Tsévié', communeId: 9 },
  { id: 20, name: 'Canton de Tsévié-Agbétiko', communeId: 9 },
  
  // Commune de Zio
  { id: 21, name: 'Canton de Zio', communeId: 10 },
  { id: 22, name: 'Canton de Zio-Agbétiko', communeId: 10 },
  
  // Commune de Yoto
  { id: 23, name: 'Canton de Yoto', communeId: 11 },
  { id: 24, name: 'Canton de Yoto-Agbétiko', communeId: 11 },
  
  // Commune de Tohoun
  { id: 25, name: 'Canton de Tohoun', communeId: 12 },
  { id: 26, name: 'Canton de Tohoun-Agbétiko', communeId: 12 },
  
  // Commune de Vogan
  { id: 27, name: 'Canton de Vogan', communeId: 13 },
  { id: 28, name: 'Canton de Vogan-Agbétiko', communeId: 13 },
  
  // Commune de Vo
  { id: 29, name: 'Canton de Vo', communeId: 14 },
  { id: 30, name: 'Canton de Vo-Agbétiko', communeId: 14 }
];

module.exports = {
  regions,
  prefectures,
  communes,
  cantons
}; 