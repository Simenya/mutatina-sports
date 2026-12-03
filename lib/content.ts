// Content sourced from the Mutatina WordPress install (wp_posts / Elementor home page).

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date?: string;          // ISO when the publication date is known
  dateLabel?: string;
  categories: string[];
  cover: string;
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
  url: 'https://mutatina-sports.org',
  email: 'info@mutatinasports.org',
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
  { value: '4', label: 'Cup editions' },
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
        text: 'Amanya Daniel of Kabutsye earned the Golden Ball accolade, while Brian Nyabwina of Kanyeganyegye secured the Golden Boot for his consistent goal-scoring throughout the tournament.',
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
    cover: '/blog/edition-2-team.webp',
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
        type: 'img',
        src: '/blog/edition-2-team.webp',
        alt: 'A parish football team gathers during the Mutatina Cup second edition',
      },
      {
        type: 'p',
        text: 'The highly anticipated final between Kabutsye and Kashanjure lived up to the billing. Both teams showcased exceptional skill and determination, with the score locked at 1-1 after a full match. Once again, penalties became the decider. Kabutsye displayed nerves of steel, converting all their penalties and emerging champions with a dramatic 4-5 win.',
      },
      {
        type: 'p',
        text: 'While Kabutsye celebrated their redemption story, Kashanjure deserved immense credit for their impressive run to the final. The individual accolades also reflected the tournament’s high level of competition. Wilfred of Kashanjure Parish took home the Golden Ball, Amanya Dickson of Kashanjure earned the Golden Boot, and Nasasira Badru received the Golden Glove.',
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
    slug: 'mutatina-cup-edition-3',
    title: 'Mutatina Cup Edition 3',
    excerpt:
      'Kanyeganyegye Parish returned to the top in the third edition, with Kashanjure finishing as runner-up in another memorable Mutatina Cup.',
    categories: ['Tournaments'],
    cover: '/blog/edition-3-cover.webp',
    body: [
      { type: 'h', text: 'Kanyeganyegye Parish Crowned Champion Again' },
      {
        type: 'p',
        text: 'The third edition of the Mutatina Cup added another chapter to Sheema North’s growing football story. Parish teams came together once again to compete, develop local talent and celebrate the community through sport.',
      },
      { type: 'h', text: 'A Familiar Rivalry at the Top' },
      {
        type: 'p',
        text: 'Kanyeganyegye Parish returned to the summit as third-edition champion. Kashanjure Parish completed another strong tournament and finished as runner-up.',
      },
      { type: 'h', text: 'Third-Edition Individual Honours' },
      {
        type: 'list',
        items: [
          'Golden Ball: Brian Kamusiime (Kanyeganyegye).',
          'Golden Boot: Tecno (Kanyeganyegye).',
          'Golden Glove: Akatukwatsa Casbert (Kashanjure).',
        ],
      },
      {
        type: 'p',
        text: 'Beyond the honours, the edition continued the Mutatina Cup mission of giving players meaningful competition and bringing the parishes of Sheema North together.',
      },
    ],
  },
  {
    slug: 'mutatina-cup-edition-4',
    title: 'Mutatina Cup Edition 4',
    excerpt:
      'Rugazi Parish completes a memorable tournament run, defeating Kashanjure 1–0 in the final as Sheema North celebrates football, community and emerging talent.',
    date: '2026-01-11',
    dateLabel: 'January 11, 2026',
    categories: ['Spotlight', 'Tournaments'],
    cover: '/blog/edition-4-match.jpg',
    body: [
      { type: 'h', text: 'Rugazi Parish Crowned Champion' },
      {
        type: 'p',
        text: 'The Mutatina Cup brought Sheema North together once again for a spirited inter-parish football tournament at Kabutsye Primary School. Parish pride, emerging talent and a lively crowd set the stage for a decisive final day on 11 January 2026.',
      },
      {
        type: 'p',
        text: 'Four teams reached the final day: Kabutsye, Kashanjure, Kanyeganyegye and Rugazi. With a place in the final at stake, both semifinals were settled by a single goal.',
      },
      {
        type: 'img',
        src: '/blog/edition-4-match.jpg',
        alt: 'Players compete for the ball during the Mutatina Cup',
      },
      { type: 'h', text: 'The Road to the Final' },
      {
        type: 'list',
        items: [
          'Semifinal 1: Kashanjure Parish defeated Kabutsye Parish 1–0.',
          'Semifinal 2: Rugazi Parish defeated Kanyeganyegye Parish 1–0.',
          'Final: Rugazi Parish defeated Kashanjure Parish 1–0.',
        ],
      },
      {
        type: 'p',
        text: 'The final delivered the anticipated mountain derby between Kashanjure and Rugazi. In another close contest, Rugazi found the decisive goal and protected its lead to secure a 1–0 victory and the parish’s first Mutatina Cup title.',
      },
      { type: 'h', text: 'A Community Celebration' },
      {
        type: 'p',
        text: 'The tournament was about more than the final score. Supporters gathered to celebrate local football, while community leaders and clergy encouraged the young people representing their parishes. Their presence reinforced the Cup’s purpose: developing talent and strengthening connections across Sheema North.',
      },
      {
        type: 'p',
        text: 'Special guests included Rev. Herbert Nturanabo of Kigarama Church of Uganda; Hon. Dr. Eliodah Tumwesigye; a representative of Hon. Adrine Katusiime; Hon. Twijukye Jemima Buhanda; Hon. Nkwemerire Robert; host Hon. Katushabe Jenipher; and Kabutsye Bataka Primary School head teacher Byabwenu Denis.',
      },
      { type: 'h', text: 'Talent Beyond the Tournament' },
      {
        type: 'p',
        text: 'The competition also created a pathway for players to keep developing. A Sheema North Select side was formed after the tournament and later earned a 1–1 draw against Igara West FC at Light Secondary School Playground on 7 February 2026.',
      },
      {
        type: 'img',
        src: '/blog/edition-4-team.jpg',
        alt: 'The Sheema North Select football team before a match',
      },
      {
        type: 'p',
        text: 'That next step captured the lasting value of the Mutatina Cup: giving local players meaningful competition, identifying promising talent and creating opportunities beyond a single tournament weekend.',
      },
      {
        type: 'quote',
        text: 'Congratulations to Rugazi Parish Team on a well-deserved first victory after a phenomenal performance on the field.',
        author: 'Mutatina Sports Development Foundation',
        role: 'Sheema North',
      },
    ],
  },
  {
    slug: 'talent-beyond-the-tournament',
    title: 'Talent Beyond the Tournament',
    excerpt:
      'Players selected after the Mutatina Cup formed Sheema North Select and carried the competition’s development mission into a 1–1 friendly with Igara West FC.',
    date: '2026-02-07',
    dateLabel: 'February 7, 2026',
    categories: ['Spotlight', 'Development'],
    cover: '/blog/edition-4-team.jpg',
    body: [
      { type: 'h', text: 'From Parish Football to Sheema North Select' },
      {
        type: 'p',
        text: 'The Mutatina Cup did not end with the final whistle. After the tournament, a selection of standout players was brought together to represent the wider community as Sheema North Select.',
      },
      {
        type: 'img',
        src: '/blog/edition-4-team.jpg',
        alt: 'The Sheema North Select football team before a match',
      },
      { type: 'h', text: 'A Competitive First Test' },
      {
        type: 'p',
        text: 'Sheema North Select faced Igara West FC at Light Secondary School Playground on 7 February 2026. The friendly finished 1–1, giving the selected players another valuable opportunity to compete together beyond their parish teams.',
      },
      { type: 'h', text: 'A Pathway for Local Players' },
      {
        type: 'p',
        text: 'The Select side shows what can grow from a community tournament: promising players are identified, challenged at a higher level and given a pathway to keep developing after the Cup.',
      },
      { type: 'h', text: 'The Journey Continues' },
      {
        type: 'p',
        text: 'The Western Region Uganda Cup preliminary fixtures placed Sheema North Select FC against Bwizibwera United FC at Kabutsye Playground at 3:00 PM on 3 December 2026—another stage for local players to represent their community and keep progressing.',
      },
      {
        type: 'img',
        src: '/blog/western-region-fixtures.webp',
        alt: 'Western Region Uganda Cup preliminary round fixtures featuring Sheema North Select FC',
      },
      {
        type: 'p',
        text: 'That continuing journey is central to the Mutatina Sports Development Foundation’s commitment to developing talent across Sheema North.',
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

/** Honours roll for all four editions of the Mutatina Cup. */
export const honours = [
  { edition: '1st Edition', champion: 'Kanyeganyegye Parish', runnerUp: 'Kabutsye Parish', final: '0–0 (pens)' },
  { edition: '2nd Edition', champion: 'Kabutsye Parish', runnerUp: 'Kashanjure Parish', final: '1–1 (5–4 pens)' },
  { edition: '3rd Edition', champion: 'Kanyeganyegye Parish', runnerUp: 'Kashanjure Parish', final: '—' },
  { edition: '4th Edition', champion: 'Rugazi Parish', runnerUp: 'Kashanjure Parish', final: '1–0' },
];

export const awards = [
  {
    award: 'Golden Ball',
    winners: [
      { edition: '1st Edition', winner: 'Amanya Daniel (Kabutsye)' },
      { edition: '2nd Edition', winner: 'Wilfred (Kashanjure)' },
      { edition: '3rd Edition', winner: 'Brian Kamusiime (Kanyeganyegye)' },
      { edition: '4th Edition', winner: 'Mugisha Godfrey (Kashanjure)' },
    ],
  },
  {
    award: 'Golden Boot',
    winners: [
      { edition: '1st Edition', winner: 'Brian Nyabwina (Kanyeganyegye)' },
      { edition: '2nd Edition', winner: 'Amanya Dickson (Kashanjure)' },
      { edition: '3rd Edition', winner: 'Tecno (Kanyeganyegye)' },
      { edition: '4th Edition', winner: 'Bekunda Shafq & Amanya Dickson' },
    ],
  },
  {
    award: 'Golden Glove',
    winners: [
      { edition: '1st Edition', winner: 'Nasasira Badru' },
      { edition: '2nd Edition', winner: 'Nasasira Badru' },
      { edition: '3rd Edition', winner: 'Akatukwatsa Casbert (Kashanjure)' },
      { edition: '4th Edition', winner: 'Akankunda Prosper (Rugazi)' },
    ],
  },
];
