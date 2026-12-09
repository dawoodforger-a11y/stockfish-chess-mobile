/* Stockfish.js 19.0.1 browser worker loader.
 * Engine source: https://github.com/nmrugg/stockfish.js
 * GPL-3.0; upstream engine files are loaded unchanged from jsDelivr.
 */
var Module = {
  locateFile: function (path) {
    return "https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/" + path;
  }
};
importScripts("https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/stockfish-19-lite-single.js");
