/**
 * Single Source of Truth for Yongxin (Kiki) Kong (yokongkk.github.io)
 */

export const SITE_CONFIG = {
  name: "Yongxin (Kiki) Kong",
  fullName: "Yongxin Kong, Ph.D.",
  email: "yokong@iu.edu",
  scholarUrl: "https://scholar.google.com/citations?user=8f8USHEAAAAJ&hl=en",
  githubUrl: "https://github.com/yokongkk",
  orcidUrl: "https://orcid.org/0000-0002-3321-6137",
  researchGateUrl: "https://www.researchgate.net/profile/Yongxin-Kong",
  avatarPath: "assets/img/profile.jpg",
  avatarFallbackPath: "assets/img/avatar-placeholder.svg",
  cvPdfPath: "assets/cv/Yongxin_Kong_CV.pdf",
  cvAvailable: true
};

export const WHATS_NEW = [
  {
    date: "2026.12",
    html: 'Presenting on the Ontologies panel at the <a href="https://cns-iu.github.io/workshops/2026-24hr/" target="_blank" rel="noopener noreferrer">24-Hour Human Physiology Event</a>.'
  },
  {
    date: "2026.11",
    html: 'Contributing to <a href="https://berlinscienceweek.com/programme/multiscale-human-touchpoints-0" target="_blank" rel="noopener noreferrer">Multiscale Human Touchpoints</a> (HRA&ndash;HuBMAP &times; HPO with Katy B&ouml;rner &amp; Peter Robinson) at Berlin Science Week!'
  },
  {
    date: "2026.11",
    html: 'New preprint on 10 Cell Ontology crosswalks &amp; Supertree across 81 organs with Nicole Vasilevsky (<a href="https://arxiv.org/abs/2611.05888" target="_blank" rel="noopener noreferrer">arXiv</a>).'
  },
  {
    date: "2026.09",
    html: 'First &amp; co-corresponding author paper HRAftu-LM-RAG (244K papers, 1.39M figures, 264 ontologies) published in <em><a href="https://doi.org/10.1038/s42003-026-10850-4" target="_blank" rel="noopener noreferrer">Communications Biology</a></em>!'
  },
  {
    date: "2025.06",
    html: 'Showcased the China HRA Mirror at the <a href="https://events.humancellatlas.org/2025GM" target="_blank" rel="noopener noreferrer">Human Cell Atlas General Meeting 2025</a> in Singapore.'
  },
  {
    date: "2025.04",
    html: 'Co-authored the HuBMAP 3D Human Reference Atlas paper in <em><a href="https://doi.org/10.1038/s41592-024-02563-5" target="_blank" rel="noopener noreferrer">Nature Methods</a></em>.'
  }
];

/**
 * CNS Reference Format (matching https://cns.iu.edu/publications):
 * Authors. (Year). "Title." Journal, Volume(Issue): Pages. doi.org/...
 */
export const PUBLICATIONS = [
  {
    id: "kong2026hraftu",
    selected: true,
    citationHtml:
      '<strong>Yongxin Kong</strong> and Katy B&ouml;rner. (2026). &ldquo;AI-supported extraction of functional tissue unit properties for Human Reference Atlas construction.&rdquo; <em>Communications Biology</em>, September 2026. <a href="https://doi.org/10.1038/s42003-026-10850-4" target="_blank" rel="noopener noreferrer">doi.org/10.1038/s42003-026-10850-4</a>'
  },
  {
    id: "vasilevsky2026crosswalks",
    selected: true,
    citationHtml:
      'Nicole Vasilevsky, Aleix Puig-Barbe, Andreas Bueckle, Ellen M. Quardokus, <strong>Yongxin Kong</strong>, Divya Prasanth Paraman, Jie Zheng, Yongqun He, Yashvardhan Jain, Bruce W. Herr II, and Katy B&ouml;rner. (2026). &ldquo;Compiling, Validating, and Using Human Reference Atlas Cell Type Annotation Crosswalks.&rdquo; <em>arXiv preprint</em> arXiv:2611.05888. <a href="https://doi.org/10.48550/arXiv.2611.05888" target="_blank" rel="noopener noreferrer">doi.org/10.48550/arXiv.2611.05888</a>'
  },
  {
    id: "ginda2026nihatlas",
    selected: false,
    citationHtml:
      'Michael P. Ginda, <strong>Yongxin Kong</strong>, and Katy B&ouml;rner. (2026). &ldquo;Research Collaborations Within and Across Disciplines in NIH-Funded Atlas Programs.&rdquo; <em>Preprint</em>, November 2026. <a href="https://github.com/cns-iu/nih-atlas-supporting-information" target="_blank" rel="noopener noreferrer">github.com/cns-iu/nih-atlas-supporting-information</a>'
  },
  {
    id: "kong2026hraaudit",
    selected: true,
    citationHtml:
      '<strong>Yongxin Kong</strong> et al. (2026). &ldquo;Anatomy- and provenance-aware auditing of human single-cell atlases (hra-audit).&rdquo; [in process]'
  },
  {
    id: "borner2025hubmap",
    selected: true,
    citationHtml:
      'Katy B&ouml;rner, Philip D. Blood, Jonathan C. Silverstein, Matthew Ruffalo, Rahul Satija, Sarah A. Teichmann, ..., <strong>Yongxin Kong</strong>, ..., and HRA Team. (2025). &ldquo;Human BioMolecular Atlas Program (HuBMAP): 3D Human Reference Atlas construction and usage.&rdquo; <em>Nature Methods</em>, 22(4): 845&ndash;860. <a href="https://doi.org/10.1038/s41592-024-02563-5" target="_blank" rel="noopener noreferrer">doi.org/10.1038/s41592-024-02563-5</a>'
  },
  {
    id: "kong2024hralit",
    selected: true,
    citationHtml:
      '<strong>Yongxin Kong</strong> and Katy B&ouml;rner. (2024). &ldquo;Publication, funding, and experimental data in support of Human Reference Atlas construction and usage.&rdquo; <em>Scientific Data</em>, 11(1): 574. <a href="https://doi.org/10.1038/s41597-024-03416-8" target="_blank" rel="noopener noreferrer">doi.org/10.1038/s41597-024-03416-8</a>'
  },
  {
    id: "kong2024qss",
    selected: false,
    citationHtml:
      '<strong>Yongxin Kong</strong>, Vicky Amar Daiya, and Katy B&ouml;rner. (2024). &ldquo;Scholarly publications and data set evidence for the Human Reference Atlas.&rdquo; <em>Quantitative Science Studies</em>, 5(1): 246&ndash;270. <a href="https://doi.org/10.1162/qss_a_00299" target="_blank" rel="noopener noreferrer">doi.org/10.1162/qss_a_00299</a>'
  },
  {
    id: "liu2021dataquality",
    selected: false,
    citationHtml:
      'C. Liu, G. Peng, <strong>Yongxin Kong</strong>, S. Li, and S. Chen. (2021). &ldquo;Data quality affecting big data analytics in smart factories: Research themes, issues and methods.&rdquo; <em>Symmetry</em>, 13(8): 1440.'
  }
];

/**
 * Four Research Themes (Max 2 Sentences Each)
 */
export const RESEARCH_THEMES = [
  {
    id: "theme-knowledge-extraction",
    title: "AI-Supported & Agentic Knowledge Extraction from Publications and Figures",
    summaryHtml:
      "I build containerized <strong>LLM, LVM, and ontology-grounded RAG</strong> pipelines (<strong>HRAftu-LM-RAG</strong>, <em>Communications Biology</em>, 2026) that extract structured knowledge from scholarly text and figures while suppressing hallucinations. Across 244,640 PMC articles and 1.39M figures, the workflow curated 331,189 microscopy scale bars, donor metadata, and 1.72M AS+CT+B mentions with verifiable paper- and figure-level provenance.",
    diagram: {
      src: "assets/diagrams/1.svg",
      alt: "AI-Supported and Agentic Knowledge Extraction from Publications and Figures diagram"
    },
    links: [
      { label: "Communications Biology (2026)", url: "https://doi.org/10.1038/s42003-026-10850-4" },
      { label: "GitHub", url: "https://github.com/cns-iu/hra-ftu-rag-supporting-information" },
      { label: "Zenodo Dataset (738 MB)", url: "https://doi.org/10.5281/zenodo.21877428" },
      { label: "Website", url: "https://cns-iu.github.io/hra-ftu-rag-supporting-information/" }
    ]
  },
  {
    id: "theme-heterogeneous-databases",
    title: "Multi-Source Heterogeneous Data Integration & Interoperable Atlas Databases",
    summaryHtml:
      'Within NIH data coordination initiatives (<strong>HuBMAP</strong> &amp; <strong>SenNet</strong>; <em>Nature Methods</em>, 2025), I designed <strong>HRAlit</strong> (<em>Scientific Data</em>, 2024; <em>QSS</em>, 2024)&mdash;an interconnected 22-table relational database (20.9M records, 13.2M linkages) unifying HRA ontologies (Uberon, CL, biomarkers) with 7.1M publications, 897K grants, and 1,816 CZ CELLxGENE and HuBMAP datasets. To automate cross-vocabulary interoperability, we also develop LLM- and RAG-assisted workflows generating <strong>SSSOM</strong> mappings linking <strong>Uberon</strong> and <strong>Cell Ontology (CL)</strong> IDs to <strong>MeSH</strong> terms (<a href="https://github.com/cns-iu/onto-llm-mapping" target="_blank" rel="noopener noreferrer">onto-llm-mapping</a>).',
    diagram: {
      src: "assets/diagrams/2.svg",
      alt: "Multi-Source Heterogeneous Data Integration and Interoperable Atlas Databases diagram"
    },
    links: [
      { label: "Scientific Data (2024)", url: "https://www.nature.com/articles/s41597-024-03416-8" },
      { label: "HRAlit GitHub", url: "https://github.com/cns-iu/hra-literature" },
      { label: "onto-llm-mapping (SSSOM)", url: "https://github.com/cns-iu/onto-llm-mapping" },
      { label: "Nature Methods (2025)", url: "https://doi.org/10.1038/s41592-024-02563-5" },
      {
        label: "QSS (2024)",
        url: "https://direct.mit.edu/qss/article/5/1/246/119838/Scholarly-publications-and-data-set-evidence-for"
      }
    ]
  },
  {
    id: "theme-hpo-visual-evidence",
    title: "Enriching Clinical Phenotype Ontologies (HPO) with Multimodal Visual Evidence",
    summaryHtml:
      "In ongoing collaboration with <strong>Prof. Peter N. Robinson</strong> (BIH @ Charit&eacute;), I adapt multimodal LVM + LLM screening and ontology-constrained caption grounding to curate human clinical phenotype figures from PubMed Central for the <strong>Human Phenotype Ontology (HPO)</strong> platform. Together with <strong>Prof. Katy B&ouml;rner</strong> and <strong>Prof. Robinson</strong>, we further bridge 3D reference anatomy (<strong>HRA&ndash;HuBMAP</strong>) with <strong>HPO</strong> disease traits for cross-scale clinical exploration (<em>Multiscale Human Touchpoints</em>, Berlin Science Week 2026).",
    diagram: {
      src: "assets/diagrams/3.svg",
      alt: "Enriching Clinical Phenotype Ontologies (HPO) with Multimodal Visual Evidence diagram"
    },
    links: [
      {
        label: "Berlin Science Week 2026 — HRA × HPO",
        url: "https://berlinscienceweek.com/programme/multiscale-human-touchpoints-0"
      }
    ]
  },
  {
    id: "theme-single-cell-auditing",
    title: "Ontology- & Anatomy-Aware Single-Cell Annotation Crosswalks and Auditing",
    summaryHtml:
      "Collaborating with <strong>Dr. Nicole Vasilevsky</strong> and <strong>Prof. Katy B&ouml;rner</strong>, we compiled and validated 10 SKOS-typed crosswalks mapping 9 single-cell and spatial annotation tools (47.3M spatial cells) to <strong>Cell Ontology (CL)</strong> across 81 organs (<em>arXiv:2611.05888</em>). Building on this CTann Supertree, I work on <strong>hra-audit</strong> (<em>in preparation</em>) across 34,796 datasets (233.0M cells in HuBMAP, GTEx, and CZ CELLxGENE), aiming to resolve silent cell-omission and cross-organ mislabeling biases via <strong>CL hierarchies</strong> and <strong>Uberon / ASCT+B anatomical axioms</strong>.",
    diagram: {
      src: "assets/diagrams/4.png",
      alt: "Ontology- and Anatomy-Aware Single-Cell Annotation Crosswalks and Auditing diagram",
      zoom2x: true
    },
    links: [{ label: "arXiv:2611.05888 (CL Crosswalks)", url: "https://arxiv.org/abs/2611.05888" }]
  }
];

export const OPEN_SOURCE_ITEMS = [
  {
    name: "cns-iu/hra-ftu-rag-supporting-information",
    url: "https://github.com/cns-iu/hra-ftu-rag-supporting-information",
    summary:
      "Containerized LVM + LLM + 264-ontology RAG workflows and visual overlays for HRA functional tissue unit extraction.",
    extraLinks: [{ label: "Website", url: "https://cns-iu.github.io/hra-ftu-rag-supporting-information/" }]
  },
  {
    name: "Zenodo Dataset (10.5281/zenodo.21877428)",
    url: "https://doi.org/10.5281/zenodo.21877428",
    summary:
      "738 MB curated archive of standardized scale-bar measurements, donor metadata, and 1.72M AS+CT+B entity provenance records.",
    extraLinks: []
  },
  {
    name: "cns-iu/hra-literature",
    url: "https://github.com/cns-iu/hra-literature",
    summary:
      "HRAlit 22-table relational database ETL linking ASCT+B ontology triples with CZ CELLxGENE Census API, HuBMAP Smart API, PubMed, and OpenAlex.",
    extraLinks: [{ label: "Paper", url: "https://www.nature.com/articles/s41597-024-03416-8" }]
  },
  {
    name: "cns-iu/onto-llm-mapping",
    url: "https://github.com/cns-iu/onto-llm-mapping",
    summary:
      "LLM- and RAG-assisted SSSOM (.sssom.csv) ontology mapping workflows linking Uberon and Cell Ontology (CL) identifiers to MeSH terms.",
    extraLinks: []
  },
  {
    name: "cns-iu/nih-atlas-supporting-information",
    url: "https://github.com/cns-iu/nih-atlas-supporting-information",
    summary:
      "Cross-consortium data harmonization and network analysis comparing HuBMAP, SenNet, and HTAN across 884 NIH awards.",
    extraLinks: []
  }
];

export const EVENTS_GALLERY = [
  {
    id: "berlin-2026",
    featuredOnHome: true,
    shortTitle: "Berlin Science Week 2026 — Multiscale Human Touchpoints",
    fullTitle: "Multiscale Human Touchpoints — Berlin Science Week 2026",
    locationMeta: "Nov 2026 · BIH @ Charité, Berlin",
    homeCaption:
      "BIH @ Charité, Berlin · Linking 3D HRA–HuBMAP & HPO with Katy Börner and Peter Robinson",
    descriptionHtml:
      "Joint interactive exhibition &amp; live researcher demos with <strong>Prof. Katy B&ouml;rner</strong> and <strong>Prof. Peter N. Robinson</strong>, connecting the <strong>3D Human Reference Atlas (HRA&ndash;HuBMAP)</strong> with the <strong>Human Phenotype Ontology (HPO)</strong> across ten spatial scales.",
    officialLinkLabel: "Official Programme",
    officialUrl: "https://berlinscienceweek.com/programme/multiscale-human-touchpoints-0",
    fallbackCityYear: "BIH @ Charité · Berlin, Nov 2026",
    photos: [
      {
        src: "assets/photos/berlin-2026-1.jpg",
        alt: "Berlin Science Week 2026 — Multiscale Human Touchpoints at BIH @ Charité",
        caption: "Multiscale Human Touchpoints (HRA–HuBMAP × HPO) with Katy Börner and Peter Robinson at BIH @ Charité, Berlin."
      }
    ]
  },
  {
    id: "hca-singapore-2025",
    featuredOnHome: true,
    shortTitle: "Human Cell Atlas (HCA) General Meeting 2025",
    fullTitle: "2025 Human Cell Atlas (HCA) General Meeting",
    locationMeta: "Jun 9–11, 2025 · SingHealth Academy, Singapore",
    homeCaption: "Singapore · Presenting and demonstrating the China HRA Mirror",
    descriptionHtml:
      "Presenting and demonstrating the <strong>China Human Reference Atlas (HRA) Mirror</strong> for global open-science atlas access and regional interoperability.",
    officialLinkLabel: "Official Event",
    officialUrl: "https://events.humancellatlas.org/2025GM",
    fallbackCityYear: "SingHealth Academy · Singapore, Jun 2025",
    photos: [
      {
        src: "assets/photos/hca-singapore-2025-1.jpg",
        alt: "Human Cell Atlas General Meeting 2025 in Singapore — China HRA Mirror presentation",
        caption: "Presenting and demonstrating the China HRA Mirror at the HCA General Meeting 2025, Singapore."
      }
    ]
  },
  {
    id: "issi-2023",
    featuredOnHome: false,
    shortTitle: "ISSI 2023 — 19th International Conference on Scientometrics & Informetrics",
    fullTitle: "19th International Conference on Scientometrics & Informetrics (ISSI 2023)",
    locationMeta: "Jul 2023 · Indiana University Bloomington",
    homeCaption: "Bloomington, IN · Scientometrics, informetrics, and open science research exchange",
    descriptionHtml:
      "19th International Conference of the International Society for Scientometrics and Informetrics (<strong>ISSI 2023</strong>), hosted at <strong>Indiana University Bloomington</strong>.",
    officialLinkLabel: "ISSI 2023 Page",
    officialUrl: "https://cns-iu.github.io/workshops/2023-07-02_issi/",
    fallbackCityYear: "Indiana University · Jul 2023",
    photos: [
      {
        src: "assets/photos/issi.jpg",
        alt: "Group photo at ISSI 2023 conference, Indiana University Bloomington",
        caption: "Group photo with participants at the 19th International Conference on Scientometrics & Informetrics (ISSI 2023), Indiana University Bloomington."
      }
    ]
  },
  {
    id: "nci-atlas-builders-2023",
    featuredOnHome: true,
    shortTitle: "NIH–CZI Junior Investigators Atlas Builders",
    fullTitle: "NIH–CZI Junior Investigators Atlas Builders Meeting",
    locationMeta: "March 2023 · New York",
    homeCaption: "New York, March 2023 · Cross-consortium exchange across HuBMAP, HTAN, SenNet & CZI",
    descriptionHtml:
      "Scientific exchange and cross-consortium collaboration across <strong>HuBMAP</strong>, <strong>HTAN</strong>, <strong>SenNet</strong>, and <strong>Chan Zuckerberg Initiative</strong> human atlas builders.",
    officialLinkLabel: "NCI Event Page",
    officialUrl: "https://events.cancer.gov/nci/juniorinvestigatorsatlasbuilders",
    fallbackCityYear: "New York · March 2023",
    photos: [
      {
        src: "assets/photos/nci-atlas-builders-2023-1.jpg",
        alt: "NIH–CZI Junior Investigators Atlas Builders Meeting 2023",
        caption: "Cross-consortium exchange across HuBMAP, HTAN, SenNet & CZI at the NIH–CZI Junior Investigators Atlas Builders Meeting (2023)."
      }
    ]
  }
];
