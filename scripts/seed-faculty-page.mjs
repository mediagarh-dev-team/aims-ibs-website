/**
 * seed-faculty-page.mjs
 *
 * Seeds the facultypages collection in aims-ibs-db with all faculty data
 * and their Cloudinary image URLs.
 *
 * Run: npm run seed:faculty
 */

import mongoose from 'mongoose';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envFile = readFileSync(join(__dirname, '..', '.env.local'), 'utf-8');
  envFile.split('\n').forEach((line) => {
    const m = line.match(/^([^=:#]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
  });
}
loadEnv();

/* ── Cloudinary URLs ─────────────────────────────────────────── */

const CORE_MEMBERS = [
  { name: 'Dr.Venkatesh Arakeri', qualification: 'MBA, Ph.D (Management)', areas: 'Marketing, Strategic Management & Entrepreneurship, Pre-Placement Training', publicId: 'faculty/core/core-faculty-img-1-mx8qxi8r', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374391/faculty/core/core-faculty-img-1-mx8qxi8r.webp' },
  { name: 'Ms.Ambika Venkatesh', qualification: 'MBA, M.Phil (Management), (PhD)', areas: 'HR & General Management, Industry Integrated Training', publicId: 'faculty/core/core-faculty-img-2-mx8qxlgg', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374394/faculty/core/core-faculty-img-2-mx8qxlgg.webp' },
  { name: 'Ms.Rekha Aswathanarayana', qualification: 'MBA', areas: 'General Management, Industry Integrated Training', publicId: 'faculty/core/core-faculty-img-3-mx8qxot8', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374399/faculty/core/core-faculty-img-3-mx8qxot8.webp' },
  { name: 'Dr. Ravichandra Reddy', qualification: 'M.Com, MBA, Ph.D', areas: 'Accounting & Finance, Finance Interview Training', publicId: 'faculty/core/core-faculty-img-4-mx8qxrn0', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374402/faculty/core/core-faculty-img-4-mx8qxrn0.webp' },
  { name: 'Dr. A. R. Sainath', qualification: 'M.Com, M.Phil, Ph.D', areas: 'Accounts, Finance, Economics & General Management', publicId: 'faculty/core/core-faculty-img-5-mx8qxwof', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374410/faculty/core/core-faculty-img-5-mx8qxwof.webp' },
  { name: 'Dr. C. Vasanthakumar', qualification: 'BE (Mechanical), MBA, Ph.D', areas: 'OB, HRM & General Management', publicId: 'faculty/core/core-faculty-img-6-mx8qy0jf', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374413/faculty/core/core-faculty-img-6-mx8qy0jf.webp' },
  { name: 'Dr. M. Ambashankar', qualification: 'Engineering from BITS (Pilani), MBA Gold Medalist (IIM JI)', areas: 'Entrepreneurship, Business Ethics & General Management', publicId: 'faculty/core/core-faculty-img-7-mx8qy4dz', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374421/faculty/core/core-faculty-img-7-mx8qy4dz.webp' },
  { name: 'Mr. Visweswara V. Rao', qualification: 'M.Sc, M.Phil, Ph.D', areas: 'Statistics & Operations Research', publicId: 'faculty/core/core-faculty-img-8-mx8qy7s3', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374424/faculty/core/core-faculty-img-8-mx8qy7s3.webp' },
  { name: 'Mr. M. Rajiv', qualification: 'B.E, MBA & Diploma in Export Import (IEM)', areas: 'Material Management, Marketing & Project Management', publicId: 'faculty/core/core-faculty-img-9-mx8qye9t', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374433/faculty/core/core-faculty-img-9-mx8qye9t.webp' },
  { name: 'Dr.Maria Priya P', qualification: 'B.E (Information Technology), MBA (HR and Marketing), PhD', areas: 'Marketing, HRM and General Management', publicId: 'faculty/core/core-faculty-img-10-mx8qyj5c', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374438/faculty/core/core-faculty-img-10-mx8qyj5c.webp' },
  { name: 'Dr.Purendra Prasad', qualification: 'MBA, PhD', areas: 'HRM, Business Communication & Managerial Skills', publicId: 'faculty/core/core-faculty-img-11-mx8qynrb', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374445/faculty/core/core-faculty-img-11-mx8qynrb.webp' },
  { name: 'Ms.Smita Kallur', qualification: 'Mcom(International Business Operations), KSET, PGET (CPD UK), (PhD)', areas: 'Managerial Skills, Indian Financial System & Financial Management', publicId: 'faculty/core/core-faculty-img-12-mx8qyu42', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374453/faculty/core/core-faculty-img-12-mx8qyu42.webp' },
  { name: 'Ms.Sonali Singh', qualification: 'MBA(Marketing), MS(Health care management, Economics and Policy), PCC trained (ICF)', areas: 'Marketing, International Business and General Management', publicId: 'faculty/core/core-faculty-img-13-mx8qyzii', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374461/faculty/core/core-faculty-img-13-mx8qyzii.webp' },
  { name: 'Dr.Navrang Rathi', qualification: 'M.Com, CS, LLB, NET (Commerce), PhD', areas: 'Digital Marketing, International Marketing, Business Law & Company Law', publicId: 'faculty/core/core-faculty-img-14-mx8qz2va', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374463/faculty/core/core-faculty-img-14-mx8qz2va.webp' },
  { name: 'Ms.Padmini Naviluru', qualification: 'MCom(Accounting and Taxation), K SET, NET(Cleared for PhD)', areas: 'Finance, Accounts, Tax & Business Mathematics', publicId: 'faculty/core/core-faculty-img-15-mx8qz738', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374470/faculty/core/core-faculty-img-15-mx8qz738.webp' },
  { name: 'Ms.Ikona Das', qualification: 'MCom(Finance), BEd, LLB', areas: 'Commerce, Law & General Management', publicId: 'faculty/core/core-faculty-img-16-mx8qzchl', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374477/faculty/core/core-faculty-img-16-mx8qzchl.webp' },
  { name: 'Mr.Rashmi S', qualification: 'MCom(Accounting and taxation), MBA(Banking and Finance), PhD(Pursuing)', areas: 'Finance, and Accounting', publicId: 'faculty/core/core-faculty-img-17-mx8qzhkp', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374482/faculty/core/core-faculty-img-17-mx8qzhkp.webp' },
  { name: 'Mr.Mahesh.M', qualification: 'MCom', areas: 'Finance and Accounting', publicId: 'faculty/core/core-faculty-img-18-mx8qzlwa', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374489/faculty/core/core-faculty-img-18-mx8qzlwa.webp' },
  { name: 'Mr.Rabindra Behera', qualification: 'MCA', areas: 'Computer Applications and Programming', publicId: 'faculty/core/core-faculty-img-19-mx8qzr0b', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374496/faculty/core/core-faculty-img-19-mx8qzr0b.webp' },
  { name: 'Ms.M.Indumathi', qualification: 'Msc (Computer Science), MPhil, B.Ed, PhD', areas: 'Computer Networks and Programming', publicId: 'faculty/core/core-faculty-img-20-mx8qzw4t', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374502/faculty/core/core-faculty-img-20-mx8qzw4t.webp' },
  { name: 'Ms.Shanthi Justin', qualification: 'MCom, M.Sc(Information Technology and E-Commerce), B.Ed. (Commerce)', areas: 'Commerce & General Management', publicId: 'faculty/core/core-faculty-img-21-mx8r01kh', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374510/faculty/core/core-faculty-img-21-mx8r01kh.webp' },
  { name: 'Ms.Meghana. B.S', qualification: 'M.A KANNADA', areas: 'Kannada Language & Literature', publicId: 'faculty/core/core-faculty-img-22-mx8r07n7', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374518/faculty/core/core-faculty-img-22-mx8r07n7.webp' },
  { name: 'Ms.Karthika. R', qualification: 'M.A (English Language and Literature), M.Ed.', areas: 'English Language and Literature', publicId: 'faculty/core/core-faculty-img-23-mx8r0ba5', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374522/faculty/core/core-faculty-img-23-mx8r0ba5.webp' },
  { name: 'Dr. Manjunath Koliwad', qualification: 'MBA, M.Com, PhD', areas: 'Marketing, HR & General Management', publicId: 'faculty/core/core-faculty-img-24-mx8r0ezy', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374526/faculty/core/core-faculty-img-24-mx8r0ezy.webp' },
  { name: 'Mr. Sreekanth D', qualification: 'MBA (HR)', areas: 'HR & General Management', publicId: 'faculty/core/core-faculty-img-25-mx8r0l3g', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374535/faculty/core/core-faculty-img-25-mx8r0l3g.webp' },
  { name: 'Mr. Vittal B. R.', qualification: 'MBA, PGDM (Marketing), LLB', areas: 'Marketing & Law', publicId: 'faculty/core/core-faculty-img-26-mx8r0pga', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374539/faculty/core/core-faculty-img-26-mx8r0pga.webp' },
  { name: 'Mr. Abhilash S', qualification: 'M.Tech (Nanotechnology)', areas: 'Business Aptitude', publicId: 'faculty/core/core-faculty-img-27-mx8r0teb', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374546/faculty/core/core-faculty-img-27-mx8r0teb.webp' },
  { name: 'Mr. Vasanth Kumar A', qualification: 'ICWA, M.Com', areas: 'Finance, Accounting, Taxation & Cost Accounting', publicId: 'faculty/core/core-faculty-img-28-mx8r0xbt', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374550/faculty/core/core-faculty-img-28-mx8r0xbt.webp' },
  { name: 'Mr. Rajshekhara N', qualification: 'MA Kannada, M.Phil, UGC NET, B.Ed', areas: 'Kannada Language', publicId: 'faculty/core/core-faculty-img-29-mx8r12d0', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374557/faculty/core/core-faculty-img-29-mx8r12d0.webp' },
  { name: 'Dr.Manu G C', qualification: 'MTech, MBA, PhD', areas: 'Marketing, Branding, Consumer behaviour, and Strategy', publicId: 'faculty/core/core-faculty-img-30-mx8r196h', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374566/faculty/core/core-faculty-img-30-mx8r196h.webp' },
  { name: 'Ms.Shalini Sharma', qualification: 'M.Tech(Information Technology)', areas: 'Computer Applications and Programming', publicId: 'faculty/core/core-faculty-img-31-mx8r1e7k', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374571/faculty/core/core-faculty-img-31-mx8r1e7k.webp' },
  { name: 'Ms.Shwetha M', qualification: 'MSc.(Maths), KSET', areas: 'Mathematics and Statistics', publicId: 'faculty/core/core-faculty-img-32-mx8r1ikh', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374578/faculty/core/core-faculty-img-32-mx8r1ikh.webp' },
  { name: 'Mr.Rahul Singh', qualification: 'MMS(Finance)', areas: 'Advanced Excel', publicId: 'faculty/core/core-faculty-img-33-mx8r1ncd', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374584/faculty/core/core-faculty-img-33-mx8r1ncd.webp' },
  { name: 'Mr.Shabarish', qualification: 'BCom(Finance)', areas: 'Data Analytics', publicId: 'faculty/core/core-faculty-img-34-mx8r1ril', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374588/faculty/core/core-faculty-img-34-mx8r1ril.webp' },
  { name: 'Ms.Nagasanthiya R S', qualification: 'B.E(Electronics and Communication Engineering)', areas: 'Business Analytics and Data Visualisation', publicId: 'faculty/core/core-faculty-img-35-mx8r1vg7', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374595/faculty/core/core-faculty-img-35-mx8r1vg7.webp' },
  { name: 'Mr.Sujeet Kumar Jha', qualification: 'PGDBA (HRM), M.Sc. (Applied Psychology)', areas: 'Communication and Interview Techniques, Pre Placement Training', publicId: 'faculty/core/core-faculty-img-36-mx8r1z49', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374598/faculty/core/core-faculty-img-36-mx8r1z49.webp' },
  { name: 'Mr.Manish Jha', qualification: 'MBA(Marketing)', areas: 'Job Readiness, Assessment and Evaluation', publicId: 'faculty/core/core-faculty-img-37-mx8r244q', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374607/faculty/core/core-faculty-img-37-mx8r244q.webp' },
].map(({ name, qualification, areas, publicId, url }) => ({
  name, qualification, areas,
  image: { url, publicId, alt: name },
}));

const INTERNATIONAL_MEMBERS = [
  { name: 'Roy Lai', bio: 'For 20 years, Roy has been a principal consultant, head facilitator, executive coach and master trainer.', publicId: 'faculty/international/international-faculty-img-1-mx8r2f9b', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374621/faculty/international/international-faculty-img-1-mx8r2f9b.webp' },
  { name: 'Freddy Wee', bio: 'Freddy is an accomplished, charismatic, dynamic and versatile learner-driven training professional.', publicId: 'faculty/international/international-faculty-img-2-mx8r2jzs', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374625/faculty/international/international-faculty-img-2-mx8r2jzs.webp' },
  { name: 'John Ong', bio: 'John Ong holds a Diploma in Counseling psychology, BSc. in Psychology from the Edith Cowan University.', publicId: 'faculty/international/international-faculty-img-3-mx8r2nus', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374632/faculty/international/international-faculty-img-3-mx8r2nus.webp' },
  { name: 'Francis Tan', bio: 'Francis is the Principal Consultant and Director of First Touch Consulting Pte Ltd (2001).', publicId: 'faculty/international/international-faculty-img-4-mx8r2qje', url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374634/faculty/international/international-faculty-img-4-mx8r2qje.webp' },
].map(({ name, bio, publicId, url }) => ({
  name, bio,
  image: { url, publicId, alt: name },
}));

async function run() {
  await mongoose.connect(process.env.MONGODB_URI, { dbName: 'aims-ibs-db' });
  console.log('✅  Connected to:', mongoose.connection.db.databaseName);

  await mongoose.connection.db.collection('facultypages').drop().catch(() => { });
  console.log('🗑️   Dropped old facultypages collection');

  await mongoose.connection.db.collection('facultypages').insertOne({
    _key: 'faculty',
    isPublished: true,
    banner: {
      image: {
        url: 'https://res.cloudinary.com/tcbiikdh/image/upload/v1796374378/faculty/faculty-hero-bg-image-mx8qx77r.webp',
        publicId: 'faculty/faculty-hero-bg-image-mx8qx77r',
        alt: 'Faculty Banner',
      },
      position: 'left',
      lineOne: 'Meet Our Esteemed',
      lineTwo: '<b>Faculty</b>',
      description: 'At AIMS IBS, our esteemed faculty members are the cornerstone of our academic excellence. With a blend of rich academic backgrounds and extensive industry experience, they are dedicated to nurturing the next generation of business leaders.',
      primaryCtaLabel: 'Join Today',
      primaryCtaHref: '/apply-now',
      secondaryCtaLabel: 'Download Handbook',
      secondaryCtaHref: '/handbook.pdf',
    },
    coreFaculty: {
      headingLight: 'Meet Our',
      headingBold: 'Core Faculty',
      members: CORE_MEMBERS,
    },
    internationalFaculty: {
      headingLight: 'Meet Our',
      headingBold: 'International Faculty',
      introText: 'At AIMS IBS, our international faculty bring global perspectives, diverse expertise, and decades of industry and academic experience. Their mentorship helps bridge the gap between global best practices and local impact, shaping students into leaders prepared for a borderless world.',
      members: INTERNATIONAL_MEMBERS,
    },
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  console.log(`✅  Seeded — ${CORE_MEMBERS.length} core + ${INTERNATIONAL_MEMBERS.length} international (Cloudinary URLs)`);

  const doc = await mongoose.connection.db.collection('facultypages').findOne({ _key: 'faculty' });
  console.log('✅  Verified core members:', doc.coreFaculty.members.length);
  console.log('✅  First member image:', doc.coreFaculty.members[0].image.url);

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('❌', err.message);
  process.exit(1);
});
