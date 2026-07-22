export const content = {
  home: {
    title: "Woningverbouwing Survey",
    subtitle: "Vul de vragenlijst in en ontvang een vrijblijvende offerte",
    cta: "Start de survey",
  },

  survey: {
    metadata: {
      title: "Survey — Multi-Step Survey",
      description:
        "Vul de vragenlijst in en ontvang een vrijblijvende offerte.",
    },
    stepLabel: (current: number, total: number) =>
      `Stap ${current} van ${total}`,
    prevButton: "Vorige",
    nextButton: "Volgende",
    submitButton: "Versturen",
  },

  result: {
    metadata: {
      title: "Bedankt — Multi-Step Survey",
      description: "Uw aanvraag is ontvangen.",
    },
    heroTitle: "Jouw persoonlijke resultaten",
    heroSubtitle:
      "We hebben je antwoorden geanalyseerd. Hieronder vind je de belangrijkste inzichten en een concreet plan voor je woontoekomst.",
    badges: [
      "Toekomst inzichten",
      "Actieplan beschikbaar",
      "Extra tips & info",
    ],
    sections: [
      "Klaar voor de toekomst?",
      "Begin vandaag!",
      "Tips & Info",
    ],
    empty: "Geen resultaten gevonden.",
    emptyCta: "Vul de survey in",
    resetButton: "Opnieuw beginnen",
    homeLink: "Terug naar home",
  },

  notFound: {
    code: "404",
    title: "Pagina niet gevonden",
    description: "De pagina die u zoekt bestaat niet of is verplaatst.",
    cta: "Terug naar home",
  },

  error: {
    title: "Er ging iets mis",
    description: "Er is een fout opgetreden bij het laden van deze stap.",
    cta: "Probeer opnieuw",
  },
} as const;
