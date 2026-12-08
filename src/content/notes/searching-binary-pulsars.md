---
title: How Do We Search for Binary Pulsars?
description: How do we search for binary pulsars?
date: 2026-02-15
tags: [pulsars, binaries, signal processing]
---

Binary pulsars are the most valuable pulsars we have — they gave us the first evidence for
gravitational waves and the most precise neutron-star masses. They are also the hardest to find,
because **the orbit keeps changing the pulse period during the observation**.

## The problem: Doppler smearing

As the pulsar moves along its orbit, its line-of-sight velocity $v_l$ changes the observed period:

$$
P_\text{obs}(t) = P_0\left(1 + \frac{v_l(t)}{c}\right)
$$

A standard FFT search (see [isolated pulsar searches](/notes/searching-isolated-pulsars/))
assumes a constant frequency. If the frequency drifts during an observation of length $T$, the
power is spread across many Fourier bins instead of piling up in one, and a perfectly bright
pulsar can vanish into the noise.

## Acceleration search

If the observation is short compared to the orbit (roughly $T \lesssim P_b/10$), the line-of-sight
**acceleration** $a_l$ is approximately constant, and the spin frequency drifts linearly. The
number of Fourier bins it drifts through is

$$
z = \frac{a_l\, f\, T^2}{c}
$$

An **acceleration search** (PRESTO's `accelsearch`, or GPU codes) tries many values of $z$ and
"un-drifts" the signal for each, much like de-dispersion tries many DMs. Adding a linearly changing
acceleration (**jerk**, $w$) extends this to somewhat longer observations.

An equivalent time-domain approach **resamples** the time series for each trial acceleration so the
pulsar looks isolated again, then runs an ordinary FFT.

## When the orbit is even shorter

For very tight or highly eccentric binaries, even jerk searches break down. Options include:

- **Segmented searches:** split the observation into short chunks where constant acceleration
  holds, search each, then combine.
- **Template-bank searches:** search directly over orbital parameters (period, projected size,
  phase, eccentricity). Very expensive — projects such as Einstein@Home spread this over volunteer
  computers.

## Eccentric orbits and the gamma factor

In an **eccentric** orbit the pulsar moves slowly near apastron and very fast near periastron, so
how much signal survives a search depends strongly on _when_ in the orbit you observe. One way to
quantify this is a **degradation factor** $\gamma$: the fraction of the ideal signal-to-noise that
the search actually recovers, averaged over orbital phase and weighted by observing time.

Computing $\gamma$ needs the full Keplerian orbit — mean and true anomalies, the periastron
parameters and the time-varying observed frequency. That is what my
[binary pulsar project](/projects/) does in C++, following Bagchi, Lorimer & Wolfe (2013). It shows
which binaries surveys are biased _against_, which matters when we infer how many such systems
exist in the Galaxy.
