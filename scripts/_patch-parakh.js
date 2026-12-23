const fs = require('fs');
const f = require('path').join(__dirname, '..', 'src', 'components', 'ParakhUgInduction', 'ParakhSchedule.jsx');
let c = fs.readFileSync(f, 'utf8');

// Remove the helper function line
c = c.replace(/\/\/ day\(n.*\n.*const day.*;\n\n/, '');

// Replace each day() call with an explicit object
const days = [
  [1,  'Ice Break Session',       'Yogi Anish \u00b7 10 AM \u2013 4 PM'],
  [2,  'Jaadu Ki Chaadi',         'Jaysimha \u00b7 10 AM \u2013 4 PM'],
  [3,  'Ek Minute Ka Thadka',     'Prof. Rekha Aswathnarayana \u00b7 10 AM \u2013 4 PM'],
  [4,  'Miracle 100',             'UG Dept \u00b7 10 AM \u2013 4 PM'],
  [5,  'Lakshya',                 'Dr. Ambika Venkatesh Arakeri \u00b7 10 AM \u2013 4 PM'],
  [6,  'Yoga Day & Health Mania', '10 AM \u2013 4 PM'],
  [7,  'Wow Day',                 'Prof. Smitha Kollur \u00b7 10 AM \u2013 4 PM'],
  [8,  'Chakde',                  '8th day of PARAKH'],
  [9,  'Day With Director',       '9th day of PARAKH'],
  [10, 'Udaan',                   '10th day of PARAKH'],
  [11, 'Art of Living',           '11th day of PARAKH'],
  [12, 'Stress Mania',            '12th day of PARAKH'],
  [13, 'Treasure Hunt',           '13th day of PARAKH'],
  [14, 'Talents Day',             '14th day of PARAKH'],
  [15, 'Outbound Time',           '14th & 15th day of PARAKH'],
  [16, "Fresher\u2019s Day",      '16th day of PARAKH'],
];

for (const [n, title, sub] of days) {
  // Match: day(N, '...', '...'),  — with optional trailing comment
  const re = new RegExp(`day\\(${n},\\s*'[^']*',\\s*'[^']*'\\)[^,\\n]*(,?)`, 'g');
  const obj = `{ tag: 'Day ${n}', title: '${title}', sub: '${sub}', img: 'images/parakh/day-${n}.webp' }$1`;
  const before = c;
  c = c.replace(re, obj);
  if (c === before) console.warn(`Day ${n}: no match found`);
}

// Also remove any inline comment left after day(14,...)
c = c.replace(/\} \/\/ the design says.*\n/g, '},\n');

fs.writeFileSync(f, c, 'utf8');
console.log('done');
