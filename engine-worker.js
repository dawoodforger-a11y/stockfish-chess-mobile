/* Stockfish.js 19.0.1 Lite single-threaded browser worker.
 * The JS and matching WASM are served from the same pinned npm release.
 * Source: https://github.com/nmrugg/stockfish.js
 * License: GPL-3.0
 */
(function () {
  "use strict";
  var cdnBases = [
    "https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/",
    "https://unpkg.com/stockfish@19.0.1/bin/"
  ];
  var baseIndex = 0;
  var engineScript = "stockfish-19-lite-single.js";

  self.Module = {
    locateFile: function (path) {
      var file = String(path).split("/").pop();
      return cdnBases[baseIndex] + file;
    },
    onAbort: function (reason) {
      self.postMessage("ENGINE_ERROR:WASM initialization failed: " + reason);
    },
    printErr: function (message) {
      self.postMessage("ENGINE_LOG:" + message);
    }
  };

  try {
    importScripts(cdnBases[baseIndex] + engineScript);
    self.postMessage("ENGINE_SCRIPT_LOADED");
  } catch (firstError) {
    baseIndex = 1;
    self.Module.locateFile = function (path) {
      return cdnBases[baseIndex] + String(path).split("/").pop();
    };
    try {
      importScripts(cdnBases[baseIndex] + engineScript);
      self.postMessage("ENGINE_SCRIPT_LOADED");
    } catch (secondError) {
      self.postMessage("ENGINE_ERROR:Could not download the Stockfish engine script from either CDN. " + String(secondError && secondError.message || secondError));
    }
  }
}());
