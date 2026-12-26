// Builds the static secondary pages and vehicle details from the catalog.
// No package manager or dependency installation required.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
const root = new URL('../', import.meta.url).pathname;
const catalog = JSON.parse(await readFile(join(root,'inventory.json'),'utf8'));
const original = await readFile(join(root,'index.html'),'utf8');
const dialog = original.slice(original.indexOf('  <dialog'), original.indexOf('</body>'));
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nav = (active='') => `
  <header class="header">
    <a class="brand" href="/" aria-label="Ridgewell Motor Co. home">
      <span class="monogram" aria-hidden="true">R</span><span class="wordmark"><span>RIDGEWELL</span><small>MOTOR CO.</small></span>
    </a>
    <nav aria-label="Main navigation">
      <a href="/collection/" ${active==='collection'?'aria-current="page"':''}>Collection</a><a href="/#workshop">Workshop</a><a href="/#sell">Sell &amp; consign</a><a href="/about/" ${active==='about'?'aria-current="page"':''}>About</a>
    </nav>
    <div class="header-actions">
      <details class="mobile-menu"><summary aria-label="Open navigation">Menu <span aria-hidden="true">+</span></summary><nav aria-label="Mobile navigation"><a href="/collection/">Collection</a><a href="/#workshop">Workshop</a><a href="/#sell">Sell &amp; consign</a><a href="/about/">About</a><a href="/philosophy/">Design philosophy</a></nav></details>
      <button type="button" class="button button-outline" data-inquire>Inquire</button>
    </div>
  </header>`;
const footer = `<footer class="wrap footer"><span>© 2026 Ridgewell Motor Co.</span><nav aria-label="Company"><a href="/about/">About</a><a href="/philosophy/">Design philosophy</a></nav><span>Pre-launch concept. Imagery is illustrative.</span></footer>`;
const document = ({title,description,active,body}) => `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#101916"><meta name="robots" content="noindex, nofollow">
  <meta name="description" content="${escape(description)}"><title>${escape(title)} | Ridgewell Motor Co.</title>
  <link rel="icon" type="image/svg+xml" href="/assets/mark.svg"><link rel="stylesheet" href="/style.css"><script defer src="/site.js"></script>
</head><body><a href="#main" class="skip">Skip to content</a>${nav(active)}<main id="main" class="subpage">${body}</main>${footer}${dialog}</body></html>`;
const write = async (path,options) => {
  const dest=join(root,path);await mkdir(dirname(dest),{recursive:true});await writeFile(dest,document(options),'utf8');
};
const cta = (title,copy,action='Make an inquiry',topic='General inquiry') => `<section class="launch"><div class="wrap launch-inner"><div><h2>${escape(title)}</h2><p>${escape(copy)}</p></div><button class="button button-gold" type="button" data-inquire="${escape(topic)}">${escape(action)}</button></div></section>`;
await write('about/index.html',{
  title:'About',description:'An independent automotive house taking shape in Greenville, South Carolina.',active:'about',body:`
  <section class="wrap page-intro about-intro">
    <div><p class="eyebrow">About Ridgewell</p><h1>Built for people<br>who love <em>cars.</em></h1><p class="page-lede">Ridgewell is an independent automotive business in development in Greenville, South Carolina. We're creating a place to buy, sell and care for exceptional enthusiast cars.</p></div>
    <figure class="page-image"><img src="/assets/hero.webp" alt="Ridgewell showroom concept with warm wood, greenery and a dark sports car"><figcaption>Showroom concept</figcaption></figure>
  </section>
  <section class="wrap about-team">
    <div class="section-copy"><h2>Our team</h2><p>Two founding partners and an experienced Porsche technician bring complementary business and mechanical expertise to Ridgewell.</p></div>
    <div class="team-grid">
      <article><h3>Founding partners</h3><p>Oversee business strategy, vehicle acquisition, sales and the customer experience.</p></article>
      <article><h3>Technical partner</h3><p>Brings professional Porsche technician experience to in-house vehicle preparation, diagnostics, maintenance and selective upgrades.</p></article>
    </div>
  </section>
  <section class="wrap about-location">
    <div><h2>Rooted in the Upstate.</h2><p>Greenville, South Carolina will be Ridgewell's home. Our facility is still in development, and we'll share an address and viewing arrangements closer to opening.</p></div>
    <a href="/philosophy/" class="button button-outline">Our design philosophy</a>
  </section>
  ${cta('Get to know Ridgewell.','Tell us what you drive, what you’re looking for, or what you’re working on.','Make an inquiry')}
  `
});
await write('philosophy/index.html',{
  title:'Design philosophy',description:'The thinking behind Ridgewell’s collection, workshop and future space.',active:'about',body:`
  <section class="wrap page-intro philosophy-intro">
    <div><p class="eyebrow">Design philosophy</p><h1>Thoughtfully<br><em>considered.</em></h1><p class="page-lede">Everything at Ridgewell begins with the experience of owning and driving a great car.</p></div>
    <figure class="page-image"><img src="/assets/interior.webp" alt="Tobacco leather, walnut and warm sunlight in an illustrative automotive showroom"><figcaption>Material and atmosphere concept</figcaption></figure>
  </section>
  <section class="wrap philosophy-grid">
    <article><h2>The cars</h2><p>We value condition, character, history and driving enjoyment. We intend to focus on distinctive, well-chosen cars rather than sheer volume.</p></article>
    <article><h2>The craft</h2><p>Mechanical integrity comes first. Our workshop will support our own inventory and a selective mix of maintenance, repairs and thoughtful upgrades.</p></article>
    <article><h2>The space</h2><p>Deep green, warm timber, brass accents and living trees. An inviting showroom and purposeful workshop, with room to appreciate the details.</p></article>
  </section>
  <figure class="wrap philosophy-photo"><img src="/assets/workshop.webp" alt="Conceptual Ridgewell specialist workshop with walnut and green finishes"><figcaption>Workshop concept</figcaption></figure>
  ${cta('See our collection.','Discover the kinds of cars we intend to source.','Explore collection','Vehicle sales or sourcing').replace('<button class="button button-gold" type="button" data-inquire="Vehicle sales or sourcing">Explore collection</button>','<a class="button button-gold" href="/collection/">Explore collection</a>')}
  `
});
const previews = catalog.vehicles.filter(v=>v.status==='preview');
const stock = catalog.vehicles.filter(v=>v.status==='available');
const card = v => `<article class="vehicle-card"><a href="/vehicles/${escape(v.slug)}/" class="vehicle-photo"><img src="${escape(v.image)}" alt="${escape(v.alt)}" loading="lazy"></a><div class="vehicle-text"><p class="vehicle-status">${v.status==='preview'?'Collection preview · Not for sale':'Available'}</p><h2><a href="/vehicles/${escape(v.slug)}/">${escape(v.title)}</a></h2><p>${escape(v.shortDescription)}</p>${v.status==='available'&&v.price?`<p class="vehicle-price">${escape(v.price)}</p>`:''}<a class="text-link" href="/vehicles/${escape(v.slug)}/">View details <span aria-hidden="true">↗</span></a></div></article>`;
await write('collection/index.html',{
  title:'Collection',description:'Explore Ridgewell’s vehicle collection and sourcing focus.',active:'collection',body:`
  <section class="wrap collection-intro"><p class="eyebrow">Ridgewell Motor Co.</p><h1>The <em>collection.</em></h1><p class="page-lede">${stock.length?'Selected enthusiast and collectible vehicles.':'Our first collection is taking shape. These are examples of the kinds of cars we plan to source.'}</p></section>
  ${stock.length?`<section class="wrap inventory-section"><h2>Available vehicles</h2><div class="vehicle-grid">${stock.map(card).join('')}</div></section>`:''}
  ${previews.length?`<section class="wrap inventory-section" aria-labelledby="preview-heading"><div class="inventory-heading"><h2 id="preview-heading">${stock.length?'Sourcing inspiration':'Collection preview'}</h2><p>Representative models, not current inventory.</p></div><div class="vehicle-grid">${previews.map(card).join('')}</div></section>`:''}
  ${cta('Looking for something specific?','Tell us the model and specification you have in mind.','Discuss sourcing','Vehicle sales or sourcing')}
  `
});
for(const v of catalog.vehicles){
  const preview = v.status==='preview';
  const specs = [['Year',v.year],['Mileage',v.mileage],['Transmission',v.transmission],['Exterior',v.exterior],['Interior',v.interior],['VIN',v.vin]].filter(([,value])=>value);
  await write(`vehicles/${v.slug}/index.html`,{
    title:v.title,description:v.description,active:'collection',body:`
    <section class="wrap vehicle-detail">
      <a class="back-link" href="/collection/">← Collection</a>
      <div class="detail-header"><div><p class="eyebrow">${preview?'Collection preview':'Available vehicle'}</p><h1>${escape(v.title)}</h1><p class="detail-variant">${escape(v.variant)}</p></div>${preview?'<span class="detail-status">Illustrative model · Not for sale</span>':v.price?`<span class="detail-price">${escape(v.price)}</span>`:''}</div>
      <figure class="detail-photo"><img src="${escape(v.image)}" alt="${escape(v.alt)}" fetchpriority="high">${preview?'<figcaption>Concept imagery. This is not a Ridgewell inventory vehicle.</figcaption>':''}</figure>
      <div class="detail-content">
        <div><h2>${preview?'Why it interests us':'About this vehicle'}</h2><p>${escape(v.description)}</p>
        ${specs.length?`<dl class="details-grid">${specs.map(([label,value])=>`<div><dt>${label}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`:''}
        ${v.focus?.length?`<h3>${preview?'What we look for':'Vehicle highlights'}</h3><ul class="focus-list">${v.focus.map(item=>`<li>${escape(item)}</li>`).join('')}</ul>`:''}</div>
        <aside class="detail-aside"><h2>${preview?'Find one like this.':'Interested?'}</h2><p>${preview?'Share your desired specification and what matters to you.':'Ask about this vehicle, its history or arranging a viewing.'}</p><button class="button button-gold" type="button" data-inquire="Vehicle sales or sourcing" data-vehicle="${escape(v.title)}">${preview?'Discuss sourcing':'Inquire about this car'}</button></aside>
      </div>
    </section>
    `
  });
}
