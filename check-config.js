"use strict";

var CHECK_CONFIG = {
  id: "lehrlings-check-at-v1",
  title: "LEHRLINGS-CHECK",
  subtitle: "13 Fragen.\n30 Sekunden.\nWie gut kennst du deine Rechte?",
  introText:
    "Keine richtigen oder falschen Antworten. Der Check zeigt dir, bei welchen Themen sich ein genauerer Blick lohnt.",
  startButtonLabel: "JETZT STARTEN",
  answers: [
    { id: "yes", label: "Ja", score: 1 },
    { id: "partial", label: "Teilweise", score: 0.5 },
    { id: "no", label: "Nein", score: 0 },
  ],
  questions: [
    {
      id: 1,
      topic: "Kollektivvertrag",
      question: "Weißt du, welcher Kollektivvertrag für dich gilt?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 2,
      topic: "Lohnabrechnung",
      question: "Kontrollierst du regelmäßig deine Lohnabrechnung?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 3,
      topic: "Arbeitszeit",
      question: "Bekommst du alle deine Arbeitsstunden bezahlt?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 4,
      topic: "Zuschläge",
      question: "Weißt du, welche Zuschläge dir zustehen?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 5,
      topic: "Pausen",
      question: "Kennst du deine Pausenregelung?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 6,
      topic: "Überstunden",
      question: "Musst du als Lehrling Überstunden machen?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Nein"],
        needsAdviceAnswers: ["Ja", "Teilweise"],
      },
    },
    {
      id: 7,
      topic: "Urlaub",
      question: "Weißt du, wie viele Urlaubstage dir zustehen?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 8,
      topic: "Arbeitsverhinderung",
      question: "Weißt du, wann du bezahlt freibekommst?",
      helpText: "z. B. Umzug, Arztbesuch, Todesfall, Geburt eines Kindes",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 9,
      topic: "Erreichbarkeit",
      question:
        "Wurdest du schon einmal außerhalb deiner Arbeitszeit beruflich kontaktiert?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Nein"],
        needsAdviceAnswers: ["Ja", "Teilweise"],
      },
    },
    {
      id: 10,
      topic: "Ausbildungspflichten",
      question: "Darf dein Betrieb dich für jede Arbeit einsetzen?",
      helpText:
        "Ausbildungsplan, Berufsbild, ausbildungsfremde Tätigkeiten",
      evaluation: {
        positiveAnswers: ["Nein"],
        needsAdviceAnswers: ["Ja", "Teilweise"],
      },
    },
    {
      id: 11,
      topic: "Lehrabschlussprüfung",
      question: "Weißt du, was nach deiner Lehrabschlussprüfung passiert?",
      helpText: "Behaltefrist, Übernahme, neues Entgelt",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 12,
      topic: "Jugendvertrauensrat",
      question: "Gibt es in deinem Betrieb einen Jugendvertrauensrat?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
    {
      id: 13,
      topic: "Gewerkschaftsmitgliedschaft",
      question:
        "Kennst du alle Vorteile einer Gewerkschaftsmitgliedschaft?",
      helpText: "",
      evaluation: {
        positiveAnswers: ["Ja"],
        needsAdviceAnswers: ["Teilweise", "Nein"],
      },
    },
  ],
  resultTexts: {
    low: {
      min: 0,
      max: 40,
      text: "Da gibt es noch einiges zu wissen. Genau dafür gibt es Gewerkschaften.",
    },
    medium: {
      min: 41,
      max: 75,
      text: "Du kennst schon einiges. Bei manchen Themen lohnt sich aber ein genauerer Blick.",
    },
    high: {
      min: 76,
      max: 100,
      text: "Du kennst deine Rechte schon sehr gut. Trotzdem können einzelne Details wichtig sein.",
    },
  },
  benefits: [
    "Berufsrechtsschutz",
    "Berufshaftpflicht",
    "kostenlose Rechtsberatung",
    "Vertretung vor Gericht",
    "Unterstützung bei Problemen im Job",
    "Kollektivvertrags-Verhandlungen",
    "Bildungsangebote",
    "Streikunterstützung",
    "Vergünstigungen beim Einkaufen, Reisen und in der Freizeit",
  ],
  closingText:
    "Deine Gewerkschaft unterstützt dich, wenn es im Arbeitsleben darauf ankommt.",
};
