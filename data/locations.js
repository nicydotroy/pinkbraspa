// "Near X Spa" location cards shown on /location/ — each also gets its own page
// at /location/<slug>/ for local SEO.
const make = (area, distance, landmarks) => ({
  slug: `near-${area.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-spa`,
  area,
  name: `Near ${area} Spa`,
  distance,
  landmarks,
});

module.exports = [
  make('Andheri', 'In Andheri East', ['Andheri Station', 'Andheri-Kurla Road', 'Chakala']),
  make('Marol', '2 min from Marol Naka Metro', ['Marol Naka', 'Marol Pipeline', 'Military Road']),
  make('Sakinaka', '5 min drive', ['Sakinaka Metro', 'Kurla Road', 'Kajupada']),
  make('Chakala', '4 min drive', ['Chakala Metro', 'MIDC', 'Mahakali Caves Road']),
  make('Ghatkopar', '15 min drive', ['Ghatkopar Metro', 'LBS Marg', 'Asalpha']),
  make('Powai', '15 min drive', ['Hiranandani', 'JVLR', 'Powai Lake']),
];
