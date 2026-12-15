// Coordinates use the same 600 × 400 drawing space as the displayed illustration.
// The leader ends at the structure. Its number sits clear of the teaching detail.
function label(term, meaning, clue, target, badge) {
  return { term, meaning, clue, target, badge };
}
const plates = {
  virus: {
    title: "Inside a simple virus", source: "Week 14 · Bacteria and viruses lecture slide 26",
    alt: "An angular model has an outer layer of repeating green units around one strand of genetic material.",
    challenge: "Name the two parts. Which carries genetic information, and why does the virus still need a host cell?",
    points: [
      label("Capsid", "Protein subunits form the coat around viral genetic material.", "One of the repeating green units in the outer coat.", [172, 173], [70, 150]),
      label("Genetic material", "The strand represents RNA in this model. Other viruses have a DNA core. A host cell supplies the machinery to make new viral particles.", "The curved gold strand exposed inside the coat.", [369, 183], [521, 150])
    ]
  },
  flower: {
    title: "Inside a flower", source: "Week 11 · Flower dissection and plant reproduction slides 14–18",
    alt: "A flower cut lengthwise with pollen-bearing stalks around a tall central structure and small bodies enclosed at its base.",
    challenge: "Trace a grain of pollen from the part that produces it to the part that receives it. Where would fertilization happen later?",
    points: [
      label("Anther", "Produces pollen at the tip of a filament. Together, the anther and filament make up a stamen.", "A yellow pollen-bearing head on a slender stalk beside the central structure.", [173, 55], [101, 28]),
      label("Stigma", "Receives pollen at the top of the pistil.", "The broad, irregular tip of the single central structure.", [298, 20], [322, 58]),
      label("Style", "Connects the stigma to the ovary. A pollen tube can grow through it.", "The long central column beneath the broad tip.", [298, 130], [342, 112]),
      label("Ovule", "Contains an egg. After fertilization the ovule develops into a seed.", "One small, pale oval inside the swollen base of the central structure.", [307, 258], [424, 250]),
      label("Petal", "The broad colored part can attract pollinators.", "One broad purple part on the outside of the flower.", [115, 194], [35, 143]),
      label("Sepal", "Protects the developing flower bud.", "A green, pointed structure immediately beneath the purple parts.", [174, 260], [93, 303]),
      label("Filament", "Supports the anther.", "The thin stalk directly below a pollen-bearing head.", [200, 115], [86, 84]),
      label("Ovary", "The enlarged base of the pistil encloses the ovules. After fertilization the ovary typically develops into a fruit.", "The outer wall of the swollen chamber containing the pale ovals.", [326, 281], [433, 330]),
      label("Receptacle", "The enlarged end of the flower stalk where the flower parts attach.", "The widened green base where the flower joins the stalk.", [292, 327], [210, 350]),
      label("Pedicel", "The stalk that supports the flower.", "The narrow green stalk below the widened base.", [292, 374], [358, 374])
    ]
  },
  leaf: {
    title: "A leaf in cross-section", source: "Week 10 · Leaf anatomy lab and plant anatomy slides 23–28",
    alt: "A section through a leaf shows a thin upper surface, tall tightly packed cells, air spaces among loose cells, a vein and a pore below.",
    challenge: "Find the cells that capture most light, the spaces carbon dioxide travels through and the pore where water vapor leaves.",
    points: [
      label("Cuticle", "A waxy covering containing cutin limits water loss. The upper epidermis lies immediately below it.", "The thin pale covering at the upper edge of the leaf.", [155, 69], [104, 22]),
      label("Palisade mesophyll", "Closely packed cells containing many chloroplasts carry out most photosynthesis.", "A tall, tightly packed cell just below the upper surface.", [149, 132], [35, 127]),
      label("Spongy mesophyll", "The air spaces among these loosely arranged cells allow gases to diffuse.", "A rounded, irregular cell beside large open air spaces.", [171, 265], [35, 228]),
      label("Vein (vascular bundle)", "The bundle contains both xylem and phloem. Trace the outline around both tissues.", "The rim of the entire bundle containing two groups of tubes.", [487, 231], [566, 227]),
      label("Guard cells", "Two guard cells flank the pore. Changes in their turgor open or close it.", "One of the two green curved cells bordering a narrow opening in the lower surface.", [246, 335], [279, 380]),
      label("Upper epidermis", "The protective layer of cells beneath the cuticle admits light to the mesophyll.", "One of the box-shaped cells just under the thin waxy covering.", [106, 73], [35, 62]),
      label("Lower epidermis", "This layer protects the underside of the leaf and often contains stomata.", "One of the flattened cells along the lower edge.", [150, 316], [104, 362]),
      label("Stoma (pore)", "Carbon dioxide can enter and water vapor can leave through the opening between two guard cells. The pore is shown face-on here.", "The narrow dark opening between the two curved cells, shown face-on.", [235, 336], [204, 381]),
      label("Xylem", "Carries water and dissolved minerals into the leaf. In this vein the xylem is on the upper side.", "One of the larger pink tube openings in the upper part of the vein.", [453, 228], [553, 167]),
      label("Phloem", "Carries sugars from a source to a sink. In this vein the phloem is below the xylem.", "The group of smaller green cells in the lower part of the vein.", [452, 260], [555, 292])
    ]
  },
  external: {
    title: "Follow the leaf to its stem", source: "Week 10 · Plant anatomy slide 20",
    alt: "One broad, toothed leaf joins a woody twig by a slender stalk with two small pointed appendages at its base.",
    challenge: "Start at the blade. Follow its stalk until you reach the twig and find the small appendages at the junction.",
    points: [
      label("Blade", "The broad surface intercepts sunlight.", "The broad, flat green surface.", [389, 150], [515, 144]),
      label("Petiole", "The leaf stalk joins the blade to the stem.", "The thin stalk between the blade and the woody twig.", [186, 277], [112, 244]),
      label("Stipules", "These small appendages occur at the base of the petiole.", "One of the two pointed green appendages beside the junction with the twig.", [112, 311], [59, 274]),
      label("Stem", "The woody twig supports the leaf.", "The woody twig below the junction with the green stalk.", [148, 366], [204, 369]),
      label("Margin", "The outer edge of the leaf blade. This leaf has a toothed margin.", "The toothed edge of the blade.", [514, 176], [560, 205])
    ]
  },
  roots: {
    title: "Two root systems", source: "Week 10 · Plant anatomy slides 29–32",
    alt: "One plant has a thick central root tapering downward. The other has a fan of similarly slender roots.",
    challenge: "Ignore the leaves. What visible difference lets you name the two systems?",
    points: [
      label("Taproot system", "A dominant primary root has smaller side branches.", "The thicker central root of the plant on the left.", [150, 230], [74, 218]),
      label("Fibrous root system", "Many slender roots spread from the base of the shoot.", "The cluster of similarly thin roots below the grass on the right.", [439, 257], [537, 279])
    ]
  },
  shapes: {
    title: "Name the bacterial shapes", source: "Week 14 · Bacteria and viruses lab and lecture slide 6",
    alt: "Three groups of cells, left to right: round cells, short straight rods with rounded ends, and long wavy cells.",
    challenge: "Name one cell in each group. Then give the plural for a group of that shape.",
    points: [
      label("Coccus · cocci", "Look for round individual cells.", "One spherical cell in the left group.", [99, 194], [59, 144]),
      label("Bacillus · bacilli", "An individual rod is elongated and straight.", "One short, straight cell with rounded ends in the middle group.", [308, 201], [344, 166]),
      label("Spirillum · spirilla", "The cell body curves through several turns.", "One long, curved cell in the group on the right.", [475, 211], [503, 254])
    ]
  },
  protists: {
    title: "Read the cell outline", source: "Week 13 · Protist lab and lecture slides 5–10",
    alt: "Two single cells. The left cell has broad irregular extensions. The right cell is slipper-shaped with a fringe of tiny hairs.",
    challenge: "Identify the structure that moves each cell. Which of those structures can also surround food?",
    points: [
      label("Amoeba · pseudopodium", "A pseudopodium is a temporary extension used for movement and capturing food. The plural is pseudopodia.", "A broad lobe projecting from the edge of the irregular cell on the left.", [112, 59], [63, 26]),
      label("Paramecium · cilia", "These short projections beat together along the cell surface.", "The fringe of short hairs around the slipper-shaped cell on the right.", [463, 115], [515, 84])
    ]
  },
  mushroom: {
    title: "Above and below a mushroom cap", source: "Week 12 · Fungi lab and lecture slide 19",
    alt: "A mushroom cut away on one side shows ridges below the cap and a stalk connected to fine threads in leaf litter.",
    challenge: "Locate the spore-producing surface and the feeding network. How are their jobs different?",
    points: [
      label("Cap", "The cap supports and shelters the spore-producing surface.", "The smooth upper surface of the mushroom.", [228, 58], [133, 37]),
      label("Gills", "Spore-producing cells called basidia line the gills beneath the cap.", "The thin ridges radiating beneath the cap.", [361, 77], [487, 73]),
      label("Stipe", "The stalk supports the cap above the substrate.", "The stalk between the cap and the leaf litter.", [292, 174], [184, 163]),
      label("Mycelium", "The network of hyphae in the substrate digests food externally and absorbs nutrients.", "The fine branching threads that extend through the leaf litter.", [365, 324], [469, 353])
    ]
  }
};

const sectionFigures = {
  flower: "flower", "cross-section": "leaf", external: "external", systems: "roots",
  shapes: "shapes", particles: "virus", movement: "protists", mushroom: "mushroom"
};

const topicGuides = {
  plants: ["What happens between pollen landing and a seed beginning to grow?", "5–7 and 16–18"],
  leaves: ["How does a leaf admit carbon dioxide while conserving water?", "9, 19 and 26"],
  roots: ["How do roots and shoots grow in the direction that helps the plant?", "8 and 20"],
  bacteria: ["Which clues describe a bacterium’s shape, and which tell you how it lives?", "1, 2, 10 and 21"],
  viruses: ["Why does viral reproduction require a host, and how can the body recognize the virus later?", "3, 11, 12, 23 and 24"],
  protists: ["What can a protist’s movements tell you about how it gets food?", "13, 14, 22 and 28"],
  fungi: ["If the mushroom is the reproductive structure, where does the fungus feed?", "4, 15, 25 and 27"]
};

const modelAnswers = {
  plants: "The pedicel supports the receptacle, where the sepals, petals, stamens and pistil attach. On each stamen a filament holds an anther. Pollen travels from anther to stigma. A pollen tube carries sperm through the style to an ovule in the ovary. After fertilization the ovule develops into a seed. With moisture, oxygen and a suitable temperature the embryo can resume growth.",
  leaves: "Water arrives through the vein’s xylem, evaporates inside the leaf and diffuses out through stomata. On a hot, dry day guard cells can close the pores, reducing both water loss and carbon dioxide uptake. In your sketch, show cuticle, epidermis, palisade, spongy tissue, vein and the pore between two guard cells.",
  roots: "A taproot has one dominant root. A fibrous system has many similarly sized roots. Roots anchor and absorb, while stems support leaves and transport materials. After tipping, roots curve toward gravity and shoots curve away from it.",
  bacteria: "Cocci are spheres, bacilli are rods and spirilla are spirals. In fission, one cell copies its DNA and becomes two cells. In conjugation a donor transfers DNA to a recipient, so the recipient can gain a trait while the cell count stays the same.",
  viruses: "Attachment, entry, replication and transcription, assembly, then release by lysis. Antibodies bind viral antigens, killer T cells destroy infected cells and memory cells support a faster response on later exposure.",
  protists: "Amoeba uses pseudopodia (Sarcodina), Paramecium uses cilia (Ciliophora), and Trypanosoma uses a flagellum (Zoomastigina). Plasmodium belongs to Sporozoa. Trace salivary glands to the human liver, then red blood cells, then sexual forms taken up by another mosquito.",
  fungi: "The cap and stipe are part of the fruiting body. Cells lining the gills under the cap produce spores. The mycelium releases enzymes and absorbs digested nutrients. Budding, fragmentation and asexual spores are the three asexual methods."
};

// Teach each tested feature and its function in the linked lesson or its numbered figure key.
const illustratedQuestions = [
  ["particles", "virus", 1, "What forms the repeating units of the marked outer coat?", "Protein", "RNA", "Cellulose", "Chitin", "The pointer ends on one of the repeating units of the outer shell. Those units are proteins that together form the capsid. The genetic material is inside that shell."],
  ["particles", "virus", 2, "This model shows a strand of RNA inside the coat. What can occupy that role in a different virus?", "DNA", "A ribosome", "A nucleus", "An antibody", "The marker points to the strand enclosed by the protein coat. This illustration represents RNA, but a different virus can carry DNA as its genetic material."],
  ["flower", "flower", 1, "Which material forms in the structure marked on this flower?", "Pollen", "Ovules", "Nectar only", "Seeds", "The marked yellow head sits at the end of a filament. It is the anther, where pollen forms before it is transferred to a stigma."],
  ["flower", "flower", 2, "What is the transfer of pollen from an anther to this marked structure called?", "Pollination", "Germination", "Fertilization", "Seed dispersal", "The pointer ends at the receptive tip of the central pistil, the stigma. Arrival of pollen here completes pollination. Fertilization occurs later inside an ovule."],
  ["cross-section", "leaf", 2, "What is the main job of the marked layer of tightly packed cells?", "Photosynthesis", "Transport of dissolved minerals", "Opening the stoma", "Production of the cuticle", "The marked cells form a closely packed columnar layer beneath the upper epidermis. They contain many chloroplasts, which explains why this layer carries out most photosynthesis."],
  ["cross-section", "leaf", 4, "Which pair of tissues would you find in this marked bundle?", "Xylem and phloem", "Palisade and spongy mesophyll", "Upper and lower epidermis", "Stigma and style", "Follow the outline of the entire marked bundle. It encloses both xylem, which brings water and minerals, and phloem, which carries sugars to sinks."],
  ["external", "external", 2, "Identify the marked stalk connecting the blade to the twig.", "Petiole", "Stipule", "Midrib", "Margin", "Trace the marked green stalk in both directions. One end meets the broad blade and the other joins the woody stem, identifying the stalk as the petiole."],
  ["external", "external", 3, "What are the small appendages beside the marker at the base of the leaf stalk?", "Stipules", "Petals", "Veins", "Root hairs", "The small pointed appendages flank the junction where the petiole meets the stem. Their position identifies them as stipules."],
  ["systems", "roots", 1, "Which feature identifies the marked plant’s root system?", "One dominant primary root", "Many equal roots arising at the shoot base", "A horizontal fungal stolon", "A leaf growing from a petiole", "The labeled plant has one thick central root with much smaller roots leaving its sides. That unequal branching pattern identifies a taproot system."],
  ["systems", "roots", 2, "Which root system does the marked grass show?", "Fibrous", "Taproot", "A single storage root", "One dominant primary root with smaller branches", "Beneath the grass, many slender roots spread from the shoot base. Their similar thickness distinguishes a fibrous system from the central taproot of the plant on the left."],
  ["shapes", "shapes", 1, "Which singular name fits one cell in the marked group?", "Coccus", "Bacillus", "Spirillum", "Hypha", "The targeted cell is round. In the teacher’s shape vocabulary one sphere is a coccus and a group of these spherical cells is called cocci."],
  ["shapes", "shapes", 2, "Which plural term fits the cells in the marked group?", "Bacilli", "Cocci", "Spirilla", "Cilia", "Each cell in the indicated group is a straight rod with rounded ends. One is a bacillus and the plural form asked for here is bacilli."],
  ["shapes", "shapes", 3, "Identify one bacterial cell of the marked shape.", "Spirillum", "Bacillus", "Coccus", "Flagellum", "Trace the body of the indicated cell through its repeated turns. That spiral outline identifies it as a spirillum."],
  ["movement", "protists", 1, "The marked cell surrounds food with changing extensions. Which course phylum fits?", "Sarcodina", "Ciliophora", "Zoomastigina", "Sporozoa", "The pointer ends on a broad extension of the irregular cell. An amoeba uses pseudopodia for movement and feeding, the features used to identify Sarcodina in class."],
  ["movement", "protists", 2, "How does the marked slipper-shaped protist propel itself?", "Beating many short cilia", "Extending broad pseudopodia", "Beating one long flagellum", "Growing hyphae", "The marked fringe consists of many short hairs around the surface of Paramecium. They are cilia, and their coordinated beating moves the cell."],
  ["mushroom", "mushroom", 2, "What happens on the ridges beneath this mushroom’s cap?", "Spore production", "Photosynthesis", "Pollen capture", "Binary fission of the mushroom", "The pointer ends on a gill beneath the cap. Spore-producing cells called basidia line these ridges, which makes the underside of the cap a reproductive surface."],
  ["mushroom", "mushroom", 4, "What is the marked network in the leaf litter called?", "Mycelium", "Stipe", "Cap", "Gill", "The threads running through the litter are hyphae. Taken together they form the feeding mycelium, while the stalk and cap above it form the fruiting body."],
  ["flower", "flower", 7, "What is the job of the marked slender stalk in the stamen?", "Supporting the anther", "Receiving pollen", "Enclosing the ovules", "Holding the entire flower on the stem", "The pointer ends on a filament. Follow it upward to the anther it holds in position, where pollen forms. The pedicel supports the whole flower."],
  ["flower", "flower", 8, "What does the marked outer chamber typically develop into after fertilization?", "Fruit", "Seed", "Pollen grain", "Stigma", "The marked wall belongs to the ovary, the chamber around the ovules. The ovary develops into a fruit, and individual fertilized ovules inside it develop into seeds."],
  ["flower", "flower", 9, "At the marked widened tip of the flower stalk, several floral parts attach. What is this structure?", "Receptacle", "Petiole", "Filament", "Stigma", "Trace the stalk upward to its enlarged tip. The floral parts attach at that tip, the receptacle. The stalk below it is the pedicel."],
  ["flower", "flower", 10, "Which part supports the entire flower at the marker?", "Pedicel", "Filament", "Style", "Anther", "The marked stalk lies below the receptacle and supports the whole flower. A filament is farther inside the flower and supports just an anther."],
  ["cross-section", "leaf", 1, "What does the marked waxy leaf covering help the plant conserve?", "Water", "Pollen", "Oxygen carried by xylem", "Stored starch in seeds", "The pointer ends on the cuticle above the epidermis. Its waxy material slows evaporation from the leaf surface."],
  ["cross-section", "leaf", 6, "Name the box-shaped cell layer immediately under the cuticle at the marker.", "Upper epidermis", "Palisade mesophyll", "Spongy mesophyll", "Lower epidermis", "You can see the thin covering above the marked row and tall palisade cells below it. That position identifies the upper epidermis."],
  ["cross-section", "leaf", 7, "Which layer contains the marked cell along the lower boundary of the leaf?", "Lower epidermis", "Upper epidermis", "Palisade mesophyll", "Xylem", "The marker ends on the outer cell row along the underside. This lower epidermis protects the leaf and contains the guard cells surrounding stomata."],
  ["cross-section", "leaf", 8, "The marker ends in a narrow gap. What passes out through it during transpiration?", "Water vapor", "Sugars in phloem", "Liquid water in xylem", "Pollen grains", "The gap is a stoma. Water evaporates inside the leaf and leaves through this pore as vapor. The two nearby guard cells control its opening."],
  ["cross-section", "leaf", 9, "Which material arrives at the leaf through the marked upper part of this vein?", "Water and dissolved minerals", "Pollen from the anther", "Sugars from this leaf to a fruit", "Water vapor from the air spaces", "The larger tube openings in this diagram are xylem. This tissue connects the leaf with water and minerals absorbed by the roots."],
  ["cross-section", "leaf", 10, "A mature leaf makes sugar for a growing fruit. Which tissue at the marker carries it?", "Phloem", "Xylem", "Epidermis", "Palisade mesophyll", "The pointer identifies the phloem in the lower part of this vein. The mature leaf is the sugar source, and the developing fruit is a sink."],
  ["flower", "flower", 0, "Which marker identifies the structure that supports the pollen-producing anther?", "Marker 7", "Marker 1", "Marker 2", "Marker 3", "Follow the slender filament up to its anther. Marker 7 touches the filament itself, while marker 1 is on the pollen-producing anther."],
  ["flower", "flower", 0, "Find the chamber that typically matures into the fruit. Which marker touches its wall?", "Marker 8", "Marker 4", "Marker 9", "Marker 10", "Marker 8 touches the ovary wall. Marker 4 points to an ovule inside that chamber, which can develop into a seed."],
  ["cross-section", "leaf", 0, "Which marker would you use to show a classmate where carbon dioxide passes between two guard cells?", "Marker 8", "Marker 5", "Marker 4", "Marker 7", "Marker 8 ends in the pore. Marker 5 ends on one of the guard cells that control the opening."],
  ["cross-section", "leaf", 0, "Which marker identifies the tissue that brings water into the leaf vein?", "Marker 9", "Marker 10", "Marker 2", "Marker 3", "Marker 9 ends on xylem in the upper part of this vein. Marker 10 is on the phloem, which transports sugars."],
  ["external", "external", 0, "Which marker would you point to when describing the margin for the leaf collection project?", "Marker 5", "Marker 1", "Marker 2", "Marker 4", "Marker 5 touches the toothed edge. Marker 1 is on the broad blade, and marker 2 is on the petiole."],
  ["mushroom", "mushroom", 0, "Which marker identifies the feeding network that can persist after the visible mushroom is gone?", "Marker 4", "Marker 1", "Marker 2", "Marker 3", "Marker 4 is in the mycelium, the network of hyphae in the substrate. The cap, gills and stipe belong to the fruiting body."]
];
