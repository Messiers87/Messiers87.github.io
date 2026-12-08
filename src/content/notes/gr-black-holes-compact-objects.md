---
title: General Relativity, Black Holes and Compact Objects
description: Intro to GR, black holes & compact objects
date: 2026-05-10
tags: [general relativity, black holes]
---

Newton describes gravity as a force. Einstein describes it as **geometry**: mass and energy curve
spacetime, and freely falling bodies simply follow the straightest possible paths (geodesics)
through that curved spacetime.

## The idea in one line

The **equivalence principle** says that, locally, you cannot distinguish a uniform gravitational
field from an accelerating frame. Taking that seriously leads to the **Einstein field equations**:

$$
G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4}\, T_{\mu\nu}
$$

The left side ($G_{\mu\nu}$, built from the metric $g_{\mu\nu}$ and its derivatives) describes
curvature; the right side ($T_{\mu\nu}$) describes matter and energy. In Wheeler's words:
_spacetime tells matter how to move; matter tells spacetime how to curve._

## The simplest black hole

The vacuum solution outside a non-rotating, uncharged spherical mass $M$ is the
**Schwarzschild metric**:

$$
ds^2 = -\left(1 - \frac{r_s}{r}\right)c^2\,dt^2
       + \left(1 - \frac{r_s}{r}\right)^{-1}dr^2
       + r^2\,d\Omega^2,
\qquad r_s = \frac{2GM}{c^2}
$$

If all of the mass fits inside the **Schwarzschild radius** $r_s$, nothing — not even light — can
climb back out from $r < r_s$: that surface is the **event horizon**. For the Sun,
$r_s \approx 3\ \text{km}$; for Earth, about $9\ \text{mm}$.

A few radii worth remembering:

| Radius        | Value      | What happens there                                                    |
| ------------- | ---------- | --------------------------------------------------------------------- |
| Event horizon | $r_s$      | point of no return                                                    |
| Photon sphere | $1.5\,r_s$ | light can orbit (unstably) — the origin of the bright **photon ring** |
| ISCO          | $3\,r_s$   | innermost stable circular orbit; inner edge of a thin accretion disk  |

These are exactly the features my [black hole raytracer](/projects/) renders.

## Compact objects

When a star runs out of fuel, gravity wins — until some form of pressure stops the collapse. What
stops it decides what is left behind:

- **White dwarf** — held up by _electron degeneracy pressure_. About a solar mass packed into
  an Earth-sized ball. Cannot exceed the **Chandrasekhar limit**, $\approx 1.4\,M_\odot$.
- **Neutron star** — held up by _neutron degeneracy pressure_ and nuclear forces. About
  $1.4\,M_\odot$ in a sphere only $\sim 12\ \text{km}$ across; a teaspoon would weigh
  billions of tonnes. The maximum mass is uncertain, roughly $2$–$2.3\,M_\odot$.
- **Black hole** — nothing can stop the collapse.

A neat way to compare them is the **compactness** $\mathcal{C} = GM / Rc^2$:

| Object                | $\mathcal{C}$         |
| --------------------- | --------------------- |
| Sun                   | $\sim 2\times10^{-6}$ |
| White dwarf           | $\sim 10^{-4}$        |
| Neutron star          | $\sim 0.2$            |
| Black hole (at $r_s$) | $0.5$                 |

Neutron stars sit just a factor of a few away from being black holes — which is why, as
**pulsars**, they make such good laboratories for strong-field gravity. More on that in the next
note.
