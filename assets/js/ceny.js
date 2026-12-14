/*
  CENY DO KALKULAČKY – tady je měň.
  cena: konečná cena v Kč (nejsme plátci DPH) (např. 9900). null = zobrazí se „—“ (cenu zatím nemáme).
  typ: "mesicne" nebo "jednorazove".
  popis: nepovinný malý popisek pod názvem.
  eur: cena v eurech pro anglickou verzi (přepočet 24 Kč/€, zaokrouhleno nahoru na 50 €) – klidně přepiš.
  en / popis_en: název a popisek pro anglickou verzi webu (frekls.cz/en/).
  varianty: po zaškrtnutí služby se pod ní rozbalí volby (první je předvybraná); cena se bere z vybrané volby.
  skupina: služby se stejnou skupinou se navzájem vylučují (jde vybrat jen jednu).
*/
window.FREKLS_CENY = {
  sluzby: [
    { id: "socialni-reklama", nazev: "Reklama na sociálních sítích", cena: 12000, eur: 500, typ: "mesicne", en: "Social media ads" },
    { id: "google-sklik",     nazev: "Google, Sklik a Pinterest",    cena: 12000, eur: 500, typ: "mesicne", en: "Google, Sklik & Pinterest" },
    { id: "obsah",            nazev: "Obsah/produkce pro sociální sítě",             cena: 26000, eur: 1100, typ: "mesicne", en: "Social media content & production" },
    { id: "ugc",              nazev: "UGC produkce",                 cena: 12000, eur: 500, typ: "mesicne", en: "UGC production" },
    { id: "sprava-fb-ig",     nazev: "Správa Facebooku a Instagramu", cena: 12000, eur: 500, typ: "mesicne", en: "Facebook & Instagram management" },
    { id: "grafika",          nazev: "Grafika",                      popis: "logo a brand identity",            typ: "jednorazove", en: "Design", popis_en: "logo & brand identity",
      varianty: [
        { id: "logo",     nazev: "Chci jen logo",                 kratce: "logo",              cena: 16000, eur: 700,  en: "Just a logo",          kratce_en: "logo" },
        { id: "identita", nazev: "Chci celou vizuální identitu",  kratce: "vizuální identita", cena: 39000, eur: 1650, en: "Full visual identity", kratce_en: "visual identity" }
      ] },
    { id: "merch",            nazev: "Merch",                        popis: "zařídíme od návrhu po produkt",    cena: 22000, eur: 950, typ: "jednorazove", en: "Merch", popis_en: "from design to finished product" },
    { id: "influenceri",      nazev: "Spolupráce s influencery",     cena: 9000, eur: 400, typ: "mesicne", en: "Influencer collaborations" },
    { id: "copywriting",      nazev: "Copywriting",                  cena: 8000, eur: 350, typ: "mesicne", en: "Copywriting" },
    { id: "newslettery",      nazev: "Newslettery",                  cena: 8000, eur: 350, typ: "mesicne", en: "Newsletters" },
    { id: "shoptet",          nazev: "Custom web na Shoptetu",       typ: "jednorazove", en: "Custom Shoptet web",
      varianty: [
        { id: "hero",  nazev: "1 hero produkt",            kratce: "1 hero produkt",            cena: 39000, eur: 1650, en: "1 hero product",            kratce_en: "1 hero product" },
        { id: "eshop", nazev: "E-shop s více produkty",    kratce: "e-shop s více produkty",    cena: 59000, eur: 2500, en: "Multi-product e-shop",      kratce_en: "multi-product e-shop" }
      ] }
  ],
  // sleva při smlouvě na 12 měsíců (0.1 = 10 %)
  sleva12mesicu: 0.1,
  // kam chodí poptávky z kalkulačky
  email: ["hello","ohmyads.cz"]  // adresa poskládaná až v prohlížeči (proti robotům)
};
