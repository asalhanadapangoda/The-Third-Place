export const ABOUT_TAGLINE =
  "The Third Place is a community space built to work, create, and connect.";

export const PODCAST_SPACE = {
  id: "podcast-space",
  number: "01",
  title: "Podcast Space",
  description:
    "Step into a ready-to-record studio built for creators, storytellers, and founders. Bring your own gear or go all-in with our complete production package.",
  packages: [
    {
      name: "Space Only",
      price: "LKR 3,000",
      unit: "/ hour",
      details: "Ready-to-record studio access — bring your own gear.",
    },
    {
      name: "Full Setup",
      price: "LKR 25,000",
      unit: "complete package",
      details:
        "Includes equipment & clip-on mic setup at LKR 15,000 + editing at LKR 10,000.",
      breakdown: [
        "Equipment & clip-on mic setup: LKR 15,000",
        "Audio / video editing: LKR 10,000",
      ],
    },
  ],
};

export const SPACE_ZONES = [
  {
    id: "chess-corner",
    number: "02",
    icon: "chess",
    title: "Chess Corner",
    description:
      "Take a break from the screen and put your strategy to the test. Pull up a chair, challenge a friend—or a stranger—and enjoy a match over coffee.",
  },
  {
    id: "music-corner",
    number: "03",
    icon: "music",
    title: "Music Corner",
    description:
      "Unwind, jam, or share your sound. Our music corner is a relaxed, open space to pick up an instrument, vibe out, and connect through music.",
  },
  {
    id: "espresso-bar",
    number: "04",
    icon: "coffee",
    title: "Espresso Bar",
    description:
      "Fuel your day with freshly pulled espresso and handcrafted brews. Whether you need a morning kickstart or an afternoon recharge, the bar is always pouring.",
  },
  {
    id: "mini-library",
    number: "05",
    icon: "library",
    title: "Mini Library",
    description:
      "Slow down and get lost in a good read. Browse our curated shelves to pick up a book, spark a fresh idea, or enjoy a quiet moment between tasks.",
  },
  {
    id: "events-space",
    number: "06",
    icon: "events",
    title: "Events Space",
    description:
      "Host workshops, panel talks, community meetups, or launches in a flexible space designed to bring people and ideas together.",
  },
  {
    id: "neighbours-nook",
    number: "07",
    icon: "neighbours",
    title: "Neighbours Nook",
    description:
      "A cozy, welcoming spot built for casual conversations and spontaneous connections. Drop by, say hello, and meet the people who make the community tick.",
  },
  {
    id: "meeting-space",
    number: "08",
    icon: "meeting",
    title: "Meeting Space",
    description:
      "Need a focused setting for a client pitch, team brainstorm, or strategy session? Book our dedicated meeting space for productive, distraction-free discussions.",
  },
  {
    id: "coworking-corner",
    number: "09",
    icon: "coworking",
    title: "Coworking Corner",
    description:
      "Plug in and get things done. Built for freelancers, remote workers, and founders, our coworking corner offers the right balance of focus and community energy.",
  },
  {
    id: "gaming-corner",
    number: "10",
    icon: "gaming",
    title: "Gaming Corner",
    description:
      "Switch gears and play. Whether you're jumping into a quick match or gathering a group to unwind, the gaming corner is your spot to recharge and have fun.",
  },
];

export const RESIDENT_STARTUPS = {
  title: "Resident Startups",
  description:
    "Home to growing teams and builders, including Elexi, CRIS, and The Day Notes.",
  names: ["Elexi", "CRIS", "The Day Notes"],
};

export const COMMUNITY_PARTNERS = {
  title: "Community Partners",
  description:
    "Proudly collaborating with Startup Grind and other ecosystem partners.",
  names: ["Startup Grind", "TRACE Expert City Ecosystem"],
};
