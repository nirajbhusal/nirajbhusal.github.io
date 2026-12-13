/**
 * All of the site's words live in this file.
 * Edit an entry here, run `node build.mjs`, and commit the result.
 *
 * House rules for this content:
 *   - No em dashes. Use a comma, a colon or a new sentence.
 *   - Only add a date, a number or a link that you have checked at its source.
 *   - Government systems are listed as contributions, not ownership.
 */

export const site = {
  origin: 'https://nirajbhusal.github.io',
  domain: 'nirajbhusal.com.np',
  repo: 'https://github.com/nirajbhusal/nirajbhusal.github.io',
  updated: 'December 2026',
  title: 'Niraj Bhusal: GovTech, AI Governance, Digital Public Infrastructure',
  description:
    'Niraj Bhusal is a civil servant in the Office of the Hon. Finance Minister, Ministry of Finance, Nepal, working on GovTech, AI governance and digital public infrastructure (DPI).',
};

export const person = {
  given: 'Niraj',
  family: 'Bhusal',
  posting: 'Office of the Hon. Finance Minister',
  ministry: 'Ministry of Finance, Nepal',
  location: 'Kathmandu, Nepal',
  focus: ['GovTech', 'AI Governance', 'Digital Public Infrastructure'],
  motto: 'Move with time, understand the universe.',
  email: 'niraj.bhusal@icloud.com',
  links: {
    linkedin: 'https://linkedin.com/in/nirajbhusal',
    x: 'https://x.com/nirajbhusal',
    github: 'https://github.com/nirajbhusal',
    coffee: 'https://www.buymeacoffee.com/helloniraz',
    gati: 'https://nirajbhusal.github.io/gati-alerts/',
    mofPortal: 'https://mofnepal.github.io/rasuwa-flood-update/',
    mofPortalNe: 'https://mofnepal.github.io/rasuwa-flood-update/ne/',
    bulletin: 'https://nirajbhusal.github.io/rasuwa-flood-bulletin/',
  },
};

/* ---------- About ---------- */

export const hello = {
  lead: 'Hello. I am',
  roles: [
    'a civil servant.',
    'a GovTech practitioner.',
    'a civic tech builder.',
    'an AI trainer.',
    'a community founder.',
  ],
  text: 'I live in Kathmandu, Nepal. I build clearer public systems, and the occasional personal civic tool when the moment demands it.',
};

export const aboutParagraphs = [
  'I am a civil servant with 13 years in Nepal’s public service, now in the Office of the Hon. Finance Minister, Ministry of Finance (MoF). I work as a practitioner in GovTech, AI governance, and digital transformation and digital public infrastructure (DPI).',
  'I have provided technology advice in the secretariats of the Finance Secretary, the Secretary (Revenue), and the Finance Minister, and earlier, at the Office of the Prime Minister and Council of Ministers (OPMCM), to the Rt. Hon. Prime Minister. My work pairs hands-on systems, including Government Centralized Email, Cabinet Automation (GIOMS), and the early Nagarik App, with policy input on the Digital Nepal Framework, interoperable government IT, and IT as a driver of growth and jobs.',
  'In August and September 2026, I supported the official MoF Rasuwa–Bhotekoshi Flood Update and briefed the Finance Minister on it. Separately, in a personal civic capacity, I built and ran the bilingual Rasuwa Flood Update Portal, an AI-assisted, human-verified information hub widely covered in national media.',
];

export const focusAreas = [
  {
    icon: 'landmark',
    title: 'GovTech and public digital services',
    text: 'Hands-on government systems: Government Centralized Email, Cabinet Automation (GIOMS) and the early Nagarik App.',
  },
  {
    icon: 'sparkles',
    title: 'AI governance in the public sector',
    text: 'Readiness for advanced AI and superintelligence, and AI training for 100+ civil servants.',
    href: 'superintelligence/',
    linkLabel: 'Read the essay',
  },
  {
    icon: 'network',
    title: 'Digital public infrastructure (DPI)',
    text: 'Policy input on the Digital Nepal Framework, interoperable government IT, and IT as a driver of growth and jobs.',
  },
  {
    icon: 'waves',
    title: 'Crisis information design',
    text: 'The official MoF flood update and a personal bilingual flood bulletin during the 2026 Rasuwa–Bhotekoshi flood.',
  },
];

/** From the essay "Preparing Government for Superintelligence". */
export const principles = [
  { icon: 'eye', label: 'Human oversight' },
  { icon: 'shield', label: 'Safety first' },
  { icon: 'users', label: 'Inclusion' },
  { icon: 'search', label: 'Transparency' },
  { icon: 'globe', label: 'Global cooperation' },
];

export const stats = [
  { value: 13, suffix: '', label: 'years in Nepal’s public service' },
  { value: 4, suffix: '', label: 'government offices served' },
  { value: 100, suffix: '+', label: 'civil servants trained on AI tools' },
  { value: 3, suffix: '', label: 'tech communities founded' },
];

export const recognition = {
  kicker: 'Recognition · GitHub Octoverse 2026',
  headline: 'Highlighted in GitHub’s Octoverse 2026 report',
  text: 'The opening of the report describes a flood bulletin that one developer in Nepal built on GitHub Pages, and says of it:',
  /* Quoted word for word from the report, published 28 October 2026. */
  quote: 'It has since grown into Gati, a Nepali-first relay of official disaster alerts that runs on GitHub Pages and Actions.',
  source: 'GitHub Octoverse 2026',
  href: 'https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/',
  linkLabel: 'Read the report',
};

export const featuredIn = [
  'The Kathmandu Post',
  'eKantipur',
  'Decode (Boom)',
  'Setopati',
  'ICT Samachar',
  'TechPana',
  'B360',
  'New Business Age',
];

/* ---------- Resume ---------- */

export const experienceIntro = {
  title: 'Civil Servant, Government of Nepal',
  when: 'September 2013 – Present',
  now: 'Office of the Hon. Finance Minister, Ministry of Finance',
};

export const experience = [
  {
    year: '2019',
    when: 'Dec 2019 – Present',
    org: 'Ministry of Finance',
    current: true,
    role: 'Current posting: Office of the Hon. Finance Minister',
    points: [
      'Digital transformation and technology support to senior leadership',
      'High Level Economic Reform Committee: Digital Nepal Framework, IT as a growth engine, interoperable government IT',
      'Founded the GovTech Nepal community',
      'Trained 100+ civil servants on AI tools',
      'Sovereign credit rating research with focus on IT exports and AI',
      'Prepaid USD card initiative',
      'AI use-cases across finance, tax, and customs',
      'Finance Minister’s secretariat support (Oct 2025 – Mar 2026): AI dashboards, scheduling, and automation',
      'Informed the Finance Minister and forwarded the official <strong>Rasuwa Flood Update Portal</strong> (Ministry of Finance) to MoF IT for a homepage banner link on mof.gov.np',
    ],
  },
  {
    year: '2017',
    when: 'Jun 2017 – Dec 2019',
    org: 'Office of the Prime Minister and Council of Ministers (OPMCM)',
    points: [
      'Technology policy work in a Prime Minister’s office environment',
      'Government Centralized Email',
      'Cabinet Automation System',
      'OAS to GIOMS transition',
      'Early Nagarik App',
      'Cross-ministry digital coordination',
    ],
  },
  {
    year: '2016',
    when: 'Jan 2016 – Jun 2017',
    org: 'Ministry of Water Supply',
    points: [
      'IT procurement',
      'Ministry website and email systems',
      'Inventory management',
      'Digital document training for staff',
    ],
  },
  {
    year: '2013',
    when: 'Sept 2013 – Jan 2016',
    org: 'Ministry of Urban Development',
    points: [
      'Joined the civil service in September 2013',
      'Databases and digitization',
      '2015 earthquake period: relief logistics support at Tribhuvan International Airport (TIA) and customs',
    ],
  },
];

export const education = [
  {
    year: '2023',
    badge: 'Master’s',
    title: 'M.E. Information & Communication Engineering',
    org: 'Huazhong University of Science and Technology (HUST), China',
    when: '2021–2023',
    points: [
      '<strong>MOFCOM Scholarship (China)</strong>, nominated by the Government of Nepal',
      'Specializations: Cyber Security, AI, Mobile Communication, IT Project Management, Digital Governance',
      'Thesis: 5G and Massive MIMO',
      'Excellence in Research Award, May 2023',
    ],
  },
  {
    year: '2015',
    badge: 'Bachelor’s',
    title: 'Bachelor of Information and Communication Technology (BICT)',
    org: 'Sanothimi Campus, Tribhuvan University',
    when: '2012–2015',
    points: [],
  },
];

/** `level` is 1 to 4 and sets the length of the bar. */
export const languages = [
  { name: 'Nepali', note: 'Native', level: 4 },
  { name: 'English', note: 'Professional', level: 3 },
  { name: 'Hindi', note: 'Professional', level: 3 },
  { name: 'Mandarin Chinese', note: 'Basic', level: 1 },
];

export const training = [
  { name: 'World Bank Group: Government Analytics, Fall 2026', when: 'Nov 2026' },
  { name: 'Oxford AI & Digital Transformation for Government', when: 'Dec 2025' },
  { name: 'ITU AI Governance, Geneva', when: 'Sept–Oct 2025' },
  { name: 'Google Gemini Educator', when: '2025–2028' },
  { name: 'ITU Spectrum Assignment Policies', when: 'Jul 2025' },
  { name: 'Nanjing New Generation AI', when: 'Jun 2025' },
  { name: 'BlueDot AI Governance', when: 'Jan–Apr 2025' },
  { name: 'U. Michigan: Generative AI Governance', when: 'Dec 2024' },
  { name: 'MOFCOM Cross-Border E-Commerce', when: 'Nov 2024' },
  { name: 'DIGOV Erasmus / Leeds', when: 'Digital governance' },
  { name: 'Perplexity AI Fellowship', when: 'Mar–Aug 2025' },
  { name: 'ATIH Responsible Tech Mentorship', when: 'Feb–Jun 2025' },
  { name: 'Texas Hackathon 2025, Mentor', when: 'Jul 2025' },
  { name: 'India AI Impact Summit', when: 'Feb 2026' },
  { name: 'World Summit AI, Doha', when: 'Dec 2024' },
];

export const speaking = [
  {
    badge: 'Speaker',
    title: 'Digital Nepal Conclave 2026',
    meta: '20 Sep 2026 · The Plaza, Pulchowk, Lalitpur · ICT Foundation Nepal',
    text: 'Set context for “Data From Disaster: Nepal’s 2026 Flash Floods. Capturing Human Experiences, Tracing Digital Footprints, Building a Resilient Future.”',
    links: [
      { label: 'digitalconclave.org', href: 'https://digitalconclave.org/' },
      { label: 'Speakers', href: 'https://digitalconclave.org/speakers/' },
      { label: 'LinkedIn', href: 'https://lnkd.in/p/gNfivjY9' },
      { label: 'Slides', href: 'presentations/Data-From-Disaster-DNC-2026.pdf', local: true },
    ],
  },
  {
    badge: 'AI Trainer',
    title: 'JCI Nepal Area "B" Conference 2026',
    meta: '4–5 Sep 2026 · Hetauda-02, Makawanpur',
    text: 'AI Trainer, AI Governance track.',
    links: [{ label: 'Slides', href: 'presentations/AI-Aim-Act-Achieve-JCI.pdf', local: true }],
  },
  {
    badge: 'Panelist',
    title: 'Rotaract Kathmandu: Sambhavnaharuko Desh',
    meta: 'May 2025 · Covered in Kathmandu Post',
    text: 'Youth discussion panelist.',
    links: [
      {
        label: 'Panelist photo',
        href: 'https://www.facebook.com/rotaractkathmandu/photos/introducing-our-panelist-niraj-bhusalwere-honored-to-welcome-niraj-bhusal-civil-/1131421312362069/',
      },
      {
        label: 'Rotaract post',
        href: 'https://www.facebook.com/rotaractkathmandu/posts/introducing-our-panelist-niraj-bhusalwere-honored-to-welcome-niraj-bhusal-civil-/1131421585695375/',
      },
      {
        label: 'Kathmandu Post',
        href: 'https://kathmandupost.com/art-culture/2025/05/12/youth-urged-to-embrace-uncertainty-and-build-in-nepal',
      },
    ],
  },
  {
    badge: 'Speaking',
    title: 'Instagram appearances',
    meta: 'Event & community posts',
    links: [
      { label: 'AI in Healthcare', href: 'https://www.instagram.com/p/DVOWtLTEbWp/' },
      { label: 'Blockchain & governance', href: 'https://www.instagram.com/p/Db022HKMEyK/' },
    ],
  },
  { badge: 'Delegate', title: 'India AI Impact Summit', meta: 'February 2026' },
  { badge: 'Delegate', title: 'World Summit AI, Doha', meta: 'December 2024' },
  {
    badge: 'Panelist',
    title: 'vivo 5G Talk Asia',
    meta: 'May 2023',
    text: 'Regional tech talk on 5G prospects (Nepal and Pakistan experts).',
    links: [
      { label: 'vivo news', href: 'https://www.vivo.com/pk/about-vivo/news/5g-talk' },
      {
        label: 'ProPakistani',
        href: 'https://propakistani.pk/2023/05/31/vivos-5g-talk-event-a-glimpse-into-a-boundless-intelligent-world-powered-by-5g/amp/',
      },
      {
        label: 'ShareSansar',
        href: 'https://www.sharesansar.com/newsdetail/vivo-hosts-tech-talk-on-prospects-for-5g-in-nepal-featuring-pre-eminent-south-asian-experts-on-the-revolutionary-technology-2023-06-02',
      },
    ],
  },
  { badge: 'Judge', title: 'Hult Prize Grand Finale', meta: 'March 2022 · Far Western University' },
  { badge: 'Summit', title: 'Global Crowdsource Summit', meta: 'January 2020 · Google, Singapore' },
  { badge: 'Summit', title: 'GDG / WTM SEA Summit', meta: 'August 2019 · Google, Bangkok' },
  {
    badge: 'Speaker',
    title: 'Adapt Convention',
    meta: 'Speaker listing',
    links: [{ label: 'adaptconvention.com', href: 'https://adaptconvention.com/speaker/niraj-bhusal/' }],
  },
  { badge: 'Mentor', title: 'ATIH Responsible Tech Mentorship', meta: 'February–June 2025' },
  { badge: 'Mentor', title: 'Texas Hackathon 2025 Vol.1', meta: 'July 2025' },
];

export const community = [
  {
    name: 'GovTech Nepal',
    role: 'Founder',
    text: 'Government digital-adoption community.',
  },
  {
    name: 'GDG Dang',
    role: 'Founder · 2015–2019',
    text: 'First tech community outside Kathmandu; DevFest, I/O Extended, Cloud Next, Women Techmakers.',
  },
  { name: 'TechSathi', role: 'Founder · 2019–2020', text: 'Grew to 100K+ followers within a year.' },
  { name: 'Google Crowdsource', role: 'Community Leader · 2020–2021', text: 'Community Leader and Influencer for Nepal.' },
  { name: 'TheirWorld', role: 'Global Youth Ambassador · 2020–2022' },
];

/* ---------- Work ---------- */

export const workFilters = [
  { id: 'all', label: 'All' },
  { id: 'government', label: 'Government' },
  { id: 'civic', label: 'Civic' },
  { id: 'writing', label: 'Writing' },
  { id: 'talks', label: 'Talks' },
];

/** `art` picks the cover drawing in build.mjs (see COVERS). */
export const work = [
  {
    kind: 'government',
    art: 'dashboard',
    tag: 'Ministry of Finance (MoF) · Official',
    official: true,
    title: 'Rasuwa Flood Update Portal',
    text: 'Official portal from the Office of the Hon. Finance Minister, Ministry of Finance (MoF): a public record of PMDRF contributions, handovers, foreign assistance, rescue and relief snapshots, and Government initiatives.',
    links: [
      { label: 'English', href: 'https://mofnepal.github.io/rasuwa-flood-update/' },
      { label: 'नेपाली', href: 'https://mofnepal.github.io/rasuwa-flood-update/ne/', lang: 'ne' },
    ],
  },
  {
    kind: 'civic',
    art: 'alert',
    tag: 'Personal civic · Not a government website',
    title: 'Gati (गति)',
    text: 'A Nepali-first relay of official public alerts for Nepal, and the successor to the flood bulletin. An independent citizen project since October 2026. It relays official notices and never issues warnings itself.',
    links: [{ label: 'Open Gati', href: 'https://nirajbhusal.github.io/gati-alerts/' }],
  },
  {
    kind: 'civic',
    art: 'river',
    tag: 'Personal civic · Not a government website',
    title: 'Rasuwa Flood Update Portal',
    text: 'Independent personal civic information site aggregating timestamped, fact-checked updates during the August 2026 flood response. Built with Grok; routes citizens to official rescue and donation channels. Distinct from the official MoF portal.',
    links: [{ label: 'Open portal', href: 'https://nirajbhusal.github.io/rasuwa-flood-bulletin/' }],
  },
  {
    kind: 'government',
    art: 'portal',
    tag: 'Development team member',
    title: 'nepal.gov.np',
    text: 'The Nepal Government Updates Portal: the official portal for live updates, public suggestions and Policy Forum posts from the Government of Nepal.',
    links: [{ label: 'nepal.gov.np', href: 'https://nepal.gov.np/' }],
  },
  {
    kind: 'government',
    art: 'mail',
    tag: 'Contribution, not ownership',
    title: 'Centralized Email',
    text: 'Contributed while in government to centralized government email systems.',
  },
  {
    kind: 'government',
    art: 'cabinet',
    tag: 'Contribution, not ownership',
    title: 'Cabinet Automation',
    text: 'Contributed to automation supporting cabinet workflow.',
  },
  {
    kind: 'government',
    art: 'nodes',
    tag: 'Contribution, not ownership',
    title: 'GIOMS',
    text: 'Contributed to government information and operations management systems.',
  },
  {
    kind: 'government',
    art: 'phone',
    tag: 'Contribution, not ownership',
    title: 'Early Nagarik App',
    text: 'Early contributions to the Nagarik citizen-facing app effort.',
  },
  {
    kind: 'writing',
    art: 'article',
    tag: 'Article · NEFport Issue 66 · 2 October 2026',
    title: 'Government Services in Our Pocket: Building Nepal’s Digital Democracy',
    text: 'Nepal Economic Forum, pp. 65–67. On digital public services in Nepal that people can reach from a phone, and how those services relate to digital democracy.',
    links: [
      {
        label: 'Read on Issuu',
        href: 'https://issuu.com/nepaleconomicforum/docs/digital_democracy_how_democracy_is_practiced_in_t',
      },
    ],
  },
  {
    kind: 'writing',
    art: 'signal',
    tag: 'Article · Print · Falgun 2081',
    title: 'MDMS in Nepal: A Catalyst for Mobile Market Change and Revenue Growth?',
    text: 'Nepal Telecommunications Authority (NTA) 27th Anniversary Souvenir, pp. 163–166.',
  },
  {
    kind: 'writing',
    art: 'spark',
    tag: 'Essay · Personal view',
    title: 'Preparing Government for Superintelligence',
    text: 'Why governments, including Nepal, should start preparing for advanced AI. Personal views, not official positions of the Government of Nepal.',
    links: [{ label: 'Read the essay', href: 'superintelligence/', local: true }],
  },
  {
    kind: 'talks',
    art: 'slides',
    tag: 'Slides · Digital Nepal Conclave 2026',
    title: 'Data From Disaster: Rasuwa–Bhotekoshi Flood 2026',
    text: '20 September 2026, The Plaza, Pulchowk, Lalitpur. Capturing human experiences, tracing digital footprints, and building a resilient future.',
    links: [{ label: 'View PDF', href: 'presentations/Data-From-Disaster-DNC-2026.pdf', local: true }],
  },
  {
    kind: 'talks',
    art: 'target',
    tag: 'Slides · JCI Nepal Area "B" Conference 2026',
    title: 'AI: Aim, Act, Achieve!',
    text: '4–5 Sep 2026, Hetauda. AI Governance track for Junior Chamber International Nepal Area "B".',
    links: [{ label: 'View PDF', href: 'presentations/AI-Aim-Act-Achieve-JCI.pdf', local: true }],
  },
];

export const media = [
  {
    group: 'News',
    items: [
      {
        outlet: 'GitHub',
        headline: 'Octoverse 2026 report',
        when: '28 Oct 2026 · features the flood bulletin and Gati',
        href: 'https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/',
      },
      {
        outlet: 'ICT Samachar',
        headline: 'विपद् बुझ्नदेखि भविष्यको तयारीसम्म डेटाको भूमिका महत्वपूर्ण : निरज भुसाल',
        lang: 'ne',
        when: '4 Ashoj 2083 · 20 Sep 2026',
        href: 'https://ictsamachar.com/news/from-disaster-understanding-to-future-preparedness--the/',
      },
      {
        outlet: 'Decode Mail (Boom)',
        headline: 'How Do You Find Someone After A Flood?',
        when: '9 Sep 2026 · Adrija Bose · personal civic flood bulletin',
        href: 'https://decodemail.boomlive.in/p/how-do-you-find-someone-after-a-flood',
      },
      {
        outlet: 'The Kathmandu Post',
        headline: 'How an IT engineer used AI to aid Nepal’s flood response',
        when: '6 Sep 2026',
        href: 'https://kathmandupost.com/national/2026/09/06/how-an-it-engineer-used-ai-to-aid-nepal-s-flood-response',
      },
      {
        outlet: 'eKantipur',
        headline: 'बाढीमा हराएको सूचना खोजिरहेका निरज',
        lang: 'ne',
        when: '3 Sep 2026',
        href: 'https://ekantipur.com/technology/2026/09/03/neeraj-creates-bhotekoshi-flood-portal-with-the-power-of-ai-58-15.html',
      },
      {
        outlet: 'ICT Samachar',
        headline: 'रसुवा–भोटेकोशी बाढी अपडेट',
        lang: 'ne',
        when: 'Rasuwa Flood Update Portal coverage',
        href: 'https://ictsamachar.com/news/niraj-bhusal-started--rasuwa-bhotekoshi-flood--update-to/',
      },
      {
        outlet: 'Banking Samachar',
        headline: 'निरज भुसालको एआई बाढी ‘ट्रयाकर’',
        lang: 'ne',
        when: 'Flood tracker',
        href: 'https://bankingsamachar.com/news/168477/',
      },
      {
        outlet: 'Banking Samachar',
        headline: 'Profile / coverage feature',
        when: 'Banking Samachar',
        href: 'https://bankingsamachar.com/news/55567/',
      },
      {
        outlet: 'Banking News',
        headline: 'Coverage of civic flood information work',
        when: 'Aug 2026',
        href: 'https://bankingnews.com.np/2026/08/6370/',
      },
      {
        outlet: 'Nepal Hackathon',
        headline: 'Innovative flood response tech projects',
        when: 'Nepal Hackathon blog',
        href: 'https://www.nepalhackathon.org/blog/innovative-flood-response-tech-projects',
      },
      {
        outlet: 'Kalam Weekly',
        headline: 'Nepal’s devastating flash flood',
        when: 'Substack',
        href: 'https://kalamweekly.substack.com/p/nepals-devastating-flash-flood',
      },
      {
        outlet: 'Nepal Economic Forum',
        headline: 'Bhotekoshi flood: how to stay informed',
        when: 'NEF Substack',
        href: 'https://nepaleconomicforum.substack.com/p/bhotekoshi-flood-how-to-stay-informed',
      },
      { outlet: 'Setopati', headline: 'Social coverage', when: 'Setopati', href: 'https://www.setopati.com/social/397005' },
      {
        outlet: 'GitHub',
        headline: 'Community fork: nepal-flood-bulletin',
        when: 'Open source',
        href: 'https://github.com/h4syy/nepal-flood-bulletin',
      },
      {
        outlet: 'The Kathmandu Post',
        headline: 'Youth urged to embrace uncertainty and build in Nepal',
        when: '12 May 2025',
        href: 'https://kathmandupost.com/art-culture/2025/05/12/youth-urged-to-embrace-uncertainty-and-build-in-nepal',
      },
      {
        outlet: 'The Kathmandu Post',
        headline: 'Nepal’s IT exports near $1 billion. Can the momentum be sustained?',
        when: '25 Feb 2026',
        href: 'https://kathmandupost.com/national/2026/02/25/nepal-s-it-exports-near-1-billion-can-the-momentum-be-sustained',
      },
      {
        outlet: 'B360',
        headline: 'The pains, pitfalls & triumphs of first-gen entrepreneurs',
        when: '8 Mar 2024',
        href: 'https://www.b360nepal.com/detail/21982/the-pains-pitfalls-triumphs-of-first-gen-entrepreneurs-2024-Mar-08-292300',
      },
      { outlet: 'TechPana', headline: 'Feature coverage (2022)', when: '2022', href: 'https://techpana.com/2022/30368' },
      {
        outlet: 'TechPana',
        headline: 'Niraj Bhusal blog feature',
        when: '2023',
        href: 'https://techpana.com/2023/143419/niraj-bhusal-blog',
      },
      { outlet: 'Ratopati', headline: 'English feature', when: 'Ratopati', href: 'https://english.ratopati.com/story/28469' },
      {
        outlet: 'New Business Age',
        headline: 'Making Nepal remote-work ready',
        when: 'New Business Age',
        href: 'https://www.newbusinessage.com/news/43851/making-nepal-remote-work-ready/',
      },
      {
        outlet: 'All Tech Is Human',
        headline: 'AI companions: six key themes from the community',
        when: 'ATIH blog',
        href: 'https://alltechishuman.org/all-tech-is-human-blog/what-are-the-most-important-issues-with-ai-companions-six-key-themes-emerged-from-our-community',
      },
      {
        outlet: 'Facebook',
        headline: 'Shared coverage post',
        when: 'Facebook',
        href: 'https://www.facebook.com/share/p/1JACM7JmYr/',
      },
      {
        outlet: 'Instagram',
        headline: 'Coverage / community post',
        when: 'Instagram',
        href: 'https://www.instagram.com/p/DcgHtJ5K6Tv/',
      },
    ],
  },
  {
    group: 'Speaking coverage',
    items: [
      {
        outlet: 'Facebook',
        headline: 'Video: speaking at Digital Nepal Conclave 2026',
        when: 'सूचनाको गति बाढीको पानीभन्दा तीव्र हुनुपर्छ · Data From Disaster',
        href: 'https://www.facebook.com/share/v/1EwKfTHQJ1/',
      },
      {
        outlet: 'Digital Nepal Conclave',
        headline: 'Speaker: Niraj Bhusal at DNC 2026',
        when: '20 Sep 2026',
        href: 'https://digitalconclave.org/speakers/',
      },
      {
        outlet: 'Instagram',
        headline: 'AI in Healthcare and Service Delivery, Nepal Health Corps',
        when: '1 Mar 2026',
        href: 'https://www.instagram.com/p/DVOWtLTEbWp/',
      },
      {
        outlet: 'Instagram',
        headline: 'Where does blockchain fit inside governance? Superteam Nepal',
        when: '14 Aug 2026',
        href: 'https://www.instagram.com/p/Db022HKMEyK/',
      },
      {
        outlet: 'vivo',
        headline: 'vivo 5G Talk: official news',
        when: 'May 2023',
        href: 'https://www.vivo.com/pk/about-vivo/news/5g-talk',
      },
      {
        outlet: 'ProPakistani',
        headline: 'vivo’s 5G Talk event: a boundless intelligent world powered by 5G',
        when: '31 May 2023',
        href: 'https://propakistani.pk/2023/05/31/vivos-5g-talk-event-a-glimpse-into-a-boundless-intelligent-world-powered-by-5g/amp/',
      },
      {
        outlet: 'ShareSansar',
        headline: 'vivo hosts tech talk on 5G prospects in Nepal',
        when: '2 Jun 2023',
        href: 'https://www.sharesansar.com/newsdetail/vivo-hosts-tech-talk-on-prospects-for-5g-in-nepal-featuring-pre-eminent-south-asian-experts-on-the-revolutionary-technology-2023-06-02',
      },
      {
        outlet: 'Adapt Convention',
        headline: 'Speaker profile: Niraj Bhusal',
        when: 'Adapt',
        href: 'https://adaptconvention.com/speaker/niraj-bhusal/',
      },
      {
        outlet: 'Rotaract Kathmandu',
        headline: 'Introducing panelist Niraj Bhusal',
        when: 'May 2025',
        href: 'https://www.facebook.com/rotaractkathmandu/posts/introducing-our-panelist-niraj-bhusalwere-honored-to-welcome-niraj-bhusal-civil-/1131421585695375/',
      },
    ],
  },
  {
    group: 'Awards & recognition',
    items: [
      {
        outlet: 'Facebook',
        headline: 'Influencer award recognition',
        when: 'Community award post',
        href: 'https://www.facebook.com/425174071175625/posts/1008164656209894/',
      },
      {
        outlet: 'Favikon',
        headline: 'Public creator profile',
        when: 'Favikon',
        href: 'https://app.favikon.com/public/profile/68904be8f1f2a284578be081/',
      },
      {
        outlet: 'Google Crowdsource',
        headline: 'Crowdsource team page',
        when: 'Community leadership',
        href: 'https://googlecrowdsource.com/team.html',
      },
    ],
  },
];

/* ---------- Contact ---------- */

export const coffee = {
  title: 'Buy Me a Coffee',
  text: 'Coffee supports time and hosting for personal civic tools, <strong>not</strong> disaster relief.',
  relief: 'For flood and disaster relief, use official channels:',
  reliefLinks: [
    { label: 'donate.gov.np', href: 'https://donate.gov.np' },
    { label: 'Ministry of Finance (MoF) flood update', href: 'https://mofnepal.github.io/rasuwa-flood-update/' },
  ],
};

/* ---------- Essay ---------- */

export const essay = {
  slug: 'superintelligence',
  title: 'Preparing Government for Superintelligence',
  description:
    'A personal view by Niraj Bhusal on why governments, including Nepal, should start preparing for advanced AI and possible superintelligence. Not an official position of the Government of Nepal.',
  note: 'Personal views, not official positions of the Government of Nepal.',
  intro: [
    'I am a civil servant in the Office of the Hon. Finance Minister, Ministry of Finance, Nepal. Training with the ITU on AI governance, and with Oxford on AI and digital transformation for government, shapes a personal view: governments, including in countries like Nepal, should start preparing now for advanced AI and the possibility of superintelligence.',
    'This is not a forecast that such systems are imminent, and it is not a warning to stop useful AI. It is a case for doing the quiet institutional work early, while there is still time to choose how public systems adopt more capable tools.',
  ],
  sections: [
    {
      heading: 'Why it matters for Nepal',
      points: [
        {
          icon: 'landmark',
          title: 'Public services',
          text: 'More capable systems will touch how people reach information, benefits, and everyday government services. Preparation is how those services stay understandable and accountable.',
        },
        {
          icon: 'briefcase',
          title: 'Economy and jobs',
          text: 'Work, skills, and small firms will feel the shift. A smaller economy stays in the conversation by building capability, not by waiting to see what others decide.',
        },
        {
          icon: 'cpu',
          title: 'Data and compute',
          text: 'Choices about where public data lives, who can use it, and what compute the state can rely on are sovereignty questions. They are easier to answer before dependence sets in.',
        },
        {
          icon: 'globe',
          title: 'The AI divide',
          text: 'If only a few countries shape advanced AI, others are left to adopt it on someone else’s terms. Starting now is how a country like Nepal narrows that gap.',
        },
      ],
    },
    {
      heading: 'What governments should do now',
      points: [
        {
          icon: 'book',
          title: 'AI-ready institutions',
          text: 'Civil servants need the skills and the mandate to procure, question, and oversee AI, not only to watch vendors demonstrate it.',
        },
        {
          icon: 'server',
          title: 'Infrastructure and data governance',
          text: 'Digital public infrastructure and clear rules for public data are the base. Advanced AI sits on top of identity, payments, registries, and trust, or it doesn’t serve the public.',
        },
        {
          icon: 'shield',
          title: 'Safety and accountability',
          text: 'Evaluation, audit, and a named owner when a system affects people’s rights. Safety frameworks should exist before high-stakes use, not after an incident.',
        },
        {
          icon: 'globe',
          title: 'A voice for smaller nations',
          text: 'International cooperation, including UN and ITU fora, is where norms are written. Smaller states should be in those rooms, not only downstream of the outcome.',
        },
        {
          icon: 'cpu',
          title: 'Public compute',
          text: 'Some capacity should sit with the public sector: enough to evaluate systems, train people, and avoid total dependence on a single provider.',
        },
        {
          icon: 'users',
          title: 'Trust, inclusion, literacy',
          text: 'People adopt what they can question. Inclusion and public literacy are part of readiness, not a campaign that starts after the tools are already in place.',
        },
      ],
    },
  ],
};

/** Old addresses from the previous multi-page site, kept alive as redirects. */
export const redirects = [
  { from: 'about', to: '#about' },
  { from: 'projects', to: '#work' },
  { from: 'built', to: '#work' },
  { from: 'experience', to: '#experience' },
  { from: 'education', to: '#education' },
  { from: 'training', to: '#training' },
  { from: 'trainings', to: '#training' },
  { from: 'speaking', to: '#speaking' },
  { from: 'presentations', to: '#work' },
  { from: 'publications', to: '#work' },
  { from: 'community', to: '#community' },
  { from: 'media', to: '#media' },
  { from: 'games', to: '' },
  { from: 'contact', to: '#contact' },
];
