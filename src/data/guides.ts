/**
 * Free family guides. Each entry drives the web page at /guides/<slug>/ and the
 * PDF at /downloads/<slug>.pdf, and is linked from every topic in `topics`.
 * After changing any wording here, rebuild the PDFs: see scripts/build-guide-pdfs.mjs.
 */
export interface Guide {
  slug: string;
  title: string;
  /** Search title; the site name is appended by the layout. */
  seoTitle: string;
  description: string;
  /** One line for cards on topic pages. */
  summary: string;
  topics: string[];
  updated: string;
  intro: string;
  words: { term: string; say: string }[];
  questions: { ask: string; say: string }[];
  tips: { heading: string; items: string[] };
  safety?: { heading: string; items: string[]; urgent: string };
  kidPrompt: string;
  bookSlugs: string[];
  sources: { label: string; href: string }[];
}

export const guides: Guide[] = [
  {
    slug: 'nicu-breathing-machines-for-siblings',
    title: 'Breathing Machines in the NICU: What to Tell Big Brothers and Sisters',
    seoTitle: 'Explaining NICU Breathing Machines to Siblings',
    description:
      'A free printable guide for explaining a ventilator, CPAP, and nasal cannula to the brothers and sisters of a baby in the NICU, with simple words to use.',
    summary: 'Simple words for the ventilator, CPAP, and nasal cannula, plus answers to the questions siblings ask.',
    topics: ['nicu-prematurity', 'respiratory', 'siblings'],
    updated: 'December 2026',
    intro:
      'Seeing a new baby with tubes and machines can be a lot for a child. Short, honest answers help. Use the words below as a starting point, and change them to fit your child and your baby.',
    words: [
      { term: 'Ventilator', say: 'This machine helps the baby breathe, or breathes for the baby, while the baby’s lungs grow or heal. A thin, soft tube carries the air into the baby’s lungs.' },
      { term: 'CPAP (say “SEE-pap”)', say: 'The baby is breathing, and this machine gives gentle pushes of air to make it easier. The air comes through a tiny mask or soft prongs at the baby’s nose.' },
      { term: 'Nasal cannula (say “CAN-you-la”)', say: 'This is a little tube that sits under the baby’s nose. It gives the baby extra oxygen, which is part of the air we all breathe.' },
      { term: 'Monitor', say: 'This screen shows the nurses how the baby’s heart and breathing are doing. It beeps when it wants a nurse to come and look.' },
    ],
    questions: [
      { ask: 'Does it hurt?', say: 'Some things may bother the baby. The nurses watch closely and have ways to help the baby feel more comfortable.' },
      { ask: 'Did I make the baby sick?', say: 'No. Nothing you did, said, or thought made this happen.' },
      { ask: 'Why is it beeping?', say: 'The beep tells the nurse to check. Sometimes a sticker has just come loose. Checking is the nurse’s job, not yours.' },
      { ask: 'When will the baby come home?', say: 'We don’t know the day yet. We will tell you when we know more.' },
    ],
    tips: {
      heading: 'Before a visit',
      items: [
        'Ask the unit about its rules for siblings. Ages, hours, and health checks differ, and can change in cold and flu season.',
        'Ask for a child life specialist if the hospital has one. They can help your child get ready.',
        'Show your child a photo of the baby and the machines first.',
        'Give your child a job, such as drawing a picture for the baby’s bed space.',
        'Keep it short, and let your child choose to leave or not go in.',
        'Breathing support can step down, stay the same, or go back up. Avoid promising which comes next.',
      ],
    },
    kidPrompt: 'Draw a picture for the baby',
    bookSlugs: ['our-respiratory-adventure', 'waiting-for-baby-a-sibling-visits-the-nicu', 'no-bigger-than-my-teddy-bear', 'waiting-for-max'],
    sources: [
      { label: 'MyHealth Alberta: Learning About Breathing Support in the NICU', href: 'https://myhealth.alberta.ca/Health/aftercareinformation/pages/conditions.aspx?HwId=abp9907' },
      { label: 'Nationwide Children’s Hospital: Medical Equipment in the NICU', href: 'https://www.nationwidechildrens.org/family-resources-education/health-wellness-and-safety-resources/resources-for-parents-and-kids/nicu-resources/medical-equipment-in-the-nicu' },
      { label: 'CHOC: Helping Siblings Cope with the NICU', href: 'https://health.choc.org/helping-siblings-cope-with-the-nicu/' },
    ],
  },
  {
    slug: 'baby-coming-home-on-oxygen',
    title: 'When a Baby Comes Home on Oxygen: Helping Brothers and Sisters Understand',
    seoTitle: 'Baby Coming Home on Oxygen: A Sibling Guide',
    description:
      'A free printable guide for families bringing a baby home on oxygen: simple words for siblings, house rules for kids, and home oxygen safety reminders.',
    summary: 'What to tell siblings about the tubing, tank, and monitor, with house rules kids can follow.',
    topics: ['respiratory', 'nicu-prematurity', 'siblings'],
    updated: 'December 2026',
    intro:
      'Coming home is happy news, and the equipment that comes too can surprise a child. Explain it before the baby arrives if you can. Your care team’s instructions always come first.',
    words: [
      { term: 'Oxygen', say: 'Oxygen is part of the air we all breathe. Our baby needs some extra right now.' },
      { term: 'Nasal cannula (say “CAN-you-la”)', say: 'This little tube sits under the baby’s nose and brings the extra oxygen.' },
      { term: 'Tank or concentrator', say: 'This is where the extra oxygen comes from. The tank can go with us. The concentrator is a machine that plugs into the wall.' },
      { term: 'Pulse oximeter', say: 'This little light on the baby’s hand or foot checks the baby’s oxygen. It can beep to tell a grown-up to look.' },
    ],
    questions: [
      { ask: 'Can I hold the baby?', say: 'Yes, when a grown-up is sitting with you and helping with the tube.' },
      { ask: 'Can I catch it?', say: 'No. You can’t catch needing oxygen from the baby.' },
      { ask: 'Will the baby always need it?', say: 'Every baby is different. The doctors will help us know if and when the baby can stop.' },
      { ask: 'Why does the baby get all the attention?', say: 'The baby needs a lot of help right now. You still matter just as much. Let’s pick a time that is just for us.' },
    ],
    tips: {
      heading: 'House rules for kids',
      items: [
        'The tube is not a toy. We don’t pull it, step on it, or play with it.',
        'We look down and step over the tubing.',
        'Only grown-ups touch the tank, the machine, and the buttons.',
        'If something beeps or the tube comes off, get a grown-up right away.',
        'We wash our hands before we touch the baby.',
      ],
    },
    safety: {
      heading: 'Oxygen safety for grown-ups',
      items: [
        'No smoking or vaping in the home or anywhere near the baby or the oxygen. Oxygen makes fires start more easily and burn faster.',
        'Keep the baby and all oxygen tanks at least 6 feet from flames, stoves, heaters, fireplaces, and pilot lights.',
        'Don’t use petroleum jelly, rubbing alcohol, hand sanitizer, or spray cans near the baby while oxygen is on.',
        'Secure tanks so they can’t fall, and check that smoke detectors work.',
        'Don’t change the oxygen setting unless your care team has told you to.',
      ],
      urgent:
        'Follow the emergency plan from your care team. Call 911 right away if your baby is not breathing, can’t be woken, or has blue or gray lips, skin, or nails.',
    },
    kidPrompt: 'Draw our family with the baby at home',
    bookSlugs: ['our-respiratory-adventure', 'the-abilities-in-me-tracheostomy', 'a-trach-baby-story', 'what-about-me-when-brothers-and-sisters-get-sick'],
    sources: [
      { label: 'American Academy of Pediatrics, HealthyChildren.org: When Your Baby Needs Oxygen At Home', href: 'https://www.healthychildren.org/English/ages-stages/baby/preemie/Pages/When-Baby-Needs-Oxygen-At-Home.aspx' },
      { label: 'Children’s Healthcare of Atlanta: Managing home oxygen after leaving the NICU (PDF)', href: 'https://www.choa.org/-/media/Files/Childrens/teaching-sheets/managing-home-oxygen-after-leaving-the-nicu.ashx' },
    ],
  },
  {
    slug: 'explaining-feeding-tubes-to-kids',
    title: 'Explaining a Feeding Tube to Brothers, Sisters, and Friends',
    seoTitle: 'How to Explain a Feeding Tube to Kids',
    description:
      'A free printable guide for explaining a G-tube or NG tube to siblings, classmates, and friends, with simple words and answers to common questions.',
    summary: 'Kid-friendly words for G-tubes and NG tubes, plus answers for curious siblings and classmates.',
    topics: ['feeding-tubes', 'siblings'],
    updated: 'December 2026',
    intro:
      'Children notice a feeding tube and ask about it out loud. That is normal. A calm, short answer usually helps more than a long one. If the child with the tube is old enough, ask what they want other people to know.',
    words: [
      { term: 'Feeding tube', say: 'People can get food in different ways. This tube takes food, water, or medicine right to the tummy.' },
      { term: 'NG tube', say: 'This tube goes in through the nose and down to the tummy. Tape on the cheek helps it stay put.' },
      { term: 'G-tube or “button”', say: 'This tube goes through a small opening in the belly, right into the tummy. Some kids call it a button.' },
      { term: 'Feeding pump', say: 'This machine sends the food through the tube slowly.' },
    ],
    questions: [
      { ask: 'Does it hurt?', say: 'It can be sore when it is new or if it gets pulled. That is why we are gentle around it.' },
      { ask: 'Can they still eat food?', say: 'Some kids with tubes eat by mouth too, and some don’t. Always ask a grown-up before you share food.' },
      { ask: 'Did they do something wrong?', say: 'No. A feeding tube is not a punishment, and it is nobody’s fault. It helps their body get what it needs.' },
      { ask: 'Can we still play?', say: 'Yes. Ask what they want to play, and be careful not to pull on the tube.' },
    ],
    tips: {
      heading: 'Ways to help it feel normal',
      items: [
        'Let siblings sit in at feeding time and talk about their day.',
        'Give siblings a small job, such as choosing the book to read during a feed.',
        'Put a pretend tube on a doll or stuffed animal and let children play it out.',
        'Teach one simple rule: we don’t pull the tube or put anything in it.',
        'If the tube comes out or something looks wrong, children should get a grown-up right away.',
        'Before a school talk, agree with your child on what to share and what to keep private.',
      ],
    },
    kidPrompt: 'Draw a stuffed animal with a feeding tube',
    bookSlugs: ['my-brother-has-two-belly-buttons', 'my-belly-has-two-buttons', 'tubie-kids-like-me', 'the-day-i-got-my-ng-tube'],
    sources: [
      { label: 'St. Jude, Together: Feeding Tubes for Nutrition Support', href: 'https://together.stjude.org/en-us/medical-care/clinical-nutrition/feeding-tubes-for-nutrition-support.html' },
      { label: 'Nationwide Children’s Hospital: Getting a Feeding Tube', href: 'https://www.nationwidechildrens.org/family-resources-education/health-wellness-and-safety-resources/helping-hands/getting-a-feeding-tube' },
    ],
  },
];

export const getGuidesForTopic = (topicSlug: string) => guides.filter((guide) => guide.topics.includes(topicSlug));
export const guidePdfPath = (guide: Guide) => `/downloads/${guide.slug}.pdf`;
