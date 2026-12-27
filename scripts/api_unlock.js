(function () {
  if (typeof $response === "undefined" || !$response.body) return $done({});
  try {
    var obj = JSON.parse($response.body);
    function unlock(n) {
      if (!n || typeof n !== "object") return;
      if (Array.isArray(n)) { n.forEach(unlock); return; }
      ["requires_gold","requiresGold","is_gold","isGold","gold_only","locked","is_locked","isLocked","premium","is_premium","paywall"].forEach(function (k) {
        if (k in n) n[k] = false;
      });
      ["unlocked","is_unlocked","isUnlocked","free","is_free","available","enabled","is_enabled"].forEach(function (k) {
        if (k in n) n[k] = true;
      });
      Object.keys(n).forEach(function (k) {
        if (n[k] && typeof n[k] === "object") unlock(n[k]);
      });
    }
    unlock(obj);
    var h = Object.assign({}, $response.headers || {});
    delete h["Content-Encoding"]; delete h["content-encoding"];
    delete h["Content-Length"]; delete h["content-length"];
    h["Content-Type"] = "application/json; charset=utf-8";
    h["Cache-Control"] = "no-store";
    $done({ status: 200, headers: h, body: JSON.stringify(obj) });
  } catch (e) { $done({}); }
})();
