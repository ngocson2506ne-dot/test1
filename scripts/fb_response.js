(function () {
  if (typeof $response === "undefined") { return $done({}); }
  var body = $response.body || "";
  try {
    var obj = JSON.parse(body);
    if (!obj || typeof obj !== "object") return $done({ body: body });
    if (!obj.entries || typeof obj.entries !== "object") obj.entries = {};
    obj.state = "UPDATE";

    var HK_URL = "https://locket.ngocson25.workers.dev/assets/widget/frame_hk_shinchan.png?v=52";
    var BUNNY_URL = "https://locket.ngocson25.workers.dev/assets/widget/frame_bunniesept.png?v=52";

    Object.assign(obj.entries, {
      feature_gates: JSON.stringify({
        app_icon_picker:"enabled", camera_roll:"enabled", camera_theme:"enabled",
        locket_views:"enabled", long_captions:"enabled", longer_video:"enabled",
        unlimited_friends:"enabled", priority_support:"enabled", profile_badge:"enabled",
        remove_ads:"enabled", video:"enabled", custom_widget_frames:"enabled",
        streak_recovery:"enabled", camera_filter:"enabled", camera_filters:"enabled",
        filters:"enabled", ai_filters:"enabled", ai_filter:"enabled"
      }),
      upsell_features: JSON.stringify({
        app_icon_picker:true, camera_roll:true, camera_theme:true,
        locket_views:true, remove_ads:true, custom_widget_frames:true
      }),
      android_subscribe_gold_button_enabled:"false",
      profile_badge_visible:"true",
      purchases_enabled:"true", paid_v2_user_enabled:"true",
      filter_enabled:"true",
      history_ads_mode:"off", history_ads_prefetch_count:"0",
      sentry_sample_rate:"0", sentry_network_tracing:"false",
      sentry_performance_tracking:"false", sentry_trace_sample_rate:"0",

      video_sound_enabled:"true", microphone_enabled:"true",
      camera_microphone_enabled:"true", camera_roll_video_sound_enabled:"true",
      video_max_duration:"60.0", camera_roll_video_max_duration:"60.0",
      upload_main:"true",
      send_to_self_only_mode:"always_enabled", send_to_self_only_enabled:"true",
      private_moments_enabled:"true", private_posting_enabled:"true",
      moment_privacy_enabled:"true", can_post_private_moment:"true",

      custom_widget_frames:"enabled", custom_widget_frames_enabled:"true",
      ios_widget_frame_event_enabled:"true", widget_frame_event_enabled:"true",
      android_widget_frame_event_enabled:"true", widget_frame_event_max_images:"5",
      widget_frame_event: JSON.stringify({
        uid:"midautumn_2026", url:HK_URL, use_local_time_zone:true,
        placement:"below", start_at:"2020-01-01T00:00:00", end_at:"2099-12-31T23:59:59"
      }),

      overlay_navigator_enabled:"true",
      captions_enabled:"true", music_caption_enabled:"true",
      music_caption_song_preview_enabled:"true", link_caption_link_enabled:"true"
    });

    try {
      var cfg = {};
      try { cfg = JSON.parse(obj.entries.camera_filter_config || "{}"); } catch (e) { cfg = {}; }
      if (!cfg || typeof cfg !== "object") cfg = {};

      var pf = Array.isArray(cfg.picker_filters) ? cfg.picker_filters.slice() : [];
      var sf = Array.isArray(cfg.sheet_filters) ? cfg.sheet_filters.slice() : [];
      var rf = Array.isArray(cfg.remote_filters) ? cfg.remote_filters.slice() : [];

      var ORIGINAL_PICKER = [
        "okay_wig","influencer","looks_maxxing","toothless","bye_brows",
        "bowling_ball","blonde_bleached","beard","bob_cut","buns",
        "tatted","mohawk","braces","slimed","princess",
        "disco_lights","cash_money","happy_birthday","cutesy","sticker_face",
        "flower_crown","love_bug","wedding","cowboy_cowgirl","giraffe",
        "clown","easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun",
        "lucky_face","sweet_hearts","elf_cutout","santa_cutout","frosty"
      ];
      ORIGINAL_PICKER.forEach(function (id) { if (pf.indexOf(id) < 0) pf.push(id); });

      var FRAME_SHIN = "khung_nh_shin_chan_vi_n_m_nh";
      var FRAME_HK = "khung_hello_kitty_pastel_ng_t_ng_o";
      var PB4 = "photobooth_4cut";
      var AI_IDS = ["stk_rose_flower","stk_shrek_ogre","stk_superhero_cape","stk_fireworks","stk_minecraft","stk_harry_potter"];

      [FRAME_SHIN, FRAME_HK, PB4].concat(AI_IDS).forEach(function (id) {
        if (pf.indexOf(id) < 0) pf.push(id);
      });

      sf = sf.filter(function (g) {
        return g && g.id !== "group_frames" && g.id !== "group_photobooth" && g.id !== "group_hot_ai_3d";
      });
      sf.push({ id:"group_frames", title:{en:"Frames"}, filterIds:[FRAME_SHIN,FRAME_HK], filter_ids:[FRAME_SHIN,FRAME_HK] });
      sf.push({ id:"group_photobooth", title:{en:"Photobooth"}, filterIds:[PB4], filter_ids:[PB4] });
      sf.push({ id:"group_hot_ai_3d", title:{en:"AI 3D"}, filterIds:AI_IDS, filter_ids:AI_IDS });

      var remoteNew = [
        { uid:"stk_rose_flower", id:"stk_rose_flower", name:"Rose", type:"normal", style:"cutout", category:"AI 3D", icon:{url:"https://locket.ngocson25.workers.dev/assets/stickers/stk_rose_flower.png"}, imageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_rose_flower.png", overlayImageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_rose_flower.png", unlocked:true },
        { uid:"stk_shrek_ogre", id:"stk_shrek_ogre", name:"Ogre", type:"normal", style:"cutout", category:"AI 3D", icon:{url:"https://locket.ngocson25.workers.dev/assets/stickers/stk_shrek_ogre.png"}, imageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_shrek_ogre.png", overlayImageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_shrek_ogre.png", unlocked:true },
        { uid:"stk_superhero_cape", id:"stk_superhero_cape", name:"Hero", type:"normal", style:"cutout", category:"AI 3D", icon:{url:"https://locket.ngocson25.workers.dev/assets/stickers/stk_superhero_cape.png"}, imageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_superhero_cape.png", overlayImageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_superhero_cape.png", unlocked:true },
        { uid:"stk_fireworks", id:"stk_fireworks", name:"Fireworks", type:"normal", style:"cutout", category:"AI 3D", icon:{url:"https://locket.ngocson25.workers.dev/assets/stickers/stk_fireworks.png"}, imageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_fireworks.png", overlayImageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_fireworks.png", unlocked:true },
        { uid:"stk_minecraft", id:"stk_minecraft", name:"Blocks", type:"normal", style:"cutout", category:"AI 3D", icon:{url:"https://locket.ngocson25.workers.dev/assets/stickers/stk_minecraft.png"}, imageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_minecraft.png", overlayImageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_minecraft.png", unlocked:true },
        { uid:"stk_harry_potter", id:"stk_harry_potter", name:"Wizard", type:"normal", style:"cutout", category:"AI 3D", icon:{url:"https://locket.ngocson25.workers.dev/assets/stickers/stk_harry_potter.png"}, imageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_harry_potter.png", overlayImageUrl:"https://locket.ngocson25.workers.dev/assets/stickers/stk_harry_potter.png", unlocked:true },
        { uid:FRAME_SHIN, id:FRAME_SHIN, name:"Frame A", type:"normal", style:"frame", category:"Frames", icon:{url:HK_URL}, imageUrl:HK_URL, overlayImageUrl:HK_URL, unlocked:true },
        { uid:FRAME_HK, id:FRAME_HK, name:"Frame B", type:"normal", style:"frame", category:"Frames", icon:{url:HK_URL}, imageUrl:HK_URL, overlayImageUrl:HK_URL, unlocked:true },
        { uid:PB4, id:PB4, name:"Photo Strip", type:"normal", style:"cutout", category:"Photobooth", icon:{url:BUNNY_URL}, imageUrl:BUNNY_URL, overlayImageUrl:BUNNY_URL, unlocked:true }
      ];
      remoteNew.forEach(function (it) {
        var exists = rf.some(function (x) { return x && (x.uid === it.uid || x.id === it.uid); });
        if (!exists) rf.push(it);
      });

      cfg.picker_filters = pf;
      cfg.sheet_filters = sf;
      cfg.remote_filters = rf;
      cfg.allows_custom_filters = true;
      cfg.show_filter_button = true;
      cfg.sheet_enabled = true;

      obj.entries.camera_filter_config = JSON.stringify(cfg);
      obj.entries.celebrity_filter_config = JSON.stringify({ celebrityUid: "custom_admin", cameraFilterConfig: cfg });
    } catch (e) {}

    obj.entries.cache_ttl_seconds = "0";
    obj.entries.client_cache_ttl_sec = "0";
    obj.templateVersion = String(Date.now());

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({ body: body });
  }
})();
