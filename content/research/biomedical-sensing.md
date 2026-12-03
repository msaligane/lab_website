## Laser-Induced Graphene (LIG) Sensors with Open-Source Silicon [[1]](#ref-1)[[2]](#ref-2)

We integrate flexible Laser-Induced Graphene (LIG) sensors with a custom Analog Front-End (AFE) chip built using open-source EDA tools, enabling affordable, rapid prototyping of multifunctional (temperature, humidity, and strain) wearable sensing systems.

<img
  src="/images/research/biosensor/lig1.png"
  alt="Flexible laser-induced graphene sensor integrated with an open-source analog front-end silicon chip for temperature, humidity, and strain sensing"
  style="display:block; margin: 0 auto; width:70%; max-width:720px;"
/>

*LIG-OSS wearable platform integrating flexible graphene transducers with open-source silicon readout circuitry.*

<a id="ref-1"></a>
[1] H. Wu, A. Li, G. Kielian, and M. Saligane, "LIG-OSS: Integrated Laser-Induced-Graphene Sensor and Open-Source Silicon Chip for an Affordable and Robust Wearable Sensing System with Precise Temperature, Humidity, and Strain Sensing Capability," IEEE NEMS, Kyoto, Japan, 2024, pp. 1–5. [Paper (DOI)](https://doi.org/10.1109/NEMS60219.2024.10639937).

<a id="ref-2"></a>
[2] A. Li et al., "Rapid Prototyping of Laser-Induced Graphene Sensors With Open-Source Silicon: Paving the Way for Low-Cost and Robust Flexible Wearable Sensing," *IEEE Solid-State Circuits Magazine*, vol. 16, no. 2, pp. 49–57, Spring 2024. [Paper (DOI)](https://doi.org/10.1109/MSSC.2024.3380586).

<a id="human-body-communication"></a>
## Human-Body Communication (HBC) [[3]](#ref-3)[[4]](#ref-4)

HBC systems use the human body as a conductive medium to transmit data between wearable or implantable devices, reducing radiated energy and improving physical-layer privacy. Body-coupled transmitters and receivers modulate signals through electrodes and sense the resulting potential differences across the body.

<img
  src="/images/research/biosensor/hbc_intro.png"
  alt="System overview of body-coupled human-body communication linking wearable sensor nodes"
  style="display:block; margin: 0 auto; width:70%; max-width:720px;"
/>

We developed an inductive-resonance transceiver using pulse-position modulation and taped it out in **16 nm FinFET** technology. Our CICC 2026 paper reports **2.2 pJ/b** energy efficiency at **15 Mb/s** for multi-source body-area communication.

An invited journal extension accepted by *IEEE Transactions on Biomedical Circuits and Systems (TBioCAS)* analyzes trade-offs between encoding density and timing error and characterizes the convergence of self-calibrating resonance tracking. [Read the lab announcement](/news/anhang-li-body-area-transceiver-accepted-at-tbiocas).

<img
  src="/images/research/biosensor/hbc_chip.png"
  alt="Die micrograph, board assembly, and system overview of the 16 nm human-body communication transceiver"
  style="display:block; margin: 0 auto; width:70%; max-width:720px;"
/>

*The 16 nm HBC transceiver reported at CICC 2026: chip micrograph, assembly, and system overview.*

<a id="ref-3"></a>
[3] A. Li, R. Qi, Y. Yuan, J. Moya, D. Sylvester, and M. Saligane, "A 16nm 2.2pJ/b High Efficiency Pulse-Position Modulated Resonance Transceiver for 15Mbps Multi-Source High-Speed Body-Area Sensor Network," IEEE CICC 2026. [Paper (PDF)](/images/publications/papers/BCC-CICC-2026.pdf) · [Slides (PDF)](/images/publications/papers/BCC-slides.pdf).

<a id="ref-4"></a>
[4] A. Li, R. Qi, Y. Yuan, D. Sylvester, and M. Saligane, "A 16nm 2.2-pJ/b Self-Calibrating Pulse-Position Modulated Resonance Transceiver for High-Speed Body-Area Sensor Networking," *IEEE Transactions on Biomedical Circuits and Systems (TBioCAS)*, 2026 (accepted).

<a id="simfony"></a>
## SIMFONY: Integrated Health Monitoring Node [[5]](#ref-5)

Our **SIMFONY** health-monitoring node integrates human-body communication (HBC), single-inductor multiple-output (SIMO) power delivery, photoplethysmography (PPG), and on-node inference in one multiplexed single-inductor chip with **1.2 µW** standby power.

Presented at ESSERC 2026 in Palma de Mallorca, Spain. [Read our conference announcement](/news/simfony-presented-at-esserc-2026) or [view the conference program](https://epapers2.org/esserc2026/ESR/session_view.php?print=1&session_id=29).

<a id="ref-5"></a>
[5] A. Li, J. Luo, R. Qi, H. Wu, D. Sylvester, and M. Saligane, "SIMFONY: Multiplexed Single-Inductor Multi-Function 1.2 µW Standby Health Monitoring Node with HBC, SIMO, PPG, and Inference," 52nd IEEE ESSERC, Palma de Mallorca, Spain, 2026.
