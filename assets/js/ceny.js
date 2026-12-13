/*
  CENY DO KALKULAČKY – tady je měň.
  cena: číslo v Kč bez DPH (např. 9900). null = zobrazí se „—“ (cenu zatím nemáme).
  typ: "mesicne" nebo "jednorazove".
  skupina: služby se stejnou skupinou se navzájem vylučují (jde vybrat jen jednu).
*/
window.FREKLS_CENY = {
  sluzby: [
    { id: "socialni-reklama", nazev: "Reklama na sociálních sítích", cena: 12000, typ: "mesicne" },
    { id: "google-sklik",     nazev: "Google, Sklik a Pinterest",    cena: 12000, typ: "mesicne" },
    { id: "obsah",            nazev: "Obsah a produkce",             cena: 26000, typ: "mesicne" },
    { id: "sprava-fb-ig",     nazev: "Správa Facebooku a Instagramu", cena: 12000, typ: "mesicne" },
    { id: "grafika",          nazev: "Grafika, merch, influenceři",  cena: 28000, typ: "jednorazove" },
    { id: "newslettery",      nazev: "Newslettery",                  cena: 8000, typ: "mesicne" },
    { id: "shoptet-hero",     nazev: "Custom web na Shoptetu – 1 hero produkt",        cena: 29000, typ: "jednorazove", skupina: "shoptet" },
    { id: "shoptet-eshop",    nazev: "Custom web na Shoptetu – e-shop s více produkty", cena: 48000, typ: "jednorazove", skupina: "shoptet" }
  ],
  // sleva při smlouvě na 12 měsíců (0.1 = 10 %)
  sleva12mesicu: 0.1,
  // kam chodí poptávky z kalkulačky
  email: "hello@ohmyads.cz"
};
