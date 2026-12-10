// All massage & spa services.
// `menu: true`  -> appears in the header "Services" dropdown & footer and has its own page.
// `featured: true` -> appears in "Our Premium Spa Services" cards on Home / Services.
// Put real photos in /public/images/services/<slug>.jpg and set `image`.

const common = {
  whoBenefits: [
    'Working professionals with long desk hours',
    'People dealing with everyday stress and anxiety',
    'Anyone with stiff neck, shoulders or lower back',
    'Frequent travellers and flyers recovering from jet lag',
    'Fitness enthusiasts and runners',
    'People who find it hard to sleep well',
    'Couples looking for a relaxing day out',
    'Anyone who simply wants an hour of “me time”',
  ],
};

const services = [
  {
    slug: 'swedish-massage', name: 'Swedish Massage', menu: true,
    price: 1500, duration: '60 min', icon: 'leaf',
    short: 'Long, flowing strokes that melt away stress and improve circulation.',
    intro: 'Our Swedish Massage is the perfect introduction to professional bodywork. Using long gliding strokes, gentle kneading and rhythmic tapping with warm oil, our therapists ease tension from head to toe and leave you feeling light, calm and refreshed.',
    what: 'Swedish massage is a classic, full body relaxation technique built on five basic strokes – effleurage (gliding), petrissage (kneading), friction, tapotement (tapping) and vibration. Pressure is light to medium and can be adjusted to your comfort.',
    benefits: ['Deep relaxation and stress relief', 'Improved blood circulation', 'Relief from mild muscle stiffness', 'Better flexibility and range of motion', 'Improved sleep quality', 'Lower anxiety and a calmer mood', 'Softer, nourished skin from warm oils'],
  },
  {
    slug: 'deep-tissue-massage', name: 'Deep Tissue Massage', menu: true,
    price: 2500, duration: '60 min', icon: 'hand',
    short: 'Firm, focused pressure that targets knots and chronic muscle tension.',
    intro: 'Deep Tissue Massage is designed for people who carry stubborn tension. Our trained therapists use slow, firm strokes and focused pressure to reach the deeper layers of muscle and connective tissue, releasing knots and restoring movement.',
    what: 'Deep tissue massage works on the deeper layers of muscle and fascia. It uses slower strokes and stronger pressure than a relaxation massage and is ideal for chronic pain, postural strain and sports recovery.',
    benefits: ['Releases chronic muscle knots', 'Relieves back, neck and shoulder pain', 'Helps post-workout recovery', 'Breaks down tightness from poor posture', 'Improves mobility', 'Reduces inflammation-related stiffness', 'Supports faster healing of strained muscles'],
  },
  {
    slug: 'thai-massage', name: 'Thai Massage', menu: true,
    price: 2000, duration: '60 min', icon: 'lotus',
    short: 'Assisted stretching and acupressure for energy and flexibility.',
    intro: 'Thai Massage combines rhythmic acupressure with yoga-like assisted stretches. It is energising rather than sleepy, and leaves your whole body feeling open, flexible and balanced.',
    what: 'Traditional Thai massage is performed on a comfortable mat, usually without oil. The therapist uses hands, thumbs, elbows and knees to apply pressure along energy lines and gently guides your body through a series of stretches.',
    benefits: ['Greater flexibility', 'Boosts energy levels', 'Eases joint stiffness', 'Improves posture', 'Relieves headaches and tension', 'Improves circulation', 'Balances body and mind'],
  },
  {
    slug: 'hot-stone-massage', name: 'Hot Stone Massage', menu: true,
    price: 2500, duration: '75 min', icon: 'stone',
    short: 'Smooth heated stones melt tension deep into the muscles.',
    intro: 'Our Hot Stone Massage uses smooth, heated basalt stones to carry warmth deep into tired muscles. The heat allows the therapist to work more effectively with gentler pressure – pure comfort.',
    what: 'Heated stones are placed on key points of the body and also used as an extension of the therapist’s hands during the massage. The warmth relaxes muscles quickly and improves blood flow.',
    benefits: ['Deep muscle relaxation', 'Soothes stress and anxiety', 'Improves blood flow', 'Eases chronic pain', 'Promotes restful sleep', 'Warms and comforts the body', 'Leaves skin soft and glowing'],
  },
  {
    slug: 'head-massage', name: 'Head Massage', menu: true,
    price: 1200, duration: '30 min', icon: 'head',
    short: 'Soothing scalp, neck and shoulder massage to clear the mind.',
    intro: 'A short but powerful treatment, our Head Massage focuses on the scalp, temples, neck and shoulders – the places where daily stress settles first. Perfect for a quick reset between meetings.',
    what: 'Using warm nourishing oil and gentle pressure, the therapist massages the scalp, face, neck and upper shoulders to release tension and calm the nervous system.',
    benefits: ['Relieves headaches', 'Reduces mental fatigue', 'Nourishes scalp and hair', 'Releases neck and shoulder tension', 'Improves concentration', 'Promotes better sleep', 'Quick stress relief'],
  },
  {
    slug: 'foot-massage', name: 'Foot Massage', menu: true,
    price: 1200, duration: '45 min', icon: 'foot',
    short: 'Reflexology-based foot therapy for tired feet and total calm.',
    intro: 'Our Foot Massage blends classic foot care with reflexology points that connect to the whole body. Ideal after a long day on your feet, a long flight or a workout.',
    what: 'After a warm foot soak, the therapist works on the feet and lower legs, applying pressure to reflex points and massaging with soothing cream or oil.',
    benefits: ['Relieves tired, aching feet', 'Reduces swelling', 'Improves circulation', 'Deeply relaxing', 'Helps with better sleep', 'Eases lower-leg tension', 'Rejuvenates the whole body'],
  },
  {
    slug: 'couple-massage-in-mumbai', name: 'Couple Massage', menu: true,
    price: 4000, duration: '60 min', icon: 'heart',
    short: 'Relax side by side with your partner in a private couple room.',
    intro: 'Share an hour of calm with someone special. Our Couple Massage takes place in a private room where two therapists treat you side by side – perfect for anniversaries, birthdays or simply time together.',
    what: 'Two therapists perform a massage of your choice (Swedish, aroma or deep tissue) on each partner at the same time, in the same private room.',
    benefits: ['Quality time together', 'Shared relaxation', 'Private, romantic setting', 'Choice of massage style for each person', 'Great gift for special occasions', 'Stress relief for both partners', 'Creates a lasting memory'],
  },

  // ---- other services (cards only, also get a detail page) ----
  { slug: 'full-body-massage', name: 'Full Body Massage', featured: true, price: 1500, duration: '45 min', icon: 'leaf', short: 'Complete head-to-toe relaxation with warm aromatic oil.' },
  { slug: 'aroma-oil-massage', name: 'Aroma Oil Massage', featured: true, price: 2500, duration: '60 min', icon: 'drop', short: 'Essential-oil massage that calms the senses and the body.' },
  { slug: 'foot-reflexology', name: 'Foot Reflexology', featured: true, price: 1200, duration: '45 min', icon: 'foot', short: 'Pressure-point therapy on the feet for whole body balance.' },
  { slug: 'shiatsu-massage', name: 'Shiatsu Massage', price: 2500, duration: '60 min', icon: 'hand', short: 'Japanese finger-pressure therapy to restore energy flow.' },
  { slug: 'trigger-point-massage', name: 'Trigger Point Massage', price: 2500, duration: '60 min', icon: 'hand', short: 'Targets painful knots that refer pain to other areas.' },
  { slug: 'oil-massage', name: 'Oil Massage', price: 2000, duration: '60 min', icon: 'drop', short: 'Warm oil massage that nourishes skin and relaxes muscles.' },
  { slug: 'balinese-massage', name: 'Balinese Massage', price: 2000, duration: '60 min', icon: 'lotus', short: 'Island-inspired blend of stretches, acupressure and oil.' },
  { slug: 'four-hand-massage', name: 'Four Hand Massage', price: 4000, duration: '60 min', icon: 'hand', short: 'Two therapists, perfectly synchronised – double the bliss.' },
];

// Mark the 7 menu services + Thai & Couple as featured too
['thai-massage', 'couple-massage-in-mumbai'].forEach((s) => {
  services.find((x) => x.slug === s).featured = true;
});

// Fill sensible defaults for services without full copy
services.forEach((s) => {
  s.intro = s.intro || `${s.name} at ${'Pinkbra SPA'} is delivered by trained, certified therapists in a clean, calm and private setting. ${s.short}`;
  s.what = s.what || `${s.name} is one of our most loved treatments. Pressure and pace are always adjusted to your comfort, and you can tell your therapist at any time if you want it lighter or firmer.`;
  s.benefits = s.benefits || ['Relieves stress and fatigue', 'Relaxes tight muscles', 'Improves circulation', 'Promotes better sleep', 'Lifts mood and energy', 'Leaves you refreshed'];
  s.whoBenefits = s.whoBenefits || common.whoBenefits;
  s.image = s.image || null;
});

// Order for the home "Our Massage & Spa Services" grid (12 cards)
const gridOrder = [
  'head-massage', 'swedish-massage', 'full-body-massage', 'thai-massage',
  'shiatsu-massage', 'trigger-point-massage', 'foot-massage', 'oil-massage',
  'balinese-massage', 'deep-tissue-massage', 'couple-massage-in-mumbai', 'four-hand-massage',
];
const featuredOrder = ['full-body-massage', 'thai-massage', 'aroma-oil-massage', 'couple-massage-in-mumbai', 'foot-reflexology'];

const bySlug = (slug) => services.find((s) => s.slug === slug);

module.exports = {
  all: services,
  menu: services.filter((s) => s.menu),
  grid: gridOrder.map(bySlug),
  featured: featuredOrder.map(bySlug),
  bySlug,
};
