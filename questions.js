// Each block names its review section. Each row holds a prompt, the correct choice, three distractors and the explanation.
// Before adding a question, teach the concept and the reasoning needed to answer it in that section.
const questionBlocks = {
organs: `
Which are the three primary plant organs listed in the class notes?|Roots, stems and leaves|Xylem, phloem and epidermis|Roots, flowers and fruit|Dermal, vascular and ground tissue|Each item is a whole plant organ made of several tissues. Roots absorb, stems support and transport, and leaves capture light and exchange gases.
What tissue forms the protective outer covering?|Dermal|Vascular|Ground|Meristematic|The epidermis belongs to the dermal tissue system. At the surface of a leaf its cells make a protective cuticle that limits water loss.
A potato stores starch in much of its interior. Which tissue type typically stores food?|Ground|Dermal|Vascular|Meristematic|Ground tissue fills much of the interior of plant organs and can store food. Starch held in a potato is an example of that storage job.
Which tissue system transports materials over long distances?|Vascular|Ground|Dermal|Cuticle|Xylem and phloem form continuous transport pathways through roots, stems and leaves. These two conducting tissues make up the vascular system.
Why does removing a shoot tip affect growth?|The tip contains actively dividing meristem cells|The tip is the only place with xylem|The tip absorbs all minerals|The tip contains the root hairs|A shoot tip contains a meristem where cells divide by mitosis. Removing that growing region takes away a source of new cells for lengthening that shoot.
A leaf surface loses its waxy cuticle. What becomes easier?|Water evaporating through the surface|Sugar moving upward through xylem|Pollination within the leaf|Formation of a taproot|The cuticle forms a waxy barrier over the epidermis. Losing that barrier makes it easier for water to escape across the leaf surface even when stomata close.
What is the leaf cuticle primarily made of?|Waxy material rich in cutin|Chitin fibers|A network of xylem tubes|Closely packed guard cells|The epidermis produces a cuticle containing cutin and waxes. Its water-resistant surface helps the leaf conserve water.
Which change is associated with a lateral meristem?|A stem increases in thickness|A root absorbs oxygen through its root hairs|A leaf opens its stomata|A flower receives pollen|Lateral meristems add growth around an existing stem, increasing its diameter. Meristems at shoot and root tips produce growth in length.
Which process connects a root's function to photosynthesis in a leaf?|Absorption supplies water the leaf can use|Photosynthesis moves food into the soil|Root hairs make the leaf's chlorophyll|The root receives pollen|Roots absorb water from the soil and xylem carries it to the leaves. Leaf cells use some of that water in photosynthesis.
`,
veins: `
A tracer enters roots with water. Which tissue carries it toward leaves?|Xylem|Phloem|Epidermis|Palisade mesophyll|The tracer travels with water absorbed by the roots. Xylem carries that water and dissolved minerals upward through the stem into leaf veins.
In a vein, which observation suggests a tissue is phloem?|Sugars travel from a mature leaf to a growing shoot|Dissolved minerals travel upward from roots|Water enters a root hair from soil|Water vapor diffuses through a pore|A mature leaf supplies sugar it made by photosynthesis. A growing shoot uses that sugar, so movement between this source and sink takes place in phloem.
Which tissue carries sugars from a leaf to a developing fruit?|Phloem|Xylem|Cuticle|Root cap|The developing fruit is a sink because it uses or stores sugars made elsewhere. Phloem connects it to the leaf that supplied those sugars.
Which pair makes up a vascular bundle?|Xylem and phloem|Stomata and guard cells|Anthers and filaments|Palisade and spongy mesophyll|A vein contains two transport tissues. Xylem supplies water and dissolved minerals, and phloem carries sugars between sources and sinks.
A mature leaf feeds a shoot above it and a root below it. What explains both routes?|Phloem carries sugars from sources to sinks in either direction|Xylem brings sugar to all organs in both directions|The cuticle transports sugar to growing organs|Guard cells send sugar down and xylem sends it up|The position of the sink determines the route. Sugar can move upward to a growing shoot and downward to a root in different phloem tubes.
Which material and route are correctly paired?|Dissolved minerals moving up in xylem|Sugar moving to roots in the cuticle|Water vapor moving down in phloem|Pollen moving through xylem|Minerals absorbed from the soil travel dissolved in water. That identifies xylem, which carries them mainly upward from roots to leaves.
`,
flower: `
What structure produces pollen?|Anther|Stigma|Ovary|Sepal|Look for the pollen-bearing tip of a stamen. That tip is the anther, and the slender filament beneath it holds it up.
Which part holds up an anther?|Filament|Style|Petal|Ovule|A stamen has a supporting stalk and a pollen-bearing head. The stalk is the filament and the head is the anther.
Which structure receives pollen at the top of the pistil?|Stigma|Anther|Ovary|Receptacle|Pollen lands on the receptive surface at the top of the pistil. From there a pollen tube can grow down through the style.
What connects the stigma to the ovary?|Style|Filament|Sepal|Stipe|Follow the center of the flower downward from the stigma. The slender section before the swollen ovary is the style.
Where are ovules located?|Inside the ovary|Inside the filament|On the tips of the petals|Along the outside of the sepals|The swollen base of the pistil is the ovary. Its enclosed ovules contain the eggs and can develop into seeds after fertilization.
A flower's bud has a green protective outer layer. What forms it?|Sepals|Anthers|Stigmas|Petals|Sepals form the outer ring around an unopened flower. Their position lets them protect the more delicate parts developing inside.
Bright flower structures attract visiting insects. Which structures usually perform this role?|Petals|Ovules|Filaments|Pedicels|Petals sit inside the sepals and often attract animal pollinators with their color. A visiting insect can then encounter the pollen-bearing anthers.
Which pair correctly matches the stalk and the platform where flower parts attach?|Pedicel and receptacle|Stigma and style|Anther and filament|Sepal and petal|Follow the flower stalk to its widened tip. The stalk is the pedicel, and the tip where the floral parts attach is the receptacle.
Which pair makes up a stamen?|Anther and filament|Stigma and style|Ovary and ovule|Pedicel and receptacle|The stamen is the male reproductive structure. Its filament supports its anther, where pollen forms.
After fertilization, what typically becomes the seed and the fruit, respectively?|Ovule and ovary|Ovary and ovule|Stigma and anther|Petal and sepal|The ovule encloses the egg and develops into a seed after fertilization. The surrounding ovary typically matures into the fruit that encloses the seeds.
`,
seeds: `
Which event is pollination?|Pollen reaches a stigma from an anther|A seed absorbs water|An egg and sperm fuse|An ovule becomes a seed|Pollination names the transfer of a pollen grain from its source, the anther, to the receptive stigma. The fusion of sperm and egg happens later inside an ovule.
A bee moves pollen from an anther on one plant to a stigma on another plant of the same species. What process is this?|Cross-pollination|Self-pollination|Vegetative reproduction|Germination|The pollen reaches a stigma on a different individual of the same species. That transfer is cross-pollination.
A flower gets pollen from another flower on the same plant. How is that classified?|Self-pollination|Cross-pollination|Seed dispersal|Fragmentation|Count the individual plants involved. Even when two different flowers exchange pollen, they share one parent plant in this example.
Why can cross-pollination lead to more genetically diverse offspring?|It brings pollen from a different plant whose genes can be passed on at fertilization|It creates clones from stems|It eliminates fertilization|It keeps all gene combinations the same|Pollen from a different individual can introduce alleles from that plant. Fertilization can then produce offspring with new combinations of the two parents’ genes.
A strawberry runner makes a new plant. Which process is this?|Vegetative reproduction|Cross-pollination|Self-pollination|Seed germination|A runner is a stem that can give rise to another plant. A new individual forms from a vegetative part of one parent without pollen or fertilization.
Why can a bean embryo begin growing before its leaves photosynthesize?|It uses food stored in the seed|It absorbs sugar from the air|It produces pollen to supply energy|It has no need for cellular respiration|A germinating bean can draw on food stored in the seed. Those reserves support growth until the emerging leaves can make sugars by photosynthesis.
What three general conditions in the class guide support germination?|Moisture, suitable temperature and oxygen|Light, carbon dioxide and sugar|Dry air, oxygen and pollen|Fertilizer, low temperature and bright light|Water lets the seed swell and become metabolically active. A suitable temperature supports growth, and oxygen supports cellular respiration using the seed’s reserves.
A dry seed is warm and exposed to oxygen. Which general requirement is missing?|Moisture|Pollen|Wind|Soil minerals|The seed already has the stated temperature and oxygen conditions. It still needs to absorb water for the embryo to resume growth.
What distinguishes fertilization from pollination?|Fertilization joins gametes|Fertilization is pollen arriving on a stigma|Fertilization is water entering a seed|Fertilization is a stem forming a runner|Pollination delivers pollen to the stigma. Fertilization happens in the ovule when a sperm cell fuses with an egg.
`,
"cross-section": `
Where does most photosynthesis occur in a typical leaf section?|Palisade mesophyll|Lower epidermis|Cuticle|Xylem|Palisade cells lie near the upper surface, where light enters. Their many chloroplasts make this layer a major site of photosynthesis.
What is the benefit of air spaces in spongy mesophyll?|They let gases diffuse within the leaf|They make pollen easier to release|They pump sugar into veins|They prevent light from entering|Air spaces connect the stomata with the leaf interior. Carbon dioxide can diffuse through them and reach cells that use it in photosynthesis.
Which layer usually sits directly above the palisade layer?|Upper epidermis|Lower epidermis|Root cortex|Spongy mesophyll|In the typical class cross-section, light passes through the cuticle and upper epidermis before reaching the palisade cells. The spongy layer lies farther down.
A microscope view shows two guard cells. What is the gap between them?|Stoma|Vein|Petiole|Stipule|The two guard cells are living cells that change shape. The gap they control is the stoma, a passage for gases and water vapor.
In which direction would you usually pass through palisade and then spongy mesophyll?|From the upper surface toward the lower surface|From the petiole toward the stem|From the lower surface toward the upper surface|From the root toward the stem|The column-shaped palisade cells lie below the upper epidermis. Moving deeper toward the lower surface brings you to loose spongy cells and their air spaces.
What does a leaf vein contain?|Xylem and phloem|Stomata and guard cells|A blade and a stipule|Palisade cells and epidermis only|A vein is a vascular bundle. Its xylem delivers water to the leaf, and its phloem connects the leaf’s sugars with tissues that use or store them.
`,
external: `
What connects a leaf blade to its stem?|Petiole|Stipule|Style|Filament|Trace the blade back to the twig. The single stalk you follow is the petiole, which attaches the leaf to the stem.
Where would you look for stipules on a plant that has them?|At the base of the petiole|At the blade tip|Inside the xylem|Between two guard cells|Follow the petiole to its junction with the stem. Stipules are small appendages beside that junction in plants that have them.
Which external structure is broad and intercepts most light?|Blade|Petiole|Stipule|Stem|The broad blade exposes a large surface to light. The petiole supports the blade and connects it to the stem.
What is the margin of a leaf?|The blade's edge|The stalk joining it to the stem|The main vein inside the blade|A small appendage at its base|Trace the outer outline of the blade with a finger. That boundary, whether smooth or toothed, is the margin.
`,
stomata: `
Where does most transpiration occur?|Through stomata|Through root hairs|Through xylem walls|Through the petiole|Water evaporates from moist surfaces inside the leaf and enters its air spaces. Most of that vapor reaches the outside through stomatal pores.
What happens to a stoma when its guard cells lose turgor?|The pore closes|The pore opens wider|The pore becomes a vein|The pore produces sugar|Turgor is the pressure of water inside the guard cells. As that pressure falls, the cells lose the shape that holds the gap open.
Why might a plant close its stomata on a dry afternoon?|To reduce water loss|To increase carbon dioxide uptake|To speed water evaporation|To absorb minerals through its leaves|An open pore gives water vapor a route into dry air. Closing it slows transpiration and helps the plant avoid dehydration and wilting.
Which substances normally move through open stomata during net photosynthesis?|Carbon dioxide, oxygen and water vapor|Sugars, minerals and pollen|Starch, liquid water and seeds|Chitin, proteins and salts|During net photosynthesis carbon dioxide generally enters and oxygen leaves. Water vapor can diffuse out through the same pore.
Which route traces water during transpiration?|Xylem, moist leaf cells, air spaces, stoma, outside air|Phloem, soil, stoma, xylem, air|Stoma, ovule, vein, root, soil|Palisade layer, anther, stigma, air|Water arrives in the xylem as liquid. It evaporates from moist leaf cell walls, moves through internal air spaces and exits through a stoma as vapor.
What is a trade-off of closing stomata?|Less water escapes and less carbon dioxide enters|More water escapes and more carbon dioxide enters|Minerals stop entering the soil|The leaf produces more pollen|The same pore serves both processes. Closing it conserves water while restricting entry of the carbon dioxide needed for photosynthesis.
Where are many stomata found on a typical land plant leaf?|In the lower epidermis|Inside the veins|In the blade's cuticle alone|At the base of the petiole|In the typical land leaf studied in class, the lower epidermis contains many pores. Each pore is bordered by a pair of guard cells.
`,
systems: `
Which root system has one dominant root with smaller branches?|Taproot system|Fibrous system|Stolon system|Vascular bundle|In a taproot system, the primary root persists as the main root, with smaller roots branching from it. The size difference is the visual clue.
A grass has many equally thin roots at its base. Which system is shown?|Fibrous root system|Taproot system|Aerial stem system|Petiole system|Many roots of similar diameter emerging from the stem base indicate a fibrous system. A taproot system has one conspicuously dominant root.
How do root hairs improve absorption?|They increase contact area with the soil|They provide a thick waxy seal|They carry pollen to the roots|They replace vascular tissue|Root hairs extend the absorbing surface into the soil. More of the root surface can contact water and dissolved minerals.
Which pair describes two key root functions?|Anchoring and absorbing water|Capturing light and attracting pollinators|Making pollen and releasing spores|Opening stomata and forming petals|Roots spread through the soil to hold the plant in place. Their absorbing surfaces take up water and dissolved minerals for the rest of the plant.
A carrot's thick primary root holds reserves. Which function does this illustrate?|Food storage|Pollination|Gas exchange through stomata|Light capture|The reserves remain available for later growth. In a carrot, the enlarged primary root is the storage organ.
`,
stems: `
How do stems help leaves photosynthesize?|They hold leaves up where they can receive light|They carry light through phloem|They replace all the chloroplasts|They release pollen directly into the leaf|Stems support and position the leaves. A leaf held where light can reach it can use that light for photosynthesis.
How does a stem connect roots and leaves?|Its vascular tissue transports materials between them|Its waxy cuticle absorbs most soil minerals|Its stomata transfer sugars into the soil|Its petals pump nutrients upward|Continuous xylem and phloem run through the stem. They provide routes for water and minerals from the roots and sugars from sources such as leaves.
Which example shows a stem storing food?|A potato tuber storing starch|A carrot's taproot storing reserves|A petal attracting insects|A root hair absorbing water|A potato tuber is a modified stem where starch accumulates. A carrot also stores food, but the storage organ in a carrot is a root.
`,
tropisms: `
A shoot bends toward a lamp. Which response is shown?|Positive phototropism|Negative phototropism|Positive gravitropism|Transpiration|The lamp supplies the directional stimulus. Growth toward light is positive phototropism.
Which stimulus controls gravitropism?|Gravity|Light|Pollen|Humidity|Gravitropism describes growth in response to gravity. Downward root growth and upward shoot growth are opposite responses to the same stimulus.
A seedling root curves downward after its pot is tipped. What does this show?|Positive gravitropism|Negative gravitropism|Positive phototropism|Pollination|After the pot tips, the new part of the root turns downward. Growth in the direction of gravity is positive gravitropism.
Which example most clearly shows negative gravitropism?|A shoot curves upward against gravity in darkness|A root grows toward gravity|A shoot bends toward a lamp at its side|A flower opens in daylight|The shoot grows away from gravity, which makes its response negative. The darkness removes a directional light cue from this example.
Why is bending toward a window a tropism?|Growth is directed by the location of the light|Any movement of a plant is a tropism|Water vapor escapes from the leaf|The shoot uses gravity as its light source|A tropism requires directional growth in response to a stimulus. The shoot curves toward the window because light comes predominantly from that direction.
`,
shapes: `
What makes a typical bacterial cell prokaryotic?|It lacks a membrane-bound nucleus|It lacks genetic material entirely|It always has a capsid|It has a nucleus with several membranes|A bacterium contains DNA, but no membrane encloses it inside a nucleus. This cell organization is what the term prokaryotic describes.
Which name describes round bacterial cells?|Cocci|Bacilli|Spirilla|Hyphae|The class names bacterial shapes by the outline of an individual cell. One spherical cell is a coccus and several are cocci.
A microscope image shows short cylindrical bacterial cells. What are they called?|Bacilli|Cocci|Spirilla|Stomata|A short straight cylinder is a rod. One rod-shaped bacterium is a bacillus, and the plural is bacilli.
Which term describes a spiral-shaped bacterium?|Spirillum|Coccus|Bacillus|Amoeba|A spirillum has a body that winds through turns. Compare its outline with the sphere of a coccus and the straight rod of a bacillus.
What does a bacterial flagellum typically do?|Helps the cell move|Makes antibodies|Copies DNA|Stores pollen|A flagellum propels a bacterial cell through its surroundings. Pili can help with attachment, a different job.
`,
division: `
What must happen to the DNA before one bacterial cell splits into two daughter cells?|The DNA is copied|Two cells fuse|The cell forms antibodies|The cell loses its DNA|The parent must provide genetic information to both daughter cells. Copying its DNA before division allows each daughter to receive a copy.
One bacterial cell becomes two daughter cells. Which process explains it?|Binary fission|Conjugation|Pollination|Budding in yeast|The change from one cell to two shows reproduction. In binary fission the parent copies its DNA and divides, producing two daughter cells.
Which observation best distinguishes conjugation from binary fission?|DNA transfers between cells while the number of cells stays the same|A cell divides into two daughters|Both cells lose all genetic material|A single cell doubles its DNA and splits|Follow both the DNA and the number of cells. Conjugation transfers DNA between existing cells, while binary fission increases the cell count.
`,
nutrition: `
Which four factors are on the class list for optimal bacterial growth?|Moisture, temperature, pH and nutrients|Light, pressure, gravity and salinity|Pollen, wind, light and oxygen|Antibodies, water, spores and time|The lecture groups growth requirements into moisture, suitable temperature, suitable pH and nutrients. Species differ in which conditions suit them, including their oxygen requirements.
Which bacterial group requires oxygen to grow?|Obligate aerobes|Obligate anaerobes|All heterotrophs|All autotrophs|Obligate means the requirement is strict. An obligate aerobe depends on oxygen, while an obligate anaerobe grows in its absence.
A bacterium grows whether oxygen is present or absent. How is it described?|Facultative anaerobe|Obligate aerobe|Obligate anaerobe|Virus|Facultative describes the ability to grow under either oxygen condition. The words obligate aerobe and obligate anaerobe describe stricter requirements.
What distinguishes an obligate anaerobe?|It cannot grow in the presence of oxygen|It always requires oxygen|It obtains energy exclusively from light|It reproduces only by conjugation|An obligate anaerobe requires the absence of oxygen for growth. A facultative anaerobe can grow both in oxygen and without it.
A bacterium uses energy from sunlight to build sugars from carbon dioxide. What describes it?|Autotroph|Heterotroph|Parasite by definition|Obligate anaerobe by definition|The organism builds its own organic food using carbon dioxide as a carbon source. In this example sunlight supplies the energy, making it a photosynthetic autotroph.
Which organism shows heterotrophic nutrition?|A bacterium using organic material from its surroundings|A bacterium building sugars from inorganic carbon using sunlight|An alga fixing carbon dioxide with light|A leaf making sugars by photosynthesis|The bacterium gets organic material already made by other organisms. An autotroph instead builds organic molecules using inorganic carbon.
`,
resistance: `
Why can resistance become more common after antibiotic exposure?|Resistant bacteria are more likely to survive and leave descendants|All bacteria develop a resistance trait because they need it|Antibiotics turn susceptible bacteria into viruses|Treatment makes bacteria stop inheriting genes|If susceptible bacteria die or stop reproducing, resistant survivors can contribute a larger share of the next generation. Inheritance changes the proportion of resistant cells in the population.
Which statement correctly identifies what becomes resistant?|A bacterial lineage can inherit resistance|A patient becomes resistant to their own antibodies|The antibiotic becomes resistant to bacterial cells|A virus becomes a bacterium during exposure|Resistance is a trait of the bacterial cells. Their descendants can inherit it, which is why the term describes the bacteria surviving an antibiotic.
What does an antibiotic typically do to susceptible bacteria?|Kills them or slows their growth|Builds antibodies directly|Causes them to photosynthesize|Converts them to viruses|Susceptible bacteria have a process the antibiotic can disrupt. Depending on the antibiotic, disruption can kill the cells or slow their growth.
Why do antibiotics fail against viruses?|Viruses lack the bacterial processes antibiotics target|Viruses are too large to contact the drug|Viruses are made of chitin|Viruses always have a bacterial cell wall|Antibiotics interfere with bacterial processes. Viruses lack those targets and rely on the host cell to produce new viral particles.
`,
particles: `
What is inside the protein coat of a simple virus?|DNA or RNA|A membrane-bound nucleus|Chitin|Xylem|A simple virus has genetic material inside a protein coat called a capsid. Depending on the virus, that genetic material is DNA or RNA.
Why does the course use the term nonliving for a virus instead of dead?|Dead implies a formerly living organism, while a virus lacks independent life processes|Dead describes anything containing RNA|A virus is dead only when it contains DNA|Any particle with a protein coat was once a cell|Calling something dead implies that it once carried out life processes. The course classifies a virus as nonliving because it lacks independent metabolism and needs a host to reproduce.
What is a capsid?|A protein coat around viral genetic material|The nucleus of a host cell|A layer of wax outside a leaf|An antibody-producing cell|The capsid is the coat formed by viral proteins. Within that coat is the genetic material, either DNA or RNA.
Why is a virus described as nonliving in class?|It lacks independent metabolism and reproduction|It was once a living cell that died|It has a cell wall made of chitin|It contains no genetic material|A virus carries genetic information but lacks an independent cellular system for metabolism and reproduction. New viral particles form only with a host cell’s help.
What does a virus rely on its host cell to provide?|Machinery and materials for building viral components|Pollen and ovules|Light for photosynthesis|Chitin for a bacterial wall|Viral genetic material carries instructions. The materials and cellular machinery needed to produce new components come from the host cell.
`,
cycle: `
What is the cycle called when viral release breaks open the host cell?|Lytic cycle|Lysogenic cycle only|Binary fission|Germination|Lysis means breaking open. In the class lytic-cycle diagram, the host cell breaks open as new viral particles are released.
Which sequence fits the class lytic-cycle diagram?|Attachment, entry, replication and transcription, assembly, release|Entry, release, attachment, assembly, replication and transcription|Assembly, release, attachment, entry, replication and transcription|Release, attachment, assembly, entry, replication and transcription|Attachment allows entry. Once the host produces viral components, those parts can assemble into particles that are released when the cell breaks open.
Which event comes immediately before release in the basic lytic-cycle diagram?|Assembly of new viral particles|Initial attachment|Entry into the original host|A new host cell dividing|Individual components must come together into complete particles before release. That joining of components is the assembly stage in the class diagram.
Which feature characterizes lysogeny as covered in class?|Viral genetic material persists without immediate cell destruction|The host bursts immediately upon attachment|The host makes antibodies within its nucleus|The virus undergoes binary fission|During lysogeny, viral genetic material can persist as the host cell divides. Immediate bursting is associated with the end of the lytic cycle.
`,
defenses: `
Which cells give rise to antibody-producing cells?|B cells|Red blood cells|Guard cells|Killer T cells|Activated B cells can develop into cells that secrete antibodies. Killer T cells have a different role in recognizing and destroying infected cells.
Which pairing distinguishes an antibody from an antigen?|An antibody is a protein that can bind a particular antigen|An antigen is a white blood cell that produces antibodies|An antibody is the cell a virus infects|An antigen is a killer T cell|The antigen is the feature the immune system recognizes. The antibody is a protein whose binding site can recognize that particular feature.
What do antibodies bind to?|Specific antigens|All cells indiscriminately|Sugar in phloem|Fungal stolons|An antibody recognizes a particular antigen. Binding can block a virus or help other immune defenses recognize and clear it.
Which immune cells can directly kill infected body cells?|Killer T cells|Red blood cells|Antibodies|Platelets|Killer T cells can recognize and destroy an infected host cell. Antibodies are proteins that bind antigens and can help prevent viruses from reaching new cells.
What accounts for a faster immune response after a later encounter with the same antigen?|Immune memory cells|Red blood cells changing shape|A waxy coat forming around the antigen|Antibiotics remaining in the nucleus|An initial response can leave memory cells specific to the antigen. These cells help launch a faster response if the same antigen appears again.
`,
vaccines: `
Which situation illustrates naturally acquired immunity?|Developing immune memory after recovering from infection|Getting vaccinated|Receiving a medical injection of antibodies|Growing new skin after a scrape|Infection can expose the body to an antigen and leave immune memory after recovery. This is the natural route to immunity described in the practice key.
A baby receives antibodies from its mother. How does the teacher’s practice key classify this protection?|Naturally acquired immunity|Artificial immunity from vaccination|Immunity from an antibiotic|A vaccine-induced memory response in the baby|The baby receives antibodies that the mother already made. The teacher groups this temporary protection with naturally acquired immunity.
What kind of immunity does vaccination provide?|Artificially acquired immunity|Natural immunity from infection|Natural immunity from maternal antibodies|Immunity from antibiotics|Vaccination introduces an antigen or instructions for making one through a medical intervention. The body responds and can form immune memory.
What does an inactivated whole-virus vaccine contain?|Virus unable to replicate|A weakened virus able to replicate to a limited extent|Only antibodies made by the recipient|Antibiotics that kill the virus|An inactivated virus cannot reproduce, but its antigens can still be recognized by the immune system. An attenuated vaccine uses a weakened form capable of limited replication.
What distinguishes an attenuated vaccine?|It uses a weakened form of the virus|It uses antibiotics as its only active ingredient|It supplies antibodies directly|It carries only temporary mRNA instructions|Attenuated means weakened. The weakened form can stimulate recognition and immune memory, while the virus in an inactivated vaccine cannot replicate.
What does an mRNA vaccine provide?|Temporary instructions for making an antigen|A full virus that can replicate|A supply of red blood cells|Long-term replacement of a person's DNA|The mRNA provides a temporary message for cells to make an antigen. The immune system can then recognize that antigen and form memory.
Why can a vaccinated person's immune system respond faster later?|It has already developed memory for the antigen|The vaccine stays in the blood as an antibiotic|The virus has lost its capsid permanently|All future viruses present the same antigens|Vaccination gives the immune system an earlier encounter with the antigen. Memory cells specific to it can support a faster response on later exposure.
`,
groups: `
Which organism is an example of a photosynthetic protist?|Green alga|Amoeba|Paramecium|Plasmodium|Green algae have chloroplasts that use light energy to make sugars. This is why algae are treated as plant-like protists in the course.
Which organism is a heterotrophic protist?|Paramecium|A carrot|A mushroom|A rod-shaped bacterium|Paramecium takes in food particles from its surroundings. It is an animal-like protist with a nucleus and a heterotrophic feeding strategy.
Where are slime molds and water molds placed in the class grouping?|Fungus-like protists|Plant-like protists|Animal-like protists|True fungi|The course groups slime molds and water molds with fungus-like protists. They obtain food from organic material and can form spores.
What makes Euglena a useful example for comparing feeding strategies?|It can photosynthesize and also obtain organic food|It is a bacterium that has no nucleus|It obtains all its energy from eating other protists|It never makes sugars|Euglena can use chloroplasts to make sugars in light and can obtain organic food under other conditions. It illustrates why feeding strategy depends on the organism and its circumstances.
Which pairing is correct?|Algae are generally plant-like protists|Amoebas are generally autotrophic algae|Water molds are photosynthetic plants|Paramecium is a fungus|The class groups algae as plant-like because many carry out photosynthesis. Amoebas obtain food by engulfing it, and water molds are fungus-like protists.
`,
movement: `
What feature is the main basis of the class's protozoan groups?|How they move|Their color|Their typical body size|The number of chromosomes|To use the class chart, look at locomotion first. Pseudopodia, cilia, flagella or the absence of those structures distinguish the four course groups.
Which structure helps an amoeba move and engulf food?|Pseudopodia|Cilia|Flagella|Stomata|An amoeba extends part of its own cell body as a pseudopodium. The same type of extension can surround a food particle.
Which phylum includes Paramecium in the course grouping?|Ciliophora|Sarcodina|Zoomastigina|Sporozoa|Paramecium has many short cilia that beat together. Those cilia place it in Ciliophora in the class grouping.
A protozoan moves using a long whip-like flagellum. Which course group fits?|Zoomastigina|Ciliophora|Sarcodina|Sporozoa|The long whip-like structure is a flagellum. The class groups flagellated protozoans such as Trypanosoma in Zoomastigina.
Which class group includes Plasmodium?|Sporozoa|Sarcodina|Zoomastigina|Ciliophora|Plasmodium is the parasite used as the class example of Sporozoa. In the course chart, this group lacks the typical cilia, flagella or pseudopodia used to identify the other groups.
Which phylum and movement structure match?|Sarcodina and pseudopodia|Ciliophora and pseudopodia|Zoomastigina and cilia|Sporozoa and cilia|Sarcodina includes amoebas. Their temporary cell extensions, called pseudopodia, allow both movement and capture of food.
`,
malaria: `
Where are the parasites that enter a person during an infected mosquito's bite?|The mosquito's salivary glands|The mosquito's wings|The human's lungs|The human's stomach|The parasite forms passed during a bite are in the mosquito’s salivary glands. Once in a human, they travel to the liver.
Where do malaria parasites first multiply in the human life-cycle sequence?|Liver cells|Red blood cells|Guard cells|Skin cells|Parasites enter the bloodstream during the bite and travel to liver cells, the first site of multiplication in the human sequence. The red blood cell stage follows.
Which human cells are infected after the liver stage?|Red blood cells|T cells|Neurons|Bone cells|After the liver stage, parasites enter red blood cells. Damage during this blood stage is associated with the symptoms described in class.
How does another mosquito enter the malaria cycle?|It takes up sexual forms while feeding on an infected person|It picks up spores from water|It receives antibodies from a human|It acquires parasites through sunlight|The infected person’s blood can contain sexual forms of the parasite. A feeding mosquito takes them up, continuing the mosquito part of the cycle.
Which sequence matches the class malaria diagram?|Mosquito bite, liver, red blood cells, another mosquito feeds|Mosquito bite, red blood cells, liver, another mosquito feeds|Liver, mosquito bite, red blood cells, another mosquito feeds|Mosquito bite, lungs, red blood cells, another mosquito feeds|Start with the bite, then distinguish the first human site from the next one: liver cells first, red blood cells second. Another mosquito takes up sexual forms from the blood.
`,
digestion: `
Which pair distinguishes fungi in the study guide?|Chitin walls and absorptive heterotrophy|Cellulose walls and photosynthesis|No nucleus and binary fission|Guard cells and vascular tissue|The fungi lab identifies chitin in the cell wall and absorption of organic nutrients as key characteristics. Fungi lack chlorophyll and obtain food by external digestion.
What happens first in external digestion?|The fungus secretes enzymes onto the food|The fungus engulfs the food into a stomach|The food photosynthesizes|The hyphae absorb intact large chunks|Large food molecules must be broken down before absorption. Fungal enzymes act on the food outside the body, which gives external digestion its name.
What happens after fungal enzymes break material down?|The fungus absorbs smaller nutrients|The fungus releases pollen|The fungus makes food from light|The fungus grows a vascular bundle|The enzymes have already broken large molecules into smaller dissolved ones. Those nutrients can now be absorbed through the fungal surface.
A fungus breaks down fallen leaves. Which class term describes this feeding relationship?|Saprophytic|Photosynthetic|Parasitic on living cells|Chemosynthetic|The fallen leaves are dead organic matter. A saprobe releases enzymes onto that material and absorbs the nutrients released by digestion.
How do fungi obtain organic carbon?|By absorbing organic nutrients|By photosynthesis|By extracting carbon from sunlight|By generating it in the nucleus|Fungi are heterotrophs. They obtain carbon in organic molecules from other material and absorb the products of external digestion.
`,
hyphae: `
Which term describes a single fungal filament?|Hypha|Mycelium|Stipe|Capsid|A hypha is one threadlike filament. A group of intertwined hyphae makes up a mycelium.
Which term describes the entire network of fungal filaments?|Mycelium|Hypha|Stipe|Sepal|Mycelium names the whole branching network of hyphae. The visible mushroom can grow from that network as a reproductive structure.
A parasitic fungus forms feeding structures in a host. What are they called?|Haustoria|Cilia|Guard cells|Anthers|Haustoria are specialized feeding structures of parasitic fungi. Their position in living host tissue allows the fungus to obtain nutrients.
What are the horizontal hyphae that spread across a surface?|Stolons|Haustoria|Stipes|Basidia|Stolons run along a surface and connect groups of hyphae. In the bread mold example, rhizoids extend into the substrate to anchor and absorb.
Which structure helps bread mold anchor and absorb nutrients?|Rhizoids|Gills|Petals|Flagella|In bread mold, rhizoids extend into the material beneath the mold. Their position helps them anchor the fungus and absorb nutrients.
`,
mushroom: `
Which mushroom structure supports the cap?|Stipe|Gill|Mycelium|Cuticle|Trace the mushroom from the substrate up to the cap. The supporting stalk along that route is called the stipe.
Where is spore-producing tissue found in a typical gilled mushroom?|On the gills beneath the cap|In the center of the stipe only|On the outer root hairs|Inside the leaf cuticle|The gills are the ridges on the underside of the cap. Cells lining them produce spores, which explains why the teacher’s broader answer for the mushroom part is the cap.
What is the mushroom's relationship to the mycelium?|It is a reproductive structure of the larger network|It is one guard cell in the network|It is the entire underground network|It is a seed from a flowering plant|The mycelium is the feeding network of hyphae in the substrate. A mushroom is a fruiting body that grows from that network and produces spores.
`,
spores: `
A small outgrowth develops on a yeast cell and separates. What process is shown?|Budding|Fragmentation|Cross-pollination|Conjugation|In budding, a new cell grows as a small projection from the parent yeast cell before it separates. Fragmentation involves an existing piece breaking off.
A piece of fungal mycelium breaks off and grows separately. What happened?|Fragmentation|Budding|Fertilization|Transpiration|The new growth begins from a broken piece of existing hyphae. That parent fragment can develop into another mycelium.
Which list contains three common forms of fungal asexual reproduction?|Budding, fragmentation and asexual spore formation|Budding, pollination and conjugation|Fertilization, meiosis and cross-pollination|Germination, transpiration and lysis|Each listed process can produce another fungus from one parent. Yeast can form buds, hyphae can fragment, and fungi can make asexual spores.
In fungal sexual reproduction, what process produces genetically varied spores after nuclear fusion?|Meiosis|Budding|Fragmentation|Binary fission|Once compatible nuclei have fused, meiosis produces genetically varied cells that can develop as spores. Budding and fragmentation are asexual processes.
Which statement describes fungal spores?|They can develop into new fungi|They are fungal pollen grains|They are bacterial flagella|They form only through sexual reproduction|A spore is a reproductive cell that can grow into a fungus under suitable conditions. Fungi can produce spores in either sexual or asexual reproduction.
`
};


// A selected, plausible alternative can also receive a short comparison.
const choiceNotes = {
  "Anther": "An anther produces pollen at the tip of a stamen.",
  "Filament": "A filament supports one anther inside the flower.",
  "Stigma": "The stigma receives pollen on top of the pistil.",
  "Style": "The style joins the stigma to the ovary and provides a path for a pollen tube.",
  "Ovary": "The ovary is the chamber that encloses the ovules and typically matures into a fruit.",
  "Ovule": "An ovule lies inside the ovary and can become a seed after fertilization.",
  "Sepal": "A sepal is part of the outer ring that protects the flower bud.",
  "Petiole": "A petiole connects a leaf blade to the stem.",
  "Stipule": "A stipule is a small appendage at the base of a petiole.",
  "Xylem": "Xylem carries water and dissolved minerals, mainly upward from the roots.",
  "Phloem": "Phloem carries sugars from a source to a tissue using or storing them.",
  "Palisade mesophyll": "Palisade cells are closely packed and rich in chloroplasts.",
  "Spongy mesophyll": "Spongy mesophyll has air spaces that let gases diffuse through the leaf.",
  "Self-pollination": "Self-pollination can involve two flowers if both flowers belong to the same plant.",
  "Cross-pollination": "Cross-pollination involves pollen transfer between different plants of the same species.",
  "Conjugation": "In bacteria, conjugation transfers genetic material between existing cells.",
  "Binary fission": "In binary fission one cell divides to make two daughter cells.",
  "Obligate anaerobe": "An obligate anaerobe grows only in the absence of oxygen.",
  "Obligate aerobe": "An obligate aerobe requires oxygen for growth.",
  "Sarcodina": "The course groups Amoeba with Sarcodina because it uses pseudopodia.",
  "Ciliophora": "Ciliophora includes Paramecium, which moves by beating many short cilia.",
  "Zoomastigina": "The course places flagellated protozoans such as Trypanosoma in Zoomastigina.",
  "Sporozoa": "The course lists Plasmodium as a parasitic sporozoan.",
  "Budding": "In yeast a bud grows out from its parent cell before separating.",
  "Fragmentation": "Fragmentation starts with a piece of existing hypha breaking away and growing.",
  "Stipe": "The stipe is the mushroom stalk that supports the cap.",
  "Mycelium": "The mycelium is the network of fungal filaments growing through the substrate."
};
