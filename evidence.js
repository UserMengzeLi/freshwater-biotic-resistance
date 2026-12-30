// Each view links a study's classification to the field that supports its claim.
// Page numbers are one-based PDF positions. Printed locations are given in ref.
const studies = [
  {
    id: "gu",
    author: "Gu et al.",
    year: 2014,
    title: "Nile tilapia",
    row: "71 · Supported",
    url: "https://www.kmae-journal.org/articles/kmae/pdf/2014/03/kmae140013.pdf",
    views: {
      outcomes: {
        group: "growth",
        lead: "With more native species, tilapia",
        claim: "grew less",
        field: "evidence"
      },
      diversity: {
        group: "assigned",
        lead: "Researchers",
        claim: "set native fish richness",
        field: "operationalization"
      },
      experiments: {
        group: "experiment",
        lead: "Researchers varied",
        claim: "native fish richness",
        field: "operationalization"
      }
    },
    hypothesis: {
      body: "Gu and colleagues tested whether greater native fish richness suppresses tilapia growth after establishment.",
      ref: "Study aim · 07p3",
      page: 3
    },
    operationalization: {
      body: "All five richness levels included tilapia. One to five species in total therefore means zero to four native species. Relative growth equals weight gain divided by starting weight.",
      ref: "Methods · 07p4",
      page: 4
    },
    context: {
      body: "Each 450 L mesocosm held three 150 L systems with 20 juvenile fish each. Researchers weighed fish at the start and two weeks later. A separate five-site survey measured catches.",
      ref: "Design · 07p4",
      page: 4
    },
    evidence: {
      body: "Relative growth declined with richness (linear regression R² = 0.673, p < 0.001). The results text says grams. Figure 6 labels the ratio g/g, consistent with the formula.",
      ref: "Experiment 2 results · 07p6",
      page: 6
    },
    authors: {
      body: "The authors interpret reduced growth as evidence of biotic resistance.",
      ref: "Discussion · 07p9",
      page: 9
    },
    reading: "The decline supports short-term growth suppression in these assemblages. Species composition also varied across richness levels. The experiment did not test initial establishment.",
    growth: [
      1.98,
      1.02,
      0.89,
      0.64,
      0.38
    ],
    figure: {
      ref: "Original scatterplot · Fig. 6, 07p8",
      page: 8
    }
  },
  {
    id: "lennon",
    author: "Lennon et al.",
    year: 2003,
    title: "Daphnia lumholtzi",
    row: "94 · Questioned",
    url: "https://lennonlab.github.io/assets/publications/Lennon_etal_2003.pdf",
    views: {
      outcomes: {
        group: "presence",
        lead: "At higher diversity, invader presence",
        claim: "tended to be more likely",
        field: "evidence"
      },
      diversity: {
        group: "observed",
        lead: "Researchers",
        claim: "calculated Shannon diversity",
        field: "operationalization"
      },
      experiments: {
        group: "experiment",
        lead: "Researchers varied",
        claim: "nutrient supply",
        field: "context"
      }
    },
    hypothesis: {
      body: "The authors predicted that nutrient enrichment would make plankton communities more susceptible to invasion by D. lumholtzi.",
      ref: "Introduction · p. 192",
      page: 2
    },
    operationalization: {
      body: "Shannon diversity used relative biomass by taxon. A later detection also counted as evidence of earlier presence in that tank. This binary outcome does not measure abundance or long-term establishment.",
      ref: "Methods · pp. 193–194",
      page: 3
    },
    context: {
      body: "Each of three nutrient levels had eight tanks. Four per level received the invader and four served as controls. The presence analysis followed the 12 inoculated tanks for six weeks. Researchers did not assign Shannon diversity.",
      ref: "Setup · pp. 192–193",
      page: 2
    },
    evidence: {
      body: "Invader presence tended to accompany higher diversity and lower resident biomass. The nutrient categories showed no significant association with presence (p = 0.36). Evidence for the Shannon trend was limited (p = 0.065). Measured phosphorus and nitrogen concentrations each interacted with time.",
      ref: "Results · pp. 197–198, Figs. 5–6",
      page: 7
    },
    authors: {
      body: "The authors consider changes in food quality as a possible mechanism. This explanation remains untested here.",
      ref: "Discussion · p. 199",
      page: 9
    },
    reading: "The nutrient treatments gave no clear support for the predicted increase in invasion. The diversity trend runs counter to a simple resistance prediction, but the evidence is limited and diversity was not manipulated.",
    tests: [
      {
        factor: "Assigned nutrient levels",
        result: "No significant association",
        p: "0.36"
      },
      {
        factor: "Observed Shannon diversity",
        result: "Positive trend with limited evidence",
        p: "0.065"
      }
    ]
  },
  {
    id: "fernandes",
    author: "Fernandes et al.",
    year: 2013,
    title: "Urochloa arrecta",
    row: "63 · Undecided",
    url: "https://www.scielo.br/j/alb/a/cpnCKgfRLnH64yQn6MVHvGm/?ilang=pt_BR&lang=en",
    views: {
      outcomes: {
        group: "dominance",
        lead: "Grass-dominated patches",
        claim: "held fewer native taxa",
        field: "evidence"
      },
      diversity: {
        group: "observed",
        lead: "Researchers compared",
        claim: "native plant richness",
        field: "operationalization"
      },
      experiments: {
        group: "survey",
        lead: "Researchers paired",
        claim: "patches by dominance",
        field: "context"
      }
    },
    hypothesis: {
      body: "The authors expected patches dominated by U. arrecta to have lower native richness, Shannon diversity and biomass.",
      ref: "Introduction · p. 203"
    },
    operationalization: {
      body: "Grass dominance defined the groups. Investigators compared native taxon counts and above-water dry biomass per area. A non-dominated patch could still contain the grass.",
      ref: "Methods · pp. 203–205"
    },
    context: {
      body: "The survey paired nearby patches with and without grass dominance in eight streams in Paraná, Brazil. There is no pre-invasion baseline.",
      ref: "Sampling · pp. 203–204"
    },
    evidence: {
      body: "Seven of eight dominated patches lacked native taxa. Dominated patches had lower native richness (p < 0.001) and lower native biomass (p = 0.01).",
      ref: "Results · p. 205 & Fig. 3A–B, p. 206"
    },
    authors: {
      body: "The authors discuss both invasion of less diverse patches and competitive displacement of native plants.",
      ref: "Discussion · pp. 206–207"
    },
    reading: "The richness and biomass differences fit the authors’ prediction. They are consistent with biotic resistance, but the survey cannot tell whether low richness preceded invasion.",
    histories: [
      {
        label: "Resistance hypothesis",
        sequence: "Fewer native taxa → grass gains dominance"
      },
      {
        label: "Displacement hypothesis",
        sequence: "Grass gains dominance → native taxa decline"
      }
    ]
  }
];

const modes = {
  outcomes: {
    question: "What counts as invasion success?",
    groups: {
      growth: ["Growth", "Two-week relative gain"],
      presence: ["Presence", "Six weeks of sampling"],
      dominance: ["Dominance", "Patch grouping in eight streams"]
    }
  },
  diversity: {
    question: "What role did native diversity play?",
    groups: {
      assigned: ["Assigned", "Native richness was a treatment"],
      observed: ["Observed", "Diversity was recorded, even in the plankton experiment"]
    }
  },
  experiments: {
    question: "What did researchers manipulate?",
    groups: {
      experiment: ["Experiment", "Gu varied richness. Lennon varied nutrients."],
      survey: ["Field survey", "No baseline to resolve causal direction"]
    }
  }
};
