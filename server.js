const path = require('path');
const fs = require('fs');
const express = require('express');

const site = require('./config/site');
const services = require('./data/services');
const locations = require('./data/locations');
const { faqs, testimonials, offers, steps, posts } = require('./data/content');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '7d' }));
app.use(express.urlencoded({ extended: false }));

// Data available in every template
app.locals.site = site;
app.locals.menuServices = services.menu;
app.locals.recentPosts = posts.slice(0, 5);
app.locals.waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text || site.whatsappText)}`;
app.locals.inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

app.use((req, res, next) => {
  res.locals.path = req.path;
  res.locals.canonical = site.domain + req.path;
  next();
});

const page = (view, data = {}) => (req, res) => res.render(view, data);

// ---------- Pages ----------
app.get('/', page('home', {
  title: `Best Full Body Spa in Andheri East, Mumbai | ${site.name}`,
  description: `${site.name} – full body massage & spa in Andheri East near Marol Metro. Swedish, Thai, deep tissue, hot stone & couple massage from ₹${site.startingPrice}.`,
  featured: services.featured, grid: services.grid, faqs, offers, steps, testimonials,
}));

app.get('/services/', page('services', {
  title: `Services - ${site.name}`,
  description: `Explore all massage & spa services at ${site.name}, Andheri East.`,
  featured: services.featured, all: services.all, testimonials,
}));

app.get('/services/:slug/', (req, res, next) => {
  const service = services.bySlug(req.params.slug);
  if (!service) return next();
  const serviceFaqs = [
    { q: `How long is a ${service.name} session?`, a: `A standard ${service.name} session is ${service.duration}. Longer sessions are available on request.` },
    { q: `What is the price of ${service.name}?`, a: `${service.name} starts at ₹${service.price}. See our Pricing page for packages.` },
    ...faqs.filter((f) => /prepare|wear|timings|appointment|trained/i.test(f.q)),
    { q: 'Is parking available?', a: 'Yes, parking is available near the spa.' },
  ];
  res.render('service', {
    title: `Best ${service.name} in Andheri East | ${site.name}`,
    description: `${service.name} in Andheri East, Mumbai at ${site.name}. ${service.short} Call ${site.phone}.`,
    service, others: services.all.filter((s) => s.slug !== service.slug), serviceFaqs,
  });
});

app.get('/pricing/', page('pricing', {
  title: `Pricing - ${site.name}`, description: `Massage & spa price list at ${site.name}, Andheri East.`,
  all: services.all,
}));

app.get('/location/', page('location', {
  title: `Body Spa in Mumbai Near Andheri - ${site.name}`,
  description: `${site.name} locations near Andheri, Marol, Chakala, Sakinaka, Ghatkopar and Powai.`,
  locations, featured: services.menu.slice(0, 6), faqs,
}));

app.get('/location/:slug/', (req, res, next) => {
  const loc = locations.find((l) => l.slug === req.params.slug);
  if (!loc) return next();
  res.render('location-detail', {
    title: `Spa ${loc.name.replace(' Spa', '')} | Full Body Massage | ${site.name}`,
    description: `Looking for a spa near ${loc.area}? ${site.name} offers full body massage near ${loc.area}, Mumbai. Call ${site.phone}.`,
    loc, locations, grid: services.grid, faqs,
  });
});

app.get('/spa-offers/', page('offers', {
  title: `Spa Offers - ${site.name}`, description: `Latest spa & massage offers at ${site.name}.`, offers,
}));

app.get('/about-us/', page('about', {
  title: `About Us - ${site.name}`, description: `About ${site.name}, Andheri East.`, testimonials,
}));

app.get('/gallery/', page('gallery', { title: `Gallery - ${site.name}`, description: `Photos of ${site.name}.` }));

app.get('/contact-us/', page('contact', { title: `Contact Us - ${site.name}`, description: `Contact ${site.name}, Andheri East.` }));

app.get('/booking/', (req, res) => res.render('booking', {
  title: `Book Appointment - ${site.name}`, description: `Book your massage at ${site.name}.`,
  all: services.all, selected: req.query.service || '', steps,
}));

app.get('/blog/', page('blog', { title: `Blog - ${site.name}`, description: `Spa & wellness tips from ${site.name}.`, posts }));

// ---------- Form handling ----------
const saveSubmission = (type, body) => {
  const file = path.join(__dirname, 'data', 'submissions.json');
  let list = [];
  try { list = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* first entry */ }
  const clean = {};
  for (const [k, v] of Object.entries(body)) clean[k] = String(v).slice(0, 1000);
  list.push({ type, at: new Date().toISOString(), ...clean });
  fs.writeFileSync(file, JSON.stringify(list, null, 2));
};

const handleForm = (type) => (req, res) => {
  const { name, phone } = req.body;
  if (!name || !phone) return res.status(400).render('thanks', { title: 'Missing details', description: '', ok: false, data: req.body, type });
  saveSubmission(type, req.body);
  res.render('thanks', { title: `Thank You - ${site.name}`, description: '', ok: true, data: req.body, type });
};
app.post('/booking/', handleForm('booking'));
app.post('/contact-us/', handleForm('contact'));

// ---------- SEO ----------
app.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) => {
  const urls = ['/', '/services/', '/pricing/', '/location/', '/spa-offers/', '/about-us/', '/gallery/', '/contact-us/', '/booking/', '/blog/',
    ...services.all.map((s) => `/services/${s.slug}/`),
    ...locations.map((l) => `/location/${l.slug}/`),
    ...posts.map((p) => `/${p.slug}/`)];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.domain}${u}</loc></url>`).join('\n')}\n</urlset>`);
});

// ---------- Blog posts live at root (/post-slug/) ----------
app.get('/:slug/', (req, res, next) => {
  const post = posts.find((p) => p.slug === req.params.slug);
  if (!post) return next();
  res.render('post', { title: `${post.title} | ${site.name}`, description: post.excerpt, post, posts });
});

app.use((req, res) => res.status(404).render('404', { title: `Page Not Found - ${site.name}`, description: '' }));

app.listen(PORT, () => console.log(`${site.name} running at http://localhost:${PORT}`));
