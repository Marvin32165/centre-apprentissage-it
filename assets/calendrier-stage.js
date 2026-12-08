/* Calendrier commun à l’accueil et à Suivi. Les dates sont civiles, en Belgique. */
(function () {
  "use strict";
  var S = window.IT_DATA.stage;

  function parse(s) {
    var p = s.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function iso(d) {
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function ecartJours(a, b) { return Math.round((a - b) / 86400000); }

  function situation() {
    var force = /[?&]date=(\d{4}-\d{2}-\d{2})(?:&|$)/.exec(location.search);
    var champs = {};
    new Intl.DateTimeFormat("fr-CA", {
      timeZone: "Europe/Brussels", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(new Date()).forEach(function (p) { champs[p.type] = p.value; });
    var date = force && iso(parse(force[1])) === force[1] ? force[1] : champs.year + "-" + champs.month + "-" + champs.day;
    var jour = parse(date);
    var phase = date < S.prepa[0].date ? "avant-prepa" : date < S.debut ? "prepa" : date === S.debut ? "premier-jour"
      : date > S.fin ? "termine" : date > S.finPremierBloc && date < S.reprise ? "pause" : date === S.reprise ? "reprise" : "stage";
    var semaine = date < S.reprise ? 1 + Math.floor(ecartJours(jour, parse(S.debut)) / 7)
      : 3 + Math.floor(ecartJours(jour, parse(S.reprise)) / 7);
    semaine = Math.min(7, Math.max(1, semaine));
    return { date: date, jour: jour, phase: phase, semaine: semaine, objectif: "stage/plan-etude.html#semaine-" + semaine };
  }

  window.IT_CALENDRIER_STAGE = { situation: situation, parse: parse, iso: iso, ecartJours: ecartJours };
})();
