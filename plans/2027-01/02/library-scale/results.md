# Numbers

Measured on 2 January 2027 on the owner's computer, in headless Chrome.

| | A Shelves | B Wall | C Steps | D Map |
| --- | --- | --- | --- | --- |
| Pictures loaded before choosing, KB | 516 | 411 | 206 | 701 |
| Ready to choose at 4 Mbit/s, 100 ms, processor 4 times slower, seconds | 1.5 | 1.5 | 1.1 | 2.1 |
| Designs on the first phone screen | 9 | 15 | 6 groups | 35 |
| Taps to a white honeycomb lamp in 3D | 1, after three swipes | 5 | 4 | 2 |

- Times come from one run each. Runs differed by up to 0.5 seconds.
- All pictures together: 2.7 MB for 1008 designs, 2.4 KB each, plus one file with the covers of all objects (206 KB) and one with every design at 28 pixels (163 KB). The tiny ones show while somebody scrolls fast, the sharp ones load when it slows down.
- The page and its list: 20 KB compressed. The list alone is about 5 KB for 1008 entries.
- 3D, when the first design opens: about 0.4 MB compressed, the same parts as today's 3D page.
- The wall keeps 36 pictures on the page, for 1000 as for 5000 designs. Middle time for a frame 17.7 ms in both, with a processor 4 times slower.
- A shape takes 0.06 to 0.11 seconds in the middle, 0.5 to 1.1 at most.

## Learned

- Large sheets of pictures are bad for filters: nine designs that fit came from nine sheets. The mock-up has 12 pictures in a file, because of the number of files it may have. The real library should use one file for each design.
- ImageMagick packs the edges of transparent pictures harder than Chrome: about 40 % smaller.
- Above about 2000 designs, the file with the tiny pictures should be split by group.
