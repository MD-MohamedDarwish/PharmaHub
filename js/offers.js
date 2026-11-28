// Offers helpers: discount maths, price block, and the public "Top Offers" strip.
(function () {
  // discount info for a medicine row (original_price is display-only, price is what is charged)
  window.offerInfo = function (m) {
    const orig = Number(m.original_price), price = Number(m.price);
    const has = orig > 0 && price > 0 && orig > price;
    return { has, orig, price, pct: has ? Math.round((1 - price / orig) * 100) : 0, saved: has ? orig - price : 0 };
  };

  window.offerBadgeHtml = function (m) {
    const o = offerInfo(m);
    return o.has
      ? '<span class="absolute top-3 start-3 rounded-full bg-destructive px-2.5 py-1 text-xs font-bold text-destructive-foreground shadow">' + tr("offers.off", { p: o.pct }) + "</span>"
      : "";
  };

  // "300.00 EGP" struck through + "270.00 EGP"
  window.priceBlockHtml = function (m) {
    const o = offerInfo(m);
    if (!o.has) return '<span class="text-lg font-bold text-primary">' + money(m.price) + "</span>";
    return '<span class="flex flex-col leading-tight">' +
      '<span class="text-xs text-muted-foreground line-through">' + money(o.orig) + "</span>" +
      '<span class="text-lg font-bold text-primary">' + money(o.price) + "</span>" +
    "</span>";
  };

  window.usageHtml = function (m) {
    if (!m.usage_info) return "";
    return '<details class="mt-2 rounded-lg bg-muted/60 px-3 py-2 text-sm">' +
      '<summary class="cursor-pointer font-semibold text-foreground">' + tr("offers.usage") + "</summary>" +
      '<p dir="auto" class="mt-1 whitespace-pre-line text-muted-foreground">' + esc(m.usage_info) + "</p></details>";
  };

  window.brandHtml = function (m) {
    return m.brand ? '<p dir="auto" class="text-xs font-semibold uppercase tracking-wide text-primary">' + esc(m.brand) + "</p>" : "";
  };

  // featured, in-stock products that really have a discount
  window.loadFeaturedOffers = async function () {
    const { data, error } = await db.from("medicines").select("*").eq("is_featured", true).order("id", { ascending: false }).limit(12);
    if (error) { console.warn("offers:", error.message); return []; }
    return (data || []).filter((m) => offerInfo(m).has);
  };

  // read-only strip for the public landing page (hidden if nothing can be loaded)
  window.homeOffersHtml = function (offers) {
    if (!offers.length) return "";
    return '<section class="mx-auto max-w-6xl px-4 pb-16">' +
      '<div class="mb-6 text-center"><h2 class="text-2xl font-bold text-foreground">🔥 ' + tr("offers.title") + '</h2>' +
      '<p class="mt-1 text-sm text-muted-foreground">' + tr("offers.sub") + "</p></div>" +
      '<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">' +
      offers.map((m) =>
        '<a href="#/auth" class="group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md">' +
          '<div class="relative flex h-40 items-center justify-center bg-muted">' +
            (m.image ? '<img src="' + esc(m.image) + '" alt="' + esc(m.name) + '" class="h-full w-full object-cover" loading="lazy" />' : icon("Package", "h-10 w-10 text-muted-foreground")) +
            offerBadgeHtml(m) +
          "</div>" +
          '<div class="flex flex-1 flex-col p-4">' + brandHtml(m) +
            '<h3 dir="auto" class="font-bold text-foreground">' + esc(m.name) + "</h3>" +
            '<div class="mt-2">' + priceBlockHtml(m) + "</div>" +
            '<span class="mt-3 text-xs font-semibold text-primary">' + tr("offers.signin") + "</span>" +
          "</div></a>").join("") +
      "</div></section>";
  };
})();
