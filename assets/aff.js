// Affiliate & sponsor config — edit these values only.
window.SITE = {
  amazonTag: "watchapps-20",                                      // e.g. "watchapps-20"  -> added as &tag=... to every Amazon link
  kofi: "https://ko-fi.com/watchapps",                                           // e.g. "https://ko-fi.com/watchapps"  -> Ko-fi button is hidden while empty
  githubSponsors: "https://github.com/sponsors/stefpappas"
};
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var s = window.SITE;
    if (s.amazonTag) {
      document.querySelectorAll('a.aff[href*="amazon."]').forEach(function (a) {
        try { var u = new URL(a.href); u.searchParams.set("tag", s.amazonTag); a.href = u.toString(); } catch (e) {}
      });
    }
    var k = document.getElementById("kofi-btn");
    if (k) { if (s.kofi) { k.href = s.kofi; } else { k.style.display = "none"; } }
    var g = document.getElementById("sponsor-btn");
    if (g) { g.href = s.githubSponsors; }
  });
})();
