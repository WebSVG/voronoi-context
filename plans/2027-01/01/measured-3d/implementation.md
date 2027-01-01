Status: Open

1 January 2027: three examples built for the vase, the lamp shade and the foam ball, and tried at 1280 and 390 px wide. Pulling a dot, sliders, two nets, foam and the skin work in each. Not tried on a real phone. Flat pieces are not in it.

Later that day: example 1 is built into the 3D page, `3d/studio.js` and `3d/drawing.js`, and on the GitHub copy.

- The flicker came from two things. The drawing followed the slider at once while the cells came later, and it was painted one frame after the object. Now both come from the same calculation and are painted in the same frame. A test that looks at every frame while a dot is pulled found none where they differ.
- A vase with one net changed 12 to 26 times while a dot was pulled for 0.8 seconds on the owner's computer. Foam takes about half a second for each.
- All sizes of all objects were moved to both ends at 1280 and 390 px wide and looked at from three sides. Pulling, turning and tapping were tried with a simulated mouse and finger, not on a real phone.
- Right after the update the owner got an empty 3D page. Their browser still had the old `job.js`, and the new page needs more from it. Reproduced with [update-test.mjs](source/update-test.mjs), and fixed with `app/load.js`, which fetches all files again when the version changes.
