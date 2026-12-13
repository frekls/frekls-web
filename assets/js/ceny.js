/*
  CENY DO KALKULAČKY – tady je měň.
  cena: číslo v Kč bez DPH (např. 9900). null = zobrazí se „—“ (cenu zatím nemáme).
  typ: "mesicne" nebo "jednorazove".
*/
window.FREKLS_CENY = {
  sluzby: [
    { id: "socialni-reklama", nazev: "Reklama na sociálních sítích", cena: 9000, typ: "mesicne" },
    { id: "google-sklik",     nazev: "Google, Sklik a Pinterest",    cena: 9000, typ: "mesicne" },
    { id: "obsah",            nazev: "Obsah a produkce",             cena: 24000, typ: "mesicne" },
    { id: "sprava-fb-ig",     nazev: "Správa Facebooku a Instagramu", cena: 12000, typ: "mesicne" },
    { id: "grafika",          nazev: "Grafika, merch, influenceři",  cena: 28000, typ: "jednorazove" },
    { id: "newslettery",      nazev: "Newslettery",                  cena: null, typ: "mesicne" },
    { id: "shoptet",          nazev: "Custom web na Shoptetu",       cena: null, typ: "jednorazove" }
  ],
  // sleva při smlouvě na 12 měsíců (0.1 = 10 %)
  sleva12mesicu: 0.1,
  // kam chodí poptávky z kalkulačky
  email: "hello@ohmyads.cz"
};
