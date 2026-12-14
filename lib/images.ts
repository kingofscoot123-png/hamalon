/**
 * Curated stock photography — Mediterranean / Levantine stone, courtyard, boutique hotel.
 * Replace with on-property shoots when available.
 */
const u = (id: string, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  poster: u("photo-1600585154340-be6161a56a0c", 1920),
  exterior: u("photo-1600596542815-ffad4c1539a9"),
  courtyard: u("photo-1600607687939-ce8a6c25118c"),
  pool: u("photo-1571896349842-33c89424de2d"),
  roomSuite: u("photo-1618773928121-c32242e63f39"),
  roomPool: u("photo-1590490360182-c33abfc08a9c"),
  courtyardDining: u("photo-1414235077428-338989a2e8c0"),
  breakfast: u("photo-1533777857889-4be7c70b33f7", 1200),
  linens: u("photo-1631049307264-da0ec9d70304", 1200),
  key: u("photo-1600210492486-724fe5c67fb0", 1200),
  stone: u("photo-1513694203231-719a280e022f", 1200),
  warmLight: u("photo-1520250497591-112f2c40a3f4", 1200),
  food: u("photo-1540189549336-e6e99c3679fe", 1200),
  spa: u("photo-1540555700478-4be289fbecef", 1200),
  og: u("photo-1600585154340-be6161a56a0c", 1200),
} as const;

export const detailShots = [
  { src: images.linens, alt: "מצעים לבנים וטקסטורת פשתן בחדר אורחים" },
  { src: images.breakfast, alt: "מגש בוקר עם פירות טריים וקפה על שולחן אבן" },
  { src: images.key, alt: "מפתח מלון על משטח עץ חם" },
  { src: images.stone, alt: "תקריב אבן ירושלמית ואור שקיעה רך" },
] as const;