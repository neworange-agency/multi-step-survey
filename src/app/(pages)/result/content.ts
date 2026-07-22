type SurveyData = Record<string, unknown>;

const wishLabels: Record<string, string> = {
  zonnepanelen: "zonnepanelen",
  isolatie: "isolatie",
  warmtepomp: "een warmtepomp",
  vloerverwarming: "vloerverwarming",
  keuken: "een nieuwe keuken",
  badkamer: "een badkamerrenovatie",
};

const energyWishes = ["zonnepanelen", "isolatie", "warmtepomp"];
const comfortWishes = ["vloerverwarming", "keuken", "badkamer"];

function getBudgetLabel(budget: string): string {
  const map: Record<string, string> = {
    "< 10000": "minder dan €10.000",
    "10000-25000": "€10.000 – €25.000",
    "25000-50000": "€25.000 – €50.000",
    "50000-100000": "€50.000 – €100.000",
    "> 100000": "meer dan €100.000",
  };
  return map[budget] || budget;
}

export function generateInsight(data: SurveyData): string {
  const wishes = (data.wishes as string[]) || [];
  const budget = (data.budget as string) || "";
  const city = (data.city as string) || "";
  const name = (data.name as string) || "";

  const hasEnergy = wishes.some((w) => energyWishes.includes(w));
  const hasComfort = wishes.some((w) => comfortWishes.includes(w));
  const wishList = wishes.map((w) => wishLabels[w] || w);

  let intro = `Beste ${name || "bewoner"}`;
  if (city) intro += ` uit ${city}`;
  intro += ",";

  let body = "";
  if (hasEnergy && hasComfort) {
    body =
      " je hebt een mooie combinatie van verduurzaming en comfort op het oog. " +
      `Met een budget van ${getBudgetLabel(budget)} en jouw keuze voor ${wishList.join(", ")} ` +
      "kun je flinke stappen zetten. Door eerst te investeren in energiebesparing " +
      "creëer je op termijn ruimte voor de comfortverbeteringen.";
  } else if (hasEnergy) {
    body =
      " je richt je op het verduurzamen van je woning. " +
      `Met ${wishList.join(" en ")} maak je je huis energiezuiniger en toekomstbestendig. ` +
      `Met jouw budget van ${getBudgetLabel(budget)} zijn er goede mogelijkheden om dit te realiseren.`;
  } else if (hasComfort) {
    body =
      " je wilt je wooncomfort verbeteren. " +
      `${wishList.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" en ")} ` +
      `passen goed bij een budget van ${getBudgetLabel(budget)}. ` +
      "Een goed doordacht plan zorgt ervoor dat je het maximale uit je investering haalt.";
  } else {
    body =
      " bedankt voor het invullen van de vragenlijst. " +
      "Op basis van je antwoorden hebben we een persoonlijk plan voor je opgesteld.";
  }

  return intro + body;
}

export function generateActionPlan(data: SurveyData): string[] {
  const wishes = (data.wishes as string[]) || [];
  const budget = (data.budget as string) || "";
  const actions: string[] = [];

  if (wishes.includes("isolatie")) {
    actions.push(
      "Laat een energiescan uitvoeren om te bepalen welke isolatie de meeste besparing oplevert (dak, gevel, vloer of glas)."
    );
  }
  if (wishes.includes("zonnepanelen")) {
    actions.push(
      "Vraag een dakcheck aan om te bepalen hoeveel zonnepanelen er passen en wat de terugverdientijd is."
    );
  }
  if (wishes.includes("warmtepomp")) {
    actions.push(
      "Schakel een installateur in voor een haalbaarheidsonderzoek warmtepomp. Combineer dit bij voorkeur met goede isolatie."
    );
  }
  if (wishes.includes("vloerverwarming")) {
    actions.push(
      "Overweeg lage-temperatuur vloerverwarming — ideaal in combinatie met een warmtepomp voor maximaal rendement."
    );
  }
  if (wishes.includes("keuken")) {
    actions.push(
      "Plan een afspraak met een keukenshowroom en laat een inmeting doen. Houd rekening met leidingwerk en elektra."
    );
  }
  if (wishes.includes("badkamer")) {
    actions.push(
      "Maak een wensenlijst voor je nieuwe badkamer en vraag minimaal twee offertes aan bij gespecialiseerde badkamerinstallateurs."
    );
  }

  if (budget === "< 10000" || budget === "10000-25000") {
    actions.push(
      "Informeer naar subsidies en financieringsmogelijkheden — veel verduurzamingsmaatregelen komen in aanmerking voor overheidssubsidies."
    );
  }

  if (actions.length === 0) {
    actions.push(
      "Neem contact op met een bouwadviseur om je wensen concreet te maken en een realistisch plan op te stellen."
    );
  }

  return actions;
}

export function generateTips(data: SurveyData): string[] {
  const wishes = (data.wishes as string[]) || [];
  const tips: string[] = [];

  if (wishes.some((w) => energyWishes.includes(w))) {
    tips.push(
      "Via het Nationaal Warmtefonds kun je tegen een lage rente lenen voor verduurzamingsmaatregelen."
    );
    tips.push(
      "ISDE-subsidie (Investeringssubsidie Duurzame Energie) kan tot 30% van de kosten dekken bij isolatie en warmtepompen."
    );
  }

  if (wishes.includes("zonnepanelen")) {
    tips.push(
      "Controleer of je energieleverancier een teruglevercontract aanbiedt en vergelijk de voorwaarden."
    );
  }

  if (wishes.some((w) => comfortWishes.includes(w))) {
    tips.push(
      "Vraag altijd meerdere offertes aan en check of de aannemer is aangesloten bij een branchevereniging."
    );
    tips.push(
      "Plan grote verbouwingen bij voorkeur in het voor- of najaar — aannemers zijn dan vaak beter beschikbaar."
    );
  }

  if (tips.length === 0) {
    tips.push(
      "Maak een prioriteitenlijst zodat je gefaseerd kunt investeren in je woning."
    );
    tips.push(
      "Raadpleeg een onafhankelijk energieadviseur voor een objectief advies over verduurzaming."
    );
  }

  return tips;
}
