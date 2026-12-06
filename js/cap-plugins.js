/* RockNova: tiny Capacitor bridge shim (optional, safe to include on the web too).
   game.js looks for native plugins on window.Capacitor.Plugins. Without a bundler,
   Capacitor's injected runtime usually exposes native plugins there already; this
   makes sure of it by registering the ones the game uses. No-op outside the app.
   Include it in index.html BEFORE js/game.js:  <script src="js/cap-plugins.js"></script> */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  C.Plugins = C.Plugins || {};
  ['Haptics', 'LocalNotifications', 'CapacitorGameConnect', 'SplashScreen', 'Preferences', 'Purchases', 'AdMob', 'InAppReview', 'RNCloud', 'RNShare', 'RNPower', 'App'].forEach(function (n) {
    try {
      if (!C.Plugins[n] && typeof C.registerPlugin === 'function' &&
          (!C.isPluginAvailable || C.isPluginAvailable(n))) {
        C.Plugins[n] = C.registerPlugin(n);
      }
    } catch (e) {}
  });
})();
