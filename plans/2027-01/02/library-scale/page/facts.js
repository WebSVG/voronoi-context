// Counted and measured on 2 January 2027, see results.md. Small pictures of the versions on the first page are in shots/
export const FACTS = {
  seen: [['Map', 35], ['Wall', 15], ['Shelves', 9], ['Steps', 6, '6 groups']],
  taps: [['Shelves', 1, '1, after three swipes'], ['Map', 2], ['Steps', 4], ['Wall', 5]],
  loads: [['Steps', 206, '206 KB, more with each step'], ['Wall', 411], ['Shelves', 516], ['Map', 701]],
  code: '20 KB for the page and the list of 1008 recipes',
  time: 'On a simulated slow phone with 4 Mbit/s, each version was ready to choose after 1.1 to 2.1 seconds.',
  grow: [['2.4 KB', 'for each picture of a design'], ['2.7 MB', 'for all 1008 together, on the site. Nobody loads all of it'], ['36', 'pictures on the wall at once, for 1000 or 5000 designs. Scrolling stayed as smooth'], ['0.4 MB', 'once, when the first design opens in 3D. Today\'s 3D page loads the same parts'], ['1 minute', 'at most, to take all 1008 pictures again by script. Nobody draws them by hand']]
};
