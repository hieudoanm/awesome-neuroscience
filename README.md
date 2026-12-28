# Awesome Neuroscience

![resources](https://img.shields.io/badge/resources-560-2dd4bf) ![categories](https://img.shields.io/badge/categories-13-7c6cf0) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/hieudoanm/awesome-neuroscience/blob/master/LICENSE) [![Contributors](https://img.shields.io/github/contributors/hieudoanm/awesome-neuroscience)](https://github.com/hieudoanm/awesome-neuroscience/graphs/contributors) [![Stars](https://img.shields.io/github/stars/hieudoanm/awesome-neuroscience?style=flat)](https://github.com/hieudoanm/awesome-neuroscience) [![CI](https://github.com/hieudoanm/awesome-neuroscience/actions/workflows/ci.yaml/badge.svg)](https://github.com/hieudoanm/awesome-neuroscience/actions/workflows/ci.yaml)

![Awesome Neuroscience — a structured neuroscience database](assets/banner.svg)

**A structured, machine-readable database of the neuroscience ecosystem.**

Discover the tools, data, research, institutions and technologies shaping our understanding of the brain — with stable identifiers, taxonomy, verification metadata and reusable open-data exports.

[Browse the directory](https://hieudoanm.github.io/awesome-neuroscience) · [News](https://hieudoanm.github.io/awesome-neuroscience/news) · [Contributing](CONTRIBUTING.md) · [GitHub repository](https://github.com/hieudoanm/awesome-neuroscience)

## Overview

Awesome Neuroscience is a curated, community-maintained database of the neuroscience ecosystem: companies and startups, open-source software, datasets and repositories, education and degree programs, journals and societies, research institutes, funding bodies, neuroethics organisations, and landmark books and papers. It is built for students, researchers, developers, clinicians and anyone exploring how we study the brain.

The catalogue is maintained as structured data — one row per resource in `packages/data/resources.csv` — and rendered both here and on the searchable website. Beyond names, descriptions and links, entries can carry decision metadata such as access cost, license, neuroscience modality and implementation platform when those facts are supported by authoritative sources. The same canonical data powers CSV, JSON and SQLite exports, making the project reusable as a dataset rather than only readable as a list.

## At a glance

|                 |              |                |                |
| --------------- | ------------ | -------------- | -------------- |
| **560** resources | **13** categories | **18** types | **25** countries |

## Explore categories

| Category | Resources |
| -------- | --------: |
| [BCI](#bci) | 15 |
| [Biotech](#biotech) | 21 |
| [Books & Papers](#books--papers) | 70 |
| [Data & Repositories](#data--repositories) | 29 |
| [Education](#education) | 138 |
| [Journals & Societies](#journals--societies) | 28 |
| [Neuroethics / Policy](#neuroethics--policy) | 4 |
| [Neuroimaging](#neuroimaging) | 12 |
| [Neurotechnology](#neurotechnology) | 19 |
| [Open Science & Funding](#open-science--funding) | 12 |
| [Pharma](#pharma) | 17 |
| [Research Institutes](#research-institutes) | 14 |
| [Software](#software) | 181 |

## Featured collections

- **[Computational Neuroscience](https://hieudoanm.github.io/awesome-neuroscience/collections/computational-neuroscience)** — Simulation, dynamical-systems models and foundation models for understanding neural circuits and brain dynamics.
- **[Brain Foundation Models](https://hieudoanm.github.io/awesome-neuroscience/collections/brain-foundation-models)** — Pretrained foundation models, tokenizers, libraries and runtimes for EEG, MEG, iEEG, fMRI and fNIRS representation learning.
- **[Neuroimaging Toolkit](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroimaging-toolkit)** — Open-source pipelines and standards for MRI, fMRI, EEG/MEG analysis and neuroimaging data management.
- **[Open Neuroscience Data](https://hieudoanm.github.io/awesome-neuroscience/collections/open-neuroscience-data)** — Public archives, repositories and consortium datasets spanning neuroimaging, electrophysiology and anatomy.
- **[Brain–Computer Interfaces](https://hieudoanm.github.io/awesome-neuroscience/collections/brain-computer-interfaces)** — Companies building non-invasive and implantable BCI hardware, from research headsets to clinical neurotechnology.
- **[Neuroscience with Python](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-with-python)** — Python libraries for neural data analysis — from spike sorting and calcium imaging to connectomics and behaviour.
- **[Stroke & Recovery Research](https://hieudoanm.github.io/awesome-neuroscience/collections/stroke-and-recovery-research)** — Clinical and computational research on post-stroke language outcome prediction and recovery.
- **[Neural Recording](https://hieudoanm.github.io/awesome-neuroscience/collections/neural-recording)** — Hardware and software for extracellular electrophysiology — acquisition, preprocessing and spike sorting.
- **[Neural Simulation & Modeling](https://hieudoanm.github.io/awesome-neuroscience/collections/neural-simulation)** — Simulators for single neurons, circuits and large-scale networks — from NEURON and NEST to Python-native spiking frameworks.
- **[Calcium Imaging & Behavior](https://hieudoanm.github.io/awesome-neuroscience/collections/calcium-imaging)** — Open-source pipelines for calcium imaging, pose estimation and behavioural analysis in freely moving animals.
- **[Connectomics & Circuit Mapping](https://hieudoanm.github.io/awesome-neuroscience/collections/connectomics)** — Tools and landmark studies for mapping neural connectivity — from C. elegans wiring diagrams to whole-brain atlases.
- **[EEG & MEG Analysis](https://hieudoanm.github.io/awesome-neuroscience/collections/eeg-meg-analysis)** — Toolboxes and standards for electroencephalography and magnetoencephalography — preprocessing, source imaging and real-time acquisition.
- **[Neural Data Standards](https://hieudoanm.github.io/awesome-neuroscience/collections/neural-data-standards)** — File formats and pipelines for sharing neural data — BIDS, NWB, NWB-adjacent tools and dataset management.
- **[Neural Decoding & Encoding](https://hieudoanm.github.io/awesome-neuroscience/collections/neural-decoding)** — Machine-learning models that decode brain activity or predict neural responses — foundation models, encoding models and benchmarks.
- **[Open Science & Funding](https://hieudoanm.github.io/awesome-neuroscience/collections/open-science-funding)** — Foundations, government programmes and platforms funding and governing open neuroscience.
- **[Neuroethics & Policy](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroethics-policy)** — Organisations and frameworks addressing the ethical, legal and societal implications of neurotechnology.
- **[Landmark Papers](https://hieudoanm.github.io/awesome-neuroscience/collections/landmark-papers)** — Foundational studies that shaped modern neuroscience — from Hodgkin–Huxley to place cells, connectomics and predictive coding.
- **[Neuroscience Journals](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-journals)** — Leading journals publishing neuroscience research across levels — from molecules to cognition.
- **[Neuroscience Societies](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-societies)** — Professional societies and conferences connecting the global neuroscience community.
- **[Neuroscience PhD Programs](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-phd-programs)** — Doctoral and graduate programs training the next generation of neuroscience researchers.
- **[Neuroscience Master's Programs](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-masters-programs)** — Taught and research master's programmes in neuroscience and cognitive science.
- **[Neuroscience Bachelor's Programs](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-bachelors-programs)** — Undergraduate degrees and concentrations in neuroscience, neurobiology and neural computation.
- **[Neuroscience Courses & Textbooks](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-courses)** — Online courses, lecture series and textbooks for learning neuroscience at every level.
- **[Neuroscience Video Channels](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-video-channels)** — YouTube channels and video lecture series covering neuroscience, brain health, neuroanatomy, computation and brain-inspired AI.
- **[Neuromodulation](https://hieudoanm.github.io/awesome-neuroscience/collections/neuromodulation)** — Companies developing implantable and non-invasive devices that stimulate or modulate neural activity.
- **[Consumer EEG & Wearables](https://hieudoanm.github.io/awesome-neuroscience/collections/consumer-eeg-wearables)** — Headbands, earbuds and wearable devices that measure brain activity for consumers and prosumers.
- **[Neuropharmaceuticals](https://hieudoanm.github.io/awesome-neuroscience/collections/neuropharmaceuticals)** — Companies developing drugs for neurological and psychiatric conditions.
- **[Neurology Biotech](https://hieudoanm.github.io/awesome-neuroscience/collections/neurology-biotech)** — Biotech companies pursuing gene therapy, oligonucleotides and CNS therapeutics for brain disorders.
- **[Brain Health Assessment](https://hieudoanm.github.io/awesome-neuroscience/collections/brain-health-assessment)** — Digital cognitive tests, diagnostics and imaging services for assessing brain health.
- **[Brain Research Institutes](https://hieudoanm.github.io/awesome-neuroscience/collections/research-institutes)** — Institutes, centres and large-scale collaborations dedicated to understanding the brain.
- **[Psychology Experiment Software](https://hieudoanm.github.io/awesome-neuroscience/collections/experiment-software)** — Toolboxes for building behavioural experiments — stimulus presentation, response collection and online studies.
- **[Neuroscience Books](https://hieudoanm.github.io/awesome-neuroscience/collections/neuroscience-books)** — Books covering neuroscience from molecular mechanisms to systems, cognition and computation.

_Browse all collections on the [website](https://hieudoanm.github.io/awesome-neuroscience/collections) — maintained in `packages/data/collections.json`._

## Featured resources

- **[MNE-Python](https://mne.tools)** — Python toolbox for MEG/EEG analysis and visualization _(Software)_
- **[OpenNeuro](https://openneuro.org)** — Free repository for BIDS-compliant neuroimaging datasets _(Dataset)_
- **[fMRIPrep](https://fmriprep.org)** — Robust preprocessing pipeline for fMRI data (nipreps) _(Software)_
- **[Brian2](https://brian2.readthedocs.io)** — Modern spiking neural network simulator written in Python _(Software)_
- **[CEBRA](https://www.cebra.ai)** — Consistent embeddings aligning behavioral and neural data across animals and modalities _(Software)_
- **[Neuralink](https://neuralink.com/)** — Implantable brain–computer interfaces connecting humans and AI _(Company)_
- **[Human Connectome Project](https://www.humanconnectome.org)** — Flagship project mapping human brain connectivity and circuits _(Project)_
- **[DeepLabCut](https://deeplabcut.github.io/DeepLabCut)** — Markerless pose estimation for animal behavior analysis _(Software)_

## News

The [news feed](https://hieudoanm.github.io/awesome-neuroscience/news) tracks announcements and press coverage from across the neuroscience industry — brain–computer interfaces, neurotechnology, neuropharma and neuroimaging — sourced from company newsrooms (Neuralink, Synchron, Motif Neurotech, Science Corporation, Cognixion, Neurosity) and major outlets. Items live in `packages/landing/public/data/news.csv`, sorted newest-first.

## Resource directory

The full catalogue below is generated from `packages/data/resources.csv`. Bracketed values are labelled decision metadata for access cost, license, implementation platform and neuroscience modality when available. The [website](https://hieudoanm.github.io/awesome-neuroscience) adds full-text search across those fields, filtering by type and country, structured detail pages, and machine-readable CSV/JSON downloads.

## BCI

### Implantable

- **[Blackrock Neurotech](https://blackrockneurotech.com)** — Utah array electrode systems and research BCIs for neuroscience and neuroengineering · _Salt Lake City, USA_
- **[Candoo Tech](https://www.candootech.com)** — Biohybrid interfaces that reconnect severed nerves to restore motor function · _Austin, USA_
- **[Motif Neurotech](https://www.motifneurotech.com)** — Multipolar microelectrode arrays for high-density cortical recording · _Austin, USA_
- **[Neuralink](https://neuralink.com/)** — Implantable brain–computer interfaces connecting humans and AI · _Fremont, USA_
- **[Nia Therapeutics](https://www.niatherapeutics.com)** — Bioelectronic implants targeting peripheral nerves and organs · _Waltham, USA_
- **[Paradromics](https://paradromics.com)** — High-channel-count implantable BCIs with micron-scale electrode arrays · _Austin, USA_
- **[Precision Neuroscience](https://www.precisionneuro.io/)** — Implantable high-density electrode arrays for minimally invasive neural recording · _New York, USA_ · [modality:electrophysiology]
- **[Science Corp](https://science.xyz)** — Minimally invasive endovascular BCI (PRIMA) via the superior sagittal sinus · _Alameda, USA_
- **[Synchron](https://synchron.com/)** — Endovascular Stentrode brain–computer interface delivered via blood vessels · _New York, USA_

### Non-Invasive

- **[Bitbrain](https://www.bitbrain.co/)** — Wearable EEG headset company serving research, clinical and BCI applications, with digital biomarkers for mental health · _Zaragoza, Spain_ · [modality:eeg]
- **[Cognixion](https://cognixion.com/)** — Developer of BoostAR, BCI-controlled augmented-reality glasses for ALS and paralysis · _Beverly, USA_
- **[Neurolutions](https://neurolutions.com/)** — Developer of IpsiHand, a wearable BCI restoring hand function after stroke · _Waterloo, Canada_
- **[Neurosity](https://neurosity.co/)** — Developer of the Notion EEG headset and open-source Notion OS brain-computer interface · _San Francisco, USA_ · [modality:eeg]
- **[OpenBCI](https://openbci.com/)** — Open-source EEG/EMG biosensing hardware and software community for brain-computer interfaces · _Brooklyn, USA_ · [modality:eeg] · [GitHub](https://github.com/OpenBCI/OpenBCI_GUI)
- **[Openwater](https://www.openwater.health)** — Open-source wearable platform: Open-Motion sensing and Open-LIFU ultrasound neuromodulation · _San Francisco, USA_ · [modality:neuromodulation]

## Biotech

### CNS & Neuropsychiatric Therapeutics

- **[Atai Life Sciences](https://www.atai.life/)** — Psychedelic-assisted therapy company developing treatments for treatment-resistant depression · _Berlin, Germany_
- **[COMPASS Pathways](https://www.cmps.com/)** — Developer of COMP360 psilocybin therapy for treatment-resistant depression · _London, UK_
- **[Cybin](https://cybin.com/)** — Psychedelic medicine company developing deuterated psilocybin and other CNS therapies · _Toronto, Canada_
- **[GH Research](https://ghres.com/)** — Clinical-stage biopharmaceutical developing mebufotenin (5-MeO-DMT) therapies — GH001 (inhaled) and GH002 (IV) — for treatment-resistant depression and related disorders · _Oxford, UK_
- **[MindMed](https://mindmed.co/)** — Clinical-stage psychedelic medicine company developing MM120 for anxiety and other mental health conditions · _New York, USA_
- **[Seelos Therapeutics](https://seelos.com/)** — CNS drug developer working on psilocybin microdosing and rare neurological diseases · _New York, USA_

### Gene Therapy

- **[AskBio](https://askbio.com)** — AAV gene therapy company developing treatments for Parkinson's disease · _Baarn, Netherlands_
- **[Avrobio](https://avrobio.com)** — Gene therapy company for lysosomal storage diseases · _Cambridge, USA_
- **[Capsida Biotherapeutics](https://capsida-bio.com)** — AAV capsid engineering platform for CNS gene delivery · _Houston, USA_
- **[Denali Therapeutics](https://www.denalitherapeutics.com)** — Biotech developing therapies for neurodegenerative and lysosomal storage diseases · _South San Francisco, USA_
- **[Encoded Therapeutics](https://encoded.com)** — AAV gene therapies for genetic neurological diseases (acquired by Vertex) · _South San Francisco, USA_ · [modality:genomics]
- **[MeiraGTx](https://www.meiragtx.com)** — Gene therapy company for neurological and ophthalmologic diseases · _New York, USA_
- **[Passage Bio](https://passagebio.com)** — Gene therapy company for neurodegenerative diseases · _Cambridge, USA_
- **[Solid Biosciences](https://www.solidbio.com)** — Gene therapy company for Duchenne muscular dystrophy · _Boston, USA_
- **[uniQure](https://uniqure.com)** — Gene therapy company — AAV treatments for neurodegenerative disease · _Amsterdam, Netherlands_
- **[Voyager Therapeutics](https://www.voyagertherapeutics.com)** — AAV gene therapy company targeting neurological diseases · _Bedford, USA_

### Immuno-Neurology

- **[Alector](https://alector.com)** — Immuno-neurology company developing antibodies for neurodegeneration · _South San Francisco, USA_
- **[Prevail Therapeutics](https://www.prevailtherapeutics.com)** — Antibody and gene therapies for neurodegeneration (acquired by Eli Lilly) · _New York, USA_

### Oligonucleotide Therapeutics

- **[Dyne Therapeutics](https://www.dyne-tx.com)** — Oligonucleotide therapeutics platform for CNS and muscle disease · _Waltham, USA_
- **[Stoke Therapeutics](https://stoketx.com)** — Antisense oligonucleotide therapies for genetic neurological diseases · _Bedford, USA_ · [modality:genomics]
- **[Wave Life Sciences](https://www.wavelifesciences.com)** — Oligonucleotide therapies for neurodegenerative diseases (HD, ALS, FTD) · _Cambridge, USA_

## Books & Papers

### Books

- **[Neural Data Science in Python](https://neuraldatascience.io/)** — Open textbook by Aaron Newman teaching Python for neural data analysis · _Halifax, Canada_
- **[Neural Data Science: A Machine Learning Approach](https://link.springer.com/book/10.1007/978-3-319-49926-1)** — Nielsen's Springer textbook on machine learning applied to neural data · _Berlin, Germany_
- **[Neuronal Dynamics](https://neuronaldynamics.epfl.ch/book.html)** — Gerstner, Kistler, Naud and Paninski's computational neuroscience textbook with exercises and code · _Lausanne, Switzerland_
- **[Neuroscience](https://books.google.com/books/about/Neuroscience.html?id=YwY7kAEACAAJ)** — Purves and colleagues' comprehensive undergraduate neuroscience textbook, sixth edition · _Sunderland, USA_
- **[Principles of Brain Dynamics](https://mitpress.mit.edu/9780262549905/principles-of-brain-dynamics/)** — Edited volume on global brain dynamics from leading theorists and experimentalists · _Cambridge, USA_
- **[Principles of Neural Science](https://neurology.mhmedical.com/book.aspx?bookID=3024)** — The definitive neuroscience textbook covering molecules to behavior, now in its sixth edition · _New York, USA_ · [modality:behavior]
- **[Spikes: Exploring the Neural Code](https://mitpress.mit.edu/9780262681087/spikes/)** — Bialek, Rieke and colleagues on information theory and neural spike trains · _Cambridge, USA_ · [modality:electrophysiology]
- **[The Tell-Tale Brain](https://wwnorton.com/books/9780393340624)** — Ramachandran's landmark popular science book on the neuroscience of consciousness and self · _New York, USA_
- **[Theoretical Neuroscience](https://mitpress.mit.edu/books/theoretical-neuroscience)** — Dayan and Abbott's classic quantitative text on neurons, networks and information · _Cambridge, USA_

### Research Papers

- **[A Connectome of the Adult Drosophila Central Brain](https://doi.org/10.1016/j.cell.2018.06.042)** — Zheng and colleagues publish the first whole-brain adult fly connectome · _Cambridge, USA_ · [modality:connectomics]
- **[Anipose](https://doi.org/10.1038/s41592-019-0647-8)** — Pereira and colleagues describe the 3D pose estimation toolkit for neuroscience · _London, UK_ · [modality:behavior]
- **[B-SOiD](https://doi.org/10.1038/s41592-021-01106-6)** — Hsu and Yttri describe the supervised and unsupervised behaviour classification method · _London, UK_ · [modality:behavior]
- **[BigBrain](https://doi.org/10.1126/science.1238510)** — Amunts and colleagues create a 20-micron whole-human-brain atlas · _Washington, USA_
- **[Brian2](https://doi.org/10.7554/eLife.47314)** — Stimberg and colleagues describe the spiking neural network simulator · _Cambridge, UK_
- **[CaImAn](https://doi.org/10.7554/eLife.38173)** — Giovannucci and colleagues describe the scalable calcium imaging analysis suite · _Cambridge, UK_ · [modality:calcium-imaging]
- **[CEBRA](https://doi.org/10.1038/s41586-023-06031-6)** — Schneider and colleagues introduce behavioural and neural embeddings that generalise across brain regions · _London, UK_ · [modality:behavior]
- **[Cerebral Organoids Model Human Brain Development](https://doi.org/10.1038/nature12517)** — Lancaster and colleagues grow mini-brains from human stem cells · _London, UK_
- **[Clues to the Symptoms of Alzheimer's Disease](https://doi.org/10.1126/science.1566069)** — Hardy and Higgins propose the amyloid cascade hypothesis · _Washington, USA_
- **[Columnar Organization of Somatosensory Cortex](https://doi.org/10.1152/jn.1957.20.4.408)** — Mountcastle's classic description of cortical columns · _Bethesda, USA_
- **[Deep Learning](https://doi.org/10.1038/nature14539)** — LeCun, Bengio and Hinton's landmark review that catalysed the deep learning revolution · _London, UK_
- **[DeepLabCut](https://doi.org/10.1038/s41593-018-0209-y)** — Mathis and colleagues use deep learning for markerless pose estimation in animals · _New York, USA_ · [modality:behavior]
- **[Diffusion Tensor Imaging](https://doi.org/10.1016/S0006-3495(94)80775-1)** — Basser and colleagues establish DTI as the standard for mapping white-matter tracts · _Rockville, USA_ · [modality:diffusion-mri]
- **[fMRIPrep](https://doi.org/10.1038/s41592-018-0235-4)** — Esteban and colleagues describe the automated fMRI preprocessing pipeline · _London, UK_ · [modality:fmri]
- **[Four Ethical Priorities for Neurotechnologies and AI](https://doi.org/10.1038/551159a)** — Yuste and colleagues lay out neuroethics priorities for emerging brain technologies · _London, UK_
- **[FreeSurfer](https://doi.org/10.1016/j.neuroimage.2012.01.021)** — Fischl and colleagues describe the automated cortical surface reconstruction and analysis software · _Amsterdam, Netherlands_
- **[FSL](https://doi.org/10.1016/j.neuroimage.2011.11.021)** — Jenkinson and colleagues describe the FMRIB Software Library for neuroimaging analysis · _Amsterdam, Netherlands_ · [modality:fmri/mri]
- **[Hodgkin-Huxley 1952](https://doi.org/10.1113/jphysiol.1952.sp004717)** — Seminal paper giving the first quantitative model of the action potential · _London, UK_
- **[Human Connectome Project](https://doi.org/10.1016/j.neuroimage.2012.10.052)** — Van Essen and colleagues describe the mapping of structural and functional brain connectivity · _Amsterdam, Netherlands_ · [modality:connectomics]
- **[LFADS](https://doi.org/10.1038/s41592-018-0109-9)** — Pandarinath and colleagues infer single-trial dynamics and compute perturbations in latent dynamical systems · _New York, USA_
- **[Long-Term Potentiation in the Hippocampus](https://doi.org/10.1113/jphysiol.1973.sp010273)** — Bliss and Lømo's discovery of LTP, the cellular basis of memory · _London, UK_
- **[Microstructure of a Spatial Map](https://doi.org/10.1038/nature04183)** — Hafting and colleagues discover grid cells in the entorhinal cortex · _London, UK_
- **[Millisecond-Timescale, Genetically Targeted Optical Control of Neural Activity](https://doi.org/10.1038/nn1525)** — Boyden and colleagues introduce optogenetics for controlling neurons with light · _London, UK_ · [modality:genomics]
- **[Mirror Neurons in the Monkey Premotor Cortex](https://doi.org/10.1093/brain/119.2.593)** — Rizzolatti and colleagues discover mirror neurons · _Oxford, UK_
- **[MNE-Python](https://doi.org/10.3389/fnins.2013.00267)** — Gramfort and colleagues describe the toolbox for MEG/EEG analysis · _Lausanne, Switzerland_ · [modality:eeg/meg]
- **[Molecular Cartography of the Brain by Multiplexed, Epitope-Registered Fluorescence in Situ Hybridization](https://doi.org/10.1126/science.aaf3089)** — Moffitt and colleagues introduce MERFISH spatial transcriptomics · _Washington, USA_ · [modality:genomics]
- **[MoSeq](https://doi.org/10.1016/j.neuron.2015.09.002)** — Wiltschko and colleagues describe the unsupervised behavioural syllable analysis method · _Cambridge, USA_ · [modality:behavior]
- **[MRIQC](https://doi.org/10.1371/journal.pone.0184661)** — Esteban and colleagues describe the automated quality control tool for MRI data · _San Francisco, USA_ · [modality:mri]
- **[MRtrix3](https://doi.org/10.1016/j.neuroimage.2019.116137)** — Tournier and colleagues describe the diffusion MRI analysis and tractography toolkit · _Amsterdam, Netherlands_ · [modality:diffusion-mri/mri/connectomics]
- **[Neural Data Transformer 3](https://arxiv.org/abs/2108.06963)** — Ye and Pandarinath describe a transformer for large-scale neural population dynamics · _Ithaca, USA_
- **[Neuronal Correlates of a Perceptual Decision](https://doi.org/10.1146/annurev.ne.12.030189.001051)** — Newsome, Britten and Movshon link MT spiking to motion discrimination · _Palo Alto, USA_
- **[Neuronal Wiring Diagram of an Adult Brain](https://doi.org/10.1038/s41586-024-07558-y)** — Dorkenwald and colleagues publish the adult Drosophila connectome at synaptic resolution · _London, UK_ · [modality:connectomics]
- **[Neuropixels](https://doi.org/10.1038/nature24636)** — Jun and colleagues introduce the first high-density silicon probe for large-scale neural recording · _London, UK_ · [modality:electrophysiology]
- **[Neuropixels 2.0](https://doi.org/10.1126/science.abf4588)** — Steinmetz and colleagues scale up to four-shank, 5120-site neural probes · _Washington, USA_ · [modality:electrophysiology]
- **[Neurosynth](https://doi.org/10.1038/nmeth.1635)** — Yarkoni and colleagues describe the large-scale automated meta-analysis platform · _London, UK_
- **[Nilearn](https://doi.org/10.3389/fninf.2014.00013)** — Abraham and colleagues describe the Python library for statistical learning on fMRI data · _Lausanne, Switzerland_ · [modality:fmri]
- **[Nipype](https://doi.org/10.3389/fninf.2011.00003)** — Gorgolewski and colleagues describe the neuroimaging data analysis framework · _Lausanne, Switzerland_ · [modality:mri]
- **[OpenNeuro](https://doi.org/10.7554/eLife.71774)** — Gorgolewski and colleagues describe the open platform for sharing neuroimaging datasets · _Cambridge, UK_ · [modality:mri]
- **[Oxygenation-Sensitive Contrast for Functional Blood Oxygenation Level-Dependent Magnetic Resonance Imaging](https://doi.org/10.1073/pnas.87.24.9868)** — Ogawa and colleagues discover the BOLD effect underlying fMRI · _Washington, USA_ · [modality:fmri/mri]
- **[Place Cells in the Hippocampus](https://doi.org/10.1152/jn.1971.34.6.1713)** — O'Keefe and Dostrovsky's discovery of hippocampal place cells · _Bethesda, USA_
- **[Population Coding in Primate Motor Cortex](https://doi.org/10.1126/science.3941825)** — Georgopoulos and colleagues show motor cortex neurons encode movement direction · _New York, USA_
- **[Predicting Language Outcome After Stroke Using Machine Learning](https://doi.org/10.1016/j.nicl.2025.103858)** — Saranti and colleagues test whether big-data ML improves post-stroke language prognosis · _Amsterdam, Netherlands_
- **[Predicting Language Outcome and Recovery After Stroke](https://doi.org/10.1038/nrneurol.2010.15)** — Price, Seghier and Leff's review of lesion-symptom mapping and outcome prediction · _London, UK_
- **[Predicting Recovery Following Stroke with Deep Learning](https://doi.org/10.1016/j.nicl.2024.103638)** — White and colleagues combine multimodal data and explainable AI for stroke recovery prediction · _Amsterdam, Netherlands_
- **[Predictive Coding in the Visual Cortex](https://doi.org/10.1038/nn0199_79)** — Rao and Ballard propose the influential predictive coding model of cortical function · _London, UK_
- **[Receptive Fields of Single Neurones in the Cat's Striate Cortex](https://doi.org/10.1113/jphysiol.1962.sp006837)** — Hubel and Wiesel's foundational paper on orientation-selective neurons · _London, UK_
- **[Single-Cell Transcriptomic Characterization of Human Cerebral Cortex Development](https://doi.org/10.1038/nmeth.3812)** — Cadwell and colleagues introduce Patch-seq combining patch clamp and RNA-seq · _London, UK_ · [modality:genomics]
- **[SLEAP](https://doi.org/10.1038/s41592-022-01426-1)** — Pereira and colleagues describe the multi-animal pose estimation framework · _London, UK_ · [modality:behavior]
- **[SpikeInterface](https://doi.org/10.7554/eLife.61834)** — Buccino and colleagues describe the unified framework for spike sorting and ephys analysis · _Cambridge, UK_ · [modality:electrophysiology]
- **[SPM](https://doi.org/10.1016/j.neuroimage.2011.03.012)** — Penny and colleagues describe the Statistical Parametric Mapping software package · _Amsterdam, Netherlands_
- **[Structural and Molecular Analysis of Intact Biological Systems](https://doi.org/10.1038/nature12134)** — Chung and colleagues introduce CLARITY tissue clearing for brain imaging · _London, UK_ · [modality:mri]
- **[Suite2p Pipeline](https://doi.org/10.1101/061507)** — Pachitariu and colleagues describe the two-photon calcium imaging pipeline · _New York, USA_ · [modality:calcium-imaging]
- **[Synthetic Epochal Analysis of Neural Data](https://doi.org/10.1126/science.aaa8357)** — Boyden and colleagues introduce expansion microscopy · _Washington, USA_
- **[Talking Off the Top of Your Head](https://doi.org/10.1016/0013-4694(88)90149-6)** — Farwell and Donchin introduce the P300 speller brain-computer interface · _Amsterdam, Netherlands_
- **[Testing the Disconnectome Symptom Discoverer Model](https://doi.org/10.1093/brain/awad352)** — Hope and colleagues validate disconnectome-based predictions on out-of-sample stroke language outcomes · _Oxford, UK_ · [modality:connectomics]
- **[The Adult Human Brain Atlas](https://doi.org/10.1038/nature11137)** — Hawrylycz and colleagues describe the Allen Human Brain Atlas gene-expression map · _London, UK_
- **[The Brain Imaging Data Structure](https://doi.org/10.1038/sdata.2016.44)** — Gorgolewski and colleagues propose BIDS, the standard for organizing neuroimaging data · _London, UK_ · [modality:mri]
- **[The Neurodata Without Borders Ecosystem](https://doi.org/10.7554/eLife.78362)** — Rübel and colleagues describe the NWB standard and software ecosystem for neurophysiology · _Cambridge, UK_
- **[The PLORAS Database](https://doi.org/10.1016/j.neuroimage.2015.03.083)** — Seghier and colleagues describe the open stroke-recovery imaging and language-outcome repository · _Amsterdam, Netherlands_
- **[The Structure of the Nervous System of Caenorhabditis elegans](https://doi.org/10.1098/rstb.1986.0056)** — White and colleagues map the complete C. elegans connectome · _London, UK_ · [modality:connectomics]
- **[TractSeg](https://doi.org/10.1038/s41598-018-32186-x)** — Wasserthal and colleagues describe the deep-learning white-matter tract segmentation method · _London, UK_

## Data & Repositories

### Archives

- **[Allen Brain Atlas](https://brain-map.org)** — Multimodal atlas of mouse and human brain structure and function · _Seattle, USA_ · [access:free]
- **[Allen Cell Types](https://celltypes.brain-map.org/)** — Interactive atlas of cell types in the mouse visual cortex from the Allen Institute · _Seattle, USA_ · [access:free]
- **[BossDB](https://bossdb.org)** — Cloud archive hosting hundreds of terabytes of microscopy data · _Baltimore, USA_ · [access:free]
- **[CRCNS](https://crcns.org)** — Collaborative Research in Computational Neuroscience data sharing community · _La Jolla, USA_ · [access:free]
- **[DANDI Archive](https://dandiarchive.org)** — BRAIN Initiative archive for neurophysiology data (NWB standard) · _Cambridge, USA_ · [access:free] · [GitHub](https://github.com/dandi)
- **[EBRAINS](https://ebrains.eu/)** — European digital research infrastructure for neuroscience data, tools and computing · _Geneva, Switzerland_ · [access:free]
- **[GIN](https://gin.g-node.org)** — GIN Server — modern research data management for neuroscience · _Berlin, Germany_ · [access:free] · [GitHub](https://github.com/G-Node/GIN)
- **[iEEG.org](https://www.ieeg.org)** — NINDS repository of human intracranial EEG data · _Philadelphia, USA_ · [access:free · modality:ieeg/eeg]
- **[NDA](https://nda.nih.gov)** — NIMH Data Archive for sharing human neuroimaging, genomic and behavioral data · _Bethesda, USA_ · [access:free · modality:mri/behavior/genomics]
- **[NeuroVault](https://www.neurovault.org)** — Open repository of unthresholded statistical brain maps · _Hanover, USA_ · [access:free · license:MIT · platform:python] · [GitHub](https://github.com/NeuroVault/NeuroVault)
- **[NITRC](https://www.nitrc.org)** — Neuroimaging Tools and Resources Collaboratory · _Global, Worldwide_ · [access:free · modality:mri]
- **[OpenNeuro](https://openneuro.org)** — Free repository for BIDS-compliant neuroimaging datasets · _Stanford, USA_ · [access:free · modality:mri] · [GitHub](https://github.com/OpenNeuroOrg)
- **[OpenNeuro Datasets](https://github.com/OpenNeuroDatasets/)** — Community repository of shared datasets on the OpenNeuro platform · _Stanford, USA_ · [access:free] · [GitHub](https://github.com/OpenNeuroDatasets/)
- **[PhysioNet](https://physionet.org/)** — Open repository of physiological signals and clinical data for computational physiology research · _Boston, USA_ · [access:free]
- **[ADNI](https://adni.loni.usc.edu/)** — Longitudinal multimodal imaging, clinical, biomarker and genetic data for Alzheimer's disease research · _Los Angeles, USA_ · [access:free · modality:genomics]
- **[ABIDE](https://fcon_1000.projects.nitrc.org/indi/abide/)** — Multisite collection of resting-state fMRI, structural MRI and phenotypic data for autism research · _New York, USA_ · [access:free · modality:fmri/mri]
- **[OASIS](https://sites.wustl.edu/oasisbrains/)** — Open access series of cross-sectional and longitudinal brain MRI datasets · _Saint Louis, USA_ · [access:free · modality:mri]
- **[IXI Dataset](https://brain-development.org/ixi-dataset/)** — Nearly 600 multimodal MRI scans from healthy volunteers collected at three London hospitals · _London, UK_ · [access:free · modality:mri]
- **[1000 Functional Connectomes Project](https://fcon_1000.projects.nitrc.org/)** — Open multisite resting-state fMRI data-sharing project for functional connectomics · _New York, USA_ · [access:free · modality:fmri/connectomics]

### Repositories

- **[BrainMap](https://brainmap.org/)** — Open database of neuroimaging and brain activation coordinates from published studies · _San Antonio, USA_ · [access:free · modality:mri]
- **[Lead-DBS](https://www.lead-dbs.org/)** — Open database of deep brain stimulation electrode coordinates and connectivity for neuroscience research · _Aachen, Germany_ · [access:free · modality:connectomics/neuromodulation]
- **[ModelDB](https://modeldb.science)** — Curated repository of published computational neuroscience models · _New Haven, USA_ · [access:free]
- **[NeuroElectro](https://neuroelectro.org)** — Database of neuron electrophysiological properties mined from literature · _Paris, France_ · [access:free · modality:electrophysiology]
- **[NeuroMorpho](https://neuromorpho.org)** — Curated repository of digitally reconstructed neuron morphologies · _Ashburn, USA_ · [access:free]
- **[OpenWorm](https://openworm.org)** — Open project simulating the C. elegans nervous system · _Global, Worldwide_ · [access:free]
- **[Whole Brain Catalog](https://wholebraincatalog.org)** — Virtual catalog of a complete mouse brain with registered data · _Los Angeles, USA_ · [access:free]
- **[TemplateFlow](https://www.templateflow.org/)** — Version-controlled archive of brain templates and atlases for human and nonhuman neuroimaging · [access:free · modality:mri] · [GitHub](https://github.com/templateflow/templateflow)
- **[Scalable Brain Atlas](https://scalablebrainatlas.incf.org/)** — Interactive web atlas viewer providing access to brain parcellations across species · [access:free]
- **[NeuroDebian](https://neuro.debian.net/)** — Debian/Ubuntu package repository for neuroscience research software · [access:free · platform:python] · [GitHub](https://github.com/neurodebian/neurodebian)

## Education

### Bachelor's Programs

- **[Brain and Cognitive Sciences (MIT Course 9)](https://bcs.mit.edu/academic-program/course-9-brain-and-cognitive-sciences)** — MIT's flagship undergraduate major spanning molecular neuroscience to cognitive science · _Cambridge, USA_
- **[BS in Neuroscience (University of Texas at Austin)](https://cns.utexas.edu/)** — Natural Sciences major spanning molecular, systems and cognitive neuroscience · _Austin, USA_
- **[BS Neuroscience (UCLA)](https://neuroscience.ucla.edu/)** — Capstone interdepartmental major requiring a research thesis · _Los Angeles, USA_
- **[BSc Neuroscience (Western University)](https://www.schulich.uwo.ca/find-your-program/undergraduate/bsc-neuroscience.html)** — Ontario Honours specialization in neuroscience within the Schulich School of Medicine · _London, Canada_
- **[Major in Neuroscience (McGill University)](https://www.mcgill.ca/neuroscience/programs/major)** — Competitive B.Sc. major borrowing from biology, psychology, physics and computer science · _Montreal, Canada_
- **[Neural Computation BS (Carnegie Mellon University)](https://www.ri.cmu.edu/education/neural-computation-bs/)** — Pittsburgh's flagship major at the intersection of neuroscience, machine learning and theory · _Pittsburgh, USA_
- **[Neurobiology Track (UC Berkeley MCB)](https://mcb.berkeley.edu/)** — Neurobiology concentration within the Molecular and Cell Biology BA · _Berkeley, USA_
- **[Neuroscience (University of Washington)](https://neuroscience.uw.edu/)** — Seattle undergraduate neuroscience program across the neurobiology and psychology departments · _Seattle, USA_
- **[Neuroscience (Vanderbilt University)](https://as.vanderbilt.edu/neuroscience/)** — College of Arts and Science major with strong imaging and behavioural neuroscience training · _Nashville, USA_ · [modality:behavior]
- **[Neuroscience AB/BS (Duke University)](https://neuro.duke.edu/)** — Trinity College major covering neurobiology through systems and cognitive neuroscience · _Durham, USA_
- **[Neuroscience BS (Johns Hopkins)](https://krieger.jhu.edu/neuroscience/bs-program/)** — Four-year BS with concentrations in cellular/molecular, cognitive, computational or systems neuroscience · _Baltimore, USA_
- **[Neuroscience BS (University of Pittsburgh)](https://www.neuroscience.pitt.edu/)** — Dietrich School major with dedicated neuroscience department · _Pittsburgh, USA_
- **[Neuroscience Concentration (Harvard)](https://neuro.fas.harvard.edu/neuroscience-concentration)** — Harvard College concentration within the interdepartmental neuroscience community · _Cambridge, USA_
- **[Neuroscience Major (Northwestern University)](https://neurobiology.northwestern.edu/)** — Undergraduate neuroscience major within the Department of Neurobiology · _Evanston, USA_
- **[Neuroscience Major (UC San Diego)](https://neurosciences.ucsd.edu/)** — Undergraduate neuroscience major within the Division of Biological Sciences · _La Jolla, USA_
- **[Neuroscience Major (University of Melbourne)](https://study.unimelb.edu.au/find/courses/major/neuroscience/)** — Major within Bachelor of Biomedicine or Bachelor of Science covering neural systems and behaviour · _Melbourne, Australia_ · [modality:behavior]
- **[Neuroscience Major (University of Michigan)](https://lsa.umich.edu/neuroscience.html)** — LSA major spanning molecular, systems and cognitive neuroscience · _Ann Arbor, USA_
- **[Neuroscience Major (University of Pennsylvania)](https://www.neuroscience.upenn.edu/undergraduate/major)** — Interdepartmental major (formerly BBB) with research-intensive tracks · _Philadelphia, USA_
- **[Neuroscience Major (Yale)](https://neuro.yale.edu/education/neuroscience-major)** — Interdisciplinary BS/BA major jointly sponsored by MCDB and Psychology · _New Haven, USA_
- **[Neuroscience ScB (Brown University)](https://www.brown.edu/academics/neuroscience/)** — Brown's only ScB in the Department of Neuroscience · _Providence, USA_

### Community

- **[Brainhack](https://brainhack.org/)** — Global network of community-run hackathons and unconferences advancing open, reproducible neuroscience · _Global, Worldwide_ · [access:free] · [GitHub](https://github.com/brainhackorg)
- **[Neurostars](https://neurostars.org)** — Neuroscience Q&A community for researchers · _Global, Worldwide_ · [access:free]

### Courses & Programs

- **[NeuroHackademy](https://neurohackademy.org/)** — Two-week neuroimaging and data science summer course at the University of Washington, also held online with a hackathon second week · _Seattle, USA_ · [modality:mri] · [GitHub](https://github.com/neurohackademy)
- **[Neuromatch Academy](https://neuromatch.io/)** — Free virtual summer courses in computational neuroscience, deep learning and AI for science, with open curriculum on GitHub · _Beaverton, USA_ · [GitHub](https://github.com/NeuromatchAcademy) · [YouTube](https://www.youtube.com/@neuromatchacademy)

### Master's Programs

- **[Brain and Cognitive Sciences (University of Amsterdam)](https://www.uva.nl/en/masters/masters-programmes/brain-and-cognitive-sciences)** — Research master's from molecule to mind across neuroscience, biology, linguistics, AI and philosophy · _Amsterdam, Netherlands_
- **[Cognitive and Clinical Neuroscience MSc](https://www.sussex.ac.uk/study/masters/courses/cognitive-and-clinical-neuroscience-msc)** — University of Sussex MSc with hands-on fMRI, EEG and research-methods training · _Brighton, UK_ · [modality:eeg/fmri]
- **[Cognitive Neuroimaging and Data Science MSc](https://www.birmingham.ac.uk/study/postgraduate/subjects/psychology-courses/cognitive-neuroimaging-and-data-science-msc)** — University of Birmingham MSc combining cognitive neuroscience, neuroimaging and data science · _Birmingham, UK_ · [modality:mri]
- **[Cognitive Neuropsychology (VU Amsterdam)](https://vu.nl/en/education/master/cognitive-neuropsychology-research/curriculum)** — Two-year research master's integrating cognitive models, patients and neuroimaging techniques · _Amsterdam, Netherlands_ · [modality:mri]
- **[Cognitive Neuroscience and Clinical Neuropsychology (University of Padua)](https://www.unipd.it/en/corsi-di-laurea/cognitive-neuroscience-and-clinical-neuropsychology)** — Two-year English-taught master's in electrophysiology, neuroimaging and brain stimulation · _Padua, Italy_ · [modality:mri/electrophysiology/neuromodulation]
- **[Cognitive Neuroscience MSc (University of Nottingham)](https://www.nottingham.ac.uk/study/postgraduate-taught/courses/cognitive-neuroscience-msc.html)** — MSc covering fMRI, MEG, EEG and TMS methods within the university that pioneered MRI · _Nottingham, UK_ · [modality:eeg/meg/fmri/mri/neuromodulation]
- **[Cognitive Neuroscience MSc (University of York)](https://www.york.ac.uk/study/postgraduate-taught/courses/msc-cognitive-neuroscience/)** — MSc exploring brain mechanisms of behaviour using fMRI, MEG, EEG and TMS at the York Neuroimaging Centre · _York, UK_ · [modality:eeg/meg/fmri/mri/behavior/neuromodulation]
- **[Human Potential and Performance MSc (NUS)](https://medicine.nus.edu.sg/graduate-studies/m-sc-human-potential-and-performance/)** — NUS Yong Loo Lin School of Medicine MSc with an Applied Neuroscience specialization · _Singapore, Singapore_
- **[Integrative Neuroscience MSc (University of Glasgow)](https://www.gla.ac.uk/postgraduate/taught/integrative-neuroscience/)** — MSc from molecules to mind: cognitive brain imaging, fundamental neuroscience and brain disorders · _Glasgow, UK_ · [modality:mri]
- **[Master in Neuroscience (University of Geneva)](https://www.unige.ch/bachelor-master/en/masters/neuroscience)** — Two-year interdisciplinary research master's jointly run by Medicine, Science and Psychology faculties · _Geneva, Switzerland_
- **[Master of Brain and Mind Sciences (University of Sydney)](https://www.sydney.edu.au/courses/courses/pc/master-of-brain-and-mind-sciences.html)** — Postgraduate coursework degree at the Brain and Mind Centre covering disorders of brain and mind · _Sydney, Australia_
- **[Master of Neuroscience (Australian National University)](https://science.anu.edu.au/study/masters/master-neuroscience)** — Two-year research-based master's with optogenetics, neural recording and retinal research projects · _Canberra, Australia_ · [modality:electrophysiology/genomics]
- **[Master's in Cognitive Science (University of Trento)](https://corsi.unitn.it/en/cognitive-science)** — Two-year interdisciplinary master's with a Cognitive Neuroscience track plus computational and behavioural tracks · _Rovereto, Italy_ · [modality:behavior]
- **[Master's Programme in Neuroscience (University of Helsinki)](https://www.helsinki.fi/en/degree-programmes/neuroscience-masters-programme)** — Two-year interdisciplinary MSc with Molecular and Physiological Basis of Health or Neuroscience tracks · _Helsinki, Finland_
- **[MSc Cognitive Neuroscience (University of East Anglia)](https://www.uea.ac.uk/course/postgraduate/msc-cognitive-neuroscience)** — One-year MSc using fMRI, EEG and TMS at UEA's Norwich brain imaging centre · _Norwich, UK_ · [modality:eeg/fmri/mri/neuromodulation]
- **[MSc in Neuroscience (Oxford)](https://www.ox.ac.uk/admissions/graduate/courses/msc-neuroscience)** — University of Oxford interdisciplinary MSc with two laboratory rotations across nine+ departments · _Oxford, UK_
- **[Neuroscience MSc (Cardiff University)](https://www.cardiff.ac.uk/study/postgraduate/taught/courses/course/neuroscience-msc)** — MSc on the neurobiological basis of mental disorders with genomics, in-vitro models and brain imaging · _Cardiff, UK_ · [modality:mri/genomics]
- **[Neuroscience MSc (Imperial College London)](https://www.imperial.ac.uk/study/courses/postgraduate-taught/translational-neuroscience/)** — One-year MSc with streams in psychiatry, brain imaging and machine learning or neurodegeneration and neurotrauma · _London, UK_ · [modality:mri]
- **[Neuroscience MSc (King's College London)](https://www.kcl.ac.uk/study/postgraduate-taught/courses/neuroscience-msc)** — One-year interdisciplinary MSc covering molecular, cellular, systems and cognitive neuroscience · _London, UK_
- **[Neuroscience MSc (UCL)](https://www.ucl.ac.uk/study/prospective-students/graduate/courses/neuroscience-msc)** — University College London one-year MSc integrating molecular through cognitive approaches to the nervous system · _London, UK_
- **[Neuroscience MSc (University of Manchester)](https://www.manchester.ac.uk/study/masters/courses/list/08173/msc-neuroscience/)** — Research-focused MSc with a dedicated project in a leading neuroscience laboratory · _Manchester, UK_
- **[Research Master Cognitive Neuroscience (Radboud University)](https://www.ru.nl/en/education/masters/cognitive-neuroscience-research)** — Two-year research master's within the Donders Institute with four research tracks · _Nijmegen, Netherlands_

### PhD Programs

- **[Doctoral Program in Neuroscience (University of Tübingen)](https://www.neuroschool-tuebingen.de/phd/)** — GTC umbrella program awarding Dr.rer.nat. in Neuroscience across Tübingen labs · _Tübingen, Germany_
- **[Doctoral Programme in Neuroscience (Karolinska Institutet)](https://ki.se/en/neuro/doctoral-education)** — KI's doctoral programme covering cellular/molecular, circuits, cognition and disorders · _Stockholm, Sweden_
- **[DPhil in Neuroscience 1+3 (Oxford)](https://www.ox.ac.uk/admissions/graduate/courses/dphil-neuroscience)** — Integrated master's-then-DPhil route across Oxford's neuroscience departments · _Oxford, UK_
- **[Fudan SANS Neuroscience Center](https://fsnc.fudan.edu.cn/en/)** — Joint research centre at Fudan University recruiting PhD students across four neuroscience directions · _Shanghai, China_
- **[IMPRS for Brain & Behavior](https://www.imprs-brain-behavior.mpg.de/)** — Fully-funded Max Planck PhD school in Bonn focused on neuroethology and neural basis of behavior · _Bonn, Germany_ · [modality:behavior]
- **[IMPRS for Neural Circuits](https://maxplanckneuroscience.org/imprs-for-neural-circuits/)** — Max Planck PhD program in Frankfurt on neural circuits from molecules to behaviour · _Frankfurt, Germany_ · [modality:behavior]
- **[IMPRS on Cognitive NeuroImaging](https://imprs-coni.mpg.de/program-overview)** — Max Planck PhD school in Leipzig covering cognitive, clinical and neuroimaging neuroscience · _Leipzig, Germany_ · [modality:mri]
- **[Neuroscience Graduate Program (McGill University)](https://www.mcgill.ca/neuroscience)** — McGill's PhD program within the integrated neuroscience community · _Montreal, Canada_
- **[Neuroscience Graduate Program (University of Michigan)](https://neuroscience.med.umich.edu/)** — UM interdisciplinary PhD program spanning cellular to cognitive neuroscience · _Ann Arbor, USA_
- **[Neuroscience Graduate Programme (University of Tokyo)](https://neurosci.umin.jp/e/admission.html)** — Major in Neuroscience at the University of Tokyo Graduate School of Medicine · _Tokyo, Japan_
- **[Neuroscience Interdepartmental Program (UCLA)](https://nidp.neuroscience.ucla.edu/)** — UCLA's NSIDP PhD program with strengths in imaging, computation and disease · _Los Angeles, USA_
- **[Neuroscience MSc/PhD (Queen's University)](https://www.queensu.ca/academic-calendar/graduate-studies/programs-study/neuroscience/)** — Kingston graduate program through the Centre for Neuroscience Studies · _Kingston, Canada_
- **[Neuroscience PhD (Johns Hopkins)](https://neuroscience.jhu.edu/)** — PhD program within the Solomon H. Snyder Department of Neuroscience · _Baltimore, USA_
- **[Neuroscience PhD (UC Berkeley)](https://grad.berkeley.edu/program/neuroscience-phd/)** — Helen Wills Neuroscience PhD Program with ~65 training faculty across campus · _Berkeley, USA_
- **[Neuroscience PhD (UCL)](https://www.ucl.ac.uk/neuroscience)** — University College London doctoral training across its neuroscience institutes and departments · _London, UK_
- **[Neuroscience PhD (University of Pennsylvania)](https://www.neuroscience.upenn.edu/)** — Penn's neuroscience graduate group with rotations across affiliated institutes · _Philadelphia, USA_
- **[NIPS SOKENDAI PhD Courses](https://www.nips.ac.jp/eng/graduate/dr_course.html)** — 5-year and 3-year doctoral courses at the National Institute for Physiological Sciences · _Okazaki, Japan_
- **[NTU Neuroscience PhD Programme](https://www.ntu.edu.sg/research/research-focus/research-cluster-3-BrainandLearning/programmes)** — Doctoral programme at NTU Singapore with rotations across 80+ faculty in neuroscience · _Singapore, Singapore_
- **[PhD in Brain and Cognitive Sciences (MIT)](https://bcs.mit.edu/academic-program)** — Doctoral training across molecular, systems, cognitive and computational neuroscience · _Cambridge, USA_
- **[PiN PhD Program (Harvard Medical School)](https://pinphd.hms.harvard.edu/)** — Harvard's Program in Neuroscience training ~150 faculty across Boston institutions · _Boston, USA_
- **[RIKEN CBS Joint Graduate School Program](https://cbs.riken.jp/en/renkei/about_program.html)** — Collaborative graduate school programme for PhD research at RIKEN Center for Brain Science · _Wako, Japan_
- **[Stanford Neurosciences IDP](https://med.stanford.edu/neurogradprogram.html)** — Interdepartmental PhD program training leaders in neuroscience research, education and outreach · _Stanford, USA_

### Program Directories

- **[FENS School Network Programme Directory](https://www.fens.org/careers/networks/nens/nens-directory-list)** — Directory of 200+ graduate neuroscience schools across 28 European countries · _Brussels, Belgium_ · [access:free]
- **[Neuroscience PhD Programs (Grad School Navigator)](https://gradschoolnavigator.com/neuroscience/phd)** — US-focused directory of neuroscience PhD programs with deadlines and funding data · _Washington, USA_ · [access:free]

### Textbooks & Courses

- **[Andy's Brain Book](https://andysbrainbook.com)** — Free fMRI/neuroimaging textbook companion to Andy’s Brain Blog · _Eugene, USA_ · [access:free · modality:fmri/mri]
- **[Computational Cognitive Neuroscience](https://www.compneuro.org/book)** — Free online textbook on biologically based models of brain and behavior · _Los Angeles, USA_ · [access:free · license:CC-BY-4.0 · modality:behavior] · [GitHub](https://github.com/compcogneuro/book)
- **[Computational Neuroscience](https://www.coursera.org/learn/computational-neuroscience)** — Coursera course introducing computational methods for vision, sensorimotor control, learning and memory · _Seattle, USA_ · [access:freemium]
- **[Computational Neuroscience: Neuronal Dynamics of Cognition](https://www.edx.org/learn/neuroscience/ecole-polytechnique-federale-de-lausanne-computational-neuroscience-neuronal-dynamics-of-cognition)** — EPFL edX course on computational models of cognition and behavior · _Lausanne, Switzerland_ · [access:freemium · modality:behavior]
- **[Computational-Neuroscience-UW](https://github.com/computational-neuroscience/Computational-Neuroscience-UW)** — Python simulation scripts supplementing the UW Coursera comp neuro course · _Seattle, USA_ · [access:free · platform:jupyter] · [GitHub](https://github.com/computational-neuroscience/Computational-Neuroscience-UW)
- **[Fundamental Neuroscience for Neuroimaging](https://www.coursera.org/learn/neuroscience-neuroimaging)** — Johns Hopkins course on fundamental neuroscience concepts underlying neuroimaging methods · _Baltimore, USA_ · [access:freemium · modality:mri]
- **[Human Neuroanatomy](https://www.coursera.org/learn/anatomy403-3x)** — University of Michigan Coursera course on gross anatomy of the central and peripheral nervous systems · _Ann Arbor, USA_ · [access:freemium]
- **[Mathematical Tools for Neuroscience](https://ebatty.github.io/MathToolsforNeuroscience/)** — Harvard Neurobiology 212 course materials: math for neural modeling · _Cambridge, USA_ · [access:free · license:MIT · platform:jupyter] · [GitHub](https://github.com/ebatty/MathToolsforNeuroscience)
- **[Medical Neuroscience](https://www.coursera.org/learn/medical-neuroscience)** — Duke Coursera course on the functional organization and neurophysiology of the human CNS · _Durham, USA_ · [access:freemium]
- **[Neural Data Science](https://neural-data-science-course.github.io/index.html)** — Open online course on quantitative methods for systems neuroscience · _Stanford, USA_ · [access:free]
- **[Neuromarketing](https://www.coursera.org/specializations/neuromarketing)** — Johns Hopkins Coursera specialization applying neuroscience to marketing and consumer behavior · _Baltimore, USA_ · [access:freemium · modality:behavior]
- **[Neuronal Dynamics](https://neuronaldynamics.epfl.ch)** — Open-access EPFL textbook on computational and theoretical neuroscience · _Lausanne, Switzerland_ · [access:free]
- **[Neuronal Dynamics](https://www.edx.org/learn/neuroscience/ecole-polytechnique-federale-de-lausanne-neuronal-dynamics)** — EPFL edX course introducing theoretical and computational neuroscience via single-neuron models · _Lausanne, Switzerland_ · [access:freemium]
- **[Neuroscience and Neuroimaging](https://www.coursera.org/specializations/computational-neuroscience)** — Johns Hopkins Coursera specialization: neuroanatomy, neuroimaging principles, fMRI and neurohacking in R · _Baltimore, USA_ · [access:freemium · modality:fmri/mri]
- **[Neuroscience Online](https://neuroscienceonline.org)** — Open-access electronic textbook and interactive courseware in neuroscience · _Houston, USA_ · [access:free] · [YouTube](https://www.youtube.com/channel/UCY7GiWDPV-JrrrUt-eVOyow)
- **[neuroscience_tutorials](https://github.com/wmvanvliet/neuroscience_tutorials)** — Python/Jupyter tutorials for neuroscience students (EEG, ERP, RSA, BCI) · _Davis, USA_ · [access:free · license:BSD-2-Clause · platform:jupyter · modality:eeg] · [GitHub](https://github.com/wmvanvliet/neuroscience_tutorials)
- **[Understanding the Brain](https://www.coursera.org/learn/neurobiology)** — University of Chicago Coursera course on neurobiology of everyday life: sensation, action and neurological disorders · _Chicago, USA_ · [access:freemium]
- **[Introduction to Neural Computation](https://ocw.mit.edu/courses/9-40-introduction-to-neural-computation-spring-2018/)** — MIT OpenCourseWare course introducing quantitative models of neurons, networks, inference and neural data analysis · _Cambridge, USA_ · [access:free]
- **[Introduction to Computational Neuroscience](https://ocw.mit.edu/courses/9-29j-introduction-to-computational-neuroscience-spring-2004/)** — MIT OpenCourseWare course on mathematical neural coding, dynamics, information theory and reinforcement learning · _Cambridge, USA_ · [access:free]
- **[NPTEL Computational Neuroscience](https://nptel.ac.in/courses/102105100)** — Twelve-week IIT Kharagpur course on quantitative models of neuronal activity, information representation and plasticity · _Kharagpur, India_ · [access:free]
- **[Cajal Course in Computational Neuroscience](https://training.incf.org/course/cajal-course-computational-neuroscience)** — Lecture and tutorial series covering central methods in modern computational neuroscience and neural data analysis · [access:free]
- **[Neuroscience for Machine Learners](https://neuro4ml.github.io/)** — Free Imperial College course introducing neuroscience concepts to machine-learning researchers with videos and exercises · _London, UK_ · [access:free · license:MIT · platform:jupyter] · [GitHub](https://github.com/neuro4ml/neuro4ml.github.io)
- **[Machine Learning for Neuroscience](https://ml4ns.github.io/)** — Imperial College course on supervised, unsupervised and deep-learning methods for neuroscience data · _London, UK_ · [access:free · platform:jupyter] · [GitHub](https://github.com/ml4ns/ml4ns.github.io)
- **[Advanced Neural Data Analysis](https://learn.ibots-bonn.de/docs/anda-course/)** — Open Python course on statistical and computational analysis of high-dimensional electrophysiology data · _Bonn, Germany_ · [access:free · modality:electrophysiology]
- **[Intro to Neural Spike Analysis in Python](https://learn.ibots-bonn.de/docs/spike_analysis/)** — Hands-on Python course for visualizing, simulating, sorting and statistically analyzing neural spike trains · _Bonn, Germany_ · [access:free · modality:electrophysiology]
- **[DartBrains](https://dartbrains.org/)** — Open Dartmouth course teaching human fMRI methods and analysis with Python · _Hanover, USA_ · [access:free · platform:python · modality:fmri] · [GitHub](https://github.com/ljchang/dartbrains)
- **[NI-edu](https://github.com/lukassnoek/NI-edu)** — Open University of Amsterdam course materials for fMRI analysis, decoding and representational similarity analysis · _Amsterdam, Netherlands_ · [access:free · license:MIT · platform:jupyter · modality:fmri] · [GitHub](https://github.com/lukassnoek/NI-edu)
- **[Practice and Theory of Brain Imaging](https://textbook.nipraxis.org/intro.html)** — Hands-on open course teaching reproducible fMRI data analysis with Python and git · [access:free · modality:fmri/mri]
- **[Whole-Brain Modelling](https://training.incf.org/course/whole-brain-modelling)** — INCF course introducing neural population models and simulation of whole-brain activity from connectivity · _Toronto, Canada_ · [access:free · modality:connectomics]
- **[Neuroimaging Connectomics](https://training.incf.org/course/neuroimaging-connectomics)** — INCF course on computing and analyzing brain connectomes from fMRI and diffusion MRI · _Toronto, Canada_ · [access:free · modality:diffusion-mri/fmri/mri/connectomics]
- **[Essentials of Neuroscience with MATLAB](https://training.incf.org/collection/essentials-neuroscience-matlab)** — INCF MATLAB course collection for processing, analyzing and visualizing neuroscience datasets · [access:free]
- **[Computational Cognitive Neuroscience (Edinburgh)](https://opencourse.inf.ed.ac.uk/ccn)** — University of Edinburgh open course on computational models of perception, learning, decision-making and mental illness · _Edinburgh, UK_ · [access:free]
- **[Computational Psychiatry Course](https://translationalneuromodeling.org/cpc/)** — University of Zurich and ETH Zurich course teaching computational modeling methods for psychiatry and neuroscience · _Zurich, Switzerland_ · [access:free] · [GitHub](https://github.com/computational-psychiatry-course)
- **[Principles of fMRI 1](https://www.coursera.org/learn/functional-mri)** — Coursera course covering fMRI design, acquisition, preprocessing and general linear models · _Baltimore, USA_ · [access:freemium · modality:fmri]
- **[Principles of fMRI 2](https://www.coursera.org/learn/functional-mri-2)** — Coursera course covering statistical analysis, connectivity and multivoxel pattern analysis of fMRI data · _Baltimore, USA_ · [access:freemium · modality:fmri/connectomics]
- **[Introduction to Neurohacking in R](https://www.coursera.org/learn/neurohacking)** — Coursera course on manipulating, processing and analyzing structural MRI data in R · _Baltimore, USA_ · [access:freemium · modality:mri]
- **[EEG and MEG Analysis with MNE](https://learn.ibots-bonn.de/docs/mne/)** — Hands-on Python course for EEG and MEG preprocessing, time-frequency analysis, connectivity and neural encoding models · _Bonn, Germany_ · [access:free · modality:eeg/meg/connectomics]
- **[SPM Course for MRI](https://www.fil.ion.ucl.ac.uk/spm/docs/courses/fmri_vbm/)** — UCL course on MRI and fMRI experimental design, preprocessing, VBM, GLM statistics and dynamic causal modelling with SPM · _London, UK_ · [access:freemium · modality:fmri/mri]
- **[FSL Course](https://pages.fmrib.ox.ac.uk/fslcourse/website/)** — Oxford course combining lectures and hands-on practicals for structural, functional and diffusion MRI analysis with FSL · _Oxford, UK_ · [access:freemium · modality:diffusion-mri/mri]
- **[AFNI Training Bootcamp](https://ocw.mit.edu/courses/res-9-006-afni-training-bootcamp-spring-2018/)** — MIT OpenCourseWare bootcamp introducing AFNI workflows for processing, quality control and statistical analysis of fMRI data · _Cambridge, USA_ · [access:free · modality:fmri]
- **[CONN Workshop](https://courses.conn-toolbox.org/)** — Fifteen-week online workshop on functional connectivity MRI preprocessing, denoising, connectivity estimation and statistical inference with CONN · [modality:mri/connectomics]
- **[Teach Yourself FreeSurfer](https://freesurfer.net/fswiki/TeachYourselfFreeSurfer)** — Self-paced FreeSurfer curriculum covering cortical reconstruction, group analysis, ROI analysis, longitudinal analysis and multimodal imaging · _Boston, USA_ · [access:free]
- **[HCP Course: Exploring the Human Connectome](https://store.humanconnectome.org/courses/)** — Intensive Human Connectome Project training in multimodal MRI acquisition, preprocessing pipelines, analysis and visualization · [access:freemium · modality:mri/connectomics]
- **[Foundations of Neuroimaging](https://pages.ucsd.edu/~msereno/neuroimaging/lectures.html)** — UCSD online course of 58 lectures covering MRI physics, pulse sequences, fMRI, diffusion imaging and neuroimaging methods · _San Diego, USA_ · [access:free · modality:diffusion-mri/fmri/mri]
- **[Neuroimaging Analysis within R](https://johnmuschelli.com/imaging_in_r/index.html)** — Short course materials for MRI visualization, registration, segmentation, normalization, lesion segmentation and harmonization in R · _Baltimore, USA_ · [access:free · modality:mri]
- **[ABCD-ReproNim Course](https://www.abcd-repronim.org/)** — Free semester-long virtual course on responsible, reproducible analysis of ABCD Study neuroimaging and behavioural data · [access:free · modality:mri/behavior]
- **[DIPY Workshop](https://workshop.dipy.org/)** — Five-day online workshop covering structural and diffusion MRI preprocessing, reconstruction, tractography and analytics with DIPY · [access:paid · modality:diffusion-mri/mri/connectomics]

### Learning Resources

- **[shenmeyisi.me](https://shenmeyisi.me/)** — Public-facing explainers on déjà vu, memory, sleep science and epilepsy auras

### Video Channels

- **[Bing Wen Brunton](https://www.youtube.com/@bingsbrain)** — University of Washington professor Bing Brunton's video lectures on neuroscience, data science, dynamical systems and scientific visualization · _Seattle, USA_ · [access:free] · [YouTube](https://www.youtube.com/@bingsbrain)
- **[Huberman Lab](https://www.youtube.com/@hubermanlab)** — Long-form video podcast episodes from Stanford neuroscientist Andrew Huberman on brain function, behavior and health · _Stanford, USA_ · [access:free · modality:behavior] · [YouTube](https://www.youtube.com/@hubermanlab)
- **[Neuroscientifically Challenged](https://www.youtube.com/@neurochallenged)** — Short accessible neuroscience explainers and deeper dives by Penn State professor Marc Dingman · _University Park, USA_ · [access:free] · [YouTube](https://www.youtube.com/@neurochallenged)
- **[Neuro Transmissions](https://www.youtube.com/@neurotransmissions)** — Accessible neuroscience and psychology videos hosted by neuroscientist Alie Astrocyte and therapist Micah · _San Diego, USA_ · [access:free] · [YouTube](https://www.youtube.com/@neurotransmissions)
- **[BrainCraft](https://www.youtube.com/@braincraft)** — Animated videos by Vanessa Hill connecting neuroscience, psychology, sleep research and everyday behavior · [access:free · modality:behavior] · [YouTube](https://www.youtube.com/@braincraft)
- **[BrainFacts.org](https://www.youtube.com/@BrainFactsorg)** — Public neuroscience education videos produced with the Society for Neuroscience and leading brain researchers · _Washington, USA_ · [access:free] · [YouTube](https://www.youtube.com/@BrainFactsorg)
- **[Soton Brain Hub](https://www.youtube.com/channel/UC-_JaCxgqtv-4ugFhpPYkZg)** — University of Southampton videos on neuroanatomy, neurophysiology, clinical skills and neurological disease · _Southampton, UK_ · [access:free] · [YouTube](https://www.youtube.com/channel/UC-_JaCxgqtv-4ugFhpPYkZg)
- **[MITCBMM](https://www.youtube.com/@MITCBMM)** — MIT Center for Brains, Minds and Machines lectures on intelligence, computation, neuroscience and AI · _Cambridge, USA_ · [access:free] · [YouTube](https://www.youtube.com/@MITCBMM)
- **[Neural Reckoning](https://www.youtube.com/@neuralreckoning)** — Computational neuroscience talks and lectures from Imperial College London's Neural Reckoning group · _London, UK_ · [access:free] · [YouTube](https://www.youtube.com/@neuralreckoning)
- **[Open Neuromorphic](https://www.youtube.com/@openneuromorphic)** — Workshops and talks on neuromorphic computing, spiking neural networks and brain-inspired hardware · [access:free] · [YouTube](https://www.youtube.com/@openneuromorphic)
- **[Cellular Mechanisms of Brain Function](https://www.youtube.com/channel/UCmB_Ytx1-QmOE52Ch5QjFIA)** — EPFL video lectures linking cellular and synaptic mechanisms to neuronal circuits and behavior · _Lausanne, Switzerland_ · [access:free · modality:behavior] · [YouTube](https://www.youtube.com/channel/UCmB_Ytx1-QmOE52Ch5QjFIA)
- **[Brain Inspired](https://www.youtube.com/channel/UCZCA4LUirmPL61KHeUC0YRQ)** — Long-form interviews with neuroscientists and AI researchers on intelligence, brain dynamics and computation · [access:free] · [YouTube](https://www.youtube.com/channel/UCZCA4LUirmPL61KHeUC0YRQ)
- **[Brain Science Podcast with Ginger Campbell](https://www.youtube.com/c/BrainSciencePodcast)** — Long-running interviews and book discussions with leading neuroscientists, hosted by physician Ginger Campbell · _USA_ · [access:free] · [YouTube](https://www.youtube.com/c/BrainSciencePodcast)
- **[Brain Matters](https://www.youtube.com/channel/UCXm-dlQiyj7tF4ob8QIxMgw)** — Archived podcast conversations with neuroscientists about their research, careers and brain science · _Austin, USA_ · [access:free] · [YouTube](https://www.youtube.com/channel/UCXm-dlQiyj7tF4ob8QIxMgw)
- **[Sense of Mind](https://www.youtube.com/@senseofmindshow)** — Evidence-informed videos on neuroscience, psychology, consciousness, attention, mental health and human flourishing · _USA_ · [access:free] · [YouTube](https://www.youtube.com/@senseofmindshow)
- **[The Transmitter](https://www.youtube.com/@The_Transmitter/)** — Neuroscience news, research explainers and scientist perspectives from the nonprofit publication The Transmitter · _New York, USA_ · [access:free] · [YouTube](https://www.youtube.com/@The_Transmitter/)
- **[World Wide Neuro](https://www.youtube.com/@WorldWideNeuro)** — Open-science virtual seminar recordings spanning systems, computational and theoretical neuroscience · [access:free] · [YouTube](https://www.youtube.com/@WorldWideNeuro)
- **[Kavli Institute for Systems Neuroscience](https://www.youtube.com/c/KavliInstituteforSystemsNeuroscience)** — Lectures and public videos from NTNU's Kavli Institute on systems neuroscience, neural data and grid cells · _Trondheim, Norway_ · [access:free] · [YouTube](https://www.youtube.com/c/KavliInstituteforSystemsNeuroscience)
- **[INCF](https://www.youtube.com/INCForg)** — Training videos, seminars and neuroinformatics congress recordings on open, FAIR and reproducible neuroscience · _Stockholm, Sweden_ · [access:free] · [YouTube](https://www.youtube.com/INCForg)
- **[Cognitive Neuroscience Compendium](https://www.youtube.com/channel/UCF44YYwYYn1CUAcLuk-rhZA)** — Narrated expert videos on cognitive neuroscience methods, memory, consciousness, language and cognitive control · _Madison, USA_ · [access:free] · [YouTube](https://www.youtube.com/channel/UCF44YYwYYn1CUAcLuk-rhZA)

## Journals & Societies

### Journals

- **[Brain](https://academic.oup.com/brain)** — Leading neurology journal publishing clinical and basic neuroscience research · _Oxford, UK_
- **[Cerebral Cortex](https://academic.oup.com/cercor)** — Oxford journal covering molecular through cognitive levels of cortical function · _Oxford, UK_
- **[eLife](https://elifesciences.org/)** — Open-access life-sciences journal with strong neuroscience coverage and reviewed preprints · _Cambridge, UK_
- **[eNeuro](https://www.eneuro.org/)** — Open-access SfN journal publishing rigorous neuroscience research including negative results · _Washington, USA_
- **[Frontiers in Neuroscience](https://www.frontiersin.org/journals/neuroscience)** — Open-access megajournal covering all areas of neuroscience · _Lausanne, Switzerland_
- **[IEEE Transactions on Biomedical Engineering](https://www.embs.org/tbme/)** — Flagship IEEE journal spanning neural engineering, neuroimaging and neural interfaces · _Piscataway, USA_ · [modality:mri]
- **[Journal of Neural Engineering](https://iopscience.iop.org/journal/1741-2552)** — IOP journal for neural interfaces, neuroprosthetics and neural engineering · _Bristol, UK_
- **[Journal of Neurophysiology](https://journals.physiology.org/journal/jn)** — APS journal publishing cellular, systems and integrative neurophysiology · _Bethesda, USA_
- **[Journal of Neuroscience](https://www.jneurosci.org/)** — Official journal of the Society for Neuroscience · _Washington, USA_
- **[Nature Neuroscience](https://www.nature.com/neuro)** — Nature Portfolio journal covering the full breadth of neuroscience research · _London, UK_
- **[Nature Reviews Neuroscience](https://www.nature.com/nrn)** — High-impact review journal surveying advances across all neuroscience fields · _London, UK_
- **[Neuroethics](https://link.springer.com/journal/12152)** — Springer journal dedicated to the ethical, legal and social implications of neuroscience · _Berlin, Germany_
- **[NeuroImage](https://www.sciencedirect.com/journal/neuroimage)** — Elsevier journal for methodological advances in brain imaging and data analysis · _Amsterdam, Netherlands_ · [modality:mri]
- **[Neuron](https://www.cell.com/neuron)** — Flagship Cell Press journal for molecular, cellular and systems neuroscience · _Cambridge, USA_
- **[Neuroscience & Biobehavioral Reviews](https://www.sciencedirect.com/journal/neuroscience-and-biobehavioral-reviews)** — Elsevier review journal synthesizing research across neuroscience and behaviour · _Amsterdam, Netherlands_ · [modality:behavior]
- **[PLOS Computational Biology](https://journals.plos.org/ploscompbiol/)** — Open-access journal for computational approaches across the life sciences · _San Francisco, USA_
- **[Trends in Cognitive Sciences](https://www.cell.com/trends/cognitive-sciences)** — Cell Press review journal on cognition, perception and the mind · _Cambridge, USA_

### Societies

- **[American Academy of Neurology](https://www.aan.com/)** — Largest US professional organization for neurologists and neuroscience professionals · _Chicago, USA_
- **[Cognitive Neuroscience Society](https://www.cogneurosociety.org/)** — Society for research on the neural basis of cognition, publisher of Cognitive, Affective and Behavioral Neuroscience · _San Diego, USA_ · [modality:behavior]
- **[COSYNE](https://www.cosyne.org/)** — Computational and Systems Neuroscience conference — the central community meeting · _Global, Worldwide_ · [YouTube](https://www.youtube.com/@cosynetalks)
- **[European Academy of Neurology](https://www.ean.org/)** — Pan-European professional society for neurology and clinical neuroscience · _Vienna, Austria_
- **[Federation of European Neuroscience Societies](https://www.fens.org/)** — Umbrella organization coordinating neuroscience societies across Europe · _Brussels, Belgium_
- **[IEEE Engineering in Medicine and Biology Society](https://www.embs.org/)** — World's largest biomedical engineering society with neurotechnology focus groups · _Piscataway, USA_
- **[International Brain Research Organization](https://ibro.org/)** — Global federation of national and regional neuroscience societies · _Paris, France_
- **[Organization for Human Brain Mapping](https://www.ohbm.org/)** — International society promoting the study of brain structure and function through neuroimaging · _Worldwide, Worldwide_ · [modality:mri]
- **[Society for Neuroscience](https://www.sfn.org/)** — Largest global neuroscience organization, publisher of JNeurosci and organizer of the SfN annual meeting · _Washington, USA_
- **[World Federation of Neurology](https://wfneurology.org/)** — Global federation of national neurology societies and organisations · _Worldwide, Worldwide_
- **[NeurIPS](https://neurips.cc/)** — Flagship annual conference on neural information processing systems — where machine learning and computational neuroscience meet. · _Worldwide, Worldwide_

## Neuroethics / Policy

### Organizations

- **[Center for Neuroscience and Society](https://cns.ucsf.edu/)** — UCSF centre bridging neuroscience research and ethical, legal and social issues · _San Francisco, USA_
- **[International Neuroethics Society](https://www.neuroethicssociety.org/)** — Global professional society for the ethical study of neuroscience and neurotechnology · _Worldwide, Worldwide_
- **[NeuroRights Foundation](https://neurorightsfoundation.org/)** — Nonprofit advocating legal recognition of neuro rights in Chile and globally · _Santiago, Chile_ · [modality:ieeg]
- **[Stanford Center for Biomedical Ethics](https://bioethics.stanford.edu/)** — Bioethics centre with an active neuroethics programme covering neurotechnology · _Stanford, USA_

## Neuroimaging

### Cognitive Assessment

- **[BrainCheck](https://braincheck.com)** — FDA-cleared digital cognitive assessment for dementia screening · _Austin, USA_ · [modality:mri]
- **[Cambridge Cognition](https://cambridgecognition.com)** — CANTAB cognitive assessment platform for pharmaceutical trials · _Cambridge, UK_ · [modality:mri]
- **[CogniFit](https://www.cognifit.com)** — Brain-training and cognitive assessment platform · _San Francisco, USA_ · [modality:mri]
- **[Cogstate](https://www.cogstate.com)** — Computerized cognitive assessment for clinical trials and clinics · _Melbourne, Australia_ · [modality:mri]
- **[Neurotrack](https://neurotrack.com)** — Digital cognitive assessment for early Alzheimer's detection · _San Francisco, USA_ · [modality:mri]
- **[Posit Science](https://www.positscience.com)** — Brain-training software (BrainHQ) backed by clinical research · _San Francisco, USA_ · [modality:mri]
- **[QbTech](https://www.qbtech.com)** — Digital neurodevelopmental assessments for autism and ADHD · _Ventura, USA_ · [modality:mri]

### Diagnostics & Imaging

- **[Altoida](https://www.altoida.com)** — AI digital biomarkers for neurodegenerative disease trials · _New York, USA_ · [modality:mri]
- **[ALZPath](https://www.alzpath.org)** — Commercializing the plasma pTau217 blood test for Alzheimer's diagnosis · _Indianapolis, USA_ · [modality:mri]
- **[C2N Diagnostics](https://c2ndiagnostics.com)** — PrecivityAD blood test for Alzheimer's disease pathology · _Saint Louis, USA_ · [modality:mri]
- **[Prenuvo](https://prenuvo.com)** — Whole-body MRI screening with AI radiology · _Seattle, USA_ · [modality:mri]
- **[Quanterix](https://www.quanterix.com)** — Single-molecule immunoassay platform for neuro biomarkers (pTau, NfL) · _Billerica, USA_ · [modality:mri]

## Neurotechnology

### Neuromodulation

- **[Cognito Therapeutics](https://cognitotx.com)** — Gamma sensory stimulation device for Alzheimer's disease and sleep · _Cambridge, USA_ · [modality:neuromodulation]
- **[Flow NeuroScience](https://www.flowneuroscience.com)** — Non-invasive neurotechnology — wearable tDCS headset for focus, relaxation and sleep · _Los Angeles, USA_ · [modality:neuromodulation]
- **[Galvani Bioelectronics](https://www.galvanibioelectronics.com)** — Bioelectronic medicine company — GSK and Verily joint venture · _London, UK_ · [modality:neuromodulation]
- **[LivaNova](https://www.livanova.com)** — Implantable VNS and DBS systems for neurological disorders · _London, UK_ · [modality:neuromodulation]
- **[Neurolief](https://neurolief.com)** — Percutaneous electrical nerve field stimulation for migraine and fibromyalgia · _New York, USA_ · [modality:neuromodulation]
- **[Neuromod](https://neuromod.com/)** — Lenire bimodal neuromodulation device for tinnitus · _Dublin, Ireland_ · [modality:neuromodulation]
- **[NeuroPace](https://neuropace.com)** — RNS responsive neurostimulation for drug-resistant epilepsy · _Mountain View, USA_ · [modality:neuromodulation]
- **[Neuvana](https://neuvana.com)** — Non-invasive vagus nerve stimulation wearable (Xen) · _Seattle, USA_ · [modality:neuromodulation]
- **[SetPoint Medical](https://setpointmedical.com)** — Bioelectronic implants modulating the inflammatory reflex · _Valencia, USA_ · [modality:neuromodulation]
- **[Soterix Medical](https://soterixmedical.com)** — High-definition transcranial electrical stimulation systems · _New York, USA_ · [modality:neuromodulation]

### Wearables & EEG

- **[Apollo Neuro](https://apolloneuro.com)** — Vibration wearable delivering touch therapy for stress and sleep · _Boston, USA_ · [modality:eeg]
- **[BrainCo](https://brainco.com)** — Non-invasive EEG headbands and brain-health wearables · _Boston, USA_ · [modality:eeg]
- **[EMOTIV](https://www.emotiv.com)** — EEG headset company for brain-computer interfaces, research, neurofeedback and mental fitness · _San Francisco, USA_ · [modality:eeg]
- **[Muse (InteraXon)](https://choosemuse.com)** — Consumer EEG headband for meditation, sleep and focus · _Toronto, Canada_ · [modality:eeg]
- **[NAOX](https://www.naox.tech/en/)** — FDA-cleared in-ear EEG for clinical and consumer brain monitoring · _Lausanne, Switzerland_ · [modality:eeg]
- **[Neurable](https://www.neurable.com/)** — Consumer neurotechnology — EEG headphones and apps for focus, calm and sleep · _Boston, USA_ · [modality:eeg]
- **[Neuroelectrics](https://www.neuroelectrics.com/)** — Maker of Enobio wearable EEG caps and Starstim non-invasive brain stimulation (tES) systems · _Barcelona, Spain_ · [modality:eeg/neuromodulation]
- **[NeuroSky](https://neurosky.com)** — Consumer-grade EEG sensors and brainwave-sensing modules · _San Diego, USA_ · [modality:eeg]
- **[Setu Labs](https://setu-labs.co/home/)** — Frontier research lab building non-invasive neural interfaces — EEG foundation models (SETU Neural EEG) and silent-speech wearables that turn intent into text · _San Francisco, USA_ · [modality:eeg]

## Open Science & Funding

### Foundations & Philanthropy

- **[Chan Zuckerberg Initiative](https://chanzuckerberg.com/)** — Philanthropy funding science, education and community; major neuroscience grant programmes · _Redwood City, USA_
- **[Gatsby Charitable Foundation](https://www.gatsby.org.uk/)** — UK foundation funding neuroscience research including the Gatsby Computational Neuroscience Unit · _London, UK_
- **[Kavli Foundation](https://www.kavlifoundation.org/)** — Foundation supporting neuroscience, astrophysics and nanoscience institutes worldwide · _Los Angeles, USA_
- **[Simons Foundation](https://www.simonsfoundation.org/)** — Private foundation funding autism, neuroscience and basic-science research · _New York, USA_
- **[Wellcome](https://wellcome.org/)** — UK charity funding biomedical research with a major neuroscience portfolio · _London, UK_

### Government & EU Programs

- **[Human Brain Project](https://www.humanbrainproject.eu/)** — EU Flagship project building digital research infrastructure for neuroscience · _Geneva, Switzerland_
- **[NIH BRAIN Initiative](https://braininitiative.nih.gov/)** — US government programme funding transformative neuroscience research and technology development · _Bethesda, USA_

### Open Science Platforms

- **[Center for Open Science](https://cos.io/)** — Nonprofit promoting open research practices; operates the Open Science Framework · _Charlottesville, USA_
- **[IEEE BRAIN](https://brain.ieee.org/)** — IEEE initiative developing standards and policy for neurotechnology and brain-computer interfaces · _New York, USA_
- **[International Brain Initiative](https://www.thebraininitiative.org/)** — Global network coordinating brain research programmes and data sharing across countries · _Worldwide, Worldwide_
- **[Protocols.io](https://www.protocols.io/)** — Open platform for creating, sharing and running scientific protocols · _Austin, USA_
- **[brainlife.io](https://brainlife.io/)** — Open cloud platform for analyzing, sharing and publishing neuroscience data and derivatives · _Austin, USA_ · [GitHub](https://github.com/brainlife)

## Pharma

### Pharmaceuticals

- **[AbbVie](https://www.abbvie.com)** — Pharmaceutical company with a neuroscience portfolio (epilepsy, Parkinson's) · _North Chicago, USA_
- **[Acadia Pharmaceuticals](https://www.acadia.com/)** — CNS-focused company behind Nuplazid for Parkinson's disease psychosis · _San Diego, USA_
- **[Akili Interactive](https://www.akiliinteractive.com/)** — Developer of EndeavorRx, the first FDA-authorized video-game digital therapeutic for ADHD · _Boston, USA_
- **[Alkermes](https://www.alkermes.com/)** — Neuroscience company behind Vyepti for migraine and long-acting antipsychotic therapies · _Dublin, Ireland_
- **[Axsome Therapeutics](https://www.axsome.com/)** — Commercial-stage CNS company behind Auvelity for major depressive disorder · _New York, USA_
- **[Biogen](https://www.biogen.com)** — Biopharmaceutical company — MS, Alzheimer's and spinal muscular atrophy therapies · _Cambridge, USA_
- **[Eisai](https://www.eisai.com/)** — Japanese pharmaceutical company behind lecanemab (Leqembi), the first new Alzheimer's antibody approved in the US · _Tokyo, Japan_
- **[Eli Lilly](https://www.lilly.com)** — Pharmaceutical company developing Alzheimer's and migraine therapies · _Indianapolis, USA_
- **[Genentech](https://www.gene.com)** — Biotechnology company with neuroscience programs (Roche subsidiary) · _South San Francisco, USA_
- **[Lundbeck](https://www.lundbeck.com)** — Pharmaceutical company focused on brain disorders · _Copenhagen, Denmark_
- **[Novartis](https://www.novartis.com)** — Pharmaceutical company with neuroscience and gene therapy programs · _Basel, Switzerland_
- **[Ono Pharmaceutical](https://www.ono-pharma.com/en/)** — Japanese pharma company that co-developed aducanumab (Aduhelm) with Biogen · _Osaka, Japan_
- **[Otsuka](https://www.otsuka.com)** — Pharmaceutical company with neuroscience programs (depression, Alzheimer's) · _Tokyo, Japan_
- **[Roche](https://www.roche.com)** — Pharmaceutical company with neurology and neuroscience programs · _Basel, Switzerland_
- **[Sage Therapeutics](https://www.sagebtx.com)** — Biopharmaceutical company developing GABA-A modulators for depression · _Cambridge, USA_
- **[Supernus Pharmaceuticals](https://www.supernus.com/)** — CNS-focused pharmaceutical company with CNS drug-delivery platform technologies · _Skillman, USA_
- **[UCB](https://www.ucb.com)** — Belgian biopharmaceutical company with a major neuroscience franchise spanning neurology and immunology (epilepsy) · _Brussels, Belgium_

## Research Institutes

### Institutes & Centers

- **[Allen Institute](https://alleninstitute.org/)** — Independent research institute advancing brain science through open data, tools and collaboration · _Seattle, USA_ · [YouTube](https://www.youtube.com/user/AllenInstitute)
- **[Champalimaud Foundation](https://fchampalimaud.org/)** — Lisbon research centre combining neuroscience, immunology, oncology and engineering in one open campus · _Lisbon, Portugal_
- **[Francis Crick Institute](https://www.crick.ac.uk/)** — UK biomedical research institute with major programmes in neuroscience, cancer and infection · _London, UK_
- **[Gatsby Computational Neuroscience Unit](https://www.gatsby.ucl.ac.uk/)** — UCL unit dedicated to theoretical and computational neuroscience · _London, UK_
- **[Janelia Research Campus](https://www.janelia.org/)** — HHMI research campus focused on fundamental research in neuroscience, imaging and molecular biology · _Ashburn, USA_
- **[Max Planck Institute for Human Cognitive and Brain Sciences](https://www.cbs.mpg.de/en)** — Leipzig institute for cognitive neuroscience, neurophysics and human brain mapping · _Leipzig, Germany_
- **[McGovern Institute](https://mcgovern.mit.edu/)** — MIT-affiliated institute for brain and cognitive sciences research · _Cambridge, USA_
- **[Montreal Neurological Institute](https://www.mcgill.ca/neuro/)** — McGill's historic neuroscience institute covering neurology, neurosurgery and brain research · _Montreal, Canada_
- **[RIKEN Center for Brain Science](https://www.riken.jp/en/research/labs/cbs/)** — Japan's flagship brain research centre covering molecular to systems neuroscience · _Wako, Japan_
- **[Sainsbury Wellcome Centre](https://www.swc.ucl.ac.uk/)** — UCL-based centre for computational neuroscience, neuroimaging and theoretical brain science · _London, UK_ · [modality:mri]
- **[Neuroeconomics Lab](https://www.neuroeconomicslab.org/)** — NYU Langone School of Medicine research lab developing interdisciplinary models of human choice across experimental economics, brain imaging and single-neuron studies. · _New York, USA_ · [modality:mri]

### Projects & Collaborations

- **[Human Connectome Project](https://www.humanconnectome.org)** — Flagship project mapping human brain connectivity and circuits · _Saint Louis, USA_ · [modality:connectomics] · [GitHub](https://github.com/Washington-University/Pipelines)
- **[International Brain Laboratory](https://www.intbrainlab.org/)** — Global collaboration recording and sharing brain-wide neural activity in mice performing decision-making tasks · _Worldwide, Worldwide_
- **[PLORAS](https://www.ucl.ac.uk/brain-sciences/ploras)** — UCL project predicting language outcome and recovery after stroke using neuroimaging and clinical data · _London, UK_ · [modality:mri]

## Software

### AI & Neural Data

- **[Brain-Score](https://www.brain-score.org)** — Benchmarks comparing deep neural networks to primate visual representations · _Cambridge, USA_ · [access:free] · [GitHub](https://github.com/brain-score/brain-score)
- **[CEBRA](https://www.cebra.ai)** — Consistent embeddings aligning behavioral and neural data across animals and modalities · _Tübingen, Germany_ · [access:free · license:other · platform:python · modality:behavior] · [GitHub](https://github.com/AdaptiveMotorControlLab/CEBRA)
- **[LFADS](https://github.com/arsedler9/lfads-torch)** — Latent Factor Analysis via dynamical Systems — recurrent models of neural population dynamics · [access:free · license:other · platform:jupyter] · [GitHub](https://github.com/arsedler9/lfads-torch)
- **[NDT3](https://github.com/zhd96/ndt3)** — Neural Data Transformer — foundation-model architecture for neural population forecasting · _Atlanta, USA_ · [access:free] · [GitHub](https://github.com/zhd96/ndt3)
- **[NeuroAI](https://github.com/facebookresearch/neuroai)** — Meta's open-source library of tools, datasets and benchmarks for systems neuroscience and AI · _Menlo Park, USA_ · [access:free · license:MIT · platform:python] · [GitHub](https://github.com/facebookresearch/neuroai)
- **[NeuroGym](https://neurogym.github.io)** — Task environments and datasets for training and evaluating neuroscience-inspired agents · _Paris, France_ · [access:free · license:Apache-2.0 · platform:python] · [GitHub](https://github.com/neurogym/neurogym)
- **[POYO](https://github.com/neuro-galaxy/POYO)** — Foundation model for neural population activity across brain areas and species · [access:free] · [GitHub](https://github.com/neuro-galaxy/POYO)
- **[Dcode.AI](https://dcode.ai)** — Large Brain Model — an EEG foundation model trained on 500k+ hours of brain activity, with on-device inference for neurotech applications · _San Francisco, USA_ · [modality:eeg]
- **[OBrian](https://github.com/hieudoanm/obrian)** — Local-first runtime, CLI, Python SDK and REST API for running open brain foundation models across EEG, MEG, iEEG, fMRI and fNIRS · [access:free · license:MIT · platform:python · modality:ieeg/eeg/meg/fnirs/fmri] · [GitHub](https://github.com/hieudoanm/obrian)
- **[Braindecode](https://braindecode.org/)** — Open-source PyTorch library for deep learning on EEG, MEG and other biosignals · [access:free · license:BSD-3-Clause · platform:python · modality:eeg/meg] · [GitHub](https://github.com/braindecode/braindecode)
- **[Universal Brain](https://github.com/facebookresearch/universal-brain)** — Meta foundation model pretrained jointly across EEG, MEG, iEEG, fMRI and fNIRS · [access:free · license:MIT · platform:jupyter · modality:ieeg/eeg/meg/fnirs/fmri] · [GitHub](https://github.com/facebookresearch/universal-brain)
- **[Brain-OF](https://github.com/HanningGuo/BrainOF)** — Omnifunctional foundation model for representation learning across fMRI, EEG and MEG · [access:free · license:Apache-2.0 · platform:python · modality:eeg/meg/fmri] · [GitHub](https://github.com/HanningGuo/BrainOF)
- **[BrainOmni](https://github.com/OpenTSLab/BrainOmni)** — Brain foundation model for unified EEG and MEG representation learning · [access:free · license:other · platform:jupyter · modality:eeg/meg] · [GitHub](https://github.com/OpenTSLab/BrainOmni)
- **[BrainLM](https://github.com/vandijklab/BrainLM)** — Vision-transformer foundation model pretrained on large-scale parcellated fMRI time series · [access:free · license:other · platform:jupyter · modality:fmri] · [GitHub](https://github.com/vandijklab/BrainLM)
- **[Brain-JEPA](https://github.com/Eric-LRL/Brain-JEPA)** — Brain-dynamics foundation model using joint-embedding predictive learning on parcellated fMRI · [access:free · platform:python · modality:fmri] · [GitHub](https://github.com/Eric-LRL/Brain-JEPA)
- **[CortexMAE](https://github.com/MedARC-AI/CortexMAE)** — Masked-autoencoder foundation model for parcellated fMRI time series · [access:free · license:Apache-2.0 · platform:jupyter · modality:fmri] · [GitHub](https://github.com/MedARC-AI/CortexMAE)
- **[NeuroSTORM](https://github.com/CUHK-AIM-Group/NeuroSTORM)** — Swin-Mamba masked-autoencoder foundation model for task fMRI volumes · [access:free · license:Apache-2.0 · platform:python · modality:fmri] · [GitHub](https://github.com/CUHK-AIM-Group/NeuroSTORM)
- **[Omni-fMRI](https://github.com/OneMore1/Omni-fMRI)** — Atlas-free masked-autoencoder foundation model for voxelwise fMRI volumes · [access:free · platform:python · modality:fmri] · [GitHub](https://github.com/OneMore1/Omni-fMRI)
- **[SwiFT](https://github.com/Transconnectome/SwiFT)** — Swin transformer architecture for learning spatiotemporal representations from 4D fMRI · [access:free · license:Apache-2.0 · platform:python · modality:fmri] · [GitHub](https://github.com/Transconnectome/SwiFT)
- **[NeuroMamba](https://github.com/Transconnectome/NeuroMamba)** — State-space foundation model for functional MRI time series · [access:free · license:MIT · platform:python · modality:fmri/mri] · [GitHub](https://github.com/Transconnectome/NeuroMamba)
- **[BrainGFM](https://github.com/weixinxu666/BrainGFM)** — Graph foundation model pretrained across brain atlases and fMRI datasets · [access:free · platform:python · modality:fmri] · [GitHub](https://github.com/weixinxu666/BrainGFM)
- **[fMRI-LM](https://github.com/yuxiangwei0808/fMRI-LM)** — Language-aligned foundation model for fMRI understanding · [access:free · platform:python · modality:fmri] · [GitHub](https://github.com/yuxiangwei0808/fMRI-LM)
- **[Brain-Semantoks](https://github.com/SamGijsen/Brain-Semantoks)** — Self-supervised fMRI foundation model using tokenized network-grouped ROI time series · [access:free · platform:python · modality:fmri] · [GitHub](https://github.com/SamGijsen/Brain-Semantoks)
- **[Brain-DiT](https://github.com/REDMAO4869/Brain-DiT)** — Metadata-conditioned diffusion transformer foundation model for parcellated fMRI · [access:free · platform:python · modality:diffusion-mri/fmri] · [GitHub](https://github.com/REDMAO4869/Brain-DiT)
- **[BrainMass](https://github.com/podismine/BrainMass)** — Brain-network transformer pretrained with masked self-supervision on resting-state connectomes · [access:free · platform:python · modality:fmri/connectomics] · [GitHub](https://github.com/podismine/BrainMass)
- **[BrainSymphony](https://github.com/Moein-Khajehnejad/BrainSymphony)** — Transformer model fusing fMRI time series with structural connectome information · [access:free · license:other · platform:python · modality:fmri/connectomics] · [GitHub](https://github.com/Moein-Khajehnejad/BrainSymphony)
- **[Brain Harmony](https://github.com/hzlab/Brain-Harmony)** — Multimodal brain foundation model unifying morphological and functional brain representations · [access:free · platform:python] · [GitHub](https://github.com/hzlab/Brain-Harmony)
- **[MnemoDyn](https://github.com/vsingh-group/mnemodyn)** — Foundation model for learning resting-state fMRI dynamics across large cohorts · [access:free · license:MIT · platform:python · modality:fmri] · [GitHub](https://github.com/vsingh-group/mnemodyn)
- **[TABLeT](https://github.com/beotborry/TABLeT)** — Voxel-level fMRI foundation model combining image tokenization with masked transformer pretraining · [access:free · license:Apache-2.0 · platform:python · modality:fmri] · [GitHub](https://github.com/beotborry/TABLeT)
- **[BENDR](https://github.com/SPOClab-ca/BENDR)** — BERT-like self-supervised transformer for learning reusable EEG representations · [access:free · platform:python · modality:eeg] · [GitHub](https://github.com/SPOClab-ca/BENDR)
- **[BIOT](https://github.com/ycq091044/BIOT)** — Framework for pretraining biosignal transformers on large-scale EEG data · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/ycq091044/BIOT)
- **[LaBraM](https://github.com/935963004/LaBraM)** — Large brain model for learning generic EEG representations · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/935963004/LaBraM)
- **[LaBraM at Scale](https://github.com/AlbertMentat/LaBraM-at-Scale)** — Scaled family of LaBraM EEG encoders trained across broad multi-dataset corpora · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/AlbertMentat/LaBraM-at-Scale)
- **[NeuroLM](https://github.com/935963004/NeuroLM)** — Universal multitask foundation model connecting EEG representations with language · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/935963004/NeuroLM)
- **[EEGPT](https://github.com/BINE022/EEGPT)** — Pretrained transformer for universal and reliable EEG representations · [access:free · license:Apache-2.0 · platform:python · modality:eeg] · [GitHub](https://github.com/BINE022/EEGPT)
- **[CBraMod](https://github.com/wjq-learning/CBraMod)** — Criss-cross brain foundation model for EEG decoding · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/wjq-learning/CBraMod)
- **[EEGMamba](https://github.com/wjq-learning/EEGMamba)** — EEG foundation model based on Mamba state-space sequence modeling · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/wjq-learning/EEGMamba)
- **[NeuroGPT](https://github.com/wenhui0206/NeuroGPT)** — Transformer foundation model pretrained for EEG decoding · [access:free · license:GPL-3.0 · platform:python · modality:eeg] · [GitHub](https://github.com/wenhui0206/NeuroGPT)
- **[CodeBrain](https://github.com/jingyingma01/CodeBrain)** — EEG foundation model bridging decoupled tokenization and multiscale architecture · [access:free · license:Apache-2.0 · platform:python · modality:eeg] · [GitHub](https://github.com/jingyingma01/CodeBrain)
- **[BrainPro](https://github.com/yi-ding-cs/BrainPro)** — Process-conditioned EEG foundation model with topographic spatial filtering · [access:free · license:other · platform:python · modality:eeg] · [GitHub](https://github.com/yi-ding-cs/BrainPro)
- **[BrainCodes](https://github.com/microsoft/BrainCodes)** — Montage-agnostic EEG foundation model using codec tokens and rotary channel positional encoding · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/microsoft/BrainCodes)
- **[REVE](https://brain.bzh/reve/)** — EEG transformer pretrained on tens of thousands of hours across diverse montages and datasets · [modality:eeg]
- **[LUNA](https://github.com/pulp-bio/biofoundation)** — Topology-agnostic latent-query EEG foundation model in the BioFoundation family · [access:free · license:Apache-2.0 · platform:python · modality:eeg] · [GitHub](https://github.com/pulp-bio/biofoundation)
- **[LEGEND](https://github.com/5GYYYYY/LEGEND)** — Language-aligned EEG foundation model with flow-matching latent denoising · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/5GYYYYY/LEGEND)
- **[SPOTR](https://github.com/5GYYYYY/SPOTR)** — Self-supervised spatiotemporal foundation model for physiological signals including EEG and iEEG · [access:free · license:MIT · platform:python · modality:ieeg/eeg] · [GitHub](https://github.com/5GYYYYY/SPOTR)
- **[LEAF](https://github.com/Jiang-Muyun/LEAF)** — Language-aligned EEG foundation model for brain-computer interfaces · [access:free · license:other · platform:python · modality:eeg] · [GitHub](https://github.com/Jiang-Muyun/LEAF)
- **[NeuroRVQ](https://github.com/KonstantinosBarmpas/NeuroRVQ)** — Multiscale biosignal tokenizer for generative EEG foundation modeling · [access:free · license:other · platform:python · modality:eeg] · [GitHub](https://github.com/KonstantinosBarmpas/NeuroRVQ)
- **[MENDR](https://github.com/MatthewChen37/MENDR-Manifold-Embedded-Neural-Data-Representations)** — Channel-agnostic manifold-embedded neural data representation model for EEG and iEEG · [access:free · license:other · platform:python · modality:ieeg/eeg] · [GitHub](https://github.com/MatthewChen37/MENDR-Manifold-Embedded-Neural-Data-Representations)
- **[HEAR](https://github.com/OrangeP0P/HEAR)** — Heterogeneous electrode adaptive representation model for montage-agnostic EEG · [access:free · license:MIT · modality:eeg] · [GitHub](https://github.com/OrangeP0P/HEAR)
- **[MIND-EEG](https://github.com/OrangeP0P/mind-eeg)** — Montage-agnostic masked-modeling EEG foundation model with integrated decomposition · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/OrangeP0P/mind-eeg)
- **[EEG-X](https://github.com/Emotiv/EEG-X)** — Device-agnostic noise-robust EEG foundation model from Emotiv · [access:free · platform:jupyter · modality:eeg] · [GitHub](https://github.com/Emotiv/EEG-X)
- **[LEAD](https://github.com/DL4mHealth/LEAD)** — EEG foundation model for Alzheimer's disease detection · [access:free · license:other · platform:jupyter · modality:eeg] · [GitHub](https://github.com/DL4mHealth/LEAD)
- **[OmniEEG](https://github.com/Omni-Intel/OmniEEG-0.1)** — Scalp EEG foundation model using shared source-space encoding · [access:free · license:other · platform:python · modality:eeg] · [GitHub](https://github.com/Omni-Intel/OmniEEG-0.1)
- **[SingLEM](https://github.com/ttlabtuat/SingLEM)** — Single-channel EEG foundation model pretrained across public datasets · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/ttlabtuat/SingLEM)
- **[DenoLEM](https://github.com/savorcode/DenoLEM)** — Denoising large EEG model for heterogeneous montages · [access:free · license:other · platform:python · modality:eeg] · [GitHub](https://github.com/savorcode/DenoLEM)
- **[SPERA](https://github.com/sees4321/SPERA_EEG)** — Spherical-prior EEG foundation model using geometry and frequency information · [access:free · license:other · platform:python · modality:eeg] · [GitHub](https://github.com/sees4321/SPERA_EEG)
- **[EEGDM](https://github.com/jhpuah/EEGDM)** — Channel-conditional diffusion foundation model for single-channel EEG · [access:free · platform:python · modality:eeg/diffusion-mri] · [GitHub](https://github.com/jhpuah/EEGDM)
- **[LingSante-Pulse](https://github.com/inclusionAI/LingSante-Pulse)** — Channel-conditioned physiological waveform foundation model pretrained on polysomnography and clinical signals · [access:free · license:MIT · platform:python] · [GitHub](https://github.com/inclusionAI/LingSante-Pulse)
- **[EEG-VJEPA](https://github.com/amir-hojjati/eeg-vjepa)** — Self-supervised EEG representation learning model adapted from the V-JEPA architecture · [access:free · license:other · platform:python · modality:eeg] · [GitHub](https://github.com/amir-hojjati/eeg-vjepa)
- **[EEG-FM Masking](https://github.com/PierreGtch/eeg-fm-masking)** — Open codebase and checkpoints comparing mask geometries for MAE and JEPA EEG foundation models · [access:free · license:MIT · platform:python · modality:eeg] · [GitHub](https://github.com/PierreGtch/eeg-fm-masking)
- **[Mantis](https://github.com/vfeofanov/mantis)** — Lightweight time-series foundation model applied to EEG classification and decoding · [access:free · license:Apache-2.0 · platform:jupyter · modality:eeg] · [GitHub](https://github.com/vfeofanov/mantis)
- **[BrainBERT](https://github.com/czlwang/BrainBERT)** — Self-supervised transformer for representation learning from intracranial recordings · [access:free · platform:jupyter · modality:ieeg] · [GitHub](https://github.com/czlwang/BrainBERT)
- **[Brant](https://github.com/yzz673/Brant)** — Pretrained transformer foundation model for intracranial brain signals · [access:free · license:Apache-2.0 · modality:ieeg] · [GitHub](https://github.com/yzz673/Brant)
- **[PopT](https://github.com/czlwang/PopulationTransformer)** — Self-supervised transformer for aggregating population-level representations across intracranial electrodes · [access:free · license:MIT · platform:python · modality:ieeg] · [GitHub](https://github.com/czlwang/PopulationTransformer)
- **[BaRISTA](https://github.com/ShanechiLab/BaRISTA)** — Brain-scale-informed spatiotemporal representation model for human intracranial neural activity · [access:free · license:other · platform:python · modality:ieeg] · [GitHub](https://github.com/ShanechiLab/BaRISTA)
- **[MEG-GPT](https://github.com/OHBA-analysis/MEG-GPT)** — Transformer-based foundation model for MEG data · [access:free · license:MIT · platform:python · modality:meg] · [GitHub](https://github.com/OHBA-analysis/MEG-GPT)
- **[Neuralace](https://huggingface.co/Neuralace-AI/eeg-encoder-41ch-120hz)** — HuBERT-style EEG foundation model and neural codec for scalp recordings · [modality:eeg]
- **[F-BERT](https://huggingface.co/Marraffini-Giovanni/fbert-8m)** — Compact transformer encoder for parcellated fMRI time series trained by connectome alignment · [modality:fmri/connectomics]

### Behavior Tracking

- **[ezTrack](https://github.com/denisecailab/ezTrack)** — Free video analysis pipeline for animal location tracking and freezing behaviour · _New York, USA_ · [access:free · license:GPL-3.0 · platform:jupyter · modality:behavior] · [X](https://github.com/denisecailab/ezTrack)

### Calcium Imaging & Behavior

- **[CaImAn](https://github.com/flatironinstitute/CaImAn)** — Computational toolbox for large-scale calcium imaging analysis · _New York, USA_ · [access:free · license:GPL-2.0 · platform:python · modality:calcium-imaging/behavior] · [GitHub](https://github.com/flatironinstitute/CaImAn)
- **[DeepInterpolation](https://github.com/MouseLand/deepinterpolation)** — Self-supervised deep-learning denoising for calcium imaging data · _Cambridge, USA_ · [access:free · modality:calcium-imaging/behavior] · [GitHub](https://github.com/MouseLand/deepinterpolation)
- **[DeepLabCut](https://deeplabcut.github.io/DeepLabCut)** — Markerless pose estimation for animal behavior analysis · _Lausanne, Switzerland_ · [access:free · license:LGPL-3.0 · platform:python · modality:calcium-imaging/behavior] · [GitHub](https://github.com/DeepLabCut/DeepLabCut)
- **[MiniAn](https://github.com/miniscope/minian)** — Open-source analysis pipeline and visualization tool for Miniscope calcium imaging data · _London, UK_ · [access:free · license:GPL-3.0 · platform:python · modality:calcium-imaging/behavior] · [X](https://github.com/miniscope/minian)
- **[Sima](https://sima.readthedocs.io/)** — Scalable analysis platform for calcium and voltage imaging data · _New York, USA_ · [access:free · modality:calcium-imaging/behavior] · [GitHub](https://github.com/flatironinstitute/sima)
- **[SLEAP](https://sleap.ai/)** — Multi-animal pose estimation framework using deep learning · _Princeton, USA_ · [access:free · modality:calcium-imaging/behavior] · [GitHub](https://github.com/talmo/sleap)
- **[Suite2p](https://suite2p.readthedocs.io)** — Pipeline for cell detection and signal extraction from two-photon calcium imaging · _Ashburn, USA_ · [access:free · license:GPL-3.0 · platform:python · modality:calcium-imaging/behavior] · [GitHub](https://github.com/MouseLand/suite2p)
- **[VAME](https://vame.readthedocs.io/)** — Variational autoencoder for unsupervised animal behavioral analysis · _Brighton, UK_ · [access:free · modality:calcium-imaging/behavior] · [GitHub](https://github.com/vamehub/vame)

### Data Standards & Archives

- **[AllenSDK](https://allensdk.readthedocs.io)** — Toolkit for accessing and processing Allen Institute brain data · _Seattle, USA_ · [access:free · license:other · platform:jupyter] · [GitHub](https://github.com/AllenInstitute/AllenSDK)
- **[BIDS](https://bids.neuroimaging.io)** — Brain Imaging Data Structure — community standard for neuroimaging datasets · _Stanford, USA_ · [access:free · license:CC-BY-4.0 · platform:python · modality:mri] · [GitHub](https://github.com/bids-standard/bids-specification)
- **[DataJoint](https://github.com/datajoint/datajoint-python)** — Open-source framework for reproducible neuroscience data pipelines and pipelines-as-code · _Basel, Switzerland_ · [access:free · license:Apache-2.0 · platform:python] · [X](https://github.com/datajoint/datajoint-python)
- **[heudiconv](https://github.com/nipy/heudiconv)** — DICOM to BIDS dataset conversion tool · [access:free · license:other · platform:python] · [GitHub](https://github.com/nipy/heudiconv)
- **[Neurodata Without Borders](https://nwb.org)** — Open standard data format for cellular neurophysiology · _Berkeley, USA_ · [access:free] · [GitHub](https://github.com/NeurodataWithoutBorders/nwb)
- **[NiBabel](https://nipy.org/nibabel/)** — Read/write access to common neuroimaging file formats (NIfTI, ANALYZE, GIFTI) · _Cambridge, UK_ · [access:free · license:other · platform:python · modality:mri] · [GitHub](https://github.com/nipy/nibabel)
- **[pybids](https://bids-standard.github.io/pybids/)** — Python tools for querying and manipulating datasets formatted to the BIDS standard · _Stanford, USA_ · [access:free · license:MIT · platform:python] · [GitHub](https://github.com/bids-standard/pybids)
- **[BIDScoin](https://bidscoin.readthedocs.io/)** — Python application suite for converting raw neuroimaging data to BIDS · _Nijmegen, Netherlands_ · [access:free · license:GPL-3.0 · platform:python · modality:mri] · [GitHub](https://github.com/Donders-Institute/bidscoin)

### Decoding & Connectomics

- **[BrainIAK](https://brainiak.org)** — Princeton toolbox for fMRI encoding models and representational similarity · _Princeton, USA_ · [access:free · license:Apache-2.0 · platform:python · modality:fmri/connectomics] · [GitHub](https://github.com/brainiak/brainiak)
- **[Connectome Workbench](https://www.humanconnectome.org/software/connectome-workbench)** — Visualization and analysis tool for brain connectomes · _Saint Louis, USA_ · [access:free · modality:connectomics] · [GitHub](https://github.com/Washington-University/connectome-workbench)
- **[Neurosynth](https://www.neurosynth.org)** — Automated large-scale synthesis of functional neuroimaging results · _Austin, USA_ · [access:free · license:MIT · platform:python · modality:mri/connectomics] · [GitHub](https://github.com/neurosynth/neurosynth)
- **[PyMVPA](https://www.pymvpa.org)** — Python toolbox for multivariate pattern analysis of brain data · _Hanover, USA_ · [access:free · license:other · platform:python · modality:connectomics] · [GitHub](https://github.com/PyMVPA/PyMVPA)

### EEG & MEG

- **[autoreject](https://github.com/jstout211/autoreject)** — Automated EEG artifact detection and rejection for MNE-Python · _Amsterdam, Netherlands_ · [access:free · modality:eeg/meg] · [GitHub](https://github.com/jstout211/autoreject)
- **[Brainstorm](https://neuroimage.usc.edu/brainstorm)** — Integrated MEG/EEG/fNIRS analysis suite · _Los Angeles, USA_ · [access:free · license:GPL-3.0 · platform:matlab · modality:eeg/meg/fnirs] · [GitHub](https://github.com/brainstorm-tools/brainstorm3)
- **[EEGLAB](https://sccn.ucsd.edu/eeglab.html)** — MATLAB toolbox for EEG/MEG analysis and source localization · _San Diego, USA_ · [access:free · license:other · platform:matlab · modality:eeg/meg] · [GitHub](https://github.com/sccn/eeglab)
- **[ERPLAB](https://erplab.io)** — ERPLAB toolbox for event-related potential analysis in MATLAB · _Davis, USA_ · [access:free · license:GPL-3.0 · platform:matlab · modality:eeg/meg] · [GitHub](https://github.com/ucdavis/erplab)
- **[FieldTrip](https://www.fieldtriptoolbox.org)** — MATLAB toolbox for MEG, EEG and iEEG analysis · _Nijmegen, Netherlands_ · [access:free · license:GPL-3.0 · platform:matlab · modality:ieeg/eeg/meg] · [GitHub](https://github.com/fieldtrip/fieldtrip)
- **[LSL](https://labstreaminglayer.org)** — Lab Streaming Layer — unified protocol for multimodal neuroscience data · _Berlin, Germany_ · [access:free · license:other · modality:eeg/meg] · [GitHub](https://github.com/sccn/labstreaminglayer)
- **[MNE-Python](https://mne.tools)** — Python toolbox for MEG/EEG analysis and visualization · _Paris, France_ · [access:free · license:BSD-3-Clause · platform:python · modality:eeg/meg] · [GitHub](https://github.com/mne-tools/mne-python)
- **[OpenViBE](https://openvibe.inria.fr)** — Open-source platform for brain–computer interfaces and real-time processing · _Rennes, France_ · [modality:eeg/meg]
- **[YASA](https://github.com/raphaelvallat/yasa)** — Sleep staging, sleep analysis and artifact detection for EEG data · _Copenhagen, Denmark_ · [access:free · license:BSD-3-Clause · platform:python · modality:eeg/meg] · [GitHub](https://github.com/raphaelvallat/yasa)

### Electrophysiology

- **[Bombcell](https://github.com/Julie-Fabre/bombcell)** — Automated quality control and curation pipeline for Neuropixels recordings · _New York, USA_ · [access:free · license:GPL-3.0 · platform:jupyter · modality:electrophysiology] · [GitHub](https://github.com/Julie-Fabre/bombcell)
- **[Elephant](https://neuralensemble.github.io/elephant/)** — Electrophysiology analysis library: spike trains, signal processing, connectivity · _London, UK_ · [access:free · license:BSD-3-Clause · platform:python · modality:electrophysiology/connectomics] · [GitHub](https://github.com/NeuralEnsemble/elephant)
- **[Kilosort](https://github.com/MouseLand/Kilosort)** — Spike-sorting suite for high-density extracellular electrophysiology recordings · _Cambridge, USA_ · [access:free · license:GPL-3.0 · platform:python · modality:electrophysiology] · [GitHub](https://github.com/MouseLand/Kilosort)
- **[Neo](https://neo.readthedocs.io)** — Python library for interoperable electrophysiology data I/O · _London, UK_ · [access:free · license:BSD-3-Clause · platform:python · modality:electrophysiology] · [GitHub](https://github.com/NeuralEnsemble/python-neo)
- **[Open Ephys](https://open-ephys.org/)** — Open-source plugin-based platform for extracellular electrophysiology acquisition · [access:free · license:GPL-3.0 · platform:cpp · modality:electrophysiology] · [GitHub](https://github.com/open-ephys/plugin-GUI)
- **[Phy](https://phy.cortexlab.net/)** — Interactive viewer and editor for large-scale electrophysiology recordings · [access:free · license:BSD-3-Clause · platform:python · modality:electrophysiology] · [GitHub](https://github.com/cortex-lab/phy)
- **[PyNWB](https://pynwb.readthedocs.io)** — Python API for Neurodata Without Borders (NWB) neurophysiology files · _Berkeley, USA_ · [access:free · license:other · platform:python · modality:electrophysiology] · [GitHub](https://github.com/NeurodataWithoutBorders/pynwb)
- **[SpikeGLX](https://billkarsh.github.io/SpikeGLX/)** — Open-source electrophysiology acquisition system developed at Janelia · _Ashburn, USA_ · [access:free · license:other · modality:electrophysiology] · [GitHub](https://github.com/billkarsh/SpikeGLX)
- **[SpikeInterface](https://spikeinterface.readthedocs.io)** — Unified framework for spike sorting across acquisition systems · _Paris, France_ · [access:free · license:MIT · platform:python · modality:electrophysiology] · [GitHub](https://github.com/spikeinterface/spikeinterface)
- **[spyglass](https://github.com/LorenFrankLab/spyglass)** — Python framework for analyzing and sharing NWB neurophysiology datasets · _San Francisco, USA_ · [access:free · license:other · platform:jupyter · modality:electrophysiology] · [GitHub](https://github.com/LorenFrankLab/spyglass)
- **[Trodes](https://spikegadgets.com/)** — Open-source acquisition and real-time processing software for extracellular electrophysiology · _Austin, USA_ · [access:free · modality:electrophysiology] · [GitHub](https://github.com/SpikeGadgets/Trodes)

### Experiment Builders

- **[expyriment](https://expyriment.org)** — Lightweight Python library for timing-critical behavioral experiments · _Nijmegen, Netherlands_ · [access:free · license:GPL-3.0 · platform:python · modality:behavior] · [GitHub](https://github.com/expyriment/expyriment)
- **[jsPsych](https://www.jspsych.org)** — JavaScript library for running behavioral experiments in the browser · _Bloomington, USA_ · [access:free · license:MIT · platform:typescript · modality:behavior] · [GitHub](https://github.com/jspsych/jspsych)
- **[OpenSesame](https://osdoc.cogsci.nl)** — Open-source experiment builder for cognitive science and neuroscience · _Nijmegen, Netherlands_ · [access:free · license:GPL-3.0 · platform:python] · [GitHub](https://github.com/open-cogsci/OpenSesame)
- **[PsychoPy](https://www.psychopy.org)** — Open-source Python toolbox for psychology and neuroscience experiments · _Cambridge, UK_ · [access:free · license:GPL-3.0 · platform:python] · [GitHub](https://github.com/psychopy/psychopy)
- **[Psychtoolbox-3](http://psychtoolbox.org)** — MATLAB/Octave functions for vision and neuroscience research · _New York, USA_ · [access:free · platform:c] · [GitHub](https://github.com/Psychtoolbox-3/Psychtoolbox-3)

### MRI Analysis

- **[AFNI](https://afni.nimh.nih.gov)** — NIH software suite for fMRI and neuroimaging analysis · _Bethesda, USA_ · [access:free · license:other · platform:c · modality:fmri/mri] · [GitHub](https://github.com/afni/afni)
- **[ANTS](https://stnava.github.io/ANTs)** — Advanced Normalization Tools — medical image registration and segmentation · _Philadelphia, USA_ · [access:free · license:Apache-2.0 · platform:cpp · modality:mri] · [GitHub](https://github.com/ANTsX/ANTs)
- **[ANTsPy](https://github.com/ANTsX/ANTsPy)** — Python wrapper for the Advanced Normalization Tools neuroimaging registration and segmentation suite · _Philadelphia, USA_ · [access:free · license:Apache-2.0 · platform:python · modality:mri] · [GitHub](https://github.com/ANTsX/ANTsPy)
- **[BrainChop](https://brainchop.org)** — In-browser 3D MRI brain segmentation and skull stripping that runs locally on-device · _Atlanta, USA_ · [access:free · license:MIT · platform:javascript · modality:mri] · [GitHub](https://github.com/neuroneural/brainchop)
- **[C-PAC](https://github.com/FCP-INDI/C-PAC)** — Configurable Pipeline for the Analysis of Connectomes, a containerized fMRI processing pipeline · [access:free · license:LGPL-3.0 · platform:python · modality:fmri/mri/connectomics] · [GitHub](https://github.com/FCP-INDI/C-PAC)
- **[Clinica](https://github.com/aramis-lab/clinica)** — Python toolbox for clinical neuroimaging studies and biomarker research · _Paris, France_ · [access:free · license:other · platform:python · modality:mri] · [GitHub](https://github.com/aramis-lab/clinica)
- **[dcm2niix](https://github.com/rordenlab/dcm2niix)** — Command-line DICOM to NIfTI conversion tool for neuroimaging data · _Halifax, Canada_ · [access:free · license:other · platform:cpp · modality:mri] · [GitHub](https://github.com/rordenlab/dcm2niix)
- **[DIPY](https://dipy.org)** — Python library for diffusion MRI processing and tractography · _Santa Cruz, USA_ · [access:free · license:other · platform:python · modality:diffusion-mri/mri/connectomics] · [GitHub](https://github.com/dipy/dipy)
- **[fMRIPrep](https://fmriprep.org)** — Robust preprocessing pipeline for fMRI data (nipreps) · _Philadelphia, USA_ · [access:free · license:Apache-2.0 · modality:fmri/mri] · [GitHub](https://github.com/nipreps/fmriprep)
- **[FreeSurfer](https://surfer.nmr.mgh.harvard.edu/)** — Automated brain MRI segmentation and cortical surface reconstruction · _Boston, USA_ · [access:free · license:other · platform:cpp · modality:mri] · [GitHub](https://github.com/freesurfer/freesurfer)
- **[FSL](https://fsl.fmrib.ox.ac.uk/fsl/)** — FMRIB Software Library — neuroimaging analysis tools · _Oxford, UK_ · [access:free · modality:fmri/mri] · [GitHub](https://github.com/andersonwinkler/FSL)
- **[GIFT-Cloud](https://www.nitrc.org/projects/giftci/)** — GIFT parcellation and ICA analysis for fMRI · _Frankfurt, Germany_ · [modality:fmri/mri]
- **[MRIQC](https://github.com/nipreps/mriqc)** — Automated quality control for structural and functional MRI · _Philadelphia, USA_ · [access:free · license:Apache-2.0 · platform:python · modality:fmri/mri] · [GitHub](https://github.com/nipreps/mriqc)
- **[MRtrix3](https://www.mrtrix.org)** — Diffusion MRI analysis and tractography toolbox · _Cambridge, UK_ · [access:free · license:MPL-2.0 · platform:cpp · modality:diffusion-mri/mri/connectomics] · [GitHub](https://github.com/MRtrix3/mrtrix3)
- **[Nilearn](https://nilearn.github.io)** — Python library for statistical learning on neuroimaging data · _Paris, France_ · [access:free · license:BSD-3-Clause · platform:python · modality:mri] · [GitHub](https://github.com/nilearn/nilearn)
- **[NiMARE](https://nimare.readthedocs.io)** — Python package for neuroimaging meta-analyses · _Columbus, USA_ · [access:free · license:MIT · platform:python · modality:mri] · [GitHub](https://github.com/neurostuff/NiMARE)
- **[Nipype](https://nipype.readthedocs.io)** — Workflow engine unifying interfaces to FSL, FreeSurfer, AFNI, SPM, ANTs · _London, UK_ · [access:free · license:other · platform:python · modality:mri] · [GitHub](https://github.com/nipy/nipype)
- **[qsiprep](https://qsiprep.readthedocs.io)** — Preprocessing pipeline for diffusion MRI data (nipreps) · _Philadelphia, USA_ · [access:free · modality:diffusion-mri/mri] · [GitHub](https://github.com/nipreps/qsiprep)
- **[SPM](https://www.fil.ion.ucl.ac.uk/spm/)** — Statistical Parametric Mapping — MATLAB neuroimaging analysis · _London, UK_ · [access:free · license:GPL-2.0 · platform:matlab · modality:mri] · [GitHub](https://github.com/spm/spm)
- **[TractSeg](https://github.com/MIC-DKFZ/TractSeg)** — Deep-learning tool for white-matter bundle segmentation · _Heidelberg, Germany_ · [access:free · license:Apache-2.0 · platform:python · modality:mri] · [GitHub](https://github.com/MIC-DKFZ/TractSeg)
- **[3D Slicer](https://slicer.org/)** — Free open-source platform for visualization, segmentation, registration and analysis of medical images · [access:free · license:other · platform:cpp · modality:mri] · [GitHub](https://github.com/Slicer/Slicer)
- **[BrainSuite](https://brainsuite.org/)** — Open-source MRI processing suite for cortical surface extraction, segmentation and diffusion analysis · _Los Angeles, USA_ · [modality:diffusion-mri/mri]
- **[CAT](https://neuro-jena.github.io/cat/)** — SPM toolbox for voxel-, surface- and region-based morphometry of structural MRI · _Jena, Germany_ · [access:free · license:GPL-2.0 · platform:matlab · modality:mri] · [GitHub](https://github.com/ChristianGaser/cat12)
- **[CONN](https://web.conn-toolbox.org/)** — SPM-based toolbox for functional connectivity analysis of task and resting-state fMRI · _Boston, USA_ · [access:free · platform:matlab · modality:fmri/mri/connectomics] · [GitHub](https://github.com/alfnie/conn)
- **[DSI Studio](https://dsi-studio.labsolver.org/)** — Diffusion MRI reconstruction, tractography and connectome analysis software · _Pittsburgh, USA_ · [access:free · license:other · platform:cpp · modality:diffusion-mri/mri/connectomics] · [GitHub](https://github.com/frankyeh/DSI-Studio)
- **[ITK-SNAP](https://www.itksnap.org/pmwiki/pmwiki.php)** — Interactive application for segmenting structures in 3D and 4D biomedical images · _Philadelphia, USA_ · [access:free · license:GPL-3.0 · platform:cpp · modality:mri] · [GitHub](https://github.com/pyushkevich/itksnap)
- **[MRIcroGL](https://www.nitrc.org/projects/mricrogl/)** — Cross-platform application for voxel-based neuroimaging visualization, overlays and regions of interest · _Columbia, USA_ · [access:free · license:other · platform:python · modality:mri] · [GitHub](https://github.com/rordenlab/MRIcroGL)
- **[MRIcron](https://www.nitrc.org/projects/mricron/)** — Cross-platform NIfTI image viewer with lesion drawing and legacy DICOM conversion tools · _Columbia, USA_ · [access:free · license:other · modality:mri] · [GitHub](https://github.com/neurolabusc/MRIcron)
- **[BrainNet Viewer](https://www.nitrc.org/projects/bnv/)** — MATLAB and Python application for visualizing brain networks, surfaces, atlases and connectivity matrices · _Beijing, China_ · [access:free · license:GPL-3.0 · modality:mri/connectomics] · [GitHub](https://github.com/mingruixia/BrainNet-Viewer)
- **[Camino](https://sourceforge.net/projects/camino/)** — Open-source toolkit for diffusion MRI simulation, reconstruction and tractography · _London, UK_ · [modality:diffusion-mri/mri/connectomics]
- **[Spinal Cord Toolbox](https://spinalcordtoolbox.com/)** — Open-source command-line tools for processing and analyzing spinal cord MRI data · _Montreal, Canada_ · [access:free · license:LGPL-3.0 · platform:python · modality:mri] · [GitHub](https://github.com/spinalcordtoolbox/spinalcordtoolbox)
- **[Mindboggle](https://mindboggle.info/)** — Open-source platform for automated anatomical labeling and shape analysis of human brain MRI · [access:free · license:other · platform:python · modality:mri] · [GitHub](https://github.com/nipy/mindboggle)
- **[BrainVISA](https://brainvisa.info/)** — Modular neuroimaging software platform for mass data analysis and interactive 3D visualization · _Gif-sur-Yvette, France_ · [modality:mri] · [GitHub](https://github.com/brainvisa)
- **[pyAFQ](https://tractometry.org/pyAFQ/)** — Python pipeline for automated fiber quantification and tractometry in diffusion MRI · _Seattle, USA_ · [access:free · license:BSD-2-Clause · platform:python · modality:diffusion-mri/mri] · [GitHub](https://github.com/tractometry/pyAFQ)
- **[AMICO](https://github.com/daducci/AMICO)** — Framework for accelerated microstructure imaging model fitting in diffusion MRI · _Verona, Italy_ · [access:free · license:other · platform:cython · modality:diffusion-mri/mri] · [GitHub](https://github.com/daducci/AMICO)
- **[ExploreASL](https://www.exploreasl.org/)** — Pipeline and toolbox for processing arterial spin labeling perfusion MRI · _Amsterdam, Netherlands_ · [access:free · license:other · platform:matlab · modality:mri] · [GitHub](https://github.com/ExploreASL/ExploreASL)
- **[hMRI Toolbox](https://hmri-group.github.io/hMRI-toolbox/)** — SPM toolbox for quantitative MRI parameter mapping and in vivo histology · _Leipzig, Germany_ · [access:free · license:GPL-2.0 · platform:matlab · modality:mri] · [GitHub](https://github.com/hMRI-group/hMRI-toolbox)
- **[FastSurfer](https://deep-mi.org/research/fastsurfer/)** — Deep-learning pipeline for rapid brain MRI segmentation and cortical surface reconstruction · _Bonn, Germany_ · [access:free · license:Apache-2.0 · platform:python · modality:mri] · [GitHub](https://github.com/Deep-MI/FastSurfer)
- **[SynthSeg](https://freesurfer.net/fswiki/SynthSeg)** — Deep-learning tool for segmentation of brain MRI scans across contrasts and resolutions · [access:free · license:Apache-2.0 · platform:python · modality:mri] · [GitHub](https://github.com/BBillot/SynthSeg)
- **[TORTOISE](https://tortoisedti.nichd.nih.gov/)** — NIH software package for diffusion MRI preprocessing, tensor fitting and distortion correction · _Bethesda, USA_ · [access:free · license:GPL-3.0 · platform:cpp · modality:diffusion-mri/mri] · [GitHub](https://github.com/eurotomania/TORTOISEV4)
- **[NiftyReg](https://github.com/KCL-BMEIS/niftyreg)** — Command-line tools for rigid, affine and nonlinear medical image registration · _London, UK_ · [access:free · license:BSD-3-Clause · platform:c · modality:mri] · [GitHub](https://github.com/KCL-BMEIS/niftyreg)
- **[CMTK](https://www.nitrc.org/projects/cmtk/)** — Toolkit for biomedical image registration, correction, segmentation and morphometry · [modality:mri]
- **[PALM](https://fsl.fmrib.ox.ac.uk/fsl/docs/statistics/palm/)** — Permutation inference tool for linear models in neuroimaging and non-imaging data · _Oxford, UK_ · [access:free · license:GPL-3.0 · platform:matlab · modality:mri] · [GitHub](https://github.com/andersonwinkler/PALM)
- **[tedana](https://tedana.readthedocs.io/)** — Python library for TE-dependent denoising of multi-echo fMRI data · [access:free · license:LGPL-2.1 · platform:python · modality:fmri/mri] · [GitHub](https://github.com/ME-ICA/tedana)
- **[Network-Based Statistic](https://www.nitrc.org/projects/nbs/)** — MATLAB toolbox for network-based statistical inference on brain connectivity matrices · _Melbourne, Australia_ · [modality:mri/connectomics]
- **[dMRIPrep](https://www.nipreps.org/dmriprep/)** — Preprocessing pipeline for diffusion MRI data following the NiPreps framework · [access:free · license:Apache-2.0 · platform:python · modality:diffusion-mri/mri] · [GitHub](https://github.com/nipreps/dmriprep)
- **[sMRIPrep](https://www.nipreps.org/smriprep/)** — Structural MRI preprocessing pipeline for anatomical images in the NiPreps framework · [access:free · license:Apache-2.0 · platform:python · modality:mri] · [GitHub](https://github.com/nipreps/smriprep)
- **[QSIRecon](https://qsirecon.readthedocs.io/)** — Reconstruction workflows for tractography, tractometry and connectivity from preprocessed diffusion MRI · _Philadelphia, USA_ · [access:free · license:BSD-3-Clause · platform:python · modality:diffusion-mri/mri/connectomics] · [GitHub](https://github.com/PennLINC/qsirecon)
- **[XCP-D](https://xcp-d.readthedocs.io/)** — Postprocessing pipeline producing denoised BOLD data and functional connectivity derivatives · _Philadelphia, USA_ · [access:free · license:BSD-3-Clause · platform:python · modality:fmri/mri/connectomics] · [GitHub](https://github.com/PennLINC/xcp_d)
- **[NiBabies](https://nibabies.readthedocs.io/)** — NiPreps pipeline for anatomical and functional MRI preprocessing in infants · [access:free · license:Apache-2.0 · platform:python · modality:fmri/mri] · [GitHub](https://github.com/nipreps/nibabies)
- **[HCP Pipelines](https://www.humanconnectome.org/software/hcp-mr-pipelines/)** — Processing pipelines implementing the Human Connectome Project minimal preprocessing workflows · _Saint Louis, USA_ · [access:free · license:other · platform:shell · modality:mri/connectomics] · [GitHub](https://github.com/Washington-University/HCPpipelines)
- **[NiiVue](https://niivue.com/)** — Browser-based medical imaging viewer for volumes, surfaces, tractography and connectomes · _Columbia, USA_ · [access:free · license:other · platform:typescript · modality:diffusion-mri/mri/connectomics] · [GitHub](https://github.com/niivue/mono)
- **[Surf Ice](https://www.nitrc.org/projects/surfice/)** — Surface renderer for neuroimaging meshes, tractography streamlines and connectomes · _Columbia, USA_ · [access:free · license:BSD-2-Clause · modality:diffusion-mri/mri/connectomics] · [GitHub](https://github.com/neurolabusc/surf-ice)

### Neural Simulation

- **[Arbor](https://arbor-sim.github.io)** — High-performance library for simulation of structured neural circuits · [access:free · license:BSD-3-Clause · platform:cpp] · [GitHub](https://github.com/arbor-sim/arbor)
- **[BindsNET](https://www.bindsnet.org)** — Package for simulating spiking neural networks with PyTorch · _Santa Cruz, USA_ · [access:free · license:AGPL-3.0 · platform:python] · [GitHub](https://github.com/BindsNET/bindsnet)
- **[Brian2](https://brian2.readthedocs.io)** — Modern spiking neural network simulator written in Python · _Paris, France_ · [access:free · license:other · platform:python] · [GitHub](https://github.com/brian-team/brian2)
- **[DynaSim](http://www.dynasim.org)** — MATLAB/GNU Octave toolbox for neural simulation and analysis · _New York, USA_ · [access:free] · [GitHub](https://github.com/jonescompneurolab/dynasim)
- **[HNN](https://hnn-core.readthedocs.io)** — Human Neocortical Neurosolver — simulates MEG/EEG source waveforms · _New York, USA_ · [access:free · license:BSD-3-Clause · platform:python · modality:eeg/meg] · [GitHub](https://github.com/jonescompneurolab/hnn-core)
- **[Jaxley](https://jaxleyverse.github.io/jaxley/)** — Differentiable neuron simulation framework for CPU, GPU and TPU · _Berlin, Germany_ · [access:free · license:Apache-2.0 · platform:python] · [GitHub](https://github.com/jaxleyverse/jaxley)
- **[LFPy](https://lfpy.readthedocs.io)** — Local field potential simulator for use with NEURON models · _London, UK_ · [access:free · license:GPL-3.0 · platform:python · modality:electrophysiology] · [GitHub](https://github.com/LFPy/LFPy)
- **[MOOSE](https://www.mooseframework.in)** — Multiscale Object-Oriented Simulation Environment for cell-level models · _Lausanne, Switzerland_ · [access:free] · [GitHub](https://github.com/BlueBrain/MOOSE)
- **[Nengo](https://www.nengo.ai)** — Framework for creating and simulating large-scale brain models · _Waterloo, Canada_ · [access:free · license:other · platform:python] · [GitHub](https://github.com/nengo/nengo)
- **[NEST](https://nest-simulator.readthedocs.io)** — Large-scale spiking neural network simulator for networks of point neurons · _Jülich, Germany_ · [access:free · license:GPL-2.0 · platform:cpp] · [GitHub](https://github.com/nest/nest-simulator)
- **[neurolib](https://neurolib-dev.github.io/neurolib/)** — Python framework for whole-brain neural mass modeling · _Berlin, Germany_ · [access:free · license:MIT · platform:python] · [GitHub](https://github.com/neurolib-dev/neurolib)
- **[NEURON](https://neuron.yale.edu)** — Widely used simulator for biophysically detailed neuron and network models · _New Haven, USA_ · [access:free] · [GitHub](https://github.com/neuronsimulator/neuron)
- **[PyNN](https://pynn.readthedocs.io)** — Simulator-agnostic language for building neuronal network models · _London, UK_ · [access:free] · [GitHub](https://github.com/PyNN/PyNN)
- **[sPyNNaker](https://spynnaker.github.io)** — PyNN simulations on the SpiNNaker million-core neuromorphic platform · _Manchester, UK_ · [access:free · license:Apache-2.0 · platform:python] · [GitHub](https://github.com/SpiNNakerManchester/sPyNNaker)

---

## Contributing

Help grow the neuroscience ecosystem database. Contributions of useful software, datasets, research, educational materials and organisations are welcome — use the resource-specific issue forms to submit a resource, correct metadata or report a stale entry, or add it directly in a pull request.

- Entries live in `packages/data/resources.csv` — one row per resource, see [CONTRIBUTING.md](CONTRIBUTING.md) for the format.
- Curated collections live in `packages/data/collections.json`.
- The README is generated by `packages/data/scripts/to-readme.ts` — edit the data files, not this file.

## Inclusion criteria

A resource belongs in the directory when it:

- Is relevant to neuroscience or a closely related discipline.
- Has a clear, publicly accessible primary source (website, repository, paper or DOI).
- Is useful for research, education, development or clinical applications.
- Has an accurate, concise description — no marketing copy.
- Is not already listed (check the `url` column for duplicates).

## About

Awesome Neuroscience exists to make the neuroscience landscape navigable and computable: a single, structured, openly licensed map of the tools, data and people shaping brain research. The project is maintained by [@hieudoanm](https://github.com/hieudoanm) and the community; entries are added and reviewed through resource-specific issue intake and pull requests.

Data sources: `packages/data/resources.csv` (resources), `packages/data/collections.json` (collections). Exports are generated into the landing site, this README and `resources.db` — all reproducible via the scripts in `packages/data/scripts/`.

## License

[MIT](LICENSE) © hieudoanm and contributors
