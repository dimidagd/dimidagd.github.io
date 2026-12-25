---
title: "Simulation structure"
seoTitle: "Simulating Multi-Target Tracking with EKF, PF and PDA"
description: "A simulation that compares EKF and particle filter tracking for single and crossing targets, using probabilistic data association (PDA)."
summary: "Archived note on the single-target and multi-target simulation setup used to test EKF, PF, and PDA."
date: 2020-03-25
tags: ["Tracking", "Simulation", "Thesis logbook", "maritime-autonomy"]
series: "Thesis logbook"
draft: false
---
[Multitarget-multisensor Tracking: Principles and Techniques : Yakkov Bar-Shalom Xiao-Rong Li]

# Simulation and visualization

![Filters visualization for single target.](/thesis/simulator.png)

A simple sailboat model is moving according to a deterministic Constant Turn rate and Velocity (CTRV) model. Given the known starting state of the target $x_0$ ,

1. Initialize EKF at $x_0$
2. Initialize PF at $x_0$
3. Perform target deterministic motion update
4. Obtain noisy observations (if any) $z$ from different rate sensors.
5. Update the estimate of each filter with the given observations if any, using PDA.
6. Plot the weighted particles above the PF state estimate where the height of a particle depends on its likelihood.
7. Plot x-y uncertainty ellipsoids of the EKF around the state estimation.



## Multiple moving objects

So far, the data association problem was not considered, that is the filtering algorithms were certain about the origin on the measurements. Data association is a major component of a tracking algorithm both because of the existence of multiple measurement sources, but also because of the existence of outliers in the measurements.

The approach implemented so far is a *Probablistlic Data Association(PDA)* algorithm.
The goal again is in the update state, to associate measurements with different tracked targets based on a certain criterion described in the algorithm.

**Mathematical explanation will be documented at a later stage, for now a visualization of the simulation is shown below.**

* Three different targets visualised
* Both EKF & PF Filtering for each target
* Triple crossing of targets, but the filters are able to associate correctly the measurements and correctly estimate the trajectories.

## 3d view

* Continuous lines correspond to PF x-y state estimates for each target.
* Magenta ellipsoids correspond to EKF state uncertainty
* Point-clouds above the sailboats correspond to each target's particle distibutions where the height and size of a particle depends on its likelihood.(overall number of particles N=300 for each target).
* Filters are associating the measurements to the correct targets at all times.

![3d view - multiple targets crossing PDA with EKF and PF.](/thesis/3dViewPDA.gif)

## 2d top-view


* Continuous lines correspond to moving objects deterministic trajectories.
* Blue scatter 'x' points  correspond to the history of noisy radar measurements sensed from all the available targets.
* Dashed lines correspond to the Particle Filtered x-y state estimate evolution over time. PDA is correctly associating the measurements to the measurement origin.

![2d top-view of multiple tracked targets crossing](/thesis/2dViewPDA.gif)
![Top view of targets tracked by fusing recorded radar and AIS data](/thesis/3dView_real_dataEKFandPF.gif)
