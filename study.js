// Section keys also connect each self-check to its lesson in Review.
const sketchPrompts = [
  ["flower", "A flower in section", "Cut an imaginary flower down the middle. Label its accessory, male and female parts. Use arrows to trace the path from pollen production to fertilization. Circle the part that becomes a seed.", "Group anther and filament as the stamen. Group stigma, style and ovary as the pistil, and put the ovules inside the ovary. Show pollen moving from anther to stigma, then a pollen tube carrying sperm through the style to an ovule. Circle the ovule. Compare the remaining labels with the figure.", "flower"],
  ["cross-section", "A leaf from top to bottom", "Draw a slice through a leaf. Label its coverings, photosynthetic tissues, vein and pore. Trace water from the vein into the air and carbon dioxide from the air to a photosynthetic cell.", "From top to bottom, check the cuticle, upper epidermis, palisade mesophyll, spongy mesophyll and lower epidermis. Put xylem and phloem in the vein and a pore between two guard cells. Water arrives in xylem, evaporates from moist cell walls and leaves as vapor through the pore. Carbon dioxide moves in through the pore and air spaces to the cells.", "leaf"],
  ["cycle", "The lytic cycle", "Draw five panels showing what happens to a bacterial cell during the lytic cycle. Give each panel a verb. Mark the panel where the cell breaks open.", "Check the order below. Panel three should show separate viral components, panel four assembled particles, and panel five particles leaving the broken cell. Compare your drawing with slide 29 of the Week 14 bacteria and viruses lecture."]
];

const explainPrompts = [
  ["veins", "From leaf to fruit", "A mature leaf supplies sugar to a fruit above it and roots below it. How can the same leaf feed both?", "The leaf is a sugar source. The growing fruit and roots are sinks. Sugar can travel up toward one sink and down toward another in different phloem tubes."],
  ["stomata", "A leaf on a dry afternoon", "A leaf’s guard cells lose water. Predict what happens to its pore, its water loss and its ability to take in carbon dioxide. Explain how the three changes are connected.", "The guard cells lose turgor and the pore narrows. Less water vapor escapes, conserving water. The smaller opening also limits carbon dioxide entry, which can limit photosynthesis."],
  ["tropisms", "A pot tips in the dark", "Predict how the new growth of the root and shoot will curve. What does the darkness help you rule out?", "Roots grow toward gravity and shoots grow away from it. This is positive gravitropism in roots and negative gravitropism in shoots. Darkness rules out bending toward a light source."],
  ["division", "Two cells exchange DNA", "A donor bacterium transfers DNA to a recipient. How could the recipient change? Explain what would have to happen for the number of cells to increase.", "Transferred DNA can give the recipient a new inherited trait. Conjugation alone leaves the same two cells. In binary fission a cell copies its DNA and divides, increasing the cell count."],
  ["vaccines", "A second encounter", "After vaccination, a person encounters the same viral antigen again. Why can the body respond faster? Explain the roles of memory cells and antibodies.", "Vaccination exposes the immune system to an antigen or instructions for making it. Memory cells can respond quickly on a later encounter. Memory B cells can give rise to plasma cells that secrete antibodies specific to the antigen. Those antibodies can block the virus or help clear it."],
  ["malaria", "Trace the malaria cycle", "Name the stages from the bite of an infected mosquito to the next mosquito’s blood meal. Which human cells are affected during the stage associated with symptoms?", "Parasites from the mosquito’s salivary glands enter the person and first multiply in liver cells. They next infect red blood cells. Damage in this blood stage is associated with symptoms. Another mosquito can take up sexual forms when it feeds."],
  ["digestion", "How a fungus feeds", "A fungus grows through a fallen leaf. Explain how material in that leaf becomes available to the fungus, starting outside the hyphae.", "Hyphae release digestive enzymes onto the leaf. The enzymes break large molecules into smaller, soluble products. The fungus absorbs those products through its surface."]
];

const studySteps = [
  ["sketch", "Sketch from memory"],
  ["explain", "Explain aloud"],
  ["exam", "Take the paper exam"]
];

function studyPrompts(prompts) {
  return prompts.map(([key, title, prompt, answer, plate]) => {
    const section = reviewSections.get(key);
    const figure = plate ? specimenFigure(plate) : key === "cycle" ? sequenceFigure(key) : "";
    return `<section class="study-prompt">
      <h2>${title}</h2><p>${prompt}</p>
      <details class="self-check"><summary>Check your answer</summary>
        <p>${answer}</p>${figure}<a class="text-link" href="${section.href}">Review ${section.title}</a>
      </details>
    </section>`;
  }).join("");
}

function paperExam() {
  return `<p class="study-intro">Open the teacher’s 28-question practice exam from the Unit C exam post in your class account. Print pages 1–3 or answer on a separate sheet. Keep the answer key on page 4 covered.</p>
    <a class="text-link" href="https://classroom.google.com/c/ODcxMDI0Njg5ODU4/a/ODk3Nzg0MjkwMTkx/details" target="_blank" rel="noopener">Open the exam post in Google Classroom</a>
    <section class="study-prompt"><h2>Work through the paper</h2>
      <ol class="exam-steps"><li><strong>1–16</strong> · Record your true/false and multiple-choice answers. Put a small star beside any answer you guessed.</li>
      <li><strong>17–25</strong> · Write each short answer in your own words. If the question asks for two functions or an example, include both parts.</li>
      <li><strong>26–28</strong> · Fill in the missing structures, then number the malaria events in the order they happen.</li></ol>
    </section>
    <details class="self-check"><summary>Finished? Check and retry</summary>
      <p>Compare your work with the teacher’s key on page 4. For every missed or starred item, find its lesson below. Write a one-sentence correction explaining why the answer fits. Close the lesson and answer the original question again from memory.</p>
      <ul class="exam-topics">${topics.map(([id, title]) => `<li><a href="#review/${id}">${title}</a> · Questions ${topicGuides[id][1]}</li>`).join("")}</ul>
    </details>`;
}

function renderStudy(id) {
  let step = studySteps.findIndex(([key]) => key === id);
  if (step < 0) step = 0;
  const [key, title] = studySteps[step];
  sidebar.innerHTML = `<div class="side-heading">Study session</div><nav class="topic-list" aria-label="Study session">
    ${studySteps.map(([route, name]) => `<a href="#study/${route}" ${route === key ? 'aria-current="page"' : ""}>${name}</a>`).join("")}</nav>`;
  let body;
  if (key === "exam") {
    body = paperExam();
  } else if (key === "explain") {
    body = '<p class="study-intro">Close your notes. Say each answer aloud as if you were teaching someone. Open the check afterward. If you missed a link in the explanation, close the check and try again.</p>' + studyPrompts(explainPrompts);
  } else {
    body = '<p class="study-intro">Start with blank paper and closed notes. Draw and label each sketch before opening its check. Add missing labels in a second color, then redraw the part you missed from memory.</p>' + studyPrompts(sketchPrompts);
  }
  const next = studySteps[step + 1];
  workspace.innerHTML = `<div class="context"><span>Recall</span><span>Step ${step + 1} of ${studySteps.length}</span></div>
    <article class="sheet study-sheet"><h1>${title}</h1>${body}
    ${next ? `<a class="primary study-next" href="#study/${next[0]}">Next · ${next[1]}</a>` : ""}
    </article>`;
}
