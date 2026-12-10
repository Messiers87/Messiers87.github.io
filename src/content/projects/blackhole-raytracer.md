---
title: Schwarschild BlackHole Raytracer
label: Project 1
summary: Visualization of gravitational lensing in Schwarzschild spacetime. Implements simplfied geodesic integration in GLSL fragment shaders to simulate photon bending, accretion disk distortion and photo ring structure.
tags: [general-relativity, glsl, three.js, react]
illustration: blackhole
theme: light
cover: ../../assets/images/blackhole.png
repo: https://github.com/Messiers87/grstaticBH
demo: https://static-blackhole.vercel.app
featured: true
order: 1
---

A real-time GPU raytracer that renders what a static (Schwarzschild) black hole looks like to a
nearby observer.

- **What it does:** traces light rays backwards from the camera through curved spacetime, using a
  simplified geodesic integration inside GLSL fragment shaders, so lensing of the background sky,
  the warped accretion disk and the photon ring all emerge from the physics rather than being drawn
  by hand.
- **Stack:** GLSL shaders driven by Three.js, wrapped in a React UI.
- **Shipped:** a responsive web tool at
  [static-blackhole.vercel.app](https://static-blackhole.vercel.app) —
  code on [GitHub](https://github.com/Messiers87/grstaticBH).

_Personal project, June 2025._
