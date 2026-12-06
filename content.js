// Each section keeps a stable key for links from practice feedback.
const topics = [
  ["plants", "Plant tissues & reproduction", "Weeks 10–11", [
    ["organs", "Organs, tissues & growth", [
      ["Three organs", "Roots anchor the plant and absorb water and minerals. Stems support leaves and transport materials. Leaves capture light, make sugars and exchange gases."],
      ["Three tissue systems", "Dermal tissue covers and protects. Vascular tissue transports. Ground tissue does much of the photosynthesis, storage and support. A single organ can contain all three systems."],
      ["Cuticle", "Epidermal cells produce a waxy covering containing cutin. This covering slows evaporation from the surface."],
      ["Meristems", "Undifferentiated cells divide by mitosis and supply new cells. Growth at root and shoot tips adds length (primary growth). Lateral meristems add thickness (secondary growth)."]
    ]],
    ["veins", "Xylem & phloem", [
      ["Xylem · water and minerals", "Follow the dissolved minerals from soil to root, up the stem and into leaf veins. Water moves along this route as leaves lose water vapor."],
      ["Phloem · sugars", "Follow sugar from a source, such as a mature leaf, to a sink that uses or stores it. A fruit above the leaf and a root below it can both be sinks. Different phloem tubes can carry sugar in different directions."]
    ]],
    ["flower", "Flower parts", [
      ["Accessory parts", "The pedicel supports the flower. At its tip the receptacle holds the flower parts. Sepals form the outer ring and protect the bud. Petals lie just inside them and often attract pollinators."],
      ["Stamen · male", "Look for an anther at the end of a filament. The anther produces pollen, and the filament holds it where a visitor or the wind can pick it up."],
      ["Pistil · female", "At the top, the stigma receives pollen. A pollen tube grows down through the style toward the ovary. Inside the ovary are ovules, each containing an egg. After fertilization an ovule becomes a seed, and the ovary typically develops into a fruit."]
    ]],
    ["seeds", "Pollination, reproduction & germination", [
      ["Pollination and fertilization", "Pollination transfers pollen from an anther to a stigma. Fertilization occurs later, when a sperm cell and egg fuse in an ovule."],
      ["Self and cross", "Self-pollination transfers pollen within one plant, even between two of its flowers. Cross-pollination transfers pollen between individuals of the same species. If fertilization follows cross-pollination, the offspring inherit genes from two different plants. This generally increases genetic diversity."],
      ["Vegetative reproduction", "A strawberry runner can form a new plant from a stem. Other plants can reproduce from roots or leaves. This asexual process preserves the parent’s combination of traits, apart from mutations."],
      ["Germination", "As a seed takes up water, it swells and its metabolic activity increases. A suitable temperature allows growth, and oxygen supports cellular respiration. The embryo uses stored food before its first leaves can supply sugars."]
    ]]
  ]],
  ["leaves", "Leaves & transpiration", "Week 10", [
    ["cross-section", "Leaf cross-section", [
      ["Upper surface", "A thin waxy cuticle covers the upper epidermis. Light passes through to the palisade mesophyll, where closely packed, column-shaped cells contain many chloroplasts. Most photosynthesis takes place here."],
      ["Inside the leaf", "Spongy mesophyll has loosely arranged cells with air spaces between them. Carbon dioxide diffuses through these spaces to photosynthetic cells. Inside a vein, xylem delivers water and phloem carries sugars to sinks."],
      ["Lower surface", "The lower epidermis often contains stomata. Each stoma is a pore bordered by two guard cells. Look for the pore between them when labeling a leaf section."]
    ]],
    ["external", "External leaf parts", [
      ["Blade and margin", "The blade is the broad, light-catching part. Follow its outer edge to trace the margin."],
      ["From blade to stem", "The petiole is the stalk connecting the blade to the stem. Where the petiole meets the stem, some plants have small, paired appendages called stipules."]
    ]],
    ["stomata", "Stomata, guard cells & water loss", [
      ["Water’s route", "Xylem supplies liquid water to the leaf. Water evaporates from moist cell walls into air spaces, then diffuses out as vapor, mainly through stomata. This loss of water vapor is transpiration."],
      ["Open pore", "When the guard cells gain water and become turgid, the pore opens. During net photosynthesis carbon dioxide enters while oxygen and water vapor can leave."],
      ["Closed pore", "When guard cells lose water and turgor, the pore closes. On a hot, dry day this conserves water and helps prevent wilting. The trade-off is reduced carbon dioxide uptake."]
    ]]
  ]],
  ["roots", "Roots, stems & tropisms", "Week 10", [
    ["systems", "Root jobs & root systems", [
      ["Four jobs", "Roots anchor the plant, absorb water and dissolved minerals, conduct them toward the stem and store food. Root hairs increase the area touching soil water. A carrot’s thick root stores reserves."],
      ["Taproot", "The original primary root grows into a dominant central root with smaller secondary roots branching off it. Carrots and parsnips are class examples."],
      ["Fibrous roots", "Many slender roots of similar thickness spread from the base of the shoot. Grass is the class example."]
    ]],
    ["stems", "Stem functions", [
      ["Support and transport", "A stem holds leaves up to light and supports flowers and fruits. Its xylem and phloem connect roots, leaves and other organs."],
      ["Storage", "Some stems store food or water. A potato tuber stores starch. Compare it with a carrot, which stores food in a root."]
    ]],
    ["tropisms", "Light & gravity responses", [
      ["Phototropism · light", "A shoot growing toward a window shows positive phototropism. A tropism is directional growth in response to a stimulus."],
      ["Gravitropism · gravity", "After a pot tips over, new root growth curves downward, toward gravity (positive gravitropism). Shoots usually grow upward, away from gravity (negative gravitropism). Geotropism is another name for gravitropism."]
    ]]
  ]],
  ["bacteria", "Bacteria", "Week 14", [
    ["shapes", "Cell structure & shapes", [
      ["Prokaryotic cell", "A bacterium has DNA and ribosomes. Its DNA occupies a region without a membrane-bound nucleus. A cell wall generally provides shape and protection. Some bacteria use flagella for movement or pili for attachment."],
      ["Three silhouettes", "Coccus (plural cocci) describes a sphere. Bacillus (bacilli) describes a rod. Spirillum (spirilla) describes a spiral. Name the shape of one cell even when several are grouped together."]
    ]],
    ["division", "Binary fission & conjugation", [
      ["Binary fission · cell number increases", "One cell copies its DNA and splits into two daughter cells. Each receives a copy. Their genetic information is usually identical unless a mutation occurred."],
      ["Conjugation · DNA changes hands", "A donor passes genetic material to a recipient through direct contact. The recipient may gain a trait. The transfer itself leaves the number of cells unchanged."]
    ]],
    ["nutrition", "Growth, oxygen & nutrition", [
      ["Four growth factors", "Recall the four categories from class: moisture, suitable temperature, suitable pH and nutrients. The conditions that suit one species can differ from those of another."],
      ["Oxygen", "An obligate aerobe requires oxygen. An obligate anaerobe grows only in its absence. A facultative anaerobe can grow with or without oxygen."],
      ["Carbon and energy", "Heterotrophs obtain organic food from other sources. Autotrophs use inorganic carbon to build organic molecules. Photosynthetic bacteria use light energy. Chemosynthetic bacteria use energy from reactions involving inorganic substances."]
    ]],
    ["resistance", "Antibiotics & resistance", [
      ["What an antibiotic targets", "Antibiotics kill susceptible bacteria or slow their growth by interfering with bacterial processes. Viruses lack those targets."],
      ["Why a population changes", "A bacterium may carry a resistance trait through mutation or acquired DNA. If susceptible cells die while resistant cells survive and reproduce, a larger share of the population can inherit resistance."]
    ]]
  ]],
  ["viruses", "Viruses & immunity", "Week 14", [
    ["particles", "Virus structure & host dependence", [
      ["Core and coat", "A simple virus has genetic material, either DNA or RNA, inside a protein coat called a capsid."],
      ["Nonliving and dead", "Dead describes something once alive. The course classifies viruses as nonliving because they lack cells and independent metabolism and rely on a host cell’s machinery and materials to produce new viral particles."]
    ]],
    ["cycle", "Lytic cycle", [
      ["Read the diagram", "The virus attaches, its genetic material enters the host, and the host makes viral components. These assemble into new particles. During lytic release, the host cell breaks open and dies."],
      ["Lysogeny", "In the lysogenic cycle of a bacteriophage, viral genetic material can persist as the host divides. The host survives this stage. A later lytic cycle can lead to cell destruction."]
    ]],
    ["defenses", "White blood cells & antibodies", [
      ["Recognition", "An antigen is a marker the immune system can recognize. B cells can develop into cells that secrete antibodies, proteins that bind a specific antigen. Binding can block a virus or mark it for clearance."],
      ["Infected cells and memory", "Killer T cells can destroy infected body cells. Memory B and T cells help the body respond faster if it encounters the same antigen later."]
    ]],
    ["vaccines", "Vaccines & types of immunity", [
      ["Natural and artificial immunity", "Recovery from infection can leave immune memory. A baby can also acquire natural protection from maternal antibodies, which provide temporary protection. Vaccination is artificial immunity acquired through medical intervention."],
      ["What the vaccine supplies", "An inactivated vaccine contains virus that cannot replicate. An attenuated vaccine uses a weakened form. An mRNA vaccine supplies temporary instructions for cells to make an antigen."],
      ["What the body builds", "Exposure to the antigen stimulates a specific immune response and memory cells. On a later encounter with the same antigen, the body can respond faster."]
    ]]
  ]],
  ["protists", "Protists", "Week 13", [
    ["groups", "Groups & food strategies", [
      ["Plant-like", "Algae such as Volvox are eukaryotes with chloroplasts. They use light energy to make sugars. Euglena can photosynthesize and can also obtain organic food under some conditions."],
      ["Animal-like", "Amoeba and Paramecium are heterotrophs. They take in food from their surroundings. Like other protists, their cells have a membrane-bound nucleus."],
      ["Fungus-like", "Slime molds and water molds use organic material for food and can form spores. In class they belong with the fungus-like protists."]
    ]],
    ["movement", "Protozoan movement", [
      ["Sarcodina · Amoeba", "Broad temporary extensions called pseudopodia move the cell and surround food."],
      ["Ciliophora · Paramecium", "Many short cilia beat together to move the cell and sweep food toward the oral groove."],
      ["Zoomastigina · Trypanosoma", "One or more long flagella propel these flagellates."],
      ["Sporozoa · Plasmodium", "The fourth group in the course classification consists of parasites. The class chart lists no cilia, flagella or pseudopodia for locomotion in this group."]
    ]],
    ["malaria", "Malaria life cycle", [
      ["Mosquito to human", "During a bite, Plasmodium parasites from the infected mosquito’s salivary glands enter the blood. Their first site of multiplication in the human is the liver."],
      ["Human to mosquito", "Parasites next infect red blood cells. This stage causes symptoms as infected cells are damaged. Another mosquito takes up sexual forms during a blood meal. Development in that mosquito eventually returns parasites to its salivary glands."]
    ]]
  ]],
  ["fungi", "Fungi", "Week 12", [
    ["digestion", "Chitin & external digestion", [
      ["Kingdom traits", "Fungi are eukaryotes with chitin in their cell walls. They lack chlorophyll and are absorptive heterotrophs. Plants generally have cellulose walls and can photosynthesize."],
      ["How food enters", "A fungus releases digestive enzymes onto its food. The enzymes break large molecules into smaller ones outside the body. The fungus then absorbs the dissolved nutrients through its surface, often through hyphae."],
      ["Where food comes from", "Saprophytic fungi (saprobes) obtain nutrients from dead or decaying matter and recycle nutrients. Parasitic fungi obtain nutrients from a living host."]
    ]],
    ["hyphae", "Hyphae & mycelium", [
      ["Thread and network", "One filament is a hypha. Many intertwined hyphae form a mycelium, the main body of most fungi."],
      ["Specialized structures", "Haustoria draw nutrients from living host tissue. Stolons spread horizontally and connect groups of hyphae. In bread mold, rhizoids anchor the fungus and absorb nutrients. A sporangium is a sac where spores form."]
    ]],
    ["mushroom", "Mushroom anatomy", [
      ["Cap and stipe", "The stalk, called the stipe, supports the cap. In a gilled mushroom such as Coprinus, the gills beneath the cap bear spore-producing cells called basidia. On practice question 27 the expected broad structure is the cap."],
      ["Below the surface", "The mushroom is the reproductive fruiting body. The mycelium grows through soil, wood or another substrate, where its hyphae absorb nutrients."]
    ]],
    ["spores", "Sexual & asexual reproduction", [
      ["Three asexual forms", "A yeast cell can form a bud. A fragment of hypha can grow into a new mycelium. A fungus can also produce asexual spores, as in a bread mold’s sporangium."],
      ["Sexual reproduction", "Compatible mating types can join. Their nuclei eventually fuse, and meiosis produces genetically varied spores. A spore is a reproductive cell that can grow into a new fungus under suitable conditions."]
    ]]
  ]]
];
