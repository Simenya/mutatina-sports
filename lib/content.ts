// Content sourced from the Mutatina WordPress install (wp_posts / Elementor home page).

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;          // ISO
  dateLabel: string;
  categories: string[];
  cover: string;
  readingTime: string;
  /** Rich body: array of blocks so we can render without dangerouslySetInnerHTML. */
  body: Block[];
};

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'img'; src: string; alt: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string; author: string; role: string };

export const site = {
  name: 'Mutatina Sports',
  legalName: 'Mutatina Sports Development Foundation',
  tagline: 'Transforming lives through the power of sports!',
  mission:
    'At Mutatina Sports Development Foundation, we believe in the transformative power of sports to bring communities together and drive positive change.',
  invitation:
    "Whether you're a coach, teacher, student, or simply passionate about uplifting youth through sports, join our mission to inspire change and build stronger communities together.",
};

export const team = [
  {
    name: 'Mutatina Claus',
    role: 'CEO',
    image: '/team/mutatina-claus.webp',
    bio: 'Founder of the Mutatina Cup, leading the foundation’s work to unite parishes through football.',
  },
  {
    name: 'Clinton Aryamanya',
    role: 'Treasurer',
    image: '/team/clinton-aryamanya.webp',
    bio: 'Stewards the foundation’s resources so every edition of the Cup reaches the communities it serves.',
  },
  {
    name: 'Ainebbaron Makanga',
    role: 'Secretary',
    image: '/team/ainebbaron-makanga.webp',
    bio: 'Coordinates parish teams, fixtures and the operations behind each tournament.',
  },
];

// Mutatina's own logo is deliberately not listed here — it is the host,
// not a partner.
export const partners = [
  { name: 'Football Club Tournament', logo: '/partners/partner-1.webp' },
  { name: 'Partners 4Soccer', logo: '/partners/partner-3.webp' },
  { name: 'Football Club', logo: '/partners/partner-4.png' },
];

/** The 16 parish teams invited to the 3rd edition. */
export const parishTeams = [
  'Kanyeganyegye Parish Team',
  'Buringo Parish Team',
  'Nyakambu Parish Team',
  'Kyabuhurambo Parish Team',
  'Rweibare Parish Team',
  'Kabutsiye Parish Team (Defending Champions)',
  'Kigarama Parish Team',
  'Nyabwina Parish Team',
  'Kashanjure Parish Team (1st Runner-Up, 2nd Edition)',
  'Katooma Parish Team',
  'Bwayegamba Parish Team',
  'Runyinya Parish Team',
  'Muzira Parish Team',
  'Ryamasha Parish Team',
  'Kakiindo Parish Team',
];

export const stats = [
  { value: '16', label: 'Parish teams' },
  { value: '3', label: 'Cup editions' },
  { value: '3', label: 'Days of football' },
  { value: '1', label: 'Bull trophy' },
];

export const posts: Post[] = [
  {
    slug: 'mutatina-cup-edition-1',
    title: 'MUTATINA CUP EDITION 1',
    excerpt:
      'The Hoof and Glory: Kanyeganyegye Parish claims the inaugural Mutatina Cup after three thrilling days and a final decided on penalties.',
    date: '2025-02-06',
    dateLabel: 'February 6, 2025',
    categories: ['Spotlight', 'Tournaments'],
    cover: '/blog/edition-1-cover.png',
    readingTime: '4 min read',
    body: [
      { type: 'h', text: 'The Hoof and Glory: Kanyeganyegye Parish Claims Inaugural MUTATINA Cup!' },
      {
        type: 'p',
        text: 'Over three thrilling days, a crackle of anticipation filled the air as 16 parishes battled for bovine bragging rights in the first-ever MUTATINA SPORTS Football Tournament. Kanyeganyegye Parish was crowned champion for their quick feet and tactical brilliance, easily earning the "fan favorite" tag. Their dazzling displays of passing and scoring prowess saw them dismantle opponents with clinical efficiency.',
      },
      {
        type: 'p',
        text: 'However, Kabutsye Parish proved a hard nut to crack, known for their resolute defending and dangerous counter-attacks. Led by the ever-present Badru Nasasiira—agile and composed between the posts—Kabutsye pushed hard in every game they played.',
      },
      {
        type: 'p',
        text: 'A tight semi-final loomed as Kigarama faced Kanyeganyegye. The latter had confidently sailed through their earlier matches with dominant 3–1 victories, showcasing their offensive strength. Kabutsye, meanwhile, took the tougher route, battling past stiff opposition from Runyinya in a dramatic match that ended in a penalty shootout thriller.',
      },
      { type: 'img', src: '/blog/edition-1-inline.webp', alt: 'Mutatina Cup first edition' },
      {
        type: 'p',
        text: 'When it came to the final—Kanyeganyegye versus Kabutsye—it was clear this would be a clash of titans. Both teams displayed high levels of skill and resilience, and the score remained deadlocked through regulation time. The penalty shootout was tense, but in the end, Kanyeganyegye held their nerve, converting all their spot-kicks while Kabutsye faltered just once. Cheers erupted from the Kanyeganyegye faithful, confirming their triumph and securing the coveted bull trophy.',
      },
      {
        type: 'p',
        text: 'Despite their loss, Kabutsye didn’t go home empty-handed—they received a goat as a token of appreciation for their incredible contribution to the tournament’s energy and competitiveness.',
      },
      {
        type: 'p',
        text: 'Amanya Daniel’s splendid dribbling and goal-scoring earned him the Golden Ball accolade, while Tecno’s consistent performance throughout the tournament secured him the Golden Boot award.',
      },
      {
        type: 'p',
        text: 'More important than the individual honors, the tournament sparked a renewed sense of community and sportsmanship. What a beautiful sight it was—joyous celebrations, shared cheers, and friendly rivalries—unity and tradition tightly woven together.',
      },
      {
        type: 'p',
        text: 'The Mutatina Cup promises to become a cornerstone event, its legacy now etched into the local sporting landscape. With the bull trophy waiting to be claimed again next year, intense training and fierce competition are surely on the horizon. As the dust settles on this historic first edition, one thing is certain: the Mutatina Cup has kindled a powerful passion for football and community, leaving everyone eagerly awaiting the next chapter of this unique sporting saga.',
      },
      { type: 'h', text: 'What Fans Say About the 1st Edition' },
      {
        type: 'quote',
        text: 'Kabutsye may not have taken home the bull, but Badru Nasasiira’s agility in those gloves was a sight to behold! His dedication and talent truly embodied the spirit of the tournament.',
        author: 'John Bosco',
        role: 'Kyabuhurambo Parish',
      },
    ],
  },
  {
    slug: 'mutatina-cup-edition-2',
    title: 'Mutatina Cup Edition 2',
    excerpt:
      'Kabutsye Parish claims redemption in a dramatic second edition, winning the final 5-4 on penalties after another deadlocked 90 minutes.',
    date: '2024-07-18',
    dateLabel: 'July 18, 2024',
    categories: ['Tournaments'],
    cover: '/blog/edition-2-cover.webp',
    readingTime: '4 min read',
    body: [
      { type: 'h', text: 'Kabutsye Parish Claims Redemption in Dramatic Second Edition!' },
      {
        type: 'p',
        text: 'The 2nd edition of the Mutatina Cup witnessed another chapter in the growing rivalry between Kabutsye and Kanyeganyegye Parishes. This year, the drama unfolded right from the semifinals, leaving fans on the edge of their seats.',
      },
      {
        type: 'p',
        text: 'In a nail-biting rematch, Kabutsye faced off against their familiar foes, Kanyeganyegye. The score remained deadlocked at 0-0 after regulation time, echoing the tense atmosphere of last year’s final. But this time, Kabutsye emerged victorious in a thrilling penalty shootout, edging past Kanyeganyegye 4-3.',
      },
      {
        type: 'p',
        text: 'The other semifinal saw Kakiindo Parish challenge Kashanjure Parish. Kashanjure displayed a dominant performance, securing a convincing 2-0 victory and booking their place in the final.',
      },
      {
        type: 'p',
        text: 'The highly anticipated final between Kabutsye and Kashanjure lived up to the billing. Both teams showcased exceptional skill and determination, with the score locked at 1-1 after a full match. Once again, penalties became the decider. Kabutsye displayed nerves of steel, converting all their penalties and emerging champions with a dramatic 4-5 win.',
      },
      {
        type: 'p',
        text: 'While Kabutsye celebrated their redemption story, Kashanjure deserved immense credit for their impressive run to the finals. The individual accolades also reflected the tournament’s high level of competition. Wilfred from Kashanjure Parish took home the "Golden Ball" for his outstanding dribbling and goal-scoring prowess. Kabutsye’s resolute defense was once again anchored by Nasasiira Badru, who earned the well-deserved "Golden Glove" award. Brian Nyabwina of Kanyeganyegye, despite his team’s early exit, secured the "Golden Boot" for his consistent goal-scoring throughout the tournament.',
      },
      {
        type: 'p',
        text: 'Beyond the individual achievements, the Mutatina Cup continued to foster a sense of community and sportsmanship. The passionate cheers, the camaraderie between rival fans, and the shared joy of competition solidified the tournament’s role in uniting the region.',
      },
      {
        type: 'p',
        text: 'With the bull trophy back in Kabutsye’s possession, anticipation is already brewing for the next edition. Expect intense training, fierce competition, and perhaps, another dramatic showdown! The Mutatina Cup promises to be a cornerstone sporting event, leaving a lasting legacy and igniting a passion for football within the community.',
      },
      { type: 'h', text: 'What Fans Say' },
      {
        type: 'quote',
        text: 'Kabutsye may not have taken home the bull, but Badru Nasasiira’s agility in those gloves was a sight to behold! His dedication and talent truly embodied the spirit of the tournament.',
        author: 'John Bosco',
        role: 'Kyabuhurambo Parish',
      },
      {
        type: 'quote',
        text: 'What a community-building event! From the shared cheers to the friendly rivalries, the tournament reminded us of the power of sports to bring people together. Plus, who can resist the excitement that football can bring?',
        author: 'William Musoke',
        role: 'Nyakambu Parish',
      },
    ],
  },
  {
    slug: 'will-you-be-the-next-champion',
    title: 'Will You Be the Next Champion?',
    excerpt:
      'The Mutatina Cup heats up for the 3rd edition. Fifteen parish teams are invited to battle for the bull trophy, medals and individual honours.',
    date: '2023-07-18',
    dateLabel: 'July 18, 2023',
    categories: ['Tournaments'],
    cover: '/blog/edition-3-cover.webp',
    readingTime: '3 min read',
    body: [
      { type: 'h', text: 'Mutatina Cup Heats Up for the 3rd Edition' },
      {
        type: 'p',
        text: 'Get ready for another exciting chapter in the Mutatina Cup saga! The 3rd edition of this highly anticipated football tournament is upon us, bringing together the best parish teams in the region to battle it out for glory.',
      },
      { type: 'h', text: 'Calling All Football Powerhouses!' },
      {
        type: 'p',
        text: 'We’re inviting the following parish teams to vie for the coveted bull trophy and bragging rights:',
      },
      { type: 'list', items: parishTeams },
      { type: 'h', text: 'Past Editions: A Legacy of Drama and Excellence' },
      {
        type: 'p',
        text: 'The Mutatina Cup has already witnessed two thrilling editions, each filled with nail-biting matches and exceptional displays of sportsmanship. Let’s reminisce about the past champions:',
      },
      {
        type: 'list',
        items: [
          '1st Edition: Kanyeganyegye Parish Team emerged victorious, with Kabutsiye Parish Team as the 1st Runner-Up.',
          '2nd Edition: Kabutsiye Parish Team turned the tables, claiming the championship title after a dramatic penalty shootout against Kashanjure Parish Team.',
        ],
      },
      {
        type: 'p',
        text: 'These past tournaments also saw individual brilliance shine through, with players like Amanya Daniel (Golden Ball, 1st Edition), Nasasiira Badru (Golden Glove, both Editions), Tecno (Golden Boot, 1st Edition), Brian Nyabwina (Golden Boot, 2nd Edition), and Wilfred (Golden Ball, 2nd Edition) leaving their mark on the competition.',
      },
      { type: 'h', text: 'Will You Be the Next Champion?' },
      {
        type: 'p',
        text: 'The 3rd edition promises to be even bigger and better. Are you ready to showcase your team’s skills and vie for the ultimate prize? Here’s what awaits the champions:',
      },
      {
        type: 'list',
        items: [
          'The Coveted Bull Trophy: A symbol of victory and regional pride.',
          'Medals: A mark of your team’s dedication and excellence.',
          'The 1st runner-up team will also be celebrated with a goat and medals.',
        ],
      },
      {
        type: 'p',
        text: 'But wait, there’s more! Outstanding individual performances will be recognized with Golden Ball, Golden Glove, and Golden Boot awards.',
      },
      { type: 'h', text: 'Join the Mutatina Cup Legacy!' },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

/** Honours roll assembled from the three published tournament reports. */
export const honours = [
  { edition: '1st Edition', champion: 'Kanyeganyegye Parish', runnerUp: 'Kabutsye Parish', final: '0–0 (pens)' },
  { edition: '2nd Edition', champion: 'Kabutsye Parish', runnerUp: 'Kashanjure Parish', final: '1–1 (5–4 pens)' },
  { edition: '3rd Edition', champion: 'To be decided', runnerUp: '—', final: '—' },
];

export const awards = [
  { award: 'Golden Ball', first: 'Amanya Daniel', second: 'Wilfred (Kashanjure)' },
  { award: 'Golden Boot', first: 'Tecno', second: 'Brian Nyabwina (Kanyeganyegye)' },
  { award: 'Golden Glove', first: 'Nasasiira Badru', second: 'Nasasiira Badru (Kabutsye)' },
];
