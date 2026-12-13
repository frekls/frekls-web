/*
  CENY DO KALKULAČKY – tady je měň.
  cena: číslo v Kč bez DPH (např. 9900). null = zobrazí se „—“ (cenu zatím nemáme).
  typ: "mesicne" nebo "jednorazove".
*/
window.FREKLS_CENY = {
  sluzby: [
    { id: "socialni-reklama", nazev: "Reklama na sociálních sítích", cena: null, typ: "mesicne" },
    { id: "google-sklik",     nazev: "Google, Sklik a Pinterest",    cena: null, typ: "mesicne" },
    { id: "obsah",            nazev: "Obsah a produkce",             cena: null, typ: "mesicne" },
    { id: "sprava-fb-ig",     nazev: "Správa Facebooku a Instagramu", cena: null, typ: "mesicne" },
    { id: "grafika",          nazev: "Grafika, merch, influenceři",  cena: null, typ: "jednorazove" },
    { id: "newslettery",      nazev: "Newslettery",                  cena: null, typ: "mesicne" },
    { id: "shoptet",          nazev: "Custom web na Shoptetu",       cena: null, typ: "jednorazove" }
  ],
  // sleva při spolupráci na 6 měsíců (0.1 = 10 %)
  sleva6mesicu: 0.1,
  // kam chodí poptávky z kalkulačky
  email: "hello@ohmyads.cz"
};
