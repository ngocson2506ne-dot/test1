(function () {
  var obj = {};
  try { obj = JSON.parse($response.body || "{}"); } catch (e) { obj = {}; }
  obj.subscriber = obj.subscriber || {};
  obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
  obj.subscriber.entitlements = obj.subscriber.entitlements || {};
  obj.subscriber.original_app_user_id = obj.subscriber.original_app_user_id || "demo_user";
  obj.subscriber.management_url = "https://apps.apple.com/account/subscriptions";

  var expireDate = "9999-01-09T10:10:14Z";
  var purchaseDate = "2024-01-01T00:00:00Z";

  var sub = {
    auto_resume_date: null,
    display_name: "plan_yearly",
    is_sandbox: true,
    ownership_type: "PURCHASED",
    billing_issues_detected_at: null,
    management_url: "https://apps.apple.com/account/subscriptions",
    period_type: "normal",
    price: { amount: 0, currency: "USD" },
    expires_date: expireDate,
    grace_period_expires_date: null,
    refunded_at: null,
    unsubscribe_detected_at: null,
    original_purchase_date: purchaseDate,
    purchase_date: purchaseDate,
    store: "app_store",
    store_transaction_id: "0000000000000000"
  };

  var ent = {
    grace_period_expires_date: null,
    purchase_date: purchaseDate,
    product_identifier: "plan_yearly",
    expires_date: expireDate
  };

  ["plan_yearly", "plan_monthly"].forEach(function (p) { obj.subscriber.subscriptions[p] = sub; });
  ["standard", "plus"].forEach(function (n) { obj.subscriber.entitlements[n] = ent; });

  var h = Object.assign({}, $response.headers || {});
  delete h["Content-Encoding"]; delete h["content-encoding"];
  delete h["Content-Length"]; delete h["content-length"];
  h["Content-Type"] = "application/json; charset=utf-8";
  h["Cache-Control"] = "no-store";
  $done({ status: 200, headers: h, body: JSON.stringify(obj) });
})();
