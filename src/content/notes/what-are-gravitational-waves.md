---
title: What Are Gravitational Waves?
description: What are gravitational waves?
date: 2026-01-18
tags: [general relativity, gravitational waves]
---

In general relativity, spacetime is not a fixed stage — it can **ripple**. Gravitational waves are
those ripples: disturbances in the curvature of spacetime that travel at the speed of light,
produced whenever masses accelerate asymmetrically.

## From Einstein's equations to waves

Far from any source, write the metric as flat spacetime plus a tiny perturbation,
$g_{\mu\nu} = \eta_{\mu\nu} + h_{\mu\nu}$ with $|h_{\mu\nu}| \ll 1$. With a suitable choice of
coordinates (the transverse-traceless gauge), Einstein's equations in vacuum reduce to a wave
equation:

$$
\Box\, h_{\mu\nu} = \left(-\frac{1}{c^2}\frac{\partial^2}{\partial t^2} + \nabla^2\right) h_{\mu\nu} = 0
$$

The waves have two polarisations, **plus** ($h_+$) and **cross** ($h_\times$). A passing wave
stretches space in one direction while squeezing it in the perpendicular one, then swaps.

## How strong are they?

To leading order the strain is set by the changing **mass quadrupole moment** $Q_{ij}$ of the
source:

$$
h \sim \frac{2G}{c^4}\,\frac{\ddot Q}{r}
$$

The factor $G/c^4 \approx 8\times10^{-45}\ \text{s}^2\,\text{kg}^{-1}\,\text{m}^{-1}$ is absurdly
small. Even two black holes merging a billion light-years away change the 4 km arms of LIGO by
only $\sim 10^{-18}\ \text{m}$ — a thousandth of a proton's width. A spherically symmetric
explosion or a perfectly round spinning star emits nothing; you need asymmetry.

## The evidence

1. **Binary pulsars (1974 onwards).** Hulse and Taylor found PSR B1913+16, two neutron stars in an
   eight-hour orbit. Decades of timing showed the orbit shrinking at exactly the rate GR predicts
   for energy carried off by gravitational waves — the 1993 Nobel Prize.
2. **Direct detection (2015).** On 14 September 2015, LIGO recorded **GW150914**, the merger of two
   black holes of about 36 and 29 solar masses — the 2017 Nobel Prize. In 2017 a neutron-star merger
   (GW170817) was seen in both gravitational waves and light.
3. **Pulsar timing arrays (2023).** Millisecond pulsars are steady clocks spread across the Galaxy.
   A gravitational wave passing through changes the arrival times of their pulses in a correlated
   way (the **Hellings–Downs curve**). In 2023 NANOGrav, EPTA with InPTA, PPTA and CPTA reported
   evidence for a **nanohertz gravitational-wave background**, likely from supermassive black-hole
   binaries. InPTA observes with the uGMRT in India.

## A spectrum of detectors

| Frequency                      | Detector                    | Typical sources                                  |
| ------------------------------ | --------------------------- | ------------------------------------------------ |
| $10\ \text{Hz}$ – $\text{kHz}$ | LIGO, Virgo, KAGRA (ground) | stellar-mass black hole and neutron star mergers |
| $\sim\text{mHz}$               | LISA (space, planned)       | massive black-hole mergers, galactic binaries    |
| $\sim\text{nHz}$               | Pulsar timing arrays        | supermassive black-hole binaries                 |

That pulsars appear at both ends of this story — the first indirect evidence and the newest
window — is a big part of why I find them so fun to work on.
