/* Horizons: the data of the game for Node.   const DATA = require('./data_node.js').load({ HZ });   HZCORE.init(DATA)
 * data.js is a page file (window.HZDATA = {...}), so it is run with an empty window. */
const fs = require('fs'), path = require('path'), G = path.join(__dirname, '..');
function load(extra) {
  const w = {}; new Function('window', fs.readFileSync(path.join(G, 'data.js'), 'utf8'))(w);
  return Object.assign({}, w.HZDATA, { HZ: require('../engine.js'), HZGear: require('../gear.js') }, extra);
}
module.exports = { load };
