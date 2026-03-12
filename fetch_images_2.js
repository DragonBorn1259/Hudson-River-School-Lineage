const newArtists = [
  { id: 'doughty', name: 'Thomas Doughty', wiki: 'Thomas Doughty (painter)' },
  { id: 'champney', name: 'Benjamin Champney', wiki: 'Benjamin Champney' },
  { id: 'shattuck', name: 'Aaron Draper Shattuck', wiki: 'Aaron Draper Shattuck' },
  { id: 'richards', name: 'William Trost Richards', wiki: 'William Trost Richards' },
  { id: 'lane', name: 'Fitz Henry Lane', wiki: 'Fitz Henry Lane' },
  { id: 'hill', name: 'Thomas Hill', wiki: 'Thomas Hill (painter)' },
  { id: 'keith', name: 'William Keith', wiki: 'William Keith' },
  { id: 'weir', name: 'Robert Walter Weir', wiki: 'Robert Walter Weir' },
  { id: 'eastman', name: 'Seth Eastman', wiki: 'Seth Eastman' },
  { id: 'fisher', name: 'Alvan Fisher', wiki: 'Alvan Fisher' }
];

async function run() {
  for (const a of newArtists) {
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
