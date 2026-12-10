// ------------------------------------------------------------------
//  Riya VIP SPA — central site settings.
//  Change phone, WhatsApp, address, hours etc. here ONLY; every page
//  reads from this file.
// ------------------------------------------------------------------
module.exports = {
  name: 'Riya VIP SPA',
  tagline: 'Full Body Spa in Andheri East, Mumbai',
  domain: 'https://www.pinkbraspa.com',

  // TODO: replace with the real numbers
  phone: '+91 90000 00000',
  phoneLink: '+919000000000',
  whatsapp: '919000000000',
  whatsappText: 'Hi Riya VIP SPA! I would like to book a massage session.',
  email: 'info@pinkbraspa.com',

  address: 'Near Marol Metro Station, Andheri East, Mumbai, Maharashtra',
  landmark: '5 mins from Marol Naka Metro | Easy parking available',
  hours: 'Monday to Sunday, 10:00 AM – 10:00 PM',
  startingPrice: 1500,
  mapEmbed:
    'https://www.google.com/maps?q=Marol+Naka+Metro+Station+Andheri+East+Mumbai&output=embed',

  social: {
    facebook: '#',
    instagram: '#',
    youtube: '#',
  },

  stats: [
    { value: 5000, suffix: '+', label: 'Customers Served' },
    { value: 25, suffix: '+', label: 'Expert Therapists' },
    { value: 98, suffix: '%', label: 'Client Satisfaction' },
    { value: 6, suffix: '', label: 'Areas Covered' },
  ],

  // Plain-text areas (home & services pages)
  areasServed: [
    'Andheri East & West', 'Chakala', 'J. B. Nagar', 'Mogra', 'Gundavali', 'MIDC',
    'Mahakali Caves Road', 'Kondivita', 'SEEPZ', 'Sahar', 'Sahar Village', 'Mumbai Airport',
    'Chimatpada', 'Sher-e-Punjab', 'Telli Galli', 'Hanuman Nagar', 'Pump House',
    'Old Nagardas Road', 'Andheri-Kurla Road',
  ],
  // Footer areas
  footerAreas: [
    'Andheri', 'Chakala', 'J.B. Nagar', 'Mogra', 'Gundavali', 'MIDC', 'Sahar',
    'Mumbai Airport', 'Kurla', 'Versova', 'Ghatkopar',
  ],
};
