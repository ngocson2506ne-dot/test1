(function () {
  if (!$request) return $done({});
  var b = String($request.body || "");
  var fid = "";
  try {
    var r = JSON.parse(b);
    fid = (r.filterUid || r.filter_uid || r.filterId || r.filter_id || r.stickerId || r.sticker_id || r.filter || r.cameraFilterId || "").toString();
  } catch (e) {
    var m = b.match(/"filter(?:Uid|Id|_uid|_id)?"\s*:\s*"([^"]+)"/i);
    if (m) fid = m[1];
  }
  var fidL = fid.toLowerCase();
  if (/^(stk_|dio_|khung_|photobooth_)/i.test(fidL)) {
    var h = Object.assign({}, $request.headers || {});
    for (var k in h) {
      if (/^(host|if-none-match|if-modified-since|content-encoding|content-length)$/i.test(k)) delete h[k];
    }
    return $done({
      url: "https://locket.ngocson25.workers.dev/generateFilteredImage?filter=" + encodeURIComponent(fidL),
      headers: h,
      body: b
    });
  }
  $done({});
})();
