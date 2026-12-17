/**
 * Data for the candy pail test page (($locale).prod.jsx).
 *
 * This repository is public: no costs, margins or stock counts in here.
 *
 * The bulk candies are drafts in Shopify, so the Storefront API can't list
 * them. Until the online selection is decided, this is a snapshot of the ones
 * that had a stock count on 2026-12-17.
 */

export const GRAMS_PER_PICK = 100;

// Provisional prices: the pail itself hasn't been quoted yet.
export const PAIL_SIZES = [
  {grams: 500, price: 23.99},
  {grams: 700, price: 32.99},
];

/** @param {{grams: number}} size */
export const picksFor = (size) => size.grams / GRAMS_PER_PICK;

/**
 * `looks` is how the candy is drawn: one entry per colour or shape found in
 * the bin, as [shape, ...colours]. Shapes live in candyArt.js. They were
 * matched against the product photos in Shopify.
 *
 * @typedef {{
 *   id: string, name: string, about: string, looks: string[][],
 *   sugared?: boolean, swedish?: boolean, vegan?: boolean, sour?: boolean,
 * }} Candy
 * @type {Candy[]}
 */
export const CANDIES = [
  {
    id: '15413847359541',
    name: 'Ahlgrens Limousiner',
    about:
      'La célèbre petite auto suédoise en guimauve, en version limousine. Dense, tendre et doucement fruitée, en rose, blanc et vert pâle.',
    looks: [
      ['car', '#b7cfbd'],
      ['car', '#f4c3ca'],
      ['car', '#fbf5e6'],
    ],
    swedish: true,
  },
  {
    id: '15426408808501',
    name: 'Anneaux à la pomme sure',
    about:
      'Des anneaux de jujube à la pomme verte, roulés dans le sucre suret. Ça pique d’abord, puis la pomme prend le dessus.',
    looks: [['ring', '#8fd14a', '#e9f4b0']],
    sugared: true,
    sour: true,
  },
  {
    id: '10310522601525',
    name: 'Badge — octogones pétillants',
    about:
      'Un octogone suédois moelleux et mousseux, couvert d’un sucre qui pétille sur la langue. Rose ou turquoise, acidulé des deux côtés.',
    looks: [
      ['octagon', '#ff9a9a'],
      ['octagon', '#6fd6c6'],
    ],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15413847392309',
    name: 'Bärry fraise et vanille',
    about:
      'Un petit dôme suédois : gelée de fraise sucrée sur le dessus, guimauve à la vanille en dessous. Le goût d’une fraise à la crème.',
    looks: [['dome', '#e3263c', '#fffaf0']],
    sugared: true,
    swedish: true,
  },
  {
    id: '8172259311669',
    name: 'Blocs gélifiés 3D',
    about:
      'Des briques de jujube qui s’empilent pour vrai avant de se manger. Moelleuses et fruitées, une couleur à la fois.',
    looks: [
      ['brick', '#e3263c'],
      ['brick', '#ffd02e'],
      ['brick', '#2d7fd3'],
      ['brick', '#4fae3a'],
    ],
  },
  {
    id: '15426408775733',
    name: 'Bouteilles tutti sures',
    about:
      'De petites bouteilles au tutti frutti, ce mélange de fruits qui goûte la gomme de notre enfance. Enrobées de sucre suret.',
    looks: [
      ['bottle', '#e3263c', '#ffd02e'],
      ['bottle', '#2d7fd3', '#ff8fb4'],
      ['bottle', '#4fae3a', '#ffd02e'],
    ],
    sugared: true,
    sour: true,
  },
  {
    id: '8172211863605',
    name: 'Briques à croquer',
    about:
      'Des briques de bonbon sec qui s’emboîtent. Elles croquent puis fondent en poudre sucrée, comme des pastilles aux fruits.',
    looks: [
      ['brick', '#e98a80'],
      ['brick', '#f3df6a'],
      ['brick', '#6bb7e6'],
      ['brick', '#8fd086'],
    ],
  },
  {
    id: '8208233070645',
    name: 'Bubs banane et caramel',
    about:
      'L’ovale suédois culte : une moitié banane, une moitié caramel toffee. Mousseux et fondant, comme un dessert à la banane.',
    looks: [['oval', '#cbb09a', '#ffe02e']],
    swedish: true,
    vegan: true,
  },
  {
    id: '8208233463861',
    name: 'Bubs crânes cola',
    about:
      'Un crâne en deux tons, brun cola et crème, saupoudré de sucre. Goût de cola froid avec une petite pointe acidulée.',
    looks: [['skull', '#e9dcb8', '#9a5530']],
    sugared: true,
    swedish: true,
    vegan: true,
  },
  {
    id: '8208233758773',
    name: 'Bubs crânes géants framboise et réglisse',
    about:
      'Moitié framboise sucrée, moitié réglisse noire. Le duo préféré des Suédois : le fruit d’abord, la réglisse qui reste.',
    looks: [['skull', '#e01f2d', '#2a2c30']],
    swedish: true,
    vegan: true,
  },
  {
    id: '15401322053685',
    name: 'Bubs crânes géants surs',
    about:
      'Un crâne géant rouge et jaune, couvert de sucre acidulé. Moelleux, fruité et franchement suret.',
    looks: [['skull', '#ee4763', '#ffd93a']],
    sugared: true,
    swedish: true,
    vegan: true,
    sour: true,
  },
  {
    id: '8208234086453',
    name: 'Bubs fraise des bois et grenade',
    about:
      'Un ovale rose en deux tons, mousseux et fondant. La fraise sauvage adoucit le côté vif de la grenade.',
    looks: [['oval', '#f9cfdb', '#ee8fb6']],
    swedish: true,
    vegan: true,
  },
  {
    id: '15401322250293',
    name: 'Bubs mini ovales poire sure',
    about:
      'De petits ovales mousseux à la poire, vert tendre et givrés. Frais, juteux et acidulés.',
    looks: [['oval', '#b9e0b0']],
    sugared: true,
    swedish: true,
    vegan: true,
    sour: true,
  },
  {
    id: '15401322184757',
    name: 'Bubs triangles surs tutti frutti',
    about:
      'Une mousse gélifiée en triangle, jaune et vert pâle. Goût de fruits mélangés, texture de guimauve dense, enrobage suret.',
    looks: [['triangle', '#b9cfa5', '#ffe01f']],
    sugared: true,
    swedish: true,
    vegan: true,
    sour: true,
  },
  {
    id: '10308177264693',
    name: 'Caramels crémeux',
    about:
      'Des cubes de caramel mou à l’ancienne, emballés un par un. Beurrés, tendres, ils collent juste assez aux dents.',
    looks: [['caramel', '#d9934a']],
  },
  {
    id: '15401322283061',
    name: 'Champignons pétillants',
    about:
      'Un champignon suédois en guimauve, chapeau rose et pied blanc. Doux, aérien, avec un léger pétillement.',
    looks: [['mushroom', '#ffa3ad', '#f3fbf8']],
    swedish: true,
  },
  {
    id: '15426408939573',
    name: 'Cônes aux fraises',
    about:
      'De petits dômes roses à base blanche, givrés de sucre. Guimauve légère au goût de fraise à la crème.',
    looks: [['dome', '#ee8fb0', '#fffaf0']],
    sugared: true,
  },
  {
    id: '8161104625717',
    name: 'Cornichons aigres gélifiés',
    about:
      'Ils ont l’air de cornichons, bosses comprises. Jujube vert couvert de cristaux surs, pour les palais courageux.',
    looks: [['pickle', '#35a53a']],
    sugared: true,
    sour: true,
  },
  {
    id: '15413847064629',
    name: 'Crânes à la fraise',
    about:
      'Des mini crânes suédois roses, moelleux et poudrés de sucre. Une fraise douce et bonbon.',
    looks: [['skull', '#f0929c']],
    sugared: true,
    swedish: true,
    vegan: true,
  },
  {
    id: '15514751139893',
    name: 'Dinosaures surets',
    about:
      'Des dinosaures verts, rouges et orange au sucre suret. Un classique d’ici : fermes, fruités et bien piquants.',
    looks: [
      ['dino', '#4fae3a'],
      ['dino', '#e3263c'],
      ['dino', '#ff8c2b'],
    ],
    sugared: true,
    vegan: true,
    sour: true,
  },
  {
    id: '15514751074357',
    name: 'Fèves à la gelée',
    about:
      'Une fine coquille sucrée qui craque, un cœur de gelée tendre. Saveurs de fruits assorties, une par couleur.',
    looks: [
      ['bean', '#e3263c'],
      ['bean', '#ffd02e'],
      ['bean', '#4fae3a'],
      ['bean', '#7a3fa8'],
      ['bean', '#ff8c2b'],
    ],
    vegan: true,
  },
  {
    id: '15501724155957',
    name: 'FINI bouteilles de cola pétillantes',
    about:
      'Des bouteilles au goût de cola, couvertes de sucre pétillant. Comme une gorgée de boisson gazeuse à mâcher.',
    looks: [['bottle', '#e2b173', '#7a3b1c']],
    sugared: true,
  },
  {
    id: '15501724188725',
    name: 'FINI cerises',
    about:
      'Deux petites cerises sur leur tige. Jujube tendre, sucré et fruité, sans acidité.',
    looks: [['cherry', '#d81f38']],
  },
  {
    id: '15501724090421',
    name: 'FINI piments',
    about:
      'La forme d’un piment, mais aucun feu : c’est un jujube sucré et fruité. Parfait pour jouer un tour.',
    looks: [['pepper', '#e3263c', '#4fae3a']],
  },
  {
    id: '15501724123189',
    name: 'FINI vers de terre',
    about:
      'Des vers bicolores à étirer avant de croquer. Doux, fruités et pas surs du tout.',
    looks: [
      ['worm', '#e3263c', '#ffd02e'],
      ['worm', '#4fae3a', '#ff8c2b'],
      ['worm', '#2d7fd3', '#ff8fb4'],
    ],
  },
  {
    id: '15501724057653',
    name: 'FINI Wonder Mix',
    about:
      'Un mélange de jujubes FINI aux formes et aux saveurs variées. Pour ceux qui ne veulent pas choisir.',
    looks: [
      ['bear', '#e3263c'],
      ['heart', '#ff8fb4'],
      ['bottle', '#ff8c2b', '#ffd02e'],
      ['ring', '#4fae3a'],
    ],
  },
  {
    id: '15425901494325',
    name: 'Flocons de neige',
    about:
      'Des flocons de jujube bleus et blancs, doux et fruités. Un petit air d’hiver dans le seau.',
    looks: [
      ['snowflake', '#5fb4ea'],
      ['snowflake', '#f7fbff'],
    ],
  },
  {
    id: '15426409070645',
    name: 'Fraises farcies',
    about:
      'Une fraise de jujube au cœur coulant. On croque, et la gelée sucrée sort.',
    looks: [['strawberry', '#e0202f', '#7fc53a']],
  },
  {
    id: '15413847162933',
    name: 'Frisia Happy Flowers',
    about:
      'Des fleurs en guimauve avec un cœur de jujube. Pétales mousseux, centre fruité, couleurs pastel.',
    looks: [
      ['flower', '#f49ac0', '#e8345f'],
      ['flower', '#fbe88a', '#f5c800'],
      ['flower', '#ffc493', '#ff8a1f'],
      ['flower', '#b5dfc0', '#7cc486'],
    ],
  },
  {
    id: '15413847130165',
    name: 'FruktSoda',
    about:
      '« Soda aux fruits » en suédois. Une bouteille turquoise givrée de sucre, au goût de boisson gazeuse aux fruits.',
    looks: [['bottle', '#63cfae']],
    sugared: true,
    swedish: true,
  },
  {
    id: '15425901625397',
    name: 'Guerre des tuques',
    about:
      'Des mitaines et des tuques givrées de sucre suret, avec des boules de neige blanches toutes douces. Fruité, acidulé et très québécois.',
    looks: [
      ['mitten', '#2d63a8'],
      ['mitten', '#8d2145'],
      ['mitten', '#2f7a34'],
      ['ball', '#fdf8ec'],
    ],
    sugared: true,
    sour: true,
  },
  {
    id: '10308177330229',
    name: 'Gustaf’s lacets au cornichon',
    about:
      'De longs lacets de réglisse molle qui goûtent vraiment le cornichon. Sucré, vinaigré, étrange et difficile à lâcher.',
    looks: [['laces', '#93b52a']],
    vegan: true,
  },
  {
    id: '15501724254261',
    name: 'Hallonfilurer',
    about:
      'Les « petites canailles à la framboise » suédoises. Moelleux, sucrés, au goût plein et rond de framboise.',
    looks: [['berry', '#e0315a']],
    swedish: true,
  },
  {
    id: '15501724221493',
    name: 'HARIBO Œufs au plat',
    about:
      'Un blanc en guimauve, un jaune en jujube. Doux et fruité, à manger en commençant par le jaune.',
    looks: [['egg', '#fffdf4', '#ffb81c']],
  },
  {
    id: '8240429957173',
    name: 'HARIBO Schtroumpfs',
    about:
      'Les Schtroumpfs en jujube : corps bleu, bonnet en guimauve. Goût fruité et doux, texture ferme à la Haribo.',
    looks: [['dome', '#3f9be0', '#fffaf0']],
  },
  {
    id: '15514751107125',
    name: 'Juby tranche de kiwi',
    about:
      'Une rondelle vert vif au cœur pâle, enrobée de sucre. Jujube tendre, frais et légèrement acidulé.',
    looks: [['kiwi', '#79cc33', '#f3f7c9']],
    sugared: true,
  },
  {
    id: '15514751336501',
    name: 'Juby tranche de raisin',
    about:
      'Une demi-lune mauve roulée dans le sucre. Le goût raisin des sucettes glacées, en version tendre.',
    looks: [['slice', '#7b3aa6', '#a568cc']],
    sugared: true,
    vegan: true,
  },
  {
    id: '15514751270965',
    name: 'Jujubes de Noël McCormicks',
    about:
      'Des jujubes translucides aux formes de Noël, rouges, verts, orange et bleus. Fermes sous la dent, sucrés et fruités.',
    looks: [
      ['tree', '#4fae3a'],
      ['ornament', '#e3263c'],
      ['ornament', '#ff8c2b'],
      ['ornament', '#1f6f9c'],
    ],
  },
  {
    id: '8172246564917',
    name: 'Jujubes piments chili',
    about:
      'Un piment rouge à queue verte qui commence sucré et finit chaud. Une petite brûlure agréable.',
    looks: [['pepper', '#c91f38', '#6cc02e']],
  },
  {
    id: '8208235692085',
    name: 'Katja petits cochons',
    about:
      'Des cochons roses aux fruits, mi-jujube, mi-mousse. Tendres, doux et véganes.',
    looks: [['pig', '#f9a3b4', '#fbd5dc']],
    vegan: true,
  },
  {
    id: '15401322119221',
    name: 'Klockor XL cola et citron',
    about:
      '« Klockor » veut dire horloges. Un grand rond moitié cola, moitié citron, couvert de sucre suret. Comme un cola avec sa tranche de citron.',
    looks: [['clock', '#6b2f1e', '#f0b23c']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15413847097397',
    name: 'Klumpar melon suret',
    about:
      'Un petit oreiller rose et vert au melon d’eau. Mousseux dedans, poudré de sucre acidulé dehors.',
    looks: [['pillow', '#e98a9c', '#a9e6b0']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15411352600629',
    name: 'Knubbisar arc-en-ciel (Regnbage)',
    about:
      '« Regnbåge » veut dire arc-en-ciel. Un bâtonnet rayé goût fruits mélangés : la croûte de sucre pique, puis le cœur blanc et crémeux adoucit tout.',
    looks: [
      ['rod', '#d6336c', '#f3b81f', '#2c6e9b', '#fffaf0'],
      ['rod', '#3aa04a', '#d6336c', '#fffaf0'],
      ['rod', '#f3b81f', '#2c6e9b', '#fffaf0'],
    ],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15411352666165',
    name: 'Knubbisar boisson énergisante',
    about:
      'Un bâtonnet suret lime et mauve, au cœur bleu tout mou. Goût de boisson énergisante : acidulé, sucré, un peu électrique.',
    looks: [['rod', '#9a5f86', '#c3d62c', '#35b3ea']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15411352633397',
    name: 'Knubbisar cerise et lime',
    about:
      'Un bâtonnet dodu, rouge cerise d’un côté, vert lime de l’autre. L’extérieur pique, le cœur crémeux calme le jeu.',
    looks: [['rod', '#e3263c', '#4db34a', '#fffaf0']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15491939565621',
    name: 'Luxury Fruit',
    about:
      'Le bonbon aux fruits chic des comptoirs suédois : citrons jaunes et petites baies rouges, mauves et vertes, en gelée tendre roulée dans le sucre. Doux et fruité, pas sur.',
    looks: [
      ['lemon', '#fcc21f'],
      ['berry', '#ef4a55'],
      ['berry', '#9b3168'],
      ['berry', '#8fa65a'],
    ],
    sugared: true,
    swedish: true,
  },
  {
    id: '15413846999093',
    name: 'Malaco fraises sucrées',
    about:
      'De grosses fraises en gelée, rouge vif à tête verte, roulées dans le sucre. Le goût de la confiture de fraises.',
    looks: [['strawberry', '#dd2a30', '#3fc43a']],
    sugared: true,
    swedish: true,
    vegan: true,
  },
  {
    id: '15413846868021',
    name: 'Malaco pommes sucrées',
    about:
      'Des pastilles de gelée en dégradé de vert, givrées de sucre. Une pomme verte douce plutôt que sure.',
    looks: [['oval', '#d3d98a', '#7aa63a']],
    sugared: true,
    swedish: true,
    vegan: true,
  },
  {
    id: '15413847031861',
    name: 'Malaco Rainbow Sea',
    about:
      'Dauphins, poissons et hippocampes arc-en-ciel. Jujube mousseux et fruité, sans acidité.',
    looks: [
      ['dolphin', '#3b7fd0', '#ffc653'],
      ['fish', '#ff5f8f', '#ffc44a'],
      ['fish', '#f7547f', '#6d9fd8'],
    ],
    swedish: true,
  },
  {
    id: '15514751205429',
    name: 'Mangues surettes',
    about:
      'Une mangue de jujube bien orange, enrobée de sucre suret. Sucrée, tropicale et acidulée.',
    looks: [['mango', '#ffab1c']],
    sugared: true,
    sour: true,
  },
  {
    id: '15401322315829',
    name: 'Matthijs langues surettes',
    about:
      'Une longue langue jaune et bleue, couverte de sucre bien sur. Elle fait grimacer, puis le fruit arrive.',
    looks: [['tongue', '#dcdc3a', '#4a7fc6']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '10308178149429',
    name: 'Mélange d’Halloween',
    about:
      'Chauves-souris, citrouilles, os et chats noirs en jujube. Fruité, moelleux et un peu hanté.',
    looks: [
      ['bat', '#2a2830'],
      ['pumpkin', '#ff8c2b'],
      ['bone', '#b7d24f'],
      ['bean', '#d8455c'],
    ],
  },
  {
    id: '15425901559861',
    name: 'Mélange de Noël',
    about:
      'Pères Noël, sapins et bonshommes en jujube translucide. Fermes, fruités et de toutes les couleurs.',
    looks: [
      ['tree', '#4fae3a'],
      ['ornament', '#e3263c'],
      ['bear', '#ff8c2b'],
      ['ornament', '#1f5f92'],
    ],
  },
  {
    id: '15514751172661',
    name: 'Mélange tropical suret',
    about:
      'Banane, ananas, kiwi, pêche et quartiers d’orange dans la même poignée. Le soleil en version surette.',
    looks: [
      ['banana', '#ffdc1f'],
      ['pineapple', '#e8a728', '#8cbf3a'],
      ['kiwi', '#52b52b', '#f3f7c9'],
      ['slice', '#ff7a2a', '#ffa659'],
      ['ring', '#ffb13b', '#ffe0a1'],
    ],
    sugared: true,
    sour: true,
  },
  {
    id: '15426408677429',
    name: 'Menthes étoilées vertes',
    about:
      'Le bonbon dur des fins de repas : un tourbillon vert et blanc à la menthe. Frais, net, à laisser fondre.',
    looks: [['mint', '#2fa35a']],
  },
  {
    id: '15426408874037',
    name: 'Oursons à la pomme',
    about:
      'L’ourson vert, tout à la pomme. Moelleux, juteux, avec une petite pointe acidulée.',
    looks: [['bear', '#86c832']],
  },
  {
    id: '15425901428789',
    name: 'Oursons de Noël',
    about:
      'Les oursons classiques habillés en rouge, vert et blanc. Moelleux et fruités.',
    looks: [
      ['bear', '#e3263c'],
      ['bear', '#2f8a3c'],
      ['bear', '#fbf6e8'],
    ],
  },
  {
    id: '15425901592629',
    name: 'Pains d’épices et tartelettes',
    about:
      'Des bonshommes bruns et des tartelettes de toutes les couleurs. Jujube tendre et fruité, déguisé en biscuits des Fêtes.',
    looks: [
      ['gingerbread', '#b87a4b'],
      ['cupcake', '#e3263c'],
      ['cupcake', '#5f4a86'],
      ['cupcake', '#ffd02e'],
      ['cupcake', '#6cb82e'],
    ],
  },
  {
    id: '15413846835253',
    name: 'PäronSoda',
    about:
      'Le soda à la poire suédois, en bouteille de gelée jaune et verte. Doux, parfumé et givré de sucre.',
    looks: [['bottle', '#f1c24a', '#6cc356']],
    sugared: true,
    swedish: true,
  },
  {
    id: '15413846802485',
    name: 'Pärontwins surs',
    about:
      'Des jumeaux souriants à la poire, vert pomme et couverts de sucre suret. Frais et juteux.',
    looks: [['twin', '#6fdd62']],
    sugared: true,
    swedish: true,
    vegan: true,
    sour: true,
  },
  {
    id: '15401322217525',
    name: 'Pear Soda',
    about:
      'Une petite bouteille verte et brillante à la poire. Plus lisse et plus douce que les versions givrées.',
    looks: [['pearbottle', '#5fce1c']],
    swedish: true,
  },
  {
    id: '15514751303733',
    name: 'Poissons à la framboise bleue',
    about:
      'Des poissons turquoise, fermes et élastiques. Le goût framboise bleue des barbotines.',
    looks: [['fish', '#17a7a4']],
    vegan: true,
  },
  {
    id: '15401322086453',
    name: 'Raspberry Twins surs',
    about:
      'Des jumeaux souriants roses, à la framboise. Givrés de sucre suret, tendres en dedans.',
    looks: [['twin', '#f47a9b']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15514751238197',
    name: 'Réglisses assorties',
    about:
      'Tubes fourrés, torsades et roues de réglisse aux fruits. Rouge, bleu, vert ou orange : aucune réglisse noire.',
    looks: [
      ['rod', '#2d7fd3', '#2d7fd3', '#fffaf0'],
      ['rod', '#ffd02e', '#ffd02e', '#fffaf0'],
      ['roll', '#ee4a56', '#2d7fd3'],
      ['rod', '#2f9a3a', '#2f9a3a', '#fffaf0'],
      ['rod', '#ff8c2b', '#ff8c2b', '#ff8c2b'],
    ],
  },
  {
    id: '15501724287029',
    name: 'S-Märke citron et framboise',
    about:
      'Un ovale suédois marqué d’un S, moitié citron, moitié framboise. Très acidulé : ça pince dès la première seconde.',
    looks: [['sour', '#f04a55', '#fdc32c']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15413846704181',
    name: 'S-Märke fraise',
    about:
      'Un grand ovale rouge et vert à la fraise, couvert de poudre bien sure. Pour les vrais amateurs d’acidulé.',
    looks: [['sour', '#e2635a', '#5a9460']],
    sugared: true,
    swedish: true,
    vegan: true,
    sour: true,
  },
  {
    id: '15413846769717',
    name: 'S-Märke pêche',
    about:
      'Un ovale orange corail à la pêche mûre, sous une couche très acidulée. Sur, puis juteux.',
    looks: [['sour', '#f4664a', '#f9a27c']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15413846736949',
    name: 'S-Märke pêche et cola',
    about:
      'Une moitié pêche, une moitié cola, et beaucoup de poudre sure. Un mariage bizarre qui marche très bien.',
    looks: [['sour', '#8a4a2c', '#f5ad62']],
    sugared: true,
    swedish: true,
    vegan: true,
    sour: true,
  },
  {
    id: '15425901396021',
    name: 'Sapins et bonshommes de Noël',
    about:
      'Des sapins rouges et verts givrés de sucre, avec des bonshommes blancs tout doux. Tendres et fruités.',
    looks: [
      ['tree', '#2f8a3c'],
      ['tree', '#e3263c'],
      ['gingerbread', '#fffdf6'],
    ],
    sugared: true,
  },
  {
    id: '15413846671413',
    name: 'Sega Gubbar',
    about:
      '« Sega gubbar » : des bonshommes à mâcher. Petits personnages roses, jaunes et verts, sucrés, fruités et bien élastiques.',
    looks: [
      ['gubbe', '#ee4a6a'],
      ['gubbe', '#f9bd22'],
      ['gubbe', '#86c63a'],
    ],
    sugared: true,
    swedish: true,
  },
  {
    id: '15413846638645',
    name: 'Stardust',
    about:
      'Des étoiles en trois étages, rouge, blanc et bleu, couvertes de sucre. Fruitées, sucrées et un peu acidulées.',
    looks: [['star', '#f0524c', '#f4ded2', '#4fb2e0']],
    sugared: true,
    swedish: true,
  },
  {
    id: '15426409136181',
    name: 'Tartes surettes',
    about:
      'De petites tartelettes rouges sur base blanche. Fraise surette dessus, guimauve douce dessous.',
    looks: [['tart', '#e94b47', '#fffaf0']],
    sugared: true,
    sour: true,
  },
  {
    id: '15426408906805',
    name: 'Torsades à la cerise',
    about:
      'De petites torsades rouges, tendres et lisses. Cerise sucrée, comme une réglisse rouge en plus moelleux.',
    looks: [['twist', '#e31f26']],
  },
  {
    id: '15426409005109',
    name: 'Tranches de melon d’eau sures',
    about:
      'Une tranche rose à pelure verte, sous une croûte de sucre suret. Juteuse, acidulée, un classique de l’été.',
    looks: [['melon', '#f2506a', '#4fb34a']],
    sugared: true,
    sour: true,
  },
  {
    id: '15401322348597',
    name: 'Triangles au citron sur',
    about:
      'Un grand triangle jaune au citron, poudré de sucre suret. Vif et franc, comme une limonade pas trop sucrée.',
    looks: [['triangle', '#f3df33']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '15401322381365',
    name: 'Trolli vaches au lait',
    about:
      'Des vaches tachetées faites avec du vrai lait. Mousseuses et crémeuses, aux petites taches fruitées.',
    looks: [
      ['cow', '#fdfaf4', '#a8622a'],
      ['cow', '#f2a9cd', '#e2307a'],
      ['cow', '#fbec8c', '#c07a2a'],
    ],
    swedish: true,
  },
  {
    id: '15411352698933',
    name: 'Tubes surs à la fraise',
    about:
      'Un tube rouge au cœur blanc crémeux. Fraise acidulée à l’extérieur, douce au milieu.',
    looks: [['rod', '#dc3434', '#dc3434', '#fffaf0']],
    sugared: true,
    swedish: true,
    sour: true,
  },
  {
    id: '8177242112053',
    name: 'Vers en gelée',
    about:
      'Les vers classiques, bicolores et élastiques. Saveurs de fruits assorties, sans acidité.',
    looks: [
      ['worm', '#4fae3a', '#ffd02e'],
      ['worm', '#e3263c', '#ff8c2b'],
      ['worm', '#2d7fd3', '#4fae3a'],
    ],
  },
];
