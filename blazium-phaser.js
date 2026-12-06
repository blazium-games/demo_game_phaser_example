// Browser build of the calls in blazium-games/games_phaser.
// Ads, purchases, and user-made content are not supported.
(function (root) {
  var unsupported = { ads: 1, iap: 1, ugc: 1, purchases: 1 };
  function host() {
    var bridge = root.Blazium;
    return bridge && typeof bridge.godotCall === "function" ? bridge : null;
  }
  function call(method, params) {
    var namespace = String(method).split(".")[0];
    if (unsupported[namespace]) {
      return Promise.resolve({ ok: false, error: { code: "NOT_SUPPORTED", message: namespace + " is not supported on the web" } });
    }
    var bridge = host();
    if (!bridge) {
      return Promise.resolve({ ok: false, error: { code: "NO_HOST", message: "window.Blazium is not available" } });
    }
    return new Promise(function (resolve) {
      bridge.godotCall(method, JSON.stringify(params || {}), function (text) {
        try { resolve(JSON.parse(text)); }
        catch (e) { resolve({ ok: false, error: { code: "SERVER_ERROR", message: "the result could not be read" } }); }
      });
    });
  }
  function attach(game) {
    var bridge = host();
    if (!bridge || typeof bridge.godotOnEvent !== "function") return function () {};
    bridge.godotOnEvent(function (event, json) {
      var data = {};
      try { data = JSON.parse(json || "{}") || {}; } catch (e) { data = {}; }
      if (event === "overlay.changed") {
        if (data.open === false) game.scene.resume();
        else game.scene.pause();
      }
      if (event === "audio.host_mute") game.sound.mute = data.muted !== false;
    });
    return function () {};
  }
  root.BlaziumPhaser = {
    call: call,
    attach: attach,
    lifecycle: {
      ready: function () { return call("lifecycle.ready"); },
      gameplayStart: function () { return call("lifecycle.gameplayStart"); },
      gameplayStop: function () { return call("lifecycle.gameplayStop"); }
    }
  };
})(window);
