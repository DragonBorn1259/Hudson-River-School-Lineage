const artists = [
  { id: 'cole', name: 'Thomas Cole', wiki: 'Thomas Cole' },
  { id: 'durand', name: 'Asher B. Durand', wiki: 'Asher Brown Durand' },
  { id: 'church', name: 'Frederic Edwin Church', wiki: 'Frederic Edwin Church' },
  { id: 'kensett', name: 'John Frederick Kensett', wiki: 'John Frederick Kensett' },
  { id: 'gifford', name: 'Sanford Robinson Gifford', wiki: 'Sanford Robinson Gifford' },
  { id: 'bierstadt', name: 'Albert Bierstadt', wiki: 'Albert Bierstadt' },
  { id: 'moran', name: 'Thomas Moran', wiki: 'Thomas Moran' },
  { id: 'whart', name: 'William Hart', wiki: 'William Hart (painter)' },
  { id: 'jhart', name: 'James McDougal Hart', wiki: 'James McDougal Hart' },
  { id: 'jbeers', name: 'Julie Hart Beers', wiki: 'Julie Hart Beers' },
  { id: 'heade', name: 'Martin Johnson Heade', wiki: 'Martin Johnson Heade' },
  { id: 'duncanson', name: 'Robert S. Duncanson', wiki: 'Robert S. Duncanson' },
  { id: 'cropsey', name: 'Jasper Francis Cropsey', wiki: 'Jasper Francis Cropsey' },
  { id: 'inness', name: 'George Inness', wiki: 'George Inness' },
  { id: 'whittredge', name: 'Worthington Whittredge', wiki: 'Worthington Whittredge' },
  { id: 'mcentee', name: 'Jervis McEntee', wiki: 'Jervis McEntee' },
  { id: 'colman', name: 'Samuel Colman', wiki: 'Samuel Colman' },
  { id: 'martin', name: 'Homer Dodge Martin', wiki: 'Homer Dodge Martin' },
  { id: 'casilear', name: 'John William Casilear', wiki: 'John William Casilear' },
  { id: 'djohnson', name: 'David Johnson', wiki: 'David Johnson (artist)' }
];

async function run() {
  for (const a of artists) {
    try {
      const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(a.wiki)}&prop=pageimages&format=json&pithumbsize=400`;
      const res = await fetch(url, { headers: { 'User-Agent': 'HudsonRiverSchoolApp/1.0' } });
      const data = await res.json();
      const pages = data.query.pages;
      const pageId = Object.keys(pages)[0];
      if (pages[pageId].thumbnail) {
        console.log(`${a.id}: '${pages[pageId].thumbnail.source}'`);
      } else {
        console.log(`${a.id}: 'https://picsum.photos/seed/${a.id}/200/200'`);
      }
    } catch (e) {
      console.log(`${a.id}: ERROR ${e.message}`);
    }
  }
}

run();
