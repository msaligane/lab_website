<a id="glayout"></a>
## gLayout: Analog Layout Automation Framework [[1]](#ref-1)

<img
  src="/images/research/ai4circuit/glayout.png"
  alt="glayout"
  style="display:block; margin: 0 auto; width:90%; max-width:720px;"
/>

gLayout is a Python-based, programmatic analog layout framework that enables highly parameterized physical design generation with integrated design rule validation. By abstracting process design kits (PDKs) into portable, rule-aware primitives, gLayout supports scalable and technology-agnostic layout synthesis.
The framework establishes a foundation for agentic analog layout automation. In our prior work, we demonstrated reinforcement-learning–driven operational amplifier synthesis, where thousands of DRC-clean, performance-optimized layout instances were automatically generated in a single training run. These results illustrate a viable path toward closed-loop, learning-based analog physical design.

<a id="openfasoc"></a>
## OpenFASoC: An Open-Source Framework for Fully Automated Mixed-Signal SoC Generation

<img
  src="/images/research/ai4circuit/Openfasoc.png"
  alt="OpenFASoC"
  style="display:block; margin: 0 auto; width:60%; max-width:720px;"
/>

<!-- * Human Language to Analog Layout Using GLayout Layout Automation Framework. [MLCAD’24.](https://dl.acm.org/doi/10.1145/3670474.3685971) -->
* Disrupting Conventional Chip Design through the Open Source EDA Ecosystem. [EDTM’24.](https://doi.org/10.1109/EDTM58488.2024.10511336)
* OpenFASoC: An open platform towards analog and mixed-signal automation and acceleration of chip design. [ISDCS’23.](https://doi.org/10.1109/ISDCS58735.2023.10153547)
* An open source compatible framework to fully autonomous digital LDO generation. [ISCAS’23.](https://doi.org/10.1109/ISCAS46773.2023.10181884)
* An open-source and autonomous temperature sensor in SkyWater 130 nm for comprehensive design space exploration. [SSC-L’22.](https://doi.org/10.1109/LSSC.2022.3188925)
* The missing pieces of open design enablement: A recent history of Google efforts. [ICCAD’20.](https://dl.acm.org/doi/10.1145/3400302.3415736)
* Bridging academic open-source EDA to real-world usability. ICCAD’20.

## Genetic Algorithms for Unconventional Circuit Synthesis

We use genetic algorithms to explore unconventional circuit designs across multiple topics, including approximate computing and transistor-level synthesis. By evolving candidate circuits with fitness functions that capture power, accuracy, and area, we can discover non-obvious topologies that traditional flows often miss. This approach lets us search large design spaces quickly while keeping targets and constraints explicit. 

The framework below uses a genetic algorithm to search for approximate-computing circuits.

<img src="/images/research/ai4circuit/circuitDNA_diagram.png" alt="Genetic-algorithm framework for approximate circuit synthesis" style="display:block; margin: 0 auto; width:60%; max-width:720px;" />

<a id="circuitsdna"></a>
## CircuitsDNA: Discovering Unconventional Multi-Accuracy Arithmetic Circuits via Evolutionary Synthesis [[2]](#ref-2)

Edge AI workloads increasingly need arithmetic units that can trade accuracy for efficiency on demand. Existing approximate arithmetic circuits are usually fixed-accuracy, or rely on predefined structures to switch between accuracy levels at runtime.

CircuitsDNA is an evolutionary framework that automatically evolves accuracy-configurable arithmetic circuits, with multiple accuracy modes inside a single circuit. It combines three ideas:

* A multi-threshold verifiability miter that enforces the accuracy requirement of each mode.
* Resource-limited, verifiability-driven search that cuts verification overhead without sacrificing correctness.
* Feedback-driven adaptive mutation that favors effective structural changes and speeds up convergence.

<img src="/images/research/ai4circuit/circuitsdna_framework.png" alt="Overview of the CircuitsDNA framework: adaptive mutation, a multi-threshold verifiability miter, and resource-limited verifiability-driven search" style="display:block; margin: 0 auto; width:100%; max-width:720px;" />

The evolved multipliers use substantially less area and power than an exact multiplier while keeping DNN accuracy close to full precision, and the search avoids the stalls seen in conventional methods.

The work has been accepted at ASP-DAC 2027; [read the preprint on arXiv](https://arxiv.org/abs/2609.01735).

<a id="ref-1"></a>
[1] A. Hammoud et al., Human Language to Analog Layout Using GLayout Layout Automation Framework. [MLCAD’24.](https://dl.acm.org/doi/10.1145/3670474.3685971)

<a id="ref-2"></a>
[2] R. Qi, J. Luo, X. Jiang, Q. Cheng, G. Kielian, B. Laurie, D. Sylvester, M. Saligane, "CircuitsDNA: Discovering Unconventional Multi-Accuracy Arithmetic Circuits via Evolutionary Synthesis," Asia and South Pacific Design Automation Conference (ASP-DAC) 2027, accepted. [Paper (arXiv)](https://arxiv.org/abs/2609.01735).
