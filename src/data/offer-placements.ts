import type { KDL_OFFERS } from "./kdl-promotions";

type KdlId = (typeof KDL_OFFERS)[number]["id"];
export type Placement = {
  lab?: boolean;
  kdl?: readonly KdlId[] | "all";
  children?: "all" | "ultrasound" | "check-up" | "pediatrics";
};

const lab: Placement = { lab: true };
const tests = (...kdl: KdlId[]): Placement => ({ lab: true, kdl });
const catalog: Placement = { lab: true, kdl: "all" };
const children: Placement = { children: "all" };
const childTests: Placement = { lab: true, children: "check-up" };
const thyroid = tests("thyroid");
const iron = tests("iron-deficiency");
const lipids = tests("lipid-index", "cardiac-profile");
const cardiac = tests("cardiac-profile", "lipid-index");
const hormones = tests("female-hormones", "male-hormones");
const cervical = tests("cervical-screening");
const gynecology = tests("cervical-screening", "femoflor", "female-hormones", "womens-checkup");
const fatigue = tests("chronic-fatigue", "iron-deficiency");

// These are separate offers for tests, not discounts on the specialist's consultation.
export const directions = {
  catalog, pediatrics: children, ultrasound: { children: "ultrasound" },
  diagnostics: { ...catalog, children: "ultrasound" },
  "lab-tests": catalog, "child-tests": childTests,
  cardiology: cardiac, gynecology, pregnancy: lab,
  endocrinology: tests("thyroid", "female-hormones", "male-hormones"),
  urology: tests("male-hormones", "dna-fragmentation"),
  therapy: fatigue, dietetics: tests("lipid-index", "iron-deficiency"),
  allergology: lab, dermatology: lab, gastroenterology: lab, mammology: lab,
  neurology: lab, otolaryngology: lab, proctology: lab, "ozone-therapy": lab,
  "pediatric-consult": { children: "pediatrics" },
} satisfies Record<string, Placement>;
export type OfferDirection = keyof typeof directions;

const labTopics: Record<string, Placement> = {
  "analizy-rebenku": childTests, "podgotovit-rebenka-k-analizu-krovi": childTests,
  "shchitovidnaya-zheleza": thyroid, ttg: thyroid, "t4-svobodnyy": thyroid,
  "t3-svobodnyy": thyroid, "antitela-k-tpo": thyroid, "ttg-t3-t4-v-chem-raznica": thyroid,
  "obmen-zheleza": iron, ferritin: iron, zhelezo: iron, transferrin: iron,
  ozhss: iron, lzhss: iron, retikulocity: iron, "ferritin-i-zhelezo-raznica": iron,
  "ferritin-transferrin-ozhss": iron, "retikulocity-i-obshchiy-analiz-krovi": iron,
  "lipidnyy-obmen": lipids, kholesterin: lipids, lpnp: lipids, lpvp: lipids,
  trigliceridy: lipids, "lipoprotein-a": lipids, "apolipoprotein-a1": lipids,
  "apolipoprotein-b": lipids, "lipidogramma-i-kholesterin": lipids,
  gormony: hormones, "reproduktivnye-gormony": hormones, testosteron: hormones,
  prolaktin: hormones, gspg: hormones, fsg: hormones, lg: hormones,
  estradiol: tests("female-hormones"), progesteron: tests("female-hormones"),
  amg: tests("female-hormones"), "amg-chto-pokazyvaet": tests("female-hormones"),
  "gormony-den-cikla": tests("female-hormones"), "vpch-16-18": cervical,
  "analizy-na-ippp": tests("femoflor", "cervical-screening"),
};

export function labPlacement(slug: string): Placement {
  return labTopics[slug] ?? lab;
}

// Match editorial content by its canonical slug. A mention in the shared footer,
// a generic FAQ or a related link must not turn every page into an offer.
const related: Record<string, Placement> = {
  "schitovidnaya-zheleza": thyroid, "uvelichena-schitovidnaya-zheleza": thyroid,
  "slabost-i-ustalost": fatigue, "postoyannaya-ustalost": fatigue,
  "kakoe-obsledovanie-proyti": catalog, "polnoe-obsledovanie-organizma": catalog,
  "problemy-s-potentsiey": tests("male-hormones"),
  "ginekolog-ili-ginekolog-endokrinolog": tests("female-hormones"),
  "narushenie-menstrualnogo-tsikla": tests("female-hormones"),
  "podgotovka-k-eko-zachem-nuzhna-konsultatsiya-akushera-ginekologa": tests("female-hormones", "dna-fragmentation"),
  "profilakticheskiy-osmotr-ginekologa-kakie-obsledovaniya-mogut-ponadobitsya": gynecology,
  "chto-pokazyvayut-mazki-u-ginekologa-i-kogda-ih-naznachayut": tests("femoflor", "cervical-screening"),
  "vaginit-simptomy-prichiny-i-kogda-nuzhna-konsultatsiya-ginekologa": tests("femoflor"),
  "vydeleniya-zud-zhzhenie-kogda-k-ginekologu": tests("femoflor"),
  "profilakticheskiy-osmotr-u-kardiologa-posle-40-let": cardiac,
  "kogda-stoit-obratitsya-k-kardiologu": cardiac,
  "allergiya-u-rebenka": { lab: true, children: "pediatrics" },
  "detskiy-osteopat-kak-prohodit-priem": directions["pediatric-consult"],
};

const screeningArticles = new Set([
  "chto-pokazyvaet-kolposkopiya-i-kogda-ee-naznachayut",
  "biopsiya-sheyki-matki-kogda-naznachayut-i-bolno-li-eto",
  "kriodestrukciya-sheyki-matki-kogda-primenyaetsya-i-chto-vazhno-znat",
  "kogda-nuzhno-zapisatsya-k-ginekologu-10-simptomov",
  "udalenie-kondilom-i-papillom-v-intimnoy-zone-kogda-obraschatsya-k-vrachu",
]);
const testArticles = new Set([
  "allergiya", "priznaki-allergii", "otek-pri-allergii", "allergicheskiy-rinit",
  "gastrit", "toshnota", "bol-vnizu-zhivota-u-muzhchiny", "narusheniya-stula",
  "chastoe-mocheispuskanie", "krov-v-moche", "bol-v-oblasti-pochki", "bolno-mochitsya",
  "silno-poteyu", "drozhat-ruki", "ne-mogu-pohudet", "bystro-nabirayu-ves", "vrach-dietolog",
  "silnaya-zhazhda", "oteki-nog", "tyazhest-v-nogah", "bolit-sustav", "shum-v-golove",
  "onemenie-litsa", "golovnaya-bol-ot-shei", "bol-v-shee-i-onemenie-ruk",
  "onemenie-nog-i-murashki-vozmozhnye-prichiny", "chto-vzyat-na-priyom-k-nevrologu",
  "bol-v-gorle", "kogda-stoit-obratitsya-k-lor-vrachu", "bol-v-uhe-kogda-nuzhen-otolaringolog",
  "nasmork-i-zalozhennost-nosa-kogda-idti-k-loru", "sinusit-simptomy-i-diagnostika",
  "promyvanie-lakun-mindalin-komu-naznachayut", "silnoe-serdtsebienie",
  "povyshennoe-davlenie-kogda-nuzhen-vrach", "pereboi-v-serdtse-chto-mozhet-naznachit-kardiolog",
  "odyshka-pri-nagruzke-serdechnye-prichiny-i-diagnostika", "vysokiy-puls-kogda-obraschatsya-k-vrachu",
  "chto-vzyat-na-priem-k-kardiologu", "bol-v-grudi-kogda-nelzya-zhdat",
  "pryschi-na-litse", "vypadayut-volosy", "syp-na-kozhe", "syp-i-kozhnyy-zud",
  "zud-v-intimnoy-zone", "gnoynik-na-kozhe", "kogda-stoit-obratitsya-k-dermatologu",
  "gribok-nogtej-simptomy-i-diagnostika", "borodavki-i-papillomy-mozhno-li-udalyat-samostoyatelno",
  "kogda-stoit-obratitsya-k-mammologu", "bol-v-molochnoj-zheleze-kogda-nuzhen-vrach",
  "vydeleniya-iz-soska-prichiny-i-diagnostika", "kak-podgotovitsya-k-priemu-mammologa",
  "ozonoterapiya-kak-prohodit-protsedura", "boleznennye-mesyachnye", "bol-vnizu-zhivota-u-zhenschiny",
  "bol-vnizu-zhivota-u-zhenshchin-prichiny", "kak-podgotovitsya-k-priyomu-ginekologa",
  "kak-prohodit-vedenie-beremennosti", "pervyy-priem-beremennoy-kak-prohodit-konsultatsiya",
  "kontrastnaya-ehohisterosalpingoskopiya-chto-pokazyvaet-issledovanie",
  "pajpel-biopsiya-endometriya-chto-eto-kogda-nuzhna-i-kak-prohodit",
  "podgotovka-k-beremennosti-kakie-obsledovaniya-mogut-ponadobitsya",
  "polipy-v-ginekologii-kogda-nuzhno-udalenie-i-kak-prohodit-procedura",
  "poslerodovyy-osmotr-u-ginekologa-kogda-prihodit-i-chto-proveryayut",
  "radiovolnovaya-biopsiya-sheyki-matki-osobennosti-procedury",
  "vnutrimatochnaya-spiral-ustanovka-i-udalenie",
]);

export function articlePlacement(slug: string, direction?: string): Placement | undefined {
  if (direction === "lab-tests") return labPlacement(slug);
  if (direction === "pediatrics") return slug === "problemy-s-podrostkom" ? undefined : children;
  if (screeningArticles.has(slug)) return cervical;
  if (testArticles.has(slug)) return lab;
  return related[slug];
}
