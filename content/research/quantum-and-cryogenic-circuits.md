## Cryo-CMOS Classical Co-Processing for Scalable Fault-Tolerant Quantum Computing

### Background: The Cryogenic Bandwidth & Power Bottleneck

Fault-tolerant quantum computing (FTQC) requires scaling to 10<sup>5</sup>–10<sup>6</sup> physical qubits and logical error rates near 10<sup>−15</sup>, generating massive quantum error-correction (QEC) syndrome overhead. Continuously streaming raw readout syndromes from 4 K stages to room-temperature (300 K) decoders demands Tbits/s of interconnect bandwidth—exceeding strict cryogenic thermal and power budgets (~1.5 W at 4 K).

To overcome this wall, we develop **cryogenic CMOS co-processors** operating at 4 K that perform local QEC pre-decoding to resolve trivial errors and compress syndrome traffic before transmission to room temperature.

<img
  src="/images/research/quantum/background.png"
  alt="Scaling trade-off between logical qubits, code distance, and the 1.5 W cryogenic power limit alongside a comparison of 300 K decoding versus 4 K compression and pre-decoding"
  style="display:block; margin: 0 auto; width:85%; max-width:720px;"
/>

*Left: logical-qubit scaling versus code distance under the 4 K power budget. Right: adding 4 K pre-decoding and compression dramatically reduces 4 K–to–300 K interconnect traffic.*

<a id="qec-predecoding"></a>
### Cryo-CMOS QEC Pre-Decoding & Compression [[1]](#ref-1)[[2]](#ref-2)[[3]](#ref-3)

<img
  src="/images/research/quantum/pre_decoding.png"
  alt="Cryogenic CMOS pre-decoding and syndrome compression pipeline for quantum error correction"
  style="display:block; margin: 0 auto; width:75%; max-width:720px;"
/>

*Cryogenic pre-decoding and compression architecture filtering trivial error syndromes locally at 4 K.*

* **CryoZip (DAC 2026):** A cryogenic syndrome compression framework paired with lightweight QEC pre-decoding that cuts 4 K–to–300 K bandwidth by up to 14,238× while delivering up to 48× compression and 42× energy savings under realistic quantum noise ([arXiv](https://arxiv.org/abs/2606.30805)).
* **Pinball (HPCA 2026):** A cryogenic-CMOS predecoder engineered for realistic circuit-level noise that lowers syndrome bandwidth and decoding energy ([arXiv](https://arxiv.org/abs/2512.09807)).
* **General qLDPC Predecoders (HPCA 2027):** In collaboration with Prof. Gokul Ravi’s group at the University of Michigan, we automate predecoder construction for general quantum low-density parity-check (qLDPC) codes to cut quantum–classical interface resource costs ([lab announcement](/news/qldpc-predecoder-collaboration-accepted-at-hpca-2027)).

<a id="cryosieve"></a>
## CryoSieve (ISSCC 2027) [[4]](#ref-4)

**CryoSieve** is a cryogenic CMOS chip that processes quantum error-correction syndromes directly at cryogenic temperatures, reducing the energy required to transmit syndrome data to room temperature by up to **17×**. Accepted as Paper 38.2 at ISSCC 2027. [Read our announcement](/news/cryosieve-accepted-at-isscc-2027).

<a id="ref-1"></a>
[1] G. Tao et al., "CryoZip: An Efficient Cryogenic Compressor for Quantum Error Correction Syndromes," Proceedings of the 63rd Annual ACM/IEEE Design Automation Conference (DAC), 2026. [Paper (arXiv)](https://arxiv.org/abs/2606.30805).

<a id="ref-2"></a>
[2] A. Knapen, G. Tao, J. Mack, T. Bruno, M. Saligane, D. Sylvester, Q. Zhang, and G. Ravi, "Pinball: A Cryogenic Predecoder for Quantum Error Correction Decoding Under Circuit-Level Noise," IEEE HPCA 2026. [Paper (arXiv)](https://arxiv.org/abs/2512.09807).

<a id="ref-3"></a>
[3] A. Knapen, J. Luo, G. Tao, Y. Wang, T. Bruno, Q. Zhang, D. Sylvester, M. Saligane, and G. Ravi, "Automated Predecoder Construction for General qLDPC Codes to Reduce QCI Resource Costs," IEEE HPCA 2027 (accepted).

<a id="ref-4"></a>
[4] G. Tao et al., "CryoSieve" (Paper 38.2), IEEE International Solid-State Circuits Conference (ISSCC), 2027 (accepted). [Advance program](https://submissions.mirasmart.com/ISSCC2027/PDF/ISSCC2027AdvanceProgram.pdf#page=82).
