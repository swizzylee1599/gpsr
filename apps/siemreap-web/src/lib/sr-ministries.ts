// What we do: YWAM Siem Reap's four departments and the ministries in each
// (the same departments and ministries as the roles on /staff, sr-roles.ts).
// Shown on /what-we-do. Edit freely: `ministries` are name + one line,
// `href` links a ministry to its own page, `photos` are [file, alt, position].
export type Ministry = { name: string; note: string; href?: string };
export type Dept = {
  id: string;
  n: string;
  title: string;
  body: string;
  ministries: Ministry[];
  /** Short tags under the list (Train professionals: the skills, the spheres). */
  chips?: { label: string; items: string[] }[];
  photos: [string, string, string?][];
};

export const DEPTS: Dept[] = [
  {
    id: 'serve', n: '01', title: 'Serve the community',
    body: 'Gon Preah (child of God) Cafe gives high-school students a safe space and a place to hear about Jesus. GP Education offers free primary education to underprivileged children, and our teams serve the villages around Siem Reap.',
    ministries: [
      { name: 'Village Impact ministries', note: 'Regular ministry in the villages around Siem Reap: relationships, practical help, the gospel in word and action.' },
      { name: 'GP Cafe', note: 'A safe place for high-school students to hang out and hear about Jesus.' },
      { name: 'GP Education', note: 'Free primary education for underprivileged children.' },
      { name: 'Oral Mother Tongue (OMT)', note: 'Bringing the Bible into the heart languages of Cambodia’s people groups, told the way they already tell stories.' },
      { name: 'Short-term teams', note: 'Hosting the teams who come to serve alongside us, from the first message to the day they fly home.', href: '/visit' },
    ],
    photos: [
      ['/images/guide/team-village.webp', 'A short-term team with children in a village, kids on their shoulders', '50% 40%'],
      ['/images/guide/kids-class.webp', 'Children dancing with volunteers in a classroom', '50% 50%'],
      ['/images/campus/gp-cafe-sign.webp', 'An iced drink held up in front of the GP Cafe sign', '50% 50%'],
    ],
  },
  {
    id: 'educate', n: '02', title: 'Educate youth',
    body: 'Our Youth Development Center (YDC) equips high-school students with English, and our media ministry reaches over 15 million Cambodians a month.',
    ministries: [
      { name: 'Youth Development Center (YDC)', note: 'English classes for high-school students, and staff who get to know them.' },
      { name: 'Media', note: 'Photo, video and content for the millions who follow our media ministry each month.' },
      { name: 'GP Music and worship', note: 'Leading worship, writing and recording, and training young Khmer musicians.' },
    ],
    photos: [
      ['/images/guide/media-room.webp', 'Young Khmer creators recording in the media room', '50% 45%'],
      ['/images/campus/worship-band.webp', 'A student worship band playing on stage', '50% 50%'],
      ['/images/schools/sms-filming.webp', 'A film crew on a Siem Reap street', '50% 50%'],
    ],
  },
  {
    id: 'develop', n: '03', title: 'Develop leaders',
    body: 'Through our schools we disciple the next generation of Cambodian leaders, helping them find their identity in Christ and their purpose in the world.',
    ministries: [
      { name: 'Discipleship Training School (DTS)', note: 'Know God and make Him known: three months here, three months to the nations.', href: '/schools/dts' },
      { name: 'Discipleship Bible School (DBS)', note: 'The whole Bible in thirteen weeks, from Genesis to Revelation.', href: '/schools/dbs' },
      { name: 'Bible Counseling School (BCS)', note: 'Be restored first, then equipped to walk alongside others.', href: '/schools/bcs' },
      { name: 'Social Media School (SMS)', note: 'Storytelling and digital ministry for a generation online.', href: '/schools/sms' },
    ],
    photos: [
      ['/images/schools/dts-teaching.webp', 'A teacher speaking to a DTS class', '50% 40%'],
      ['/images/schools/dbs-class.webp', 'DBS students smiling around a study table', '50% 50%'],
      ['/images/guide/baptism-river.webp', 'A baptism in the river, hands raised', '50% 40%'],
    ],
  },
  {
    id: 'train', n: '04', title: 'Train professionals',
    body: 'We train and equip our staff with marketable skills, to make an impact not only in the mission field but also in the seven spheres of society.',
    ministries: [
      { name: 'Hospitality', note: 'Guests, rooms and the welcome of the base, while training Khmer youth in hospitality.' },
      { name: 'Culinary', note: 'The base kitchen: meals for the community, and a training ground for young cooks.' },
      { name: 'Technical', note: 'Maintenance, repair and building, and the technical skills we pass on.' },
      { name: 'Accounting', note: 'Base finances, from school fees to staff support.' },
      { name: 'Admin', note: 'Applications, visas, records and the hundred things that keep a base running.' },
      { name: 'Communications', note: 'Newsletters, the website, social media and keeping partners in the loop.' },
    ],
    chips: [
      { label: 'Skills we train', items: ['Technical', 'Music', 'Multimedia', 'Hospitality', 'Culinary', 'Finance', 'Cafe', 'Education'] },
      { label: 'The seven spheres', items: ['Family', 'Church', 'Education', 'Media', 'Arts & entertainment', 'Business', 'Government'] },
    ],
    photos: [
      ['/images/guide/technical.webp', 'A staff member repairing an air conditioner', '50% 50%'],
      ['/images/campus/gp-cafe-barista.webp', 'A barista behind the GP Cafe counter', '50% 30%'],
      ['/images/campus/food-prep.webp', 'Preparing food at a market table', '50% 50%'],
    ],
  },
];
