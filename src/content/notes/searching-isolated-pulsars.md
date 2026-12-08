---
title: How Do We Search for Isolated Pulsars?
description: How do we search for isolated pulsars?
date: 2026-03-14
tags: [pulsars, signal processing, surveys]
---

Most pulsars are faint, far below the noise in any single pulse. The trick is that they are
**periodic**: add up thousands of rotations and the signal grows while the noise averages down.
A search pipeline is essentially a machine for doing that without knowing the period, the
dispersion measure or where the pulsar is in advance.

## 1. Record the data

A radio telescope records a **filterbank**: power as a function of time (sampled every
$\sim 10$–$100\ \mu\text{s}$) and frequency (hundreds to thousands of channels across the band).
A survey such as SPOTLIGHT at the uGMRT produces this for many beams at once — huge data
volumes, which is why modern searches run on GPUs.

## 2. Remove interference (RFI)

Phones, satellites, power lines and electric fences are far brighter than any pulsar. Bad channels
and time samples are flagged and masked (e.g. PRESTO's `rfifind`) before anything else.

## 3. De-disperse

The interstellar medium smears each pulse across frequency (see
[What are pulsars?](/notes/what-are-pulsars/)). Since the DM is unknown, the data are
**de-dispersed at many trial DMs** — often thousands — each giving a single de-dispersed time
series.

## 4. Look for periodicity: the FFT

For each time series, a **Fast Fourier Transform** turns a periodic signal into a spike at the spin
frequency $f = 1/P$ and its harmonics. Narrow pulses spread power across many harmonics, so
pipelines **sum harmonics** (2, 4, 8, 16, …) to recover it. Peaks above a significance threshold
become **candidates**.

For long-period pulsars, where red noise hurts the FFT, the **Fast Folding Algorithm (FFA)**
folds the data directly at many trial periods instead.

## 5. Fold, sift and classify

Candidates from neighbouring DMs and harmonics are merged ("sifted"), and the raw data are
**folded** at each candidate period (`prepfold`). A real pulsar shows a pulse that is stable in
time, present across the band, and strongest at a non-zero DM. With millions of candidates per
survey, **machine-learning classifiers** now do the first pass before a human looks.

## 6. Single pulses

Some sources — rotating radio transients and fast radio bursts — are better caught one bright
pulse at a time, so pipelines also run a **single-pulse search** on every de-dispersed series.

## How faint can we go?

The **radiometer equation** sets the minimum detectable mean flux density:

$$
S_\text{min} = \frac{(\text{S/N})_\text{min}\; T_\text{sys}}{G\sqrt{n_p\, t_\text{obs}\, \Delta f}}
\sqrt{\frac{W}{P - W}}
$$

with system temperature $T_\text{sys}$, telescope gain $G$, number of polarisations $n_p$,
observation time $t_\text{obs}$, bandwidth $\Delta f$, pulse width $W$ and period $P$. Big
telescopes (large $G$), wide bands and long integrations all help, and narrow pulses are easier to
find than broad ones.

All of this assumes the pulsar's period is constant during the observation. For pulsars in tight
binaries, it isn't — which is the subject of the next note.
