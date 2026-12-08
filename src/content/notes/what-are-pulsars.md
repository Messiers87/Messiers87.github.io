---
title: What Are Pulsars?
description: What are pulsars?
date: 2026-04-12
tags: [pulsars, neutron stars]
---

A **pulsar** is a rapidly rotating, highly magnetised **neutron star** that sweeps beams of radio
emission across the sky. If a beam happens to cross Earth, we see a pulse once per rotation —
like a cosmic lighthouse.

## Discovery

In 1967, **Jocelyn Bell Burnell**, then a PhD student working with Antony Hewish in Cambridge,
noticed a bit of "scruff" on her chart recorder: pulses every $1.337\ \text{s}$, regular as a
clock. Half-jokingly labelled _LGM-1_ ("little green men"), it turned out to be the first
pulsar — and the first confirmation that neutron stars exist.

## Why they are such good clocks

A neutron star packs about $1.4\,M_\odot$ into a ball roughly $12\ \text{km}$ across, so its
moment of inertia is enormous, $I \sim 10^{38}\ \text{kg m}^2$. Nothing easily changes how fast
it spins. Periods range from about $1.4\ \text{ms}$ to several seconds, and the best
**millisecond pulsars** rival atomic clocks in long-term stability.

## Slowly spinning down

Pulsars lose rotational energy to magnetic dipole radiation and a wind of particles, so the period
$P$ slowly increases at a rate $\dot P$. Just these two numbers give rough estimates of the
star's properties:

$$
\dot E = \frac{4\pi^2 I \dot P}{P^3}, \qquad
\tau_c = \frac{P}{2\dot P}, \qquad
B \approx 3.2\times10^{19}\sqrt{P\dot P}\ \text{G}
$$

These are the spin-down luminosity, characteristic age and surface magnetic field. The Crab pulsar
($P = 33\ \text{ms}$) has $\tau_c \approx 1{,}200\ \text{yr}$ — not far from its true age, since the supernova that
made it was recorded by Chinese astronomers in 1054 CE.

Plotting $\dot P$ against $P$ (the **$P$–$\dot P$ diagram**) separates the young "normal"
pulsars from the old, **recycled millisecond pulsars**. Millisecond pulsars were spun up by
accreting matter from a binary companion, which is why so many of them are still in binaries.

## The interstellar medium leaves a fingerprint

Free electrons between us and the pulsar delay low radio frequencies more than high ones. The
delay between two frequencies $f_1 < f_2$ is

$$
\Delta t \approx 4.15\ \text{ms}\times \text{DM}\times
\left[\left(\frac{f_1}{\text{GHz}}\right)^{-2} - \left(\frac{f_2}{\text{GHz}}\right)^{-2}\right]
$$

where the **dispersion measure** $\text{DM} = \int_0^d n_e\,dl$ (in $\text{pc cm}^{-3}$) is the
column density of electrons along the line of sight. DM is both a nuisance — searches must undo it —
and a gift: it tells us roughly how far away the pulsar is.

## Why astronomers care

- **Tests of gravity:** binary pulsars confirmed that orbits shrink by emitting gravitational
  waves, exactly as GR predicts.
- **Dense matter:** neutron star masses constrain the physics of matter beyond nuclear density.
- **Gravitational-wave detectors:** an array of millisecond pulsars acts as a galaxy-sized detector
  for nanohertz gravitational waves.

The next two notes cover how we actually _find_ them.
