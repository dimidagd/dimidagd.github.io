---
title: "Tracking"
seoTitle: "What Is Target Tracking? States and Measurements"
description: "What target tracking means: estimating a target's current state from noisy measurements such as position, range, bearing and range rate."
summary: "Archived note defining tracking, state variables, and the difference between observations and raw sensor data."
date: 2020-03-20
tags: ["Tracking", "Thesis logbook", "maritime-autonomy"]
series: "Thesis logbook"
draft: false
---
# The problem

Tracking is the *processing of measurements* or *observations* obtained from a *target* in order to maintain an *estimate of its current* ***state***

The state of a target usually consists of:

* Kinematics - position, velocity, acceleration , turn rate, etc. expressed  w.r.t a coordinate frame
* Feature components - target classificiation, spectral characteristics, radar cross-section etc.

***Measurements or observations*** are noise-corrupted quantities which are related to the state of a target, such as

* Direct estimate of position (GPS)
* Range and azimuth(bearing) from the sensor (radar, cameras)
* Range rate (radar)

The observations are not raw data sequences but usually the output of a complex signal processing subsystem.

![Tracking system components.](/thesis/information.png)
