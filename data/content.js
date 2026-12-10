// FAQs, testimonials, offers, booking steps and blog posts.

const faqs = [
  { q: 'What is a full body spa?', a: 'A full body spa is a complete relaxation treatment that usually includes a head-to-toe massage with warm oil, and can be combined with scrubs, steam or specialised therapies like Thai or deep tissue massage.' },
  { q: 'What are the benefits of a full body massage?', a: 'Regular massage relieves stress, eases muscle pain, improves circulation and sleep, boosts mood and helps your body recover from long work hours or workouts.' },
  { q: 'How much does a full body spa cost at Riya VIP SPA?', a: 'Our full body massage starts from ₹1500. Prices vary by therapy and duration – see our Pricing page for the full list.' },
  { q: 'How long does a session last?', a: 'Most sessions are 45 to 90 minutes. Head and foot treatments can be as short as 30 minutes.' },
  { q: 'Do I need to prepare anything before my massage?', a: 'Arrive 10 minutes early, avoid a heavy meal just before your session and let your therapist know about any injuries, allergies or health conditions.' },
  { q: 'What should I wear?', a: 'We provide disposable undergarments, towels and a robe. Your therapist will always keep you properly draped for privacy and comfort.' },
  { q: 'Are your therapists trained?', a: 'Yes. All our therapists are professionally trained and experienced in a wide range of massage techniques.' },
  { q: 'Do I need an appointment?', a: 'Walk-ins are welcome, but we recommend calling or messaging on WhatsApp to reserve your preferred time slot.' },
  { q: 'Where are you located and which areas do you serve?', a: 'We are near Marol Metro Station, Andheri East, Mumbai, and welcome guests from Andheri, Marol, Chakala, J.B. Nagar, Sakinaka, MIDC, SEEPZ, Sahar, Mumbai Airport, Powai, Ghatkopar and nearby areas.' },
  { q: 'What are your timings?', a: 'We are open all 7 days, from 10:00 AM to 10:00 PM.' },
];

const testimonials = [
  { name: 'Priya S.', text: 'Clean rooms, a very polite team and an amazing Swedish massage. My back felt so much better – I will definitely come back.', rating: 5 },
  { name: 'Rahul M.', text: 'Booked a couple massage for our anniversary. The private room and the therapists were wonderful. Great value for money.', rating: 5 },
  { name: 'Ankita D.', text: 'The deep tissue massage released knots I had for months. Easy to reach from Marol metro too!', rating: 5 },
];

const offers = [
  { title: '20% Off Couple Massage', text: 'Treat yourself and your partner on weekdays.' },
  { title: 'Best Price Guaranteed', text: 'Premium therapy at honest, affordable prices.' },
  { title: 'No Hidden Charges', text: 'The price you see is the price you pay.' },
  { title: 'Easy Rescheduling', text: 'Plans changed? Just call or message us.' },
];

const steps = [
  { title: 'Contact Us', text: 'Call or WhatsApp us, or fill in the booking form.' },
  { title: 'Share Your Details', text: 'Tell us the therapy, date and time you prefer.' },
  { title: 'Confirm Your Booking', text: 'We confirm your slot instantly on call or WhatsApp.' },
  { title: 'Visit & Relax', text: 'Walk in, unwind and let our therapists do the rest.' },
];

const posts = [
  {
    slug: 'massage-spa-close-to-me-how-riya-vip-spa-becomes-your-go-to-spot',
    title: 'Massage Spa Close to Me: Why Riya VIP SPA Becomes Your Go-To Spot',
    date: '2026-11-20',
    excerpt: 'Looking for a reliable massage spa close to you in Andheri East? Here is what makes a spa worth coming back to.',
    body: [
      'Finding a spa near you is easy – finding one you trust is not. Cleanliness, trained therapists, transparent pricing and a calm atmosphere are what turn a one-time visit into a habit.',
      'At Riya VIP SPA we focus on exactly these things. Every room is sanitised between guests, linen is fresh for every session and our therapists are trained in multiple techniques so they can tailor each massage to you.',
      'Being just minutes from Marol Naka Metro also means you can fit a session into a busy workday without a long commute.',
    ],
  },
  {
    slug: 'discover-the-healing-power-of-kansya-thali-foot-massage',
    title: 'Discover the Healing Power of Kansya Thali Foot Massage',
    date: '2026-11-05',
    excerpt: 'An ancient Ayurvedic foot therapy using a bronze bowl – here is why it is so relaxing.',
    body: [
      'Kansya Thali (also called Kansa Vatki) massage uses a small bowl made of bronze alloy, rubbed gently on the soles of the feet with ghee or oil.',
      'It is traditionally believed to balance the body, reduce heat and calm the mind. Many guests say it helps them sleep better the same night.',
      'Ask for it as an add-on to any foot massage at Riya VIP SPA.',
    ],
  },
  {
    slug: 'riya-vip-spa-best-spa-and-massage-near-me',
    title: 'Riya VIP SPA: Best Spa and Massage Near Me in Andheri',
    date: '2026-10-22',
    excerpt: 'Swedish, Thai, deep tissue or hot stone? A quick guide to picking the right massage.',
    body: [
      'Swedish massage is ideal for first-timers and pure relaxation. Deep tissue is best for knots and chronic pain. Thai massage is perfect if you want to stretch and feel energised, and hot stone is pure warmth and comfort.',
      'Not sure? Tell our team how you feel and what you want from the session – we will suggest the right therapy.',
    ],
  },
  {
    slug: 'affordable-full-body-massage-near-me',
    title: 'Affordable Full Body Massage Near Me – Without Compromising Quality',
    date: '2026-10-08',
    excerpt: 'Good massage does not have to be expensive. Here is how to get the best value.',
    body: [
      'Look for clear, published prices, packages for regular visits and weekday offers. Avoid places that add unexpected charges at the counter.',
      'Riya VIP SPA publishes all prices on our Pricing page and runs regular offers – check the Offers page before you book.',
    ],
  },
  {
    slug: 'riya-vip-spa-the-best-spa-in-mumbai',
    title: 'Riya VIP SPA – A Relaxing Spa Experience in Mumbai',
    date: '2026-09-25',
    excerpt: 'From the moment you walk in to the cup of herbal tea after – what a visit looks like.',
    body: [
      'You are welcomed at reception, asked a few quick questions about your health and preferences and then shown to a private room.',
      'After your massage, take a few minutes to relax with water or herbal tea before heading back into the city.',
    ],
  },
];

module.exports = { faqs, testimonials, offers, steps, posts };
