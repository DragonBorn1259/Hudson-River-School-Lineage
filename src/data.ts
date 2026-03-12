export type Exhibition = 'National Academy of Design' | 'American Art-Union' | 'Royal Academy' | 'Pennsylvania Academy of the Fine Arts' | 'Boston Athenaeum' | 'Century Association';

export interface Artist {
  id: string;
  name: string;
  lifespan: string;
  bio: string;
  exhibitions: Exhibition[];
  imageUrl: string;
  wikimediaUrl: string;
}

export interface Connection {
  source: string;
  target: string;
  label?: string;
}

export const exhibitionsList: Exhibition[] = [
  'National Academy of Design',
  'American Art-Union',
  'Royal Academy',
  'Pennsylvania Academy of the Fine Arts',
  'Boston Athenaeum',
  'Century Association'
];

export const backgroundPaintings = [
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Cole_Thomas_The_Oxbow_%28The_Connecticut_River_near_Northampton_1836%29.jpg/1920px-Cole_Thomas_The_Oxbow_%28The_Connecticut_River_near_Northampton_1836%29.jpg',
    title: 'The Oxbow',
    artist: 'Thomas Cole'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Frederic_Edwin_Church_-_The_Heart_of_the_Andes_-_Google_Art_Project.jpg/1920px-Frederic_Edwin_Church_-_The_Heart_of_the_Andes_-_Google_Art_Project.jpg',
    title: 'The Heart of the Andes',
    artist: 'Frederic Edwin Church'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Asher_Brown_Durand_-_Kindred_Spirits_-_Google_Art_Project.jpg/1920px-Asher_Brown_Durand_-_Kindred_Spirits_-_Google_Art_Project.jpg',
    title: 'Kindred Spirits',
    artist: 'Asher B. Durand'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Albert_Bierstadt_-_Among_the_Sierra_Nevada%2C_California_-_Google_Art_Project.jpg/1920px-Albert_Bierstadt_-_Among_the_Sierra_Nevada%2C_California_-_Google_Art_Project.jpg',
    title: 'Among the Sierra Nevada, California',
    artist: 'Albert Bierstadt'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Frederic_Edwin_Church_-_Niagara_-_Google_Art_Project.jpg/1920px-Frederic_Edwin_Church_-_Niagara_-_Google_Art_Project.jpg',
    title: 'Niagara',
    artist: 'Frederic Edwin Church'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/John_Frederick_Kensett_-_Mount_Washington_from_the_Valley_of_Conway_-_Google_Art_Project.jpg/1920px-John_Frederick_Kensett_-_Mount_Washington_from_the_Valley_of_Conway_-_Google_Art_Project.jpg',
    title: 'Mount Washington from the Valley of Conway',
    artist: 'John Frederick Kensett'
  }
];

export const artists: Artist[] = [
  {
    id: 'cole',
    name: 'Thomas Cole',
    lifespan: '1801–1848',
    bio: 'Known as the founder of the Hudson River School, Cole was an English-born American painter known for his romantic landscape and history paintings.',
    exhibitions: ['National Academy of Design', 'American Art-Union', 'Royal Academy'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Thomas_Cole.jpg/500px-Thomas_Cole.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Thomas_Cole'
  },
  {
    id: 'durand',
    name: 'Asher B. Durand',
    lifespan: '1796–1886',
    bio: 'A friend of Thomas Cole, Durand was a central figure in the Hudson River School, particularly known for his detailed portrayals of trees, rocks, and foliage.',
    exhibitions: ['National Academy of Design', 'American Art-Union', 'Century Association'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Asher_B._Durand_by_Abraham_Bogardus.jpg/500px-Asher_B._Durand_by_Abraham_Bogardus.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Asher_Brown_Durand'
  },
  {
    id: 'church',
    name: 'Frederic Edwin Church',
    lifespan: '1826–1900',
    bio: 'A central figure in the Hudson River School of American landscape painters, perhaps best known for painting large, panoramic landscapes, often depicting mountains, waterfalls, and sunsets.',
    exhibitions: ['National Academy of Design', 'Century Association', 'Royal Academy'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Photograph_of_Frederic_Edwin_Church_by_Napoleon_Sarony.jpg/500px-Photograph_of_Frederic_Edwin_Church_by_Napoleon_Sarony.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Frederic_Edwin_Church'
  },
  {
    id: 'kensett',
    name: 'John Frederick Kensett',
    lifespan: '1816–1872',
    bio: 'An American landscape painter and engraver whose works celebrate the scenery of upstate New York and New England. He is closely associated with Luminism.',
    exhibitions: ['National Academy of Design', 'American Art-Union', 'Century Association'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/John_Frederick_Kensett%2C_by_David_Johnson.jpg/500px-John_Frederick_Kensett%2C_by_David_Johnson.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_John_Frederick_Kensett'
  },
  {
    id: 'gifford',
    name: 'Sanford Robinson Gifford',
    lifespan: '1823–1880',
    bio: 'An American landscape painter and one of the leading members of the Hudson River School. His landscapes are known for their emphasis on light and soft atmospheric effects.',
    exhibitions: ['National Academy of Design', 'Century Association', 'Pennsylvania Academy of the Fine Arts'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Brooklyn_Museum_-_Study_for_a_Self-Portrait_-_Sanford_Robinson_Gifford_-_overall.jpg/500px-Brooklyn_Museum_-_Study_for_a_Self-Portrait_-_Sanford_Robinson_Gifford_-_overall.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Sanford_Robinson_Gifford'
  },
  {
    id: 'bierstadt',
    name: 'Albert Bierstadt',
    lifespan: '1830–1902',
    bio: 'A German-American painter best known for his lavish, sweeping landscapes of the American West. He joined several journeys of the Westward Expansion to paint the scenes.',
    exhibitions: ['National Academy of Design', 'Boston Athenaeum', 'Pennsylvania Academy of the Fine Arts'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Albert_Bierstadt_by_Napoleon_Sarony%2C_c._1870%2C_albumen_silver_print%2C_from_the_National_Portrait_Gallery_-_NPG-NPG_2007_23Bierstadt-000001.jpg_%28cropped%29.jpg/500px-Albert_Bierstadt_by_Napoleon_Sarony%2C_c._1870%2C_albumen_silver_print%2C_from_the_National_Portrait_Gallery_-_NPG-NPG_2007_23Bierstadt-000001.jpg_%28cropped%29.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Albert_Bierstadt'
  },
  {
    id: 'moran',
    name: 'Thomas Moran',
    lifespan: '1837–1926',
    bio: 'An American painter and printmaker of the Hudson River School whose work often featured the Rocky Mountains.',
    exhibitions: ['National Academy of Design', 'Pennsylvania Academy of the Fine Arts', 'Century Association'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Portrait_of_Thomas_Moran_by_Napoleon_Sarony.jpg/500px-Portrait_of_Thomas_Moran_by_Napoleon_Sarony.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Thomas_Moran'
  },
  {
    id: 'whart',
    name: 'William Hart',
    lifespan: '1823–1894',
    bio: 'A Scottish-born American landscape and cattle painter, and a prominent member of the Hudson River School.',
    exhibitions: ['National Academy of Design', 'American Art-Union', 'Boston Athenaeum'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/William_Hart.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_William_Hart'
  },
  {
    id: 'jhart',
    name: 'James McDougal Hart',
    lifespan: '1828–1901',
    bio: 'A Scottish-born American landscape and cattle painter of the Hudson River School. Brother of William Hart.',
    exhibitions: ['National Academy of Design', 'American Art-Union', 'Boston Athenaeum'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/00/James_McDougal_Hart.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_James_McDougal_Hart'
  },
  {
    id: 'jbeers',
    name: 'Julie Hart Beers',
    lifespan: '1835–1913',
    bio: 'An American landscape painter associated with the Hudson River School. She was one of the few commercially successful professional women landscape painters of her day.',
    exhibitions: ['National Academy of Design', 'Boston Athenaeum', 'Pennsylvania Academy of the Fine Arts'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/JulieBeers-Hudson_River_at_Croton_Point_1869.jpg/500px-JulieBeers-Hudson_River_at_Croton_Point_1869.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Julie_Hart_Beers'
  },
  {
    id: 'heade',
    name: 'Martin Johnson Heade',
    lifespan: '1819–1904',
    bio: 'A prolific American painter known for his salt marsh landscapes, seascapes, and depictions of tropical birds and lotus blossoms.',
    exhibitions: ['National Academy of Design', 'Boston Athenaeum', 'Pennsylvania Academy of the Fine Arts'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Martin-johnson-heade.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Martin_Johnson_Heade'
  },
  {
    id: 'duncanson',
    name: 'Robert S. Duncanson',
    lifespan: '1821–1872',
    bio: 'An American landscapist of European and African ancestry. He was the first African-American artist to be internationally known.',
    exhibitions: ['National Academy of Design', 'Royal Academy'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/01/Robert_S._Duncanson_%281821-1872%29.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Robert_Scott_Duncanson'
  },
  {
    id: 'cropsey',
    name: 'Jasper Francis Cropsey',
    lifespan: '1823–1900',
    bio: 'An important American landscape artist of the Hudson River School, known for his lavish use of color and autumnal landscapes.',
    exhibitions: ['National Academy of Design', 'American Art-Union', 'Royal Academy'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a6/Jasper_Francis_Cropsey%2C_by_Edward_L._Mooney.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Jasper_Francis_Cropsey'
  },
  {
    id: 'inness',
    name: 'George Inness',
    lifespan: '1825–1894',
    bio: 'A prominent American landscape painter. Originally influenced by the Hudson River School, he later developed a softer, more atmospheric style.',
    exhibitions: ['National Academy of Design', 'American Art-Union', 'Century Association'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/George_Inness_by_Napoleon_Sarony.jpg/500px-George_Inness_by_Napoleon_Sarony.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_George_Inness'
  },
  {
    id: 'whittredge',
    name: 'Worthington Whittredge',
    lifespan: '1820–1910',
    bio: 'An American artist of the Hudson River School, highly regarded for his landscapes of the American West and New England.',
    exhibitions: ['National Academy of Design', 'Century Association'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Worthington_Whittredge_by_William_Merritt_Chase%2C_c1890.jpg/500px-Worthington_Whittredge_by_William_Merritt_Chase%2C_c1890.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Worthington_Whittredge'
  },
  {
    id: 'mcentee',
    name: 'Jervis McEntee',
    lifespan: '1828–1891',
    bio: 'A painter of the Hudson River School, known for his melancholic and poetic autumnal and winter landscapes.',
    exhibitions: ['National Academy of Design', 'Century Association', 'Royal Academy'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Jervis_McEntee.jpg/500px-Jervis_McEntee.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Jervis_McEntee'
  },
  {
    id: 'colman',
    name: 'Samuel Colman',
    lifespan: '1832–1920',
    bio: 'An American painter, interior designer, and writer, probably best known for his Hudson River School paintings.',
    exhibitions: ['National Academy of Design', 'American Art-Union'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Portrait_of_Samuel_Colman_from_Appleton%27s_Cyclop%C3%A6dia_of_American_Biography%2C_Volume_X.png/500px-Portrait_of_Samuel_Colman_from_Appleton%27s_Cyclop%C3%A6dia_of_American_Biography%2C_Volume_X.png',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Samuel_Colman'
  },
  {
    id: 'martin',
    name: 'Homer Dodge Martin',
    lifespan: '1836–1897',
    bio: 'An American artist, known for his landscape paintings. He was initially part of the Hudson River School but later moved toward Tonalism.',
    exhibitions: ['National Academy of Design', 'Century Association'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Homer_Dodge_Martin.jpg/500px-Homer_Dodge_Martin.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Homer_Dodge_Martin'
  },
  {
    id: 'casilear',
    name: 'John William Casilear',
    lifespan: '1811–1893',
    bio: 'An American landscape artist belonging to the Hudson River School, and a prominent engraver.',
    exhibitions: ['National Academy of Design', 'American Art-Union'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Asher_Brown_Durand_-_John_W._Casilear.jpg/500px-Asher_Brown_Durand_-_John_W._Casilear.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_John_William_Casilear'
  },
  {
    id: 'djohnson',
    name: 'David Johnson',
    lifespan: '1827–1908',
    bio: 'A member of the second generation of Hudson River School painters, known for his precise, detailed landscapes.',
    exhibitions: ['National Academy of Design', 'American Art-Union', 'Pennsylvania Academy of the Fine Arts'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/43/David_Johnson_%28American_artist%3B_1827%E2%80%931908%29.png',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_David_Johnson'
  },
  {
    id: 'doughty',
    name: 'Thomas Doughty',
    lifespan: '1793–1856',
    bio: 'An American artist associated with the Hudson River School. He was the first American artist to work exclusively as a landscapist and was successful both for his skill and the fact that Americans were turning their interest to landscape.',
    exhibitions: ['National Academy of Design', 'Pennsylvania Academy of the Fine Arts', 'Boston Athenaeum'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Thomas_Doughty_In_the_Catskills.jpg/500px-Thomas_Doughty_In_the_Catskills.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Thomas_Doughty'
  },
  {
    id: 'champney',
    name: 'Benjamin Champney',
    lifespan: '1817–1907',
    bio: 'An American painter whose name is synonymous with White Mountain art of the 19th century. He was the founder of the "White Mountain School" of painters.',
    exhibitions: ['National Academy of Design', 'Boston Athenaeum'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Benjamin_Champney_%28JJH-BC%29.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Benjamin_Champney'
  },
  {
    id: 'shattuck',
    name: 'Aaron Draper Shattuck',
    lifespan: '1832–1928',
    bio: 'An American painter of the White Mountain School. He was a second-generation artist of the Hudson River School.',
    exhibitions: ['National Academy of Design', 'Century Association'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/-Aaron_Draper_Shattuck-_MET_DP-386-299.jpg/500px--Aaron_Draper_Shattuck-_MET_DP-386-299.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Aaron_Draper_Shattuck'
  },
  {
    id: 'richards',
    name: 'William Trost Richards',
    lifespan: '1833–1905',
    bio: 'An American landscape artist associated with both the Hudson River School and the American Pre-Raphaelite movement.',
    exhibitions: ['National Academy of Design', 'Pennsylvania Academy of the Fine Arts'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/William_Trost_Richards_cropped.png/500px-William_Trost_Richards_cropped.png',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_William_Trost_Richards'
  },
  {
    id: 'lane',
    name: 'Fitz Henry Lane',
    lifespan: '1804–1865',
    bio: 'An American painter and printmaker of a style that would later be called Luminism, for its use of pervasive light.',
    exhibitions: ['Boston Athenaeum', 'American Art-Union'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/1835_FitzHughLane_byRobertCooke_drawing_AmericanAntiquarianSociety.png/500px-1835_FitzHughLane_byRobertCooke_drawing_AmericanAntiquarianSociety.png',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Fitz_Henry_Lane'
  },
  {
    id: 'hill',
    name: 'Thomas Hill',
    lifespan: '1829–1908',
    bio: 'An American artist of the 19th century. He produced many fine paintings of the California landscape, in particular of the Yosemite Valley, as well as the White Mountains of New Hampshire.',
    exhibitions: ['National Academy of Design', 'Boston Athenaeum'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Thomas_Hill_%28artist%29.jpg/500px-Thomas_Hill_%28artist%29.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Thomas_Hill'
  },
  {
    id: 'keith',
    name: 'William Keith',
    lifespan: '1838–1911',
    bio: 'A Scottish-American painter famous for his California landscapes. He is associated with Tonalism and the American West, and was a close friend of John Muir.',
    exhibitions: ['National Academy of Design'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/William_Ketih_Artist.jpg/500px-William_Ketih_Artist.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_William_Keith'
  },
  {
    id: 'weir',
    name: 'Robert Walter Weir',
    lifespan: '1803–1889',
    bio: 'An American artist and educator. He was an instructor of drawing at the United States Military Academy at West Point, where he taught many future artists.',
    exhibitions: ['National Academy of Design', 'Century Association'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Robert_Walter_Weir%2C_circa_1864.jpg/500px-Robert_Walter_Weir%2C_circa_1864.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Robert_Walter_Weir'
  },
  {
    id: 'eastman',
    name: 'Seth Eastman',
    lifespan: '1808–1875',
    bio: 'An American artist and West Point graduate (taught by Robert Walter Weir) who was known for his paintings of Native Americans and the American frontier.',
    exhibitions: ['National Academy of Design', 'American Art-Union'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/SethEastman1860b.jpg/500px-SethEastman1860b.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Seth_Eastman'
  },
  {
    id: 'fisher',
    name: 'Alvan Fisher',
    lifespan: '1792–1863',
    bio: 'One of the United States\'s pioneers in landscape painting and genre works. He was a precursor to the Hudson River School and painted in the White Mountains.',
    exhibitions: ['National Academy of Design', 'Boston Athenaeum'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Alvan_Fisher_photo.jpg/500px-Alvan_Fisher_photo.jpg',
    wikimediaUrl: 'https://commons.wikimedia.org/wiki/Category:Paintings_by_Alvan_Fisher'
  }
];

export const connections: Connection[] = [
  { source: 'cole', target: 'church', label: 'Teacher' },
  { source: 'cole', target: 'durand', label: 'Influence' },
  { source: 'cole', target: 'gifford', label: 'Influence' },
  { source: 'cole', target: 'cropsey', label: 'Influence' },
  { source: 'cole', target: 'inness', label: 'Early Influence' },
  { source: 'durand', target: 'kensett', label: 'Influence' },
  { source: 'durand', target: 'whart', label: 'Influence' },
  { source: 'durand', target: 'casilear', label: 'Teacher' },
  { source: 'durand', target: 'colman', label: 'Teacher' },
  { source: 'church', target: 'bierstadt', label: 'Influence' },
  { source: 'church', target: 'heade', label: 'Friend/Influence' },
  { source: 'church', target: 'mcentee', label: 'Teacher' },
  { source: 'kensett', target: 'martin', label: 'Influence' },
  { source: 'whart', target: 'jhart', label: 'Teacher' },
  { source: 'whart', target: 'jbeers', label: 'Teacher' },
  { source: 'jhart', target: 'jbeers', label: 'Teacher' },
  { source: 'cole', target: 'duncanson', label: 'Influence' },
  { source: 'bierstadt', target: 'moran', label: 'Peer/Influence' },
  { source: 'gifford', target: 'whittredge', label: 'Peer/Friend' },
  { source: 'cropsey', target: 'djohnson', label: 'Teacher' },
  { source: 'doughty', target: 'cole', label: 'Precursor/Influence' },
  { source: 'fisher', target: 'doughty', label: 'Peer/Precursor' },
  { source: 'champney', target: 'kensett', label: 'White Mountain Peer' },
  { source: 'champney', target: 'shattuck', label: 'White Mountain Peer' },
  { source: 'kensett', target: 'shattuck', label: 'Influence' },
  { source: 'weir', target: 'eastman', label: 'Teacher' },
  { source: 'weir', target: 'durand', label: 'Peer' },
  { source: 'lane', target: 'heade', label: 'Luminist Peer' },
  { source: 'bierstadt', target: 'hill', label: 'Western Peer' },
  { source: 'inness', target: 'keith', label: 'Friend/Influence' },
  { source: 'richards', target: 'kensett', label: 'Influence' }
];
