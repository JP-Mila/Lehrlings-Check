"use strict";

var appRoot = null;

var state = {
  currentQuestionIndex: 0,
  answersByQuestionId: {},
  participantName: "",
  view: "start",
};

function initApp() {
  try {
    appRoot = document.querySelector("#app");

    if (!appRoot) {
      throw new Error("Element #app wurde nicht gefunden.");
    }

    var config = getConfig();
    if (!config) {
      throw new Error("CHECK_CONFIG wurde nicht gefunden.");
    }

    if (!config.questions || !config.questions.length) {
      throw new Error("CHECK_CONFIG enthält keine Fragen.");
    }

    renderStartScreen();
  } catch (error) {
    showStartupError(error);
  }
}

function getConfig() {
  if (typeof CHECK_CONFIG !== "undefined") {
    return CHECK_CONFIG;
  }

  if (window.CHECK_CONFIG) {
    return window.CHECK_CONFIG;
  }

  return null;
}

function clearRoot() {
  appRoot.innerHTML = "";
}

function createElement(tagName, options) {
  var element = document.createElement(tagName);
  var attributes;
  var key;
  var value;

  options = options || {};

  if (options.className) {
    element.className = options.className;
  }

  if (options.text !== undefined && options.text !== null) {
    element.textContent = options.text;
  }

  if (options.html !== undefined && options.html !== null) {
    element.innerHTML = options.html;
  }

  attributes = options.attributes || {};
  for (key in attributes) {
    if (Object.prototype.hasOwnProperty.call(attributes, key)) {
      value = attributes[key];

      if (value === undefined || value === null || value === false) {
        continue;
      }

      if (value === true) {
        element.setAttribute(key, "");
      } else {
        element.setAttribute(key, value);
      }
    }
  }

  return element;
}

function appendChildren(parent, children) {
  var index;

  for (index = 0; index < children.length; index += 1) {
    if (typeof children[index] === "string") {
      parent.appendChild(document.createTextNode(children[index]));
    } else if (children[index]) {
      parent.appendChild(children[index]);
    }
  }
}

function renderStartScreen() {
  var config = getConfig();
  var screen;
  var content;
  var title;
  var subtitle;
  var intro;
  var button;

  state.view = "start";
  clearRoot();

  screen = createElement("div", { className: "start-screen" });
  content = createElement("div", { className: "start-content" });
  title = createElement("h1", {
    className: "hero-title",
    text: config.title,
  });
  subtitle = createElement("p", {
    className: "hero-subtitle",
    html: escapeHtml(config.subtitle).replace(/\n/g, "<br />"),
  });
  intro = createElement("p", {
    className: "intro-text",
    text: config.introText,
  });
  button = createElement("button", {
    className: "primary-button",
    text: config.startButtonLabel,
    attributes: { type: "button" },
  });

  button.addEventListener("click", function () {
    state.currentQuestionIndex = 0;
    renderQuestionScreen();
  });

  appendChildren(content, [title, subtitle, intro, button]);
  appendChildren(screen, [content]);
  appendChildren(appRoot, [screen]);
  safeFocus(button);
}

function renderQuestionScreen() {
  var config = getConfig();
  var question = config.questions[state.currentQuestionIndex];
  var progressPercent =
    ((state.currentQuestionIndex + 1) / config.questions.length) * 100;
  var screen;
  var progressLabel;
  var progress;
  var card;
  var navigation;
  var selectedButton;
  var firstAnswerButton;

  state.view = "question";
  clearRoot();

  screen = createElement("div", { className: "question-screen" });
  progressLabel = createElement("div", { className: "progress-label" });
  appendChildren(progressLabel, [
    createElement("span", {
      text:
        "Frage " +
        (state.currentQuestionIndex + 1) +
        " von " +
        config.questions.length,
    }),
    createElement("span", {
      text: Math.round(progressPercent) + " %",
    }),
  ]);

  progress = createElement("div", {
    className: "progress-track",
    attributes: {
      role: "progressbar",
      "aria-valuemin": "0",
      "aria-valuemax": String(config.questions.length),
      "aria-valuenow": String(state.currentQuestionIndex + 1),
    },
  });
  appendChildren(progress, [
    createElement("div", {
      className: "progress-fill",
      attributes: { style: "width: " + progressPercent + "%" },
    }),
  ]);

  card = createElement("article", { className: "question-card" });
  appendChildren(card, [
    createQuestionHeader(question),
    createAnswerGroup(config, question),
  ]);

  navigation = createQuestionNavigation(config);

  appendChildren(screen, [progressLabel, progress, card, navigation]);
  appendChildren(appRoot, [screen]);

  selectedButton = appRoot.querySelector(".answer-button.is-selected");
  firstAnswerButton = appRoot.querySelector(".answer-button");
  safeFocus(selectedButton || firstAnswerButton);
}

function createQuestionHeader(question) {
  var header = createElement("div", { className: "question-header" });
  var topic = createElement("p", {
    className: "topic-pill",
    text: question.topic,
  });
  var title = createElement("h2", {
    className: "question-title",
    text: question.question,
  });

  appendChildren(header, [topic, title]);

  if (question.helpText) {
    appendChildren(header, [
      createElement("p", {
        className: "help-text",
        text: question.helpText,
      }),
    ]);
  }

  return header;
}

function createAnswerGroup(config, question) {
  var group = createElement("div", {
    className: "answer-group",
    attributes: {
      role: "radiogroup",
      "aria-label": "Antworten zu Frage " + question.id,
    },
  });
  var selectedAnswerId = state.answersByQuestionId[String(question.id)];
  var index;

  for (index = 0; index < config.answers.length; index += 1) {
    appendChildren(group, [
      createAnswerButton(question, config.answers[index], selectedAnswerId),
    ]);
  }

  return group;
}

function createAnswerButton(question, answer, selectedAnswerId) {
  var isSelected = selectedAnswerId === answer.id;
  var button = createElement("button", {
    className: "answer-button" + (isSelected ? " is-selected" : ""),
    attributes: {
      type: "button",
      role: "radio",
      "aria-checked": String(isSelected),
    },
  });

  appendChildren(button, [
    createElement("span", { className: "answer-label", text: answer.label }),
  ]);

  button.addEventListener("click", function () {
    state.answersByQuestionId[String(question.id)] = answer.id;
    goToNextStep();
  });

  return button;
}

function createQuestionNavigation(config) {
  var navigation = createElement("div", { className: "question-navigation" });
  var backButton = createElement("button", {
    className: "secondary-button",
    text: "Zurück",
    attributes: {
      type: "button",
      disabled: state.currentQuestionIndex === 0,
    },
  });
  var skipButton = createElement("button", {
    className: "text-button",
    text:
      state.currentQuestionIndex === config.questions.length - 1
        ? "Auswertung anzeigen"
        : "Weiter",
    attributes: {
      type: "button",
      disabled: !hasAnsweredCurrentQuestion(config),
    },
  });

  backButton.addEventListener("click", function () {
    state.currentQuestionIndex = Math.max(0, state.currentQuestionIndex - 1);
    renderQuestionScreen();
  });

  skipButton.addEventListener("click", goToNextStep);

  appendChildren(navigation, [backButton, skipButton]);
  return navigation;
}

function goToNextStep() {
  var config = getConfig();

  if (state.currentQuestionIndex < config.questions.length - 1) {
    state.currentQuestionIndex += 1;
    renderQuestionScreen();
    return;
  }

  renderResultScreen();
}

function hasAnsweredCurrentQuestion(config) {
  var question = config.questions[state.currentQuestionIndex];
  return state.answersByQuestionId[String(question.id)] !== undefined;
}

function renderResultScreen() {
  var config = getConfig();
  var result = calculateResult(config);
  var screen;
  var card;
  var summary;
  var title;
  var resultScore;
  var lists;

  state.view = "result";
  clearRoot();

  screen = createElement("div", { className: "result-screen" });
  card = createElement("article", {
    className: "result-card",
    attributes: { "aria-labelledby": "result-title" },
  });
  appendChildren(card, [createPrintHeader()]);

  summary = createElement("section", { className: "result-summary" });
  title = createElement("h1", {
    className: "sr-only",
    text: "Ergebnis Lehrlings-Check",
    attributes: { id: "result-title" },
  });
  resultScore = createElement("div", { className: "result-score" });
  appendChildren(resultScore, [
    createElement("span", {
      className: "result-score-value",
      text: result.percentage + " %",
    }),
    createElement("span", {
      className: "result-score-label",
      text: "deiner Rechte kennst du bereits",
    }),
  ]);
  appendChildren(summary, [
    title,
    resultScore,
    createElement("p", {
      className: "result-text",
      text: result.resultText,
    }),
  ]);

  lists = createElement("div", { className: "result-grid" });
  appendChildren(lists, [
    createTopicList(
      "Themen mit Gesprächsbedarf",
      "Antworten, bei denen sich ein genauerer Blick lohnt.",
      result.needsConversation
    ),
    createTopicList(
      "Diese Themen kennst du bereits gut",
      "Antworten, die nach der Frage positiv bewertet werden.",
      result.knownTopics
    ),
  ]);

  appendChildren(card, [
    summary,
    lists,
    createBenefitsSection(config),
    createClosingSection(config),
  ]);
  appendChildren(screen, [card]);
  appendChildren(appRoot, [screen]);
}

function createPrintHeader() {
  var header = createElement("section", { className: "print-document-header" });
  var nameValue = createElement("span", {
    text: getPrintableName(),
    attributes: { id: "print-name-value" },
  });
  var nameLine = createElement("p", { className: "print-meta-line" });

  appendChildren(nameLine, ["Name: ", nameValue]);
  appendChildren(header, [
    createElement("p", {
      className: "print-brand",
      text: "ÖGJ Oberösterreich / Lehrlings-Check",
    }),
    nameLine,
    createElement("p", {
      className: "print-meta-line",
      text: "Datum: " + formatDate(new Date()),
    }),
  ]);

  return header;
}

function calculateResult(config) {
  var maxScore = config.questions.length;
  var score = 0;
  var index;
  var question;
  var answerId;
  var percentage;

  for (index = 0; index < config.questions.length; index += 1) {
    question = config.questions[index];
    answerId = state.answersByQuestionId[String(question.id)];
    score += getQuestionScore(config, question, answerId);
  }

  percentage = Math.round((score / maxScore) * 100);

  return {
    percentage: percentage,
    resultText: getResultText(config, percentage),
    needsConversation: getTopicsByEvaluation(config, "needsAdviceAnswers"),
    knownTopics: getTopicsByEvaluation(config, "positiveAnswers"),
  };
}

function getQuestionScore(config, question, answerId) {
  var answer = getAnswerById(config, answerId);
  var evaluation = getQuestionEvaluation(question);

  if (!answer) {
    return 0;
  }

  if (isEvaluationMatch(evaluation.positiveAnswers, answer)) {
    return 1;
  }

  if (answer.id === "partial") {
    return 0.5;
  }

  if (isEvaluationMatch(evaluation.needsAdviceAnswers, answer)) {
    return 0;
  }

  return answer.score || 0;
}

function getResultText(config, percentage) {
  var key;
  var range;

  for (key in config.resultTexts) {
    if (Object.prototype.hasOwnProperty.call(config.resultTexts, key)) {
      range = config.resultTexts[key];
      if (percentage >= range.min && percentage <= range.max) {
        return range.text;
      }
    }
  }

  return "";
}

function getTopicsByEvaluation(config, evaluationKey) {
  var topics = [];
  var index;
  var question;
  var answer;
  var evaluation;

  for (index = 0; index < config.questions.length; index += 1) {
    question = config.questions[index];
    answer = getAnswerById(config, state.answersByQuestionId[String(question.id)]);
    evaluation = getQuestionEvaluation(question);

    if (answer && isEvaluationMatch(evaluation[evaluationKey], answer)) {
      topics.push({
        topic: question.topic,
        question: question.question,
        answerLabel: getAnswerLabel(config, state.answersByQuestionId[String(question.id)]),
      });
    }
  }

  return topics;
}

function getQuestionEvaluation(question) {
  return (
    question.evaluation || {
      positiveAnswers: ["Ja", "yes"],
      needsAdviceAnswers: ["Teilweise", "partial", "Nein", "no"],
    }
  );
}

function isEvaluationMatch(answerList, answer) {
  answerList = answerList || [];
  return answerList.indexOf(answer.label) !== -1 || answerList.indexOf(answer.id) !== -1;
}

function createTopicList(title, description, items) {
  var section = createElement("section", { className: "topic-card" });
  var list;
  var index;

  appendChildren(section, [
    createElement("h2", { text: title }),
    createElement("p", { className: "card-description", text: description }),
  ]);

  if (!items.length) {
    return section;
  }

  list = createElement("ul", { className: "topic-list" });
  for (index = 0; index < items.length; index += 1) {
    appendChildren(list, [createTopicListItem(items[index])]);
  }
  appendChildren(section, [list]);

  return section;
}

function createTopicListItem(item) {
  var listItem = createElement("li");

  appendChildren(listItem, [
    createElement("strong", { text: item.topic }),
    createElement("span", { text: item.answerLabel }),
  ]);

  return listItem;
}

function createBenefitsSection(config) {
  var section = createElement("section", {
    className: "benefits-section",
    attributes: { "aria-labelledby": "benefits-title" },
  });
  var list = createElement("ul", { className: "benefits-list" });
  var index;

  appendChildren(section, [
    createElement("h2", {
      text: "Vorteile einer Gewerkschaftsmitgliedschaft",
      attributes: { id: "benefits-title" },
    }),
  ]);

  for (index = 0; index < config.benefits.length; index += 1) {
    appendChildren(list, [createElement("li", { text: config.benefits[index] })]);
  }
  appendChildren(section, [list]);

  return section;
}

function createClosingSection(config) {
  var section = createElement("section", {
    className: "closing-section",
    attributes: { id: "mitgliedschaft" },
  });

  appendChildren(section, [
    createElement("p", {
      className: "closing-message",
      text: config.closingText,
    }),
    createPrintControls(),
  ]);

  return section;
}

function createPrintControls() {
  var controls = createElement("div", { className: "print-controls" });
  var title = createElement("h2", {
    className: "print-controls-title",
    text: "Ergebnis speichern",
  });
  var hint = createElement("p", {
    className: "print-hint",
    text: "Trag deinen Namen ein und speichere dein Ergebnis als PDF oder drucke es aus.",
  });
  var fieldGroup = createElement("div", { className: "field-group" });
  var label = createElement("label", {
    text: "Dein Name",
    attributes: { for: "participant-name" },
  });
  var input = createElement("input", {
    attributes: {
      id: "participant-name",
      name: "participant-name",
      type: "text",
      autocomplete: "name",
      maxlength: "80",
    },
  });
  var actions = createElement("div", { className: "result-actions" });
  var printButton = createElement("button", {
    className: "primary-button print-button",
    text: "PDF erstellen",
    attributes: { type: "button" },
  });
  var restartButton = createElement("button", {
    className: "restart-button",
    text: "Check neu starten",
    attributes: { type: "button" },
  });

  input.value = state.participantName;

  input.addEventListener("input", function () {
    state.participantName = input.value;
    updatePrintName(input.value);
  });
  printButton.addEventListener("click", function () {
    state.participantName = input.value;
    updatePrintName(input.value);
    window.print();
  });
  restartButton.addEventListener("click", restartCheck);

  appendChildren(fieldGroup, [label, input]);
  appendChildren(actions, [printButton, restartButton]);
  appendChildren(controls, [title, hint, fieldGroup, actions]);
  return controls;
}

function updatePrintName(value) {
  var printName = document.querySelector("#print-name-value");
  var name = value || "";

  if (!printName) {
    return;
  }

  printName.textContent = name.replace(/^\s+|\s+$/g, "") || getPrintableName();
}

function getPrintableName() {
  return state.participantName.replace(/^\s+|\s+$/g, "") || "____________________";
}

function restartCheck() {
  state.currentQuestionIndex = 0;
  state.answersByQuestionId = {};
  state.participantName = "";
  updatePrintName("");
  renderStartScreen();
}

function getAnswerLabel(config, answerId) {
  var answer = getAnswerById(config, answerId);
  return answer ? answer.label : "";
}

function getAnswerById(config, answerId) {
  var index;

  for (index = 0; index < config.answers.length; index += 1) {
    if (config.answers[index].id === answerId) {
      return config.answers[index];
    }
  }

  return null;
}

function safeFocus(element) {
  if (!element || typeof element.focus !== "function") {
    return;
  }

  try {
    element.focus({ preventScroll: true });
  } catch (error) {
    element.focus();
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatDate(date) {
  var day = String(date.getDate());
  var month = String(date.getMonth() + 1);
  var year = String(date.getFullYear());

  if (day.length < 2) {
    day = "0" + day;
  }

  if (month.length < 2) {
    month = "0" + month;
  }

  return day + "." + month + "." + year;
}

function showStartupError(error) {
  var target = appRoot || document.querySelector("#app");
  var message = error && error.message ? error.message : String(error);
  var html =
    '<div class="error-box" role="alert">' +
    '<strong>Der Lehrlings-Check konnte nicht geladen werden.</strong>' +
    "<span>" +
    escapeHtml(message) +
    "</span>" +
    "</div>";

  if (target) {
    target.innerHTML = html;
    return;
  }

  document.body.innerHTML =
    '<main class="app-main"><section class="shell app-surface">' +
    html +
    "</section></main>";
}

function registerServiceWorker() {
  var isSecureOrigin =
    window.location.protocol === "https:" ||
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  if (!("serviceWorker" in navigator) || !isSecureOrigin) {
    return;
  }

  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./service-worker.js").catch(function (error) {
      if (window.console && typeof window.console.warn === "function") {
        window.console.warn("Service Worker konnte nicht registriert werden.", error);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", initApp);
registerServiceWorker();
