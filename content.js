// Each section keeps a stable key for links from practice feedback.
const topics = [
  ["plants", "Plant tissues & reproduction", "Weeks 10–11", [
    ["organs", "Organs, tissues & growth", [
      ["Three organs", "Roots anchor the plant and absorb water and minerals. Stems support leaves and transport materials. Leaves capture light, make sugars and exchange gases."],
      ["Three tissue systems", "A potato tuber contains all three systems. Dermal tissue covers its surface. Ground tissue in its interior stores starch. Vascular tissue contains the xylem and phloem that carry materials between organs. Ground tissue can also provide support or, in a leaf, carry out photosynthesis."],
      ["Cuticle", "The epidermis is part of the dermal tissue system. Its cells make a cuticle containing cutin and waxes. If this covering is damaged, water escapes more easily through the exposed surface, even when the stomata close."],
      ["Meristems", "Undifferentiated cells in a meristem divide by mitosis. Root and shoot tips supply new cells for growth in length (primary growth). Removing a shoot tip removes that shoot’s source of new tip growth. Lateral meristems add thickness (secondary growth)."],
      ["Roots supply leaves", "Root hairs absorb water from the soil. Xylem carries it up the stem into a leaf, where photosynthetic cells use some of the water to make sugars."]
    ]],
    ["veins", "Xylem & phloem", [
      ["Vascular bundle", "A leaf vein is a bundle of two transport tissues, xylem and phloem. To identify which tissue a tracer entered, follow what the tracer travels with."],
      ["Xylem · water and minerals", "Follow the dissolved minerals from soil to root, up the stem and into leaf veins. Water moves along this route as leaves lose water vapor."],
      ["Phloem · sugars", "Follow sugar from a source, such as a mature leaf, to a sink that uses or stores it. A fruit above the leaf and a root below it can both be sinks. Different phloem tubes can carry sugar in different directions."]
    ]],
    ["flower", "Flower parts", [
      ["Accessory parts", "The pedicel supports the flower. At its tip the receptacle holds the flower parts. Sepals form the outer ring and protect the bud. Petals lie just inside them and often attract pollinators."],
      ["Stamen · male", "Look for an anther at the end of a filament. The anther produces pollen, and the filament holds it where a visitor or the wind can pick it up."],
      ["Pistil · female", "At the top, the stigma receives pollen. A pollen tube grows down through the style toward the ovary. Inside the ovary are ovules, each containing an egg. After fertilization an ovule becomes a seed, and the ovary typically develops into a fruit."]
    ]],
    ["seeds", "Pollination, reproduction & germination", [
      ["Pollination and fertilization", "Pollination transfers pollen from an anther to a stigma. Fertilization occurs later in an ovule when two gametes, a sperm cell and an egg, fuse."],
      ["Self and cross", "Self-pollination transfers pollen within one plant, even between two of its flowers. In cross-pollination, pollen from an anther on one plant reaches a stigma on a different plant of the same species. If fertilization follows cross-pollination, the offspring can inherit different versions of a gene (alleles) from the two plants. New allele combinations generally increase genetic diversity among the offspring."],
      ["Vegetative reproduction", "A strawberry runner can form a new plant from a stem. Other plants can reproduce from roots or leaves. This asexual process needs no pollen or fertilization and preserves the parent’s combination of traits, apart from mutations."],
      ["Germination", "As a seed takes up water, it swells and its metabolic activity increases. A suitable temperature allows growth, and oxygen supports cellular respiration. The embryo uses stored food before its first leaves can supply sugars."]
    ]],
    ["plant-lab", "Flower and seed lab", [
      ["Two different comparisons", "In the flower lab, a perfect flower has both stamens and a pistil. An imperfect flower lacks one of those sets of reproductive organs. Self-pollination can still lead to sexual reproduction because sperm and egg fuse. A runner makes a new plant without gamete fusion."],
      ["Seed leaves and the first root", "Cotyledons are seed leaves. A monocot embryo has one cotyledon and a dicot embryo has two. In the bean dissection, the radicle is the embryonic root. Food reserves support it before the seedling’s leaves are making sugars."],
      ["Label the seedling", "Use the cotyledons as a landmark on the bean diagram in the Week 11 lecture, slide 27. The epicotyl lies above their attachment and the hypocotyl below. The radicle develops into the primary root, and the plumule is the young shoot. In a mature bean the cotyledons hold much of the food reserve. In a corn kernel much remains in the endosperm."],
      ["Comparing plant groups", "The Week 10 homework compares mosses, ferns, gymnosperms and angiosperms. Mosses lack true vascular tissues. Ferns have vascular tissues and produce spores. Gymnosperms bear exposed seeds, often on cone scales. In flowering plants, seeds develop within a fruit."]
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
      ["Open pore", "Turgor is the pressure of a cell’s contents against its wall. As two guard cells take up water, pressure rises and the cells curve apart, opening the stoma between them. During net photosynthesis carbon dioxide enters while oxygen and water vapor can leave."],
      ["Closed pore", "When guard cells lose water and turgor, the pore closes. On a hot, dry day this conserves water and helps prevent wilting. The trade-off is reduced carbon dioxide uptake."]
    ]],
    ["leaf-lab", "Reading a collected leaf", [
      ["One blade or several leaflets?", "Follow a leaf back to its attachment on the stem. A simple leaf has one blade, which may have deep lobes. A compound leaf has separate leaflets attached to a shared leaf stalk. A bud at the base of the whole leaf helps distinguish it from a leaflet."],
      ["Veins and margins", "The collection project records venation and margin separately. Venation describes how veins run through the blade. Parallel veins are common in monocots, while branching networks are common in dicots. The outer edge, or margin, may be smooth, toothed or lobed."]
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
      ["Phototropism · light", "Plant hormones are chemical signals that help coordinate growth. If cells on one side of a shoot elongate more than those on the other side, the shoot bends. A shoot growing toward a window shows positive phototropism. A tropism is directional growth in response to a stimulus."],
      ["Gravitropism · gravity", "After a pot tips over, new root growth curves downward, toward gravity (positive gravitropism). A shoot can curve upward even in darkness. Growth away from gravity is negative gravitropism. Geotropism is another name for gravitropism."]
    ]],
    ["root-lab", "Reading a root tip", [
      ["Tip and absorbing surface", "The root cap protects the growing tip as it pushes through soil. Just behind the cap, the apical meristem produces new cells. Older cells farther back can form root hairs that increase the surface area available for absorption."],
      ["Primary and secondary roots", "The radicle becomes the original primary root. Smaller roots that branch from it are lateral or secondary roots. A branching root system can still be a taproot system if the primary root remains dominant."],
      ["Compare the growing regions", "New length comes from cell division near the tip followed by cell elongation. In a woody stem, lateral meristems add tissue around the stem and increase its diameter. A root growing downward in darkness is responding to gravity."]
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
      ["Carbon and energy", "A heterotroph gets organic carbon from food made by other organisms. An autotroph can build sugars using carbon dioxide as its carbon source. For a photosynthetic autotroph, sunlight supplies the energy to do this. Chemosynthetic bacteria can obtain energy from reactions involving inorganic substances."]
    ]],
    ["resistance", "Antibiotics & resistance", [
      ["What an antibiotic targets", "Antibiotics kill susceptible bacteria or slow their growth by interfering with bacterial processes. Viruses lack those targets."],
      ["Why a population changes", "A bacterium may carry a resistance trait through mutation or acquired DNA. If susceptible cells die while resistant cells survive and reproduce, a larger share of the population can inherit resistance."]
    ]],
    ["microbe-lab", "Bacterial cells in context", [
      ["Two prokaryotic domains", "Bacteria and Archaea are separate domains. Both have cells without a membrane-bound nucleus. Many bacteria have walls containing peptidoglycan. Archaea lack peptidoglycan. Cell shape alone cannot identify a species or show whether it causes disease."],
      ["What pathogenic means", "Pathogenic means capable of causing disease. Many bacteria have other ecological roles, including decomposing organic matter. Distinguish a cell’s shape, its mode of nutrition and its effect on another organism."]
    ]]
  ]],
  ["viruses", "Viruses & immunity", "Week 14", [
    ["particles", "Virus structure & host dependence", [
      ["Core and coat", "A simple virus has genetic material, either DNA or RNA, inside a protein coat called a capsid."],
      ["Nonliving and dead", "Dead describes something once alive. The course classifies viruses as nonliving because they lack cells and independent metabolism and rely on a host cell’s machinery and materials to produce new viral particles."],
      ["Why antibiotics target bacteria", "An antibiotic can interfere with a bacterial cell’s own processes, such as building its cell wall. A virus lacks those bacterial targets."]
    ]],
    ["cycle", "Lytic cycle", [
      ["Sketch the five stages", "Draw a bacteriophage attaching to a bacterial cell. In the next three panels, show its genetic material entering the cell, separate viral parts being made, and the assembled particles inside. In the last panel, show the cell breaking open and releasing the particles. Compare your sketch with slide 29 of the Week 14 bacteria and viruses lecture."],
      ["Lysogeny", "In the lysogenic cycle of a bacteriophage, viral genetic material can persist as the host divides. The host survives this stage. A later lytic cycle can lead to cell destruction."]
    ]],
    ["defenses", "White blood cells & antibodies", [
      ["Recognition", "B cells and T cells are white blood cells. An antigen is a marker the immune system can recognize. Activated B cells can become plasma cells that secrete antibodies, proteins that bind a specific antigen. Binding can block a virus or mark it for clearance."],
      ["Infected cells and memory", "Killer T cells can destroy infected body cells. Memory B and T cells help the body respond faster if it encounters the same antigen later."]
    ]],
    ["vaccines", "Vaccines & types of immunity", [
      ["Natural and artificial immunity", "Recovery from infection can leave immune memory. A baby can also acquire natural protection from maternal antibodies, which provide temporary protection. Vaccination is artificial immunity acquired through medical intervention."],
      ["What the vaccine supplies", "An inactivated whole-virus vaccine contains virus that cannot replicate, but the immune system can still recognize its antigens. An attenuated vaccine uses a weakened form capable of limited replication. An mRNA vaccine supplies temporary instructions for cells to make an antigen."],
      ["What the body builds", "Exposure to the antigen stimulates a specific immune response and memory cells. On a later encounter with the same antigen, the body can respond faster."]
    ]],
    ["immune-comparison", "Comparing immune responses", [
      ["Innate and adaptive", "Chapter 17 distinguishes the broad defenses present before an infection from responses specific to an antigen. Intact skin is an innate barrier. Antigen-specific B and T cells are part of adaptive immunity."],
      ["Making or receiving antibodies", "In active immunity, the person's own immune system responds and can form memory. In passive immunity, antibodies come from another source and provide temporary protection. Maternal antibodies are naturally acquired passive immunity. Vaccination gives artificially acquired active immunity."],
      ["When responses go awry", "An allergy is an immune response to an ordinarily harmless substance. In autoimmunity, the immune system targets the body's own tissues. In immunodeficiency, part of the immune defense system is missing or works poorly."]
    ]]
  ]],
  ["protists", "Protists", "Week 13", [
    ["groups", "Groups & food strategies", [
      ["Plant-like", "Volvox is a green alga and a photosynthetic autotroph. Its chloroplasts use light energy to make sugars from carbon dioxide. Euglena can photosynthesize in light and can also obtain organic food from its surroundings."],
      ["Animal-like", "Amoeba and Paramecium are heterotrophs. An amoeba surrounds and engulfs a food particle, while a paramecium sweeps particles toward its oral groove with cilia. Like other protists, both have a membrane-bound nucleus."],
      ["Fungus-like", "Slime molds and water molds use organic material for food and can form spores. In class they belong with the fungus-like protists."]
    ]],
    ["movement", "Protozoan movement", [
      ["How to use the class chart", "Classify the organism by its means of locomotion. Look for a temporary lobe of the cell, a fringe of short cilia or a long whip-like flagellum. The class chart places parasites such as Plasmodium in a fourth group."],
      ["Sarcodina · Amoeba", "Broad temporary extensions called pseudopodia move the cell and surround food."],
      ["Ciliophora · Paramecium", "Many short cilia beat together to move the cell and sweep food toward the oral groove."],
      ["Zoomastigina · Trypanosoma", "One or more long flagella propel these flagellates."],
      ["Sporozoa · Plasmodium", "The fourth group in the course classification consists of parasites. The class chart lists no cilia, flagella or pseudopodia for locomotion in this group."]
    ]],
    ["malaria", "Malaria life cycle", [
      ["Mosquito to human", "During a bite, Plasmodium parasites from the infected mosquito’s salivary glands enter the blood. Their first site of multiplication in the human is the liver."],
      ["Human to mosquito", "Parasites next infect red blood cells. This stage causes symptoms as infected cells are damaged. Another mosquito takes up sexual forms during a blood meal. Development in that mosquito eventually returns parasites to its salivary glands."]
    ]],
    ["protist-lab", "Reading the protist lab slides", [
      ["Volvox and Euglena", "Volvox forms hollow colonies of green cells. Euglena is a single-celled flagellate with chloroplasts. Both can photosynthesize. Seeing a flagellum alone tells you how a cell can move, without settling how it gets its carbon."],
      ["Diatoms and ciliates", "Diatoms are photosynthetic algae with distinctive silica shells. Paramecium has many cilia around the cell. The cilia also sweep food particles toward its oral groove. A microscope drawing can use the outline and feeding structures together as evidence."]
    ]]
  ]],
  ["fungi", "Fungi", "Week 12", [
    ["digestion", "Chitin & external digestion", [
      ["Kingdom traits", "Fungi are eukaryotes with chitin in their cell walls. They lack chlorophyll and are absorptive heterotrophs. Plants generally have cellulose walls and can photosynthesize."],
      ["How food enters", "A fungus releases digestive enzymes onto its food. The enzymes break large molecules into smaller ones outside the body. The fungus then absorbs the dissolved nutrients through its surface, often through hyphae."],
      ["Where food comes from", "A saprophytic fungus (saprobe) digesting a fallen leaf gets its carbon by absorbing small organic molecules from the decaying leaf. This recycles nutrients. A parasitic fungus obtains its nutrients from a living host."]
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
      ["Budding", "A small outgrowth forms on a parent yeast cell. The bud grows and can separate as a new cell."],
      ["Fragmentation", "A piece of existing mycelium breaks away. Its hyphae can keep growing and form a separate mycelium."],
      ["Asexual spore formation", "A bread mold forms reproductive cells called spores inside a sac, the sporangium. A spore can grow into another fungus. Like budding and fragmentation, this requires only one parent."],
      ["Sexual reproduction", "Compatible mating types can join. Their nuclei eventually fuse, and meiosis produces genetically varied spores. A spore is a reproductive cell that can grow into a new fungus under suitable conditions."]
    ]],
    ["fungi-lab", "Fungi in the lab and in partnerships", [
      ["Where do the spores form?", "The lab compares Rhizopus and Penicillium. Rhizopus forms asexual spores inside a sporangium. Penicillium forms exposed asexual spores called conidia on specialized stalks. In a gilled mushroom, basidia on the gills bear sexual spores."],
      ["Partnerships", "In a mycorrhiza, a fungus and plant roots exchange resources. Fungal hyphae help the plant acquire water and minerals, and the plant supplies sugars. A lichen includes a fungus and a photosynthetic partner, usually an alga or cyanobacterium."]
    ]]
  ]]
];
