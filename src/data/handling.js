// Which fish can hurt you, how, and what to do about it. The Rules page shows
// the groups that match the selected location's species.
export const HAZARDS = [
  {
    id: 'catfish',
    icon: '🐱',
    title: 'Catfish: three stiff spines',
    species: ['Channel Catfish', 'Blue Catfish', 'Flathead Catfish'],
    danger: 'One sharp spine on the back fin and one on each side fin. They lock straight out, and a catfish thrashes its head side to side, which drives them into your hand. The whiskers are harmless.',
    how: 'Let it stop thrashing first. Slide your hand up from the belly behind the side fins, or grip a bigger one by the lower jaw with a glove or lip gripper. Small catfish have the sharpest spines.',
  },
  {
    id: 'spiny-fins',
    icon: '🦔',
    title: 'Sunfish, bass, crappie and perch: spiny top fin',
    species: ['Bluegill', 'Redear Sunfish', 'Green Sunfish', 'Pumpkinseed', 'Rock Bass', 'Crappie', 'Largemouth Bass', 'Smallmouth Bass', 'Spotted Bass', 'White Perch', 'Yellow Perch', 'Freshwater Drum'],
    danger: 'The front of the top fin is a row of needles that stands up when the fish is scared.',
    how: 'Wet your hand and slide it from the head toward the tail so the fin folds flat. Hold bass by the lower lip: their teeth feel like sandpaper.',
  },
  {
    id: 'gill-plates',
    icon: '🔪',
    title: 'Striped bass, white bass and sauger: sharp gill covers',
    species: ['Striped Bass', 'White Bass', 'Sauger', 'Walleye'],
    danger: 'The edges of the gill covers can slice a finger when the fish shakes. Sauger and walleye also have real teeth.',
    how: 'Keep fingers away from the gill covers, and never put a finger in a sauger or walleye mouth. Hold it across the back behind the head, and use pliers for the hook.',
  },
  {
    id: 'teeth',
    icon: '🦷',
    title: 'Pickerel, snakehead and gar: teeth',
    species: ['Chain Pickerel', 'Northern Snakehead'],
    danger: 'Long, sharp teeth that cut fingers and light line.',
    how: 'Never lip them. Hold behind the head and use long pliers.',
  },
  {
    id: 'carp',
    icon: '🐟',
    title: 'Common carp: saw-edged spine',
    species: ['Common Carp'],
    danger: 'The first spine on the top and bottom fins has a saw edge, and carp are heavy and strong.',
    how: 'Land it in a net and keep it low to the ground. Support the belly and keep your hands off the front of the fins.',
  },
];

export const HANDLING_BASICS = [
  'Bring needle-nose pliers, a small towel or glove, and a basic first aid kit.',
  'Control the fish before the hook. Loose treble hooks on a thrashing fish cause a lot of injuries.',
  "Keep your fingers out of the gills. It cuts you and it kills the fish.",
  'If the fish is going back, wet your hands, keep it in the water if you can, and lower it in instead of throwing it.',
  'If a hook is swallowed deep, cut the line close to it instead of digging.',
  "Look behind you before every cast, and wear glasses or sunglasses.",
  "Leave snapping turtles and snakes alone. If you hook a turtle, cut the line.",
];

export const FIRST_AID = [
  { title: 'Poked by a catfish spine', text: 'Pull out any piece you can see. Soak it in water as hot as you can comfortably stand, then scrub and rinse it with clean water. Leave it open, not taped shut. See a doctor soon, especially if the spine went deep or a piece is still in there.' },
  { title: 'Small cut or fin prick', text: 'Rinse it with clean water, wash with soap, and cover it before you keep fishing. Fish slime and pond water carry bacteria.' },
  { title: 'Get medical care', text: "Go if there is spreading redness, swelling, pus, fever, numbness, or bleeding that won't stop, or if a hook is in deep or anywhere near an eye. Ask about a tetanus shot. Call 911 for trouble breathing." },
];
