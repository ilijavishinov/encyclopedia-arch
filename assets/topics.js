// Site settings: written by tools/new_site.py (JSON between the SITE markers; the tools read it too).
//   title, brand (topbar HTML), tagline, key (prefix of the browser's saved settings), timeline (true, false, or
//   { segs: [[from, to, share], ...], ticks: [...], eras: [[from, to, "name"], ...] }), python, safetyFirst
window.SITE = /*SITE*/{
  "title": "Interactive Building Atlas",
  "brand": "Interactive <span>Building</span> Atlas",
  "tagline": "How buildings stand up, keep out the weather and get built: construction and architecture, one idea per page, each with a live lab.",
  "key": "arch",
  "timeline": true,
  "python": false,
  "safetyFirst": false,
  "skill": "arch-page",
  "subject": "Construction and architecture: loads and structures, materials, building physics, services, construction and the history of architecture",
  "github": "ilijavishinov"
}/*SITE*/;

// Areas in learning order: written by tools/import_curriculum.py from research/curriculum.md (JSON between the CATS markers).
//   key: { name, short (timeline lanes and buttons), dir (folder under topics/), color (theme series slot "s1".."s8") }
window.CATS = /*CATS*/{
  "loads": {"name": "Forces, loads & load paths", "short": "Forces, loads", "dir": "01-forces-loads", "color": "s1"},
  "mat": {"name": "Materials & how they behave", "short": "Materials", "dir": "02-materials", "color": "s2"},
  "elem": {"name": "Beams, columns & trusses", "short": "Beams, columns", "dir": "03-beams-columns-trusses", "color": "s3"},
  "form": {"name": "Arches, cables, shells & domes", "short": "Arches", "dir": "04-arches-cables-shells", "color": "s4"},
  "geo": {"name": "Foundations & soils", "short": "Foundations", "dir": "05-foundations-soils", "color": "s5"},
  "dyn": {"name": "Earthquakes & wind", "short": "Earthquakes & wind", "dir": "06-earthquakes-wind", "color": "s6"},
  "phys": {"name": "Heat, air & moisture", "short": "Heat, air", "dir": "07-heat-air-moisture", "color": "s7"},
  "lux": {"name": "Light & sound", "short": "Light & sound", "dir": "08-light-sound", "color": "s8"},
  "env": {"name": "Building envelope & roofs", "short": "Building envelope", "dir": "09-envelope-roofs", "color": "s1"},
  "mep": {"name": "Building services & fire safety", "short": "Building services", "dir": "10-services-fire", "color": "s2"},
  "build": {"name": "Construction methods & management", "short": "Construction", "dir": "11-construction", "color": "s3"},
  "sust": {"name": "Sustainability & climate design", "short": "Sustainability", "dir": "12-sustainability", "color": "s4"},
  "design": {"name": "Architectural design concepts", "short": "Architectural", "dir": "13-design-concepts", "color": "s5"},
  "hist": {"name": "History & styles as design ideas", "short": "History", "dir": "14-history-styles", "color": "s6"},
  "urban": {"name": "Urban design basics", "short": "Urban design", "dir": "15-urban-design", "color": "s7"}
}/*CATS*/;

// Registry of every topic page, appended by tools/newpage.py. Array order = the learning path (prev/next links).
// Area `dir` = its folder: topics/<dir>/<slug>/ holds the page (index.html) and, on sites with Python, its script.
// `year` (or null) places the page on the timeline; `who` and `paper` are the historical anchors (may be empty).
window.TOPICS = [
  { slug: "load-paths", cat: "loads", year: null, title: "How a building stands up: load paths",
    who: "", paper: "",
    blurb: "Every load travels from where it lands through slab, beam, column and wall down to the soil; break one link of that chain and the part above has to find another way down, or fall." },
  { slug: "equilibrium", cat: "loads", year: -250, title: "Equilibrium & free-body diagrams",
    who: "Archimedes (c. 250 BCE); Simon Stevin (1586)", paper: "On the Equilibrium of Planes (c. 250 BCE); De Beghinselen der Weeghconst (1586)",
    blurb: "A structure at rest has forces that add up to zero and moments that add up to zero, so cutting a piece free and balancing it gives every unknown support force." },
  { slug: "tributary-load-takedown", cat: "loads", year: null, title: "Tributary areas & load takedown",
    who: "", paper: "",
    blurb: "Each column carries the patch of floor nearest to it, and its load piles up floor by floor on the way down, so the footing carries the sum of every floor above." },
  { slug: "stress-strain", cat: "mat", year: 1678, title: "Stress, strain & stiffness",
    who: "Robert Hooke (1678); Thomas Young (1807)", paper: "Lectures de Potentia Restitutiva, or of Spring (1678)",
    blurb: "Stress is force per area, strain is stretch per length, and Young's modulus links them, so how stiff a material is and how strong it is are two different questions." },
  { slug: "stress-strain-curves", cat: "mat", year: 1862, title: "Stress–strain curves: ductile and brittle",
    who: "David Kirkaldy (1862)", paper: "Results of an Experimental Inquiry into the Tensile Strength and other Properties of various kinds of Wrought-Iron and Steel (1862)",
    blurb: "Every material starts out springy, but then mild steel yields and stretches a quarter of its length before it breaks, while glass, concrete and timber in tension snap with no warning; that difference is ductility." },
  { slug: "shear-moment-diagrams", cat: "elem", year: null, title: "Shear force & bending moment diagrams",
    who: "Galileo Galilei (1638); Claude-Louis Navier (1826); Karl Culmann (1866)", paper: "",
    blurb: "Cut a beam anywhere, balance the piece, and you get the shear force and bending moment there: their diagrams show where a beam works hardest." },
  { slug: "bending-stress", cat: "elem", year: 1826, title: "Bending stress & section shape",
    who: "Charles-Augustin de Coulomb (1773); Claude-Louis Navier (1826)", paper: "Résumé des leçons données à l'École des Ponts et Chaussées (1826)",
    blurb: "Bending squeezes one face of a beam and stretches the other; the stress grows with distance from the middle, so material far out, as in an I-beam, does the most work." },
  { slug: "beam-deflection", cat: "elem", year: 1750, title: "Beam deflection & stiffness",
    who: "Jacob Bernoulli (1694); Leonhard Euler (1744); Claude-Louis Navier (1826)", paper: "",
    blurb: "How far a beam sags grows with the fourth power of its span and falls with its stiffness E times I: double the span and it sags sixteen times as much." },
  { slug: "column-buckling", cat: "elem", year: 1744, title: "Columns & buckling",
    who: "Leonhard Euler (1744)", paper: "Methodus inveniendi lineas curvas, appendix De curvis elasticis (1744)",
    blurb: "A slender column fails by bowing sideways at Euler's critical load, which falls with the square of its length; a short, stocky column crushes instead." },
  { slug: "reinforced-concrete", cat: "mat", year: 1867, title: "Reinforced concrete",
    who: "Joseph-Louis Lambot (1848); Joseph Monier (1867); François Hennebique (1892)", paper: "",
    blurb: "Concrete cracks under a small pull, so steel bars placed where the tension is carry it, turning a brittle material into a strong, ductile beam." },
  { slug: "truss-method-of-joints", cat: "elem", year: 1847, title: "Trusses: the method of joints",
    who: "Squire Whipple (1847)", paper: "A Work on Bridge Building (Utica, 1847)",
    blurb: "In a pin-jointed truss every member only pulls or pushes along its own line, and balancing the forces joint by joint finds them all." },
  { slug: "funicular-shapes", cat: "form", year: 1675, title: "Funicular shapes: hanging chains & inverted arches",
    who: "Robert Hooke (1675)", paper: "A Description of Helioscopes, and Some Other Instruments (London, 1675)",
    blurb: "A hanging chain finds the pure-tension shape for its loads; turned upside down, the same shape is an arch in pure compression." },
  { slug: "arches-thrust-line", cat: "form", year: null, title: "Arches & the line of thrust",
    who: "Robert Hooke (1675), Charles-Augustin Coulomb (1773), Jacques Heyman (1966)", paper: "J. Heyman, \"The stone skeleton\", International Journal of Solids and Structures (1966)",
    blurb: "A masonry arch stands as long as a line of thrust fits inside its thickness; push the line out with a load and hinges form and it collapses." },
  { slug: "bearing-capacity", cat: "geo", year: 1943, title: "Bearing capacity",
    who: "Karl Terzaghi (1943), after Ludwig Prandtl (1921)", paper: "Theoretical Soil Mechanics (Wiley, New York, 1943)",
    blurb: "Soil under an overloaded footing fails by a wedge that shoves soil sideways and up; its capacity grows with friction, cohesion, footing width and depth." },
  { slug: "consolidation", cat: "geo", year: 1925, title: "Settlement & consolidation",
    who: "Karl Terzaghi (1923–1925)", paper: "Erdbaumechanik auf bodenphysikalischer Grundlage (Vienna, 1925)",
    blurb: "Clay under a new load settles slowly as water squeezes out of its pores, and the time grows with the square of the drainage path." },
  { slug: "natural-period", cat: "dyn", year: null, title: "Vibration: mass, stiffness & natural period",
    who: "", paper: "",
    blurb: "A building sways back and forth at its own natural period, set by its mass and stiffness: about a tenth of a second per storey." },
  { slug: "lateral-systems", cat: "dyn", year: null, title: "Lateral systems: braces, shear walls & moment frames",
    who: "", paper: "",
    blurb: "Buildings stand up to wind and earthquakes with diagonal braces, solid shear walls or rigid-jointed frames, which differ hugely in stiffness and openness." },
  { slug: "u-values", cat: "phys", year: 1822, title: "Insulation, R-values & U-values",
    who: "Joseph Fourier (1822)", paper: "Théorie analytique de la chaleur (1822)",
    blurb: "The thermal resistances of a wall's layers add up, the U-value is one over the total, and the temperature drops mostly across the insulation." },
  { slug: "glaser-condensation", cat: "phys", year: 1959, title: "Condensation in walls: the Glaser method",
    who: "Helmut Glaser (1959)", paper: "Graphisches Verfahren zur Untersuchung von Diffusionsvorgängen, Kältetechnik (1959)",
    blurb: "Water vapour diffuses from the warm, humid inside towards the cold outside, and where its pressure reaches the saturation pressure inside a wall, it condenses." },
  { slug: "daylight-factor", cat: "lux", year: null, title: "Daylight factor & room depth",
    who: "", paper: "",
    blurb: "Daylight inside is a small fraction of the light outdoors under an overcast sky, and it falls fast with distance from the window, so deep rooms are dark at the back." },
  { slug: "reverberation-time", cat: "lux", year: 1900, title: "Reverberation time",
    who: "Wallace Clement Sabine (1895–1900)", paper: "Architectural Acoustics: Reverberation (1900)",
    blurb: "Sound in a room dies away as its surfaces absorb it: the time to fall 60 decibels grows with the room's volume and falls with its total absorption." },
  { slug: "control-layers", cat: "env", year: null, title: "Control layers: water, air, vapour & heat",
    who: "N. B. Hutcheon, G. K. Garden, A. G. Wilson (NRC Canada, 1961–1964); J. Lstiburek", paper: "The Perfect Wall (Building Science Insight 001, 2010)",
    blurb: "A good envelope has four continuous control layers, for rain, air, vapour and heat; most failures happen where one of them is broken at a joint, a window or a penetration." },
  { slug: "ventilation-co2", cat: "mep", year: null, title: "Ventilation: air changes & CO2",
    who: "", paper: "",
    blurb: "People breathe out carbon dioxide and water vapour, and the rate of fresh outdoor air decides how high their concentration climbs in a room." },
  { slug: "egress", cat: "mep", year: null, title: "Means of escape & egress",
    who: "", paper: "",
    blurb: "Escape routes are sized so that everyone can get out before conditions become untenable: travel distance, exit width and the flow of people through doors set the time it takes." },
  { slug: "critical-path", cat: "build", year: 1957, title: "Critical path method",
    who: "James E. Kelley Jr. (Remington Rand) and Morgan R. Walker (DuPont), 1957", paper: "Critical-Path Planning and Scheduling (1959)",
    blurb: "The longest chain of dependent tasks sets a project's length; tasks off that chain have float, time they can slip without delaying the finish." },
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
