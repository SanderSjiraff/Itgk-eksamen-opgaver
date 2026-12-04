"use strict";

const Core = (() => {
  const round = n => Math.round(n * 100) / 100;
  const total = questions => round(questions.reduce((sum, q) => sum + q.points, 0));
  const norm = value => String(value ?? "").trim();
  const attempted = answer => Array.isArray(answer) ? answer.some(value => norm(value)) : Boolean(norm(answer));
  const types = { rows: "Svarfelt", fill: "Kodeutfylling", order: "Kodelinjer", multi: "Flere valg", code: "Programmering", manual: "Egenvurdering" };
  const examSections = [
    { type: "fill", count: 6, points: 5, label: "kodeutfylling" },
    { type: "rows", count: 8, points: 5, label: "kortsvar" },
    { type: "code", count: 5, points: 6, label: "programmering" }
  ];

  function evaluate(question, answer, selfScore) {
    if (question.type === "manual" || question.type === "code") {
      if (!attempted(answer)) return { earned: 0, parts: [], pending: false };
      if (typeof selfScore !== "number" || !Number.isFinite(selfScore)) return { earned: 0, parts: [], pending: true };
      return { earned: round(Math.max(0, Math.min(question.points, selfScore))), parts: [], pending: false };
    }
    const values = Array.isArray(answer) ? answer : [];
    if (question.type === "multi") {
      const parts = question.options.map((_, index) => ({
        label: question.options[index], given: values.includes(String(index)) ? "Valgt" : "Ikke valgt",
        expected: question.correct.includes(index) ? "Valgt" : "Ikke valgt",
        correct: values.includes(String(index)) === question.correct.includes(index)
      }));
      return { earned: parts.every(part => part.correct) ? question.points : 0, parts, pending: false };
    }
    const parts = question.rows.map((row, index) => {
      const accepted = Array.isArray(row.answer) ? row.answer : [row.answer];
      const given = norm(values[index]);
      return { label: row.label, given, expected: accepted[0], correct: given !== "" && accepted.map(norm).includes(given) };
    });
    return { earned: attempted(values) ? round(question.points * parts.filter(part => part.correct).length / parts.length) : 0, parts, pending: false };
  }

  function summarize(questions, answers = {}, selfScores = {}) {
    const result = { earned: 0, pending: 0, reviewed: 0, answered: 0, topics: {} };
    for (const question of questions) {
      const answer = answers[question.id];
      const grade = evaluate(question, answer, selfScores[question.id]);
      if (attempted(answer)) result.answered += 1;
      const topic = result.topics[question.topic] ??= { earned: 0, points: 0, pending: 0 };
      topic.earned += grade.earned;
      topic.points += question.points;
      result.earned += grade.earned;
      if (grade.pending) {
        result.pending += question.points;
        topic.pending += question.points;
      } else {
        result.reviewed += question.points;
      }
    }
    return { ...result, earned: round(result.earned), pending: round(result.pending), max: total(questions) };
  }

  function shuffle(items, random = Math.random) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const other = Math.floor(random() * (index + 1));
      [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }

  function topicSet(questions, topics, size, previous = [], random = Math.random) {
    const groups = topics.map(topic => {
      const candidates = questions.filter(q => q.topic === topic);
      return [...shuffle(candidates.filter(q => !previous.includes(q.id)), random),
        ...shuffle(candidates.filter(q => previous.includes(q.id)), random)];
    });
    const result = [];
    while (groups.some(group => group.length) && result.length < size) {
      for (const group of groups) {
        if (group.length && result.length < size) result.push(group.shift());
      }
    }
    return result;
  }

  function newExam(questions, previous = [], random = Math.random) {
    const previousIds = new Set(previous);
    const ordered = shuffle(questions, random).sort((a,b) => Number(previousIds.has(a.id)) - Number(previousIds.has(b.id)));
    const selected = [];
    const families = new Set();
    const usedTopics = new Map();
    function pick(pool, count, points) {
      const available = [...pool];
      while (available.length && count > 0) {
        available.sort((a,b) => (usedTopics.get(a.topic) ?? 0) - (usedTopics.get(b.topic) ?? 0));
        const next = available.shift();
        const family = next.family ?? next.id;
        if (families.has(family)) continue;
        families.add(family);
        usedTopics.set(next.topic, (usedTopics.get(next.topic) ?? 0) + 1);
        selected.push({...next, points});
        count -= 1;
      }
    }
    for (const {type,count,points} of examSections) {
      pick(ordered.filter(q => q.type === type || (type === "rows" && q.type === "multi")), count, points);
    }
    if (selected.length !== 19) throw new Error("Oppgavebanken har for få ulike oppgaver til en full prøveeksamen.");
    return selected;
  }

  return { round, total, attempted, types, examSections, evaluate, summarize, topicSet, newExam };
})();
if (typeof module !== "undefined") module.exports = Core;
