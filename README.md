# Can diversity resist invasion?

**[Open the interactive visualization on GitHub Pages](https://usermengzeli.github.io/freshwater-biotic-resistance/)**

Biotic resistance is the ability of resident communities to limit invasion. Does greater native diversity strengthen that resistance? These three freshwater studies examine growth, presence and dominance. Each captures a different aspect of invasion.

![Native diversity was assigned in the fish experiment and observed in the other studies](screenshots/design.png)

## What changes when you switch views?

Follow Lennon’s plankton study from **Rebuild studies** to **Isolate experiments**. It first groups with the plant survey because both measured diversity. It then joins the fish experiment because both assigned a treatment. Lennon varied nutrient supply, so the experiment leaves the causal effect of diversity open.

Select an underlined phrase to inspect the corresponding evidence. Switch papers inside the panel to follow the same question. Use Tab and Enter to navigate and Escape to close.

## Methodology

Three records from the [Hi Knowledge invasion biology network](https://v2020.hi-knowledge.org/invasion-biology/) were selected for contrasting freshwater designs. The [biotic resistance workbook](https://v2020.hi-knowledge.org/invasion-biology/excel/Hi-K_Biotic_resistance.xlsx) classifies whole papers. The table gives its **Relevant papers** entries alongside the analyses shown here.

| Row | Study | Expert label | Workbook measures | Selected comparison |
|---|---|---|---|---|
| 71 | Gu | Supported | Native species count and exotic biomass | Assigned richness and two-week relative growth |
| 94 | Lennon | Questioned | Native species count and establishment success | Biomass-based Shannon diversity and repeated presence |
| 63 | Fernandes (listed as Fernandez) | Undecided | Shannon index and exotic biomass | Native richness and biomass grouped by grass dominance |

Each record separates hypothesis, operationalization, context and evidence. Paper-specific interpretations are distinct from the authors’ explanations and the expert labels. The comparison tracks which variable was assigned, what was measured and which direction of influence the design can establish. The outcomes have no common effect scale, so the results are not pooled.

Gu asks about post-establishment performance (07p3). Subtracting one from total richness excludes tilapia. The bars show the five treatment values reported on 07p6. The original [Fig. 6 on 07p8](https://www.kmae-journal.org/articles/kmae/pdf/2014/03/kmae140013.pdf#page=8) plots individual points and a regression line. Its g/g axis agrees with the dimensionless gain-to-initial-weight ratio on 07p4, despite “grams” in the results text. Lennon inferred earlier presence from later detections. Fernandes sampled nearby patches without a pre-invasion baseline. These choices constrain what can be inferred about persistence and causal direction.

## Reproduce the comparison

Open [index.html](index.html) locally in a modern browser with JavaScript enabled. The comparison works offline. Publication links require internet access. Keep these files together. No build step, packages or server are required.

- [index.html](index.html) and [style.css](style.css) define the layout and responsive styles.
- [evidence.js](evidence.js) holds the processed paper summaries, source locators, reported growth values and comparison text.
- [habitats.js](habitats.js) contains schematic SVG illustrations. Organism size and number do not represent observations.
- [app.js](app.js) groups studies by the selected question, updates the connecting lines and opens the evidence panels. Lines indicate membership, not causal paths.

For static hosting, serve this directory as the site root. All local paths are relative. To check the rendering, switch through all three modes, open each study and verify that Gu’s axis changes from 0–4 to 1–5 while the plotted values stay fixed.

## Publications

- Gu et al. (2014). [Species diversity defends against the invasion of Nile tilapia (Oreochromis niloticus)](https://www.kmae-journal.org/articles/kmae/pdf/2014/03/kmae140013.pdf#page=6). Knowledge and Management of Aquatic Ecosystems 414, 07. [DOI](https://doi.org/10.1051/kmae/2014018).
- Lennon, Smith & Dzialowski (2003). [Invasibility of plankton food webs along a trophic state gradient](https://lennonlab.github.io/assets/publications/Lennon_etal_2003.pdf#page=7). Oikos 103, 191–203.
- Fernandes, Teixeira & Thomaz (2013). [Diversity and biomass of native macrophytes are negatively related to dominance of an invasive Poaceae in Brazilian sub-tropical streams](https://www.scielo.br/j/alb/a/cpnCKgfRLnH64yQn6MVHvGm/?ilang=pt_BR&lang=en). Acta Limnologica Brasiliensia 25, 202–209.

## AI assistance

OpenAI ChatGPT and Codex assisted with finding sources, extracting and checking evidence, developing interpretations, designing the illustrations and interactions, writing code and documentation, and browser testing. The applicant discussed study design and causal limitations and guided design revisions.

<details>
<summary>Additional screenshots</summary>

![Three measures of invasion success](screenshots/outcomes.png)
![Two experiments with different treatments and one field survey](screenshots/experiments.png)
![Gu's reported growth values and linked evidence](screenshots/evidence.png)

</details>
