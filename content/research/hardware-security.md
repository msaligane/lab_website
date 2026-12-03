<a id="open-se-cura"></a>
## Open Se Cura: Open-Source Hardware Root of Trust [[1]](#ref-1)

Open Se Cura builds on the open-source OpenTitan hardware root of trust (HRoT) using open electronic design automation flows in 16 nm silicon and offers two foundational advantages:

1. **Auditability:** The transparency of OpenTitan and open EDA flows allows independent inspection, verification, and community contribution—enabling a fully auditable, dependable silicon root of trust.
2. **Flexibility:** A modular architecture supports integration across data-center servers, storage devices, and edge peripherals with minimal system overhead, while letting adopters target either open-source or commercial PDKs and EDA tools.

<img
  src="/images/research/hwsecurity/open_se_cura.png"
  alt="Open Se Cura 16 nm die view showing OpenFASOC-generated temperature sensor arrays alongside OpenTitan IPs and the laboratory characterization setup"
  style="display:block; margin: 0 auto; width:70%; max-width:720px;"
/>

*(a) Top view of OpenFASOC-generated temperature-sensor array integrated with OpenTitan IPs; (b) laboratory test setup for the initial HRoT silicon implementation.*

## Physical Probing & Side-Channel Detection

Extending our work on trustworthy silicon, we design on-chip **probe-attack detectors** in advanced FinFET technologies (12/16 nm) to sense invasive physical tampering and protect cryptographic secrets at the circuit level. See our [Chip Tapeouts](/research#tapeouts) overview for fabricated test chips.

<a id="ref-1"></a>
[1] G. Tao et al., "Open Se Cura: First silicon results of an auditable and transparent hardware root-of-trust system using open electronic design automation in 16 nm," *IEEE Solid-State Circuits Magazine*, vol. 16, no. 2, pp. 58–66, Spring 2024. [Paper (DOI)](https://doi.org/10.1109/MSSC.2024.3382071).
