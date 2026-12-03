<a id="edgellm"></a>
## EdgeLLM Transformer Accelerator (rDXE) [[1]](#ref-1)

Large language models (LLMs) have permeated many aspects of computing, and on-device deployment offers major advantages for privacy, reliability, and cost. However, edge LLM inference presents three core hardware bottlenecks:

* External-memory-access (EMA) limited prefill and decode efficiency
* Scheduling and bandwidth bottlenecks in multi-request inference
* Compute underutilization from non-MAC operations (such as Softmax and normalization)

We designed the **rDXE (ring-based Decoder eXecution Engine)** architecture to address these challenges via scalable ring-based token-wise pipelining, and fabricated the accelerator in **Intel 16 nm FinFET** technology—achieving **11.16 μJ/token** at CICC 2026.

<img
  src="/images/research/circuit4ai/rDXE.png"
  alt="Architecture of the ring-based decoder execution engine (rDXE) for edge LLM inference"
  style="display:block; margin: 0 auto; width:65%; max-width:720px;"
/>

*rDXE scalable ring-based architecture for token-wise pipelined decoding.*

<img
  src="/images/research/circuit4ai/edgellm_chip.png"
  alt="Die micrograph and system summary of the 16 nm FinFET EdgeLLM accelerator"
  style="display:block; margin: 0 auto; width:65%; max-width:720px;"
/>

*Fabricated 16 nm FinFET EdgeLLM accelerator die micrograph.*

<a id="adamx"></a>
## Adaptive Precision, Hardware-Friendly Operators & SW–HW Co-Exploration [[2]](#ref-2)[[3]](#ref-3)[[4]](#ref-4)

Beyond custom silicon accelerators, we co-design model representations, nonlinear operators, and hardware microarchitectures to maximize accuracy per joule:

* **AdaMX (HPCA 2027):** An adaptive heterogeneity-aware microscaling format and accelerator that selects precision-recovery schemes per block and numerical representations per operand for efficient low-bit LLM inference ([preprint](https://arxiv.org/abs/2608.03867)).
* **FLARE (DATE 2026):** Efficiently finetunes ReLU activation functions with FIRE (Fast ReLU Inference with Efficient Resizing) for long-context LLM inference ([IEEE paper](https://ieeexplore.ieee.org/document/11539302)).
* **ConSmax (ICCAD 2024):** A hardware-friendly learnable alternative to Softmax that removes serialization bottlenecks and achieves over 3× power and area savings while maintaining accuracy ([DOI](https://doi.org/10.1145/3676536.3676766)).
* **Transformer SW–HW Co-Exploration:** Maps candidate Transformer parameters onto custom systolic-array accelerators and evaluates latency (time-to-first-token), power, and area using an analytic loop coupled with OpenROAD.

<img
  src="/images/research/circuit4ai/sw_hw_coop.png"
  alt="Software-hardware co-exploration flow pairing Transformer architectural search with OpenROAD physical evaluation"
  style="display:block; margin: 0 auto; width:95%; max-width:720px;"
/>

*Closed-loop Transformer and systolic-array co-exploration using OpenROAD.*

<a id="ref-1"></a>
[1] G. Tao\*, J. Luo\*, S. Liu, A. Li, G. Kielian, K. Lei, Q. Zhang, D. Sylvester, and M. Saligane, "A 11.16μJ/token Edge LLM Accelerator with Scalable Ring-based Configuration for Token-wise Pipelining in 16nm FinFET," IEEE CICC 2026. [Paper (PDF)](/images/publications/papers/DXE16nm-CICC-2026.pdf) · [Slides (PDF)](/images/publications/papers/DXE16nm-slides.pdf).

<a id="ref-2"></a>
[2] J. Luo et al., "AdaMX: Adaptive Heterogeneity-Aware Microscaling for Efficient Low-Bit LLM Inference," IEEE HPCA 2027 (accepted). [Paper (arXiv)](https://arxiv.org/abs/2608.03867).

<a id="ref-3"></a>
[3] M. Moffatt et al., "FLARE: Finetuning ReLU With FIRE for Efficient Long-Context Inference," DATE 2026. [Paper (IEEE)](https://ieeexplore.ieee.org/document/11539302).

<a id="ref-4"></a>
[4] S. Liu, G. Tao et al., "ConSmax: Hardware-friendly alternative softmax with learnable parameters," ICCAD 2024. [Paper (DOI)](https://doi.org/10.1145/3676536.3676766).
