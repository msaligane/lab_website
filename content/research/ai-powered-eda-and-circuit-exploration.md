<a id="glayout"></a>
## gLayout: Agentic Analog Layout Automation [[1]](#ref-1)

<img
  src="/images/research/ai4circuit/glayout.png"
  alt="gLayout closed-loop analog layout generation workflow combining a PDK-aware Python layout engine, reinforcement learning optimization, and an LLM-based design agent"
  style="display:block; margin: 0 auto; width:90%; max-width:720px;"
/>

*gLayout architecture: natural-language and intermediate specifications flow through a PDK-aware layout engine, DRC/LVS/SPICE evaluation, and iterative RL and LLM feedback loops.*

gLayout is an open-source, Python-based analog layout framework that replaces brittle manual layout scripts with parameterized, rule-aware physical design primitives. By abstracting process design kits (PDKs) into portable, technology-agnostic building blocks, gLayout addresses the main bottlenecks of conventional analog EDA—slow manual layout cycles, difficult post-layout parasitic optimization, and costly porting across process nodes—through a reproducible **generate–evaluate–evolve** loop.

In our prior work, we demonstrated reinforcement-learning–driven operational amplifier synthesis, where thousands of DRC-clean, performance-optimized layout instances were automatically generated in a single training run, alongside LLM-assisted generation from human-language specifications ([ISCAS 2026](/news/toward-generative-silicon-at-iscas-2026)).

## OpenFASOC: Automated Mixed-Signal SoC Generation

OpenFASOC (Open-Source Fully Autonomous SoC Synthesis) brings digital-like, cell-based physical synthesis to analog and mixed-signal building blocks—including temperature sensors, digital LDOs, and cryogenic power converters—using open-source EDA toolchains and PDKs.

<img
  src="/images/research/ai4circuit/Openfasoc.png"
  alt="OpenFASOC automated mixed-signal SoC generation flow from high-level circuit specifications to tapeout-ready GDSII"
  style="display:block; margin: 0 auto; width:65%; max-width:720px;"
/>

*Selected OpenFASOC publications:*

* Disrupting Conventional Chip Design through the Open Source EDA Ecosystem. [EDTM’24](https://doi.org/10.1109/EDTM58488.2024.10511336)
* OpenFASOC: An open platform towards analog and mixed-signal automation and acceleration of chip design. [ISDCS’23](https://doi.org/10.1109/ISDCS58735.2023.10153547)
* An open source compatible framework to fully autonomous digital LDO generation. [ISCAS’23](https://doi.org/10.1109/ISCAS46773.2023.10181884)
* An open-source and autonomous temperature sensor in SkyWater 130 nm for comprehensive design space exploration. [SSC-L’22](https://doi.org/10.1109/LSSC.2022.3188925)
* The missing pieces of open design enablement: A recent history of Google efforts. [ICCAD’20](https://dl.acm.org/doi/10.1145/3400302.3415736)
* Bridging academic open-source EDA to real-world usability. ICCAD’20.

## Genetic Algorithms & Cross-Layer Co-Design [[2]](#ref-2)

We use evolutionary and AI-driven exploration to discover unconventional circuit topologies and co-design CMOS with emerging memory devices. Across approximate computing and transistor-level synthesis, fitness functions capturing power, accuracy, and area let us search large design spaces while keeping electrical constraints explicit. Our **Neurons-to-Silicon (N2S)** framework ([TMRC 2026](/images/publications/papers/TMRC-2026-N2S.pdf)) extends this approach end-to-end across task-level modeling, circuit synthesis, and physical layout for CMOS and emerging magnetic memory devices.

<img
  src="/images/research/ai4circuit/circuitDNA_diagram.png"
  alt="Genetic-algorithm framework for automated synthesis of approximate-computing circuits"
  style="display:block; margin: 0 auto; width:65%; max-width:720px;"
/>

*Genetic-algorithm search flow for synthesizing power- and area-efficient approximate circuits.*

<a id="ref-1"></a>
[1] A. Hammoud et al., "Human Language to Analog Layout Using GLayout Layout Automation Framework," [MLCAD’24](https://dl.acm.org/doi/10.1145/3670474.3685971).

<a id="ref-2"></a>
[2] R. Qi, A. Li, S. Ghosh, F. Rothganger, S. G. Cardwell, and M. Saligane, "An AI-Driven Co-Design Framework for CMOS and Emerging Memory Devices," TMRC 2026. [Paper (PDF)](/images/publications/papers/TMRC-2026-N2S.pdf).
