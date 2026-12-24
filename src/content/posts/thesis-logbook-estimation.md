---
title: "Tracking as an estimation problem"
seoTitle: "Target Tracking as a State Estimation Problem"
summary: "Notes on state estimation, the limits of raw measurements, and the role of the estimator."
date: 2020-03-20
tags: ["Estimation", "Thesis logbook", "maritime-autonomy"]
series: "Thesis logbook"
draft: false
---
# The problem

![Mathematical view of state estimation.](/thesis/SE.png)

[Multitarget-multisensor Tracking: Principles and Techniques : Yakkov Bar-Shalom Xiao-Rong Li]

***The generation of information that has the following properties***

* Quality (accuracy/reliability) higher than the raw measurements
* Contains information not directly available in the measurements


Note that in the figure above,

* No access to variables inside the first two blocks
* The only accessible variable are the measurements which are affected by noise.

# The estimator
Uses knowledge and processes the measurements to yield an estimate of a variable of interest(state or state uncertainty), while trying to make best use of the available data. In this process it is taking into account the:

* System dynamics
* Sensor Models
* Prior information & probabilistic nature of the uncertainties
