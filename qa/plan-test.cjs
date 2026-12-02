"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/lib/adventure/catalog.json
var catalog_default = { version: "adventure-2d8931bc1f34f99f7334b91b9b9d4325fae766349b252a050b5154950dca9153", semanticHash: "2d8931bc1f34f99f7334b91b9b9d4325fae766349b252a050b5154950dca9153", sourceDeployment: "dpl_2RwCGPYyAnF63RL2eKbsZjk9EFKb", data: { en: { maps: [[{ id: "hello", name: "\u0645\u064A\u0646\u0627\u0621 \u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u0627\u0644\u0644\u0642\u0627\u0621", en: "Letters and hello", icon: "\u2600", color: "#e9b251", x: 11, y: 68, goal: "\u062A\u0643\u062A\u0634\u0641 \u0627\u0644\u062D\u0631\u0648\u0641 \u0627\u0644\u0643\u0628\u064A\u0631\u0629 \u0648\u0627\u0644\u0635\u063A\u064A\u0631\u0629\u060C \u0648\u062A\u062A\u0639\u0644\u0645 \u0627\u0644\u062A\u062D\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0631\u064A\u0641 \u0628\u0627\u0644\u0627\u0633\u0645.", vocab: [["Hello!", "\u0623\u0647\u0644\u064B\u0627"], ["Goodbye!", "\u0645\u0639 \u0627\u0644\u0633\u0644\u0627\u0645\u0629"], ["What is your name?", "\u0645\u0627 \u0627\u0633\u0645\u0643\u061F"], ["My name is Nora.", "\u0627\u0633\u0645\u064A \u0646\u0648\u0631\u0627."], ["friend", "\u0635\u062F\u064A\u0642"], ["Hi, Nora!", "\u0623\u0647\u0644\u064B\u0627 \u064A\u0627 \u0646\u0648\u0631\u0627!"]], tasks: [{ id: "alpha-A-shape", type: "letter-pair", chapter: "letters-a-e", prompt: "Match A with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "a", upper: "A", options: ["m", "a", "f"] }, { id: "alpha-A-word", type: "letter-word", chapter: "letters-a-e", prompt: "Find a in apple.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "apple", upper: "A", answer: "0" }, { id: "alpha-B-shape", type: "letter-pair", chapter: "letters-a-e", prompt: "Match B with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "b", upper: "B", options: ["o", "b", "h"] }, { id: "alpha-B-word", type: "letter-word", chapter: "letters-a-e", prompt: "Find b in ball.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "ball", upper: "B", answer: "0" }, { id: "alpha-C-shape", type: "letter-pair", chapter: "letters-a-e", prompt: "Match C with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "c", upper: "C", options: ["o", "c", "h"] }, { id: "alpha-C-word", type: "letter-word", chapter: "letters-a-e", prompt: "Find c in cat.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "cat", upper: "C", answer: "0" }, { id: "alpha-D-shape", type: "letter-pair", chapter: "letters-a-e", prompt: "Match D with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "d", upper: "D", options: ["s", "d", "j"] }, { id: "alpha-D-word", type: "letter-word", chapter: "letters-a-e", prompt: "Find d in dog.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "dog", upper: "D", answer: "0" }, { id: "alpha-E-shape", type: "letter-pair", chapter: "letters-a-e", prompt: "Match E with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "e", upper: "E", options: ["q", "e", "j"] }, { id: "alpha-E-word", type: "letter-word", chapter: "letters-a-e", prompt: "Find e in egg.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "egg", upper: "E", answer: "0" }, { id: "alpha-F-shape", type: "letter-pair", chapter: "letters-f-j", prompt: "Match F with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "f", upper: "F", options: ["r", "f", "k"] }, { id: "alpha-F-word", type: "letter-word", chapter: "letters-f-j", prompt: "Find f in fish.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "fish", upper: "F", answer: "0" }, { id: "alpha-G-shape", type: "letter-pair", chapter: "letters-f-j", prompt: "Match G with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "g", upper: "G", options: ["s", "g", "l"] }, { id: "alpha-G-word", type: "letter-word", chapter: "letters-f-j", prompt: "Find g in goat.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "goat", upper: "G", answer: "0" }, { id: "alpha-H-shape", type: "letter-pair", chapter: "letters-f-j", prompt: "Match H with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "h", upper: "H", options: ["t", "h", "m"] }, { id: "alpha-H-word", type: "letter-word", chapter: "letters-f-j", prompt: "Find h in hat.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "hat", upper: "H", answer: "0" }, { id: "alpha-I-shape", type: "letter-pair", chapter: "letters-f-j", prompt: "Match I with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "i", upper: "I", options: ["u", "i", "n"] }, { id: "alpha-I-word", type: "letter-word", chapter: "letters-f-j", prompt: "Find i in insect.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "insect", upper: "I", answer: "0" }, { id: "alpha-J-shape", type: "letter-pair", chapter: "letters-f-j", prompt: "Match J with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "j", upper: "J", options: ["v", "j", "o"] }, { id: "alpha-J-word", type: "letter-word", chapter: "letters-f-j", prompt: "Find j in jam.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "jam", upper: "J", answer: "0" }, { id: "alpha-K-shape", type: "letter-pair", chapter: "letters-k-o", prompt: "Match K with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "k", upper: "K", options: ["w", "k", "p"] }, { id: "alpha-K-word", type: "letter-word", chapter: "letters-k-o", prompt: "Find k in kite.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "kite", upper: "K", answer: "0" }, { id: "alpha-L-shape", type: "letter-pair", chapter: "letters-k-o", prompt: "Match L with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "l", upper: "L", options: ["x", "l", "q"] }, { id: "alpha-L-word", type: "letter-word", chapter: "letters-k-o", prompt: "Find l in lion.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "lion", upper: "L", answer: "0" }, { id: "alpha-M-shape", type: "letter-pair", chapter: "letters-k-o", prompt: "Match M with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "m", upper: "M", options: ["y", "m", "r"] }, { id: "alpha-M-word", type: "letter-word", chapter: "letters-k-o", prompt: "Find m in moon.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "moon", upper: "M", answer: "0" }, { id: "alpha-N-shape", type: "letter-pair", chapter: "letters-k-o", prompt: "Match N with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "n", upper: "N", options: ["z", "n", "s"] }, { id: "alpha-N-word", type: "letter-word", chapter: "letters-k-o", prompt: "Find n in nest.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "nest", upper: "N", answer: "0" }, { id: "alpha-O-shape", type: "letter-pair", chapter: "letters-k-o", prompt: "Match O with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "o", upper: "O", options: ["a", "o", "t"] }, { id: "alpha-O-word", type: "letter-word", chapter: "letters-k-o", prompt: "Find o in orange.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "orange", upper: "O", answer: "0" }, { id: "alpha-P-shape", type: "letter-pair", chapter: "letters-p-t", prompt: "Match P with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "p", upper: "P", options: ["g", "p", "x"] }, { id: "alpha-P-word", type: "letter-word", chapter: "letters-p-t", prompt: "Find p in pen.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "pen", upper: "P", answer: "0" }, { id: "alpha-Q-shape", type: "letter-pair", chapter: "letters-p-t", prompt: "Match Q with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "q", upper: "Q", options: ["h", "q", "y"] }, { id: "alpha-Q-word", type: "letter-word", chapter: "letters-p-t", prompt: "Find q in queen.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "queen", upper: "Q", answer: "0" }, { id: "alpha-R-shape", type: "letter-pair", chapter: "letters-p-t", prompt: "Match R with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "r", upper: "R", options: ["d", "r", "w"] }, { id: "alpha-R-word", type: "letter-word", chapter: "letters-p-t", prompt: "Find r in rabbit.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "rabbit", upper: "R", answer: "0" }, { id: "alpha-S-shape", type: "letter-pair", chapter: "letters-p-t", prompt: "Match S with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "s", upper: "S", options: ["e", "s", "x"] }, { id: "alpha-S-word", type: "letter-word", chapter: "letters-p-t", prompt: "Find s in sun.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "sun", upper: "S", answer: "0" }, { id: "alpha-T-shape", type: "letter-pair", chapter: "letters-p-t", prompt: "Match T with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "t", upper: "T", options: ["f", "t", "y"] }, { id: "alpha-T-word", type: "letter-word", chapter: "letters-p-t", prompt: "Find t in table.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "table", upper: "T", answer: "0" }, { id: "alpha-U-shape", type: "letter-pair", chapter: "letters-u-z", prompt: "Match U with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "u", upper: "U", options: ["g", "u", "z"] }, { id: "alpha-U-word", type: "letter-word", chapter: "letters-u-z", prompt: "Find u in umbrella.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "umbrella", upper: "U", answer: "0" }, { id: "alpha-V-shape", type: "letter-pair", chapter: "letters-u-z", prompt: "Match V with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "v", upper: "V", options: ["h", "v", "a"] }, { id: "alpha-V-word", type: "letter-word", chapter: "letters-u-z", prompt: "Find v in van.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "van", upper: "V", answer: "0" }, { id: "alpha-W-shape", type: "letter-pair", chapter: "letters-u-z", prompt: "Match W with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "w", upper: "W", options: ["i", "w", "b"] }, { id: "alpha-W-word", type: "letter-word", chapter: "letters-u-z", prompt: "Find w in window.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "window", upper: "W", answer: "0" }, { id: "alpha-X-shape", type: "letter-pair", chapter: "letters-u-z", prompt: "Match X with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "x", upper: "X", options: ["j", "x", "c"] }, { id: "alpha-X-word", type: "letter-word", chapter: "letters-u-z", prompt: "Find x in box.", ar: "\u0627\u0644\u062D\u0631\u0641 x \u0647\u0646\u0627 \u0641\u064A \u0622\u062E\u0631 \u0643\u0644\u0645\u0629 box\u060C \u0645\u0634 \u0641\u064A \u0623\u0648\u0644\u0647\u0627.", word: "box", upper: "X", answer: "2" }, { id: "alpha-Y-shape", type: "letter-pair", chapter: "letters-u-z", prompt: "Match Y with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "y", upper: "Y", options: ["k", "y", "d"] }, { id: "alpha-Y-word", type: "letter-word", chapter: "letters-u-z", prompt: "Find y in yellow.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "yellow", upper: "Y", answer: "0" }, { id: "alpha-Z-shape", type: "letter-pair", chapter: "letters-u-z", prompt: "Match Z with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0631\u0643\u0651\u0628\u0647\u0627 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "z", upper: "Z", options: ["l", "z", "e"] }, { id: "alpha-Z-word", type: "letter-word", chapter: "letters-u-z", prompt: "Find z in zebra.", ar: "\u0627\u0644\u0645\u0633 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629\u060C \u0648\u0631\u0643\u0651\u0628\u0647 \u0639\u0644\u0649 \u0644\u0648\u062D\u0629 \u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641.", word: "zebra", upper: "Z", answer: "0" }, { id: "h1", type: "choice", prompt: "Nora arrives at the harbour. What do you say?", ar: "\u0646\u0648\u0631\u0627 \u0648\u0635\u0644\u062A \u0627\u0644\u0645\u064A\u0646\u0627\u0621. \u062A\u062D\u064A\u0651\u064A\u0647\u0627 \u0628\u0625\u064A\u0647\u061F", answer: "Hello!", options: ["Goodbye!", "Hello!", "Thank you!"], scene: "wave" }, { id: "h2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "Hello!", options: ["Goodbye!", "Hello!", "My name is Nora."], spoken: "Hello!", listening: true }, { id: "h3", type: "choice", prompt: "Nora is leaving. What do you say?", ar: "\u0646\u0648\u0631\u0627 \u0647\u062A\u0645\u0634\u064A. \u062A\u0642\u0648\u0644 \u0625\u064A\u0647\u061F", answer: "Goodbye!", options: ["Hello!", "Goodbye!", "My name is Nora."], scene: "bye" }, { id: "h4", type: "order", prompt: "Introduce Nora.", ar: "\u0631\u062A\u0651\u0628 \u0643\u0644\u0627\u0645 \u0646\u0648\u0631\u0627 \u0639\u0634\u0627\u0646 \u062A\u0639\u0631\u0651\u0641 \u0646\u0641\u0633\u0647\u0627.", words: ["Nora.", "is", "My", "name"], answer: "My name is Nora." }, { id: "h5", type: "choice", prompt: "My name is Omar. Which question did Omar answer?", ar: "\u0639\u0645\u0631 \u0642\u0627\u0644 \u0627\u0633\u0645\u0647. \u0643\u0627\u0646 \u0628\u064A\u0631\u062F \u0639\u0644\u0649 \u0633\u0624\u0627\u0644 \u0625\u064A\u0647\u061F", answer: "What is your name?", options: ["How old are you?", "What is your name?", "What colour is it?"] }, { id: "h6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "Goodbye!", options: ["Hello!", "Goodbye!", "friend"], spoken: "Goodbye!", listening: true }, { id: "h7", type: "order", prompt: "Ask your new friend their name.", ar: "\u0631\u062A\u0651\u0628 \u0633\u0624\u0627\u0644 \u062A\u0639\u0631\u0641 \u0628\u064A\u0647 \u0627\u0633\u0645 \u0635\u062F\u064A\u0642\u0643.", words: ["name?", "your", "What", "is"], answer: "What is your name?" }, { id: "h8", type: "choice", prompt: "Nora says: Hello! Choose a friendly reply.", ar: "\u0646\u0648\u0631\u0627 \u0628\u062A\u062D\u064A\u0651\u064A\u0643. \u0627\u062E\u062A\u0627\u0631 \u0631\u062F \u0645\u0646\u0627\u0633\u0628.", answer: "Hi, Nora!", options: ["Goodbye, Nora!", "Hi, Nora!", "I am seven."] }], chapters: [{ id: "letters-a-e", name: "A\u2013E", goal: "\u062A\u0631\u0628\u0637 \u0634\u0643\u0644 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0643\u0628\u064A\u0631 \u0628\u0627\u0644\u0635\u063A\u064A\u0631 \u0648\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0643\u0644\u0645\u0629 \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u064A\u0647.", taskIds: ["alpha-A-shape", "alpha-A-word", "alpha-B-shape", "alpha-B-word", "alpha-C-shape", "alpha-C-word", "alpha-D-shape", "alpha-D-word", "alpha-E-shape", "alpha-E-word"], vocab: [["A", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["apple", "\u062A\u0641\u0627\u062D\u0629"], ["B", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["ball", "\u0643\u0631\u0629"], ["C", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["cat", "\u0642\u0637\u0629"], ["D", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["dog", "\u0643\u0644\u0628"], ["E", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["egg", "\u0628\u064A\u0636\u0629"]] }, { id: "letters-f-j", name: "F\u2013J", goal: "\u062A\u0631\u0628\u0637 \u0634\u0643\u0644 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0643\u0628\u064A\u0631 \u0628\u0627\u0644\u0635\u063A\u064A\u0631 \u0648\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0643\u0644\u0645\u0629 \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u064A\u0647.", taskIds: ["alpha-F-shape", "alpha-F-word", "alpha-G-shape", "alpha-G-word", "alpha-H-shape", "alpha-H-word", "alpha-I-shape", "alpha-I-word", "alpha-J-shape", "alpha-J-word"], vocab: [["F", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["fish", "\u0633\u0645\u0643\u0629"], ["G", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["goat", "\u0645\u0627\u0639\u0632"], ["H", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["hat", "\u0642\u0628\u0639\u0629"], ["I", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["insect", "\u062D\u0634\u0631\u0629"], ["J", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["jam", "\u0645\u0631\u0628\u0651\u0649"]] }, { id: "letters-k-o", name: "K\u2013O", goal: "\u062A\u0631\u0628\u0637 \u0634\u0643\u0644 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0643\u0628\u064A\u0631 \u0628\u0627\u0644\u0635\u063A\u064A\u0631 \u0648\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0643\u0644\u0645\u0629 \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u064A\u0647.", taskIds: ["alpha-K-shape", "alpha-K-word", "alpha-L-shape", "alpha-L-word", "alpha-M-shape", "alpha-M-word", "alpha-N-shape", "alpha-N-word", "alpha-O-shape", "alpha-O-word"], vocab: [["K", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["kite", "\u0637\u0627\u0626\u0631\u0629 \u0648\u0631\u0642\u064A\u0629"], ["L", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["lion", "\u0623\u0633\u062F"], ["M", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["moon", "\u0642\u0645\u0631"], ["N", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["nest", "\u0639\u0634"], ["O", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["orange", "\u0628\u0631\u062A\u0642\u0627\u0644\u0629"]] }, { id: "letters-p-t", name: "P\u2013T", goal: "\u062A\u0631\u0628\u0637 \u0634\u0643\u0644 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0643\u0628\u064A\u0631 \u0628\u0627\u0644\u0635\u063A\u064A\u0631 \u0648\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0643\u0644\u0645\u0629 \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u064A\u0647.", taskIds: ["alpha-P-shape", "alpha-P-word", "alpha-Q-shape", "alpha-Q-word", "alpha-R-shape", "alpha-R-word", "alpha-S-shape", "alpha-S-word", "alpha-T-shape", "alpha-T-word"], vocab: [["P", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["pen", "\u0642\u0644\u0645"], ["Q", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["queen", "\u0645\u0644\u0643\u0629"], ["R", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["rabbit", "\u0623\u0631\u0646\u0628"], ["S", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["sun", "\u0634\u0645\u0633"], ["T", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["table", "\u0637\u0627\u0648\u0644\u0629"]] }, { id: "letters-u-z", name: "U\u2013Z", goal: "\u062A\u0631\u0628\u0637 \u0634\u0643\u0644 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0643\u0628\u064A\u0631 \u0628\u0627\u0644\u0635\u063A\u064A\u0631 \u0648\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0643\u0644\u0645\u0629 \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u064A\u0647.", taskIds: ["alpha-U-shape", "alpha-U-word", "alpha-V-shape", "alpha-V-word", "alpha-W-shape", "alpha-W-word", "alpha-X-shape", "alpha-X-word", "alpha-Y-shape", "alpha-Y-word", "alpha-Z-shape", "alpha-Z-word"], vocab: [["U", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["umbrella", "\u0645\u0638\u0644\u0651\u0629"], ["V", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["van", "\u0634\u0627\u062D\u0646\u0629 \u0635\u063A\u064A\u0631\u0629"], ["W", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["window", "\u0646\u0627\u0641\u0630\u0629"], ["X", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["box", "\u0635\u0646\u062F\u0648\u0642"], ["Y", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["yellow", "\u0623\u0635\u0641\u0631"], ["Z", "\u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641\u060C \u0645\u0634 \u0635\u0648\u062A\u0647 \u062C\u0648\u0647 \u0627\u0644\u0643\u0644\u0645\u0629"], ["zebra", "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A"]] }, { id: "greetings", name: "Hello, friend!", goal: "\u062A\u062D\u064A\u0651\u064A \u0635\u062F\u064A\u0642\u064B\u0627 \u0648\u062A\u0639\u0631\u0651\u0641 \u0646\u0641\u0633\u0643.", taskIds: ["h1", "h2", "h3", "h4", "h5", "h6", "h7", "h8"], vocab: [["Hello!", "\u0623\u0647\u0644\u064B\u0627"], ["Goodbye!", "\u0645\u0639 \u0627\u0644\u0633\u0644\u0627\u0645\u0629"], ["What is your name?", "\u0645\u0627 \u0627\u0633\u0645\u0643\u061F"], ["My name is Nora.", "\u0627\u0633\u0645\u064A \u0646\u0648\u0631\u0627."], ["friend", "\u0635\u062F\u064A\u0642"], ["Hi, Nora!", "\u0623\u0647\u0644\u064B\u0627 \u064A\u0627 \u0646\u0648\u0631\u0627!"]] }] }, { id: "numbers", name: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0623\u0639\u062F\u0627\u062F", en: "Count with me", icon: "\u2726", color: "#edbd68", x: 48, y: 69, goal: "\u062A\u0639\u062F\u0651 \u0645\u0646 \u0661 \u0625\u0644\u0649 \u0661\u0660 \u0648\u062A\u0641\u0647\u0645 \u0633\u0624\u0627\u0644 \u0627\u0644\u0633\u0646\u0651.", vocab: [["one \xB7 two \xB7 three", "\u0661 \xB7 \u0662 \xB7 \u0663"], ["four \xB7 five \xB7 six", "\u0664 \xB7 \u0665 \xB7 \u0666"], ["seven \xB7 eight \xB7 nine \xB7 ten", "\u0667 \xB7 \u0668 \xB7 \u0669 \xB7 \u0661\u0660"], ["How old are you?", "\u0643\u0645 \u0639\u0645\u0631\u0643\u061F"], ["I am seven.", "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u064A\u0646."]], tasks: [{ id: "n1", type: "load", prompt: "Load three stars.", ar: "\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0645\u0646 \u0627\u0644\u0646\u062C\u0648\u0645\u060C \u062B\u0645 \u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0637\u0627\u0631.", answer: 3 }, { id: "n2", type: "load", prompt: "Load five stars.", ar: "\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0645\u0646 \u0627\u0644\u0646\u062C\u0648\u0645\u060C \u062B\u0645 \u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0637\u0627\u0631.", answer: 5 }, { id: "n3", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "8", options: ["6", "8", "10"], spoken: "eight", listening: true }, { id: "n4", type: "load", prompt: "Load two stars.", ar: "\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0645\u0646 \u0627\u0644\u0646\u062C\u0648\u0645\u060C \u062B\u0645 \u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0637\u0627\u0631.", answer: 2 }, { id: "n5", type: "choice", prompt: "Omar says: I am seven. How old is Omar?", ar: "\u0639\u0645\u0631 \u0642\u0627\u0644: I am seven. \u0627\u062E\u062A\u0627\u0631 \u0639\u0645\u0631\u0647.", answer: "7", options: ["5", "7", "9"] }, { id: "n6", type: "order", prompt: "Nora is six. Introduce her age.", ar: "\u0646\u0648\u0631\u0627 \u0639\u0646\u062F\u0647\u0627 \u0633\u062A \u0633\u0646\u064A\u0646. \u0631\u062A\u0651\u0628 \u062C\u0645\u0644\u062A\u0647\u0627.", words: ["six.", "am", "I"], answer: "I am six." }, { id: "n7", type: "load", prompt: "Load ten stars.", ar: "\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0645\u0646 \u0627\u0644\u0646\u062C\u0648\u0645\u060C \u062B\u0645 \u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0637\u0627\u0631.", answer: 10 }, { id: "n8", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "4", options: ["4", "5", "9"], spoken: "four", listening: true }] }, { id: "family", name: "\u0628\u064A\u062A \u0627\u0644\u0623\u0635\u062F\u0642\u0627\u0621", en: "Meet the family", icon: "\u2302", color: "#e7a876", x: 47, y: 37, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0623\u0633\u0631\u0629 \u0645\u0646 \u0642\u0635\u0629 \u062E\u064A\u0627\u0644\u064A\u0629.", vocab: [["mother \xB7 father", "\u0623\u0645 \xB7 \u0623\u0628"], ["sister \xB7 brother", "\u0623\u062E\u062A \xB7 \u0623\u062E"], ["grandmother \xB7 grandfather", "\u062C\u062F\u0651\u0629 \xB7 \u062C\u062F\u0651"], ["baby \xB7 family", "\u0637\u0641\u0644 \u0631\u0636\u064A\u0639 \xB7 \u0623\u0633\u0631\u0629"], ["This is my family.", "\u0647\u0630\u0647 \u0623\u0633\u0631\u062A\u064A."]], tasks: [{ id: "f1", type: "choice", prompt: "This is my mother. Choose the matching word.", ar: "\u0641\u064A \u0642\u0635\u0629 \u0646\u0648\u0631\u0627: \u062F\u064A \u0645\u0627\u0645\u0627. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0629.", answer: "mother", options: ["father", "mother", "brother"], scene: "mother" }, { id: "f2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "brother", options: ["sister", "brother", "baby"], spoken: "brother", listening: true }, { id: "f3", type: "choice", prompt: "Nora introduces her sister. Complete: This is my ___.", ar: "\u0646\u0648\u0631\u0627 \u0628\u062A\u0639\u0631\u0651\u0641 \u0623\u062E\u062A\u0647\u0627. \u0643\u0645\u0651\u0644 \u0643\u0644\u0627\u0645\u0647\u0627.", answer: "sister", options: ["grandfather", "father", "sister"], scene: "sister" }, { id: "f4", type: "order", prompt: "Introduce the family.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629.", words: ["family.", "is", "This", "my"], answer: "This is my family." }, { id: "f5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "grandmother", options: ["grandfather", "grandmother", "mother"], spoken: "grandmother", listening: true }, { id: "f6", type: "choice", prompt: "Omar says: This is my father. Who is he introducing?", ar: "\u0639\u0645\u0631 \u0642\u0627\u0644: This is my father. \u0628\u064A\u062A\u0643\u0644\u0645 \u0639\u0646 \u0645\u064A\u0646\u061F", answer: "\u0627\u0644\u0623\u0628", options: ["\u0627\u0644\u0623\u062E", "\u0627\u0644\u0623\u0628", "\u0627\u0644\u062C\u062F\u0651\u0629"] }, { id: "f7", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "baby", options: ["baby", "sister", "father"], spoken: "baby", listening: true }, { id: "f8", type: "choice", prompt: "Which word means \u062C\u062F\u0651?", ar: "\u0633\u0627\u0639\u062F \u0646\u0648\u0631\u0627 \u062A\u062D\u0637 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u062C\u062F\u0651 \u0641\u064A \u0645\u0643\u0627\u0646\u0647\u0627.", answer: "grandfather", options: ["grandmother", "grandfather", "brother"] }] }, { id: "colours", name: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646", en: "Paint the journey", icon: "\u273F", color: "#bba2f4", x: 66, y: 25, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0668 \u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0648\u0635\u0641 \u0644\u0648\u0646 \u0634\u064A\u0621.", vocab: [["red \xB7 blue", "\u0623\u062D\u0645\u0631 \xB7 \u0623\u0632\u0631\u0642"], ["green \xB7 yellow", "\u0623\u062E\u0636\u0631 \xB7 \u0623\u0635\u0641\u0631"], ["black \xB7 white", "\u0623\u0633\u0648\u062F \xB7 \u0623\u0628\u064A\u0636"], ["orange \xB7 pink", "\u0628\u0631\u062A\u0642\u0627\u0644\u064A \xB7 \u0648\u0631\u062F\u064A"], ["It is blue.", "\u0644\u0648\u0646\u0647 \u0623\u0632\u0631\u0642."]], tasks: [{ id: "c1", type: "paint", prompt: "Paint the sail red.", ar: "\u0644\u0648\u0651\u0646 \u0627\u0644\u0634\u0631\u0627\u0639 \u0628\u0627\u0644\u0623\u062D\u0645\u0631.", answer: "red", options: ["red", "blue", "green", "yellow"] }, { id: "c2", type: "paint", prompt: "Paint the sail blue.", ar: "\u0644\u0648\u0651\u0646 \u0627\u0644\u0634\u0631\u0627\u0639 \u0628\u0627\u0644\u0623\u0632\u0631\u0642.", answer: "blue", options: ["green", "pink", "blue", "white"] }, { id: "c3", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "yellow", options: ["green", "yellow", "orange"], spoken: "yellow", listening: true }, { id: "c4", type: "paint", prompt: "Paint the sail green.", ar: "\u0644\u0648\u0651\u0646 \u0627\u0644\u0634\u0631\u0627\u0639 \u0628\u0627\u0644\u0623\u062E\u0636\u0631.", answer: "green", options: ["black", "green", "orange", "pink"] }, { id: "c5", type: "choice", prompt: "What colour is the snow?", ar: "\u0627\u0644\u062B\u0644\u062C \u0644\u0648\u0646\u0647 \u0625\u064A\u0647\u061F", answer: "white", options: ["white", "black", "pink"], scene: "snow" }, { id: "c6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "orange", options: ["pink", "red", "orange"], spoken: "orange", listening: true }, { id: "c7", type: "order", prompt: "Say that it is pink.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0644\u0648\u0646\u0647 \u0648\u0631\u062F\u064A.", words: ["pink.", "is", "It"], answer: "It is pink." }, { id: "c8", type: "paint", prompt: "Paint the sail black.", ar: "\u0644\u0648\u0651\u0646 \u0627\u0644\u0634\u0631\u0627\u0639 \u0628\u0627\u0644\u0623\u0633\u0648\u062F.", answer: "black", options: ["white", "pink", "black", "blue"] }] }, { id: "body", name: "\u0645\u0631\u0635\u062F \u0627\u0644\u062D\u0631\u0643\u0629", en: "Move and discover", icon: "\u263E", color: "#91c7e8", x: 88, y: 14, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0623\u062C\u0632\u0627\u0621 \u0627\u0644\u062C\u0633\u0645 \u0648\u062A\u0641\u0647\u0645 \u0623\u0648\u0627\u0645\u0631 \u0628\u0633\u064A\u0637\u0629.", vocab: [["head \xB7 hair", "\u0631\u0623\u0633 \xB7 \u0634\u0639\u0631"], ["eye \xB7 ear \xB7 nose \xB7 mouth", "\u0639\u064A\u0646 \xB7 \u0623\u0630\u0646 \xB7 \u0623\u0646\u0641 \xB7 \u0641\u0645"], ["hand \xB7 arm", "\u064A\u062F \xB7 \u0630\u0631\u0627\u0639"], ["leg \xB7 foot", "\u0631\u062C\u0644 \xB7 \u0642\u062F\u0645"], ["Touch your head.", "\u0627\u0644\u0645\u0633 \u0631\u0623\u0633\u0643."]], tasks: [{ id: "b1", type: "body", prompt: "Touch the head.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0631\u0623\u0633 \u0627\u0644\u0634\u062E\u0635\u064A\u0629.", answer: "head" }, { id: "b2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "hand", options: ["foot", "hand", "eye"], spoken: "hand", listening: true }, { id: "b3", type: "body", prompt: "Touch the foot.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0642\u062F\u0645 \u0627\u0644\u0634\u062E\u0635\u064A\u0629.", answer: "foot" }, { id: "b4", type: "choice", prompt: "Which body part do you use to hear?", ar: "\u0628\u0646\u0633\u0645\u0639 \u0628\u0623\u0646\u0647\u064A \u062C\u0632\u0621\u061F", answer: "ear", options: ["eye", "ear", "nose"] }, { id: "b5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "nose", options: ["mouth", "hair", "nose"], spoken: "nose", listening: true }, { id: "b6", type: "order", prompt: "Ask your friend to touch their head.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0623\u0645\u0631. \u0645\u0645\u0643\u0646 \u062A\u0642\u0648\u0644\u0647 \u0648\u062A\u0639\u0645\u0644\u0647 \u0645\u0646 \u063A\u064A\u0631 \u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646.", words: ["head.", "your", "Touch"], answer: "Touch your head." }, { id: "b7", type: "choice", prompt: "Which word means \u0630\u0631\u0627\u0639?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0643\u0644\u0645\u0629 \u0630\u0631\u0627\u0639.", answer: "arm", options: ["leg", "arm", "mouth"] }, { id: "b8", type: "body", prompt: "Touch the hand.", ar: "\u0627\u062E\u062A\u0627\u0631 \u064A\u062F \u0627\u0644\u0634\u062E\u0635\u064A\u0629.", answer: "hand" }, { id: "r1", type: "choice", prompt: "A new friend arrives. Choose your greeting.", ar: "\u0635\u062F\u064A\u0642 \u062C\u062F\u064A\u062F \u0648\u0635\u0644. \u062A\u062D\u064A\u0651\u064A\u0647 \u0628\u0625\u064A\u0647\u061F", answer: "Hello!", options: ["Goodbye!", "Hello!", "I am six."], review: true }, { id: "r2", type: "order", prompt: "Introduce Omar.", ar: "\u0631\u062A\u0651\u0628 \u062A\u0639\u0631\u064A\u0641 \u0639\u0645\u0631 \u0628\u0646\u0641\u0633\u0647.", words: ["Omar.", "name", "My", "is"], answer: "My name is Omar.", review: true }, { id: "r3", type: "load", prompt: "Load six stars.", ar: "\u062D\u0645\u0651\u0644 \u0627\u0644\u0639\u062F\u062F \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0645\u0646 \u0627\u0644\u0646\u062C\u0648\u0645\u060C \u062B\u0645 \u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0637\u0627\u0631.", answer: 6, review: true }, { id: "r4", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "9", options: ["8", "9", "10"], spoken: "nine", listening: true, review: true }, { id: "r5", type: "choice", prompt: "Nora says: I am eight. How old is she?", ar: "\u0646\u0648\u0631\u0627 \u0642\u0627\u0644\u062A: I am eight. \u0639\u0646\u062F\u0647\u0627 \u0643\u0627\u0645 \u0633\u0646\u0629\u061F", answer: "8", options: ["6", "8", "10"], review: true }, { id: "r6", type: "choice", prompt: "Which word means \u0623\u062E\u062A?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0643\u0644\u0645\u0629 \u0623\u062E\u062A.", answer: "sister", options: ["mother", "sister", "brother"], review: true }, { id: "r7", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "grandfather", options: ["grandmother", "father", "grandfather"], spoken: "grandfather", listening: true, review: true }, { id: "r8", type: "paint", prompt: "Paint the sail pink.", ar: "\u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0644\u0648\u0646 \u0627\u0644\u0634\u0631\u0627\u0639.", answer: "pink", options: ["blue", "pink", "white", "red"], review: true }, { id: "r9", type: "body", prompt: "Touch the head.", ar: "\u0627\u0642\u0631\u0623 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u060C \u062B\u0645 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0643\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0634\u062E\u0635\u064A\u0629.", answer: "head", review: true }, { id: "r10", type: "order", prompt: "Say goodbye to your friends.", ar: "\u0631\u062A\u0651\u0628 \u0643\u0644\u0645\u0629 \u0627\u0644\u0648\u062F\u0627\u0639.", words: ["friends!", "Goodbye,"], answer: "Goodbye, friends!", review: true }] }], [{ id: "home-rooms", name: "\u0645\u0641\u0627\u062A\u064A\u062D \u0627\u0644\u0628\u064A\u062A", en: "Rooms in the house", color: "#e9b251", x: 29, y: 66, goal: "\u062A\u0631\u0628\u0637 \u0623\u0633\u0645\u0627\u0621 \u063A\u0631\u0641 \u0627\u0644\u0628\u064A\u062A \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627 \u0641\u064A \u0642\u0635\u0629 \u0648\u0627\u0636\u062D\u0629.", vocab: [["house", "\u0628\u064A\u062A"], ["bedroom", "\u063A\u0631\u0641\u0629 \u0646\u0648\u0645"], ["kitchen", "\u0645\u0637\u0628\u062E"], ["bathroom", "\u062D\u0645\u0651\u0627\u0645"], ["living room", "\u063A\u0631\u0641\u0629 \u0645\u0639\u064A\u0634\u0629"], ["This is the kitchen.", "\u0647\u0630\u0627 \u0627\u0644\u0645\u0637\u0628\u062E."]], tasks: [{ id: "hr1", type: "scene", prompt: "Find the kitchen.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0637\u0628\u062E \u0641\u064A \u0628\u064A\u062A \u0627\u0644\u0623\u0633\u062F.", answer: "kitchen", targets: ["bedroom", "kitchen", "bathroom", "living room"], scene: "rooms" }, { id: "hr2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "bedroom", options: ["bedroom", "bathroom", "kitchen"], spoken: "bedroom", listening: true }, { id: "hr3", type: "scene", prompt: "Find the bathroom.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062D\u0645\u0651\u0627\u0645 \u0641\u064A \u0627\u0644\u0628\u064A\u062A.", answer: "bathroom", targets: ["bedroom", "kitchen", "bathroom", "living room"], scene: "rooms" }, { id: "hr4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0647\u0630\u0627 \u0627\u0644\u0645\u0637\u0628\u062E.", words: ["kitchen.", "This", "the", "is"], answer: "This is the kitchen." }, { id: "hr5", type: "choice", prompt: "Nora cooks in the kitchen. Which room does she need?", ar: "\u0641\u064A \u0627\u0644\u0642\u0635\u0629\u060C \u0646\u0648\u0631\u0627 \u0628\u062A\u0637\u0628\u062E \u0641\u064A \u0627\u0644\u0645\u0637\u0628\u062E. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u063A\u0631\u0641\u0629.", answer: "kitchen", options: ["living room", "kitchen", "bedroom"] }, { id: "hr6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "living room", options: ["bathroom", "living room", "bedroom"], spoken: "living room", listening: true }, { id: "hr7", type: "scene", prompt: "Find the bedroom.", ar: "\u0627\u062E\u062A\u0627\u0631 \u063A\u0631\u0641\u0629 \u0627\u0644\u0646\u0648\u0645.", answer: "bedroom", targets: ["bedroom", "kitchen", "bathroom", "living room"], scene: "rooms" }, { id: "hr8", type: "choice", prompt: "Which word means \u0628\u064A\u062A?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0644\u064A \u0645\u0639\u0646\u0627\u0647\u0627 \u0628\u064A\u062A.", answer: "house", options: ["family", "house", "head"] }] }, { id: "home-furniture", name: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u062B\u0627\u062B", en: "Furniture for our friends", color: "#edbd68", x: 55, y: 73, goal: "\u062A\u0633\u0645\u0651\u064A \u0623\u062B\u0627\u062B\u064B\u0627 \u0623\u0633\u0627\u0633\u064A\u064B\u0627 \u0648\u062A\u062C\u0647\u0651\u0632 \u063A\u0631\u0641\u0629 \u062E\u064A\u0627\u0644\u064A\u0629.", vocab: [["bed", "\u0633\u0631\u064A\u0631"], ["chair", "\u0643\u0631\u0633\u064A"], ["table", "\u0637\u0627\u0648\u0644\u0629"], ["sofa", "\u0623\u0631\u064A\u0643\u0629"], ["door", "\u0628\u0627\u0628"], ["window", "\u0646\u0627\u0641\u0630\u0629"], ["This is a chair.", "\u0647\u0630\u0627 \u0643\u0631\u0633\u064A."]], tasks: [{ id: "hf1", type: "scene", prompt: "Find the chair.", ar: "\u0627\u0644\u0623\u0633\u062F \u0645\u062D\u062A\u0627\u062C \u0643\u0631\u0633\u064A. \u0627\u062E\u062A\u0627\u0631\u0647.", answer: "chair", targets: ["bed", "chair", "table", "sofa", "door", "window"], scene: "furniture" }, { id: "hf2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "table", options: ["bed", "table", "window"], spoken: "table", listening: true }, { id: "hf3", type: "scene", prompt: "Find the bed.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0633\u0631\u064A\u0631.", answer: "bed", targets: ["bed", "chair", "table", "sofa", "door", "window"], scene: "furniture" }, { id: "hf4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0647\u0630\u0627 \u0643\u0631\u0633\u064A.", words: ["a", "chair.", "This", "is"], answer: "This is a chair." }, { id: "hf5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "window", options: ["door", "chair", "window"], spoken: "window", listening: true }, { id: "hf6", type: "scene", prompt: "Find the door.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0628\u0627\u0628.", answer: "door", targets: ["bed", "chair", "table", "sofa", "door", "window"], scene: "furniture" }, { id: "hf7", type: "choice", prompt: "Which word means \u0623\u0631\u064A\u0643\u0629?", ar: "\u0647\u0646\u0642\u0639\u062F \u0646\u0642\u0631\u0627 \u0642\u0635\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u064A\u0643\u0629. \u0627\u0633\u0645\u0647\u0627 \u0625\u064A\u0647\u061F", answer: "sofa", options: ["table", "sofa", "window"] }, { id: "hf8", type: "choice", prompt: "Omar says: This is a bed. What is he showing?", ar: "\u0639\u0645\u0631 \u0642\u0627\u0644: This is a bed. \u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 bed.", answer: "\u0633\u0631\u064A\u0631", options: ["\u0643\u0631\u0633\u064A", "\u0633\u0631\u064A\u0631", "\u0628\u0627\u0628"] }] }, { id: "school-tools", name: "\u062D\u0642\u064A\u0628\u0629 \u0627\u0644\u0645\u0633\u062A\u0643\u0634\u0641", en: "Pack the school bag", color: "#e7a876", x: 49, y: 36, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0648\u062A\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0644\u0644\u062D\u0642\u064A\u0628\u0629.", vocab: [["bag", "\u062D\u0642\u064A\u0628\u0629"], ["book", "\u0643\u062A\u0627\u0628"], ["pencil", "\u0642\u0644\u0645 \u0631\u0635\u0627\u0635"], ["pen", "\u0642\u0644\u0645"], ["ruler", "\u0645\u0633\u0637\u0631\u0629"], ["eraser", "\u0645\u0645\u062D\u0627\u0629"], ["I have got a book.", "\u0645\u0639\u064A \u0643\u062A\u0627\u0628."], ["Have you got a book?", "\u0647\u0644 \u0645\u0639\u0643 \u0643\u062A\u0627\u0628\u061F"], ["Yes, I have.", "\u0623\u064A\u0648\u0647\u060C \u0645\u0639\u0627\u064A\u0627."]], tasks: [{ id: "st1", type: "pack", prompt: "Pack the book and the pencil.", ar: "\u062D\u0637 \u0627\u0644\u0643\u062A\u0627\u0628 \u0648\u0642\u0644\u0645 \u0627\u0644\u0631\u0635\u0627\u0635 \u0641\u064A \u0627\u0644\u062D\u0642\u064A\u0628\u0629.", answer: "book|pencil", items: ["book", "pencil", "ruler", "eraser"], required: 2 }, { id: "st2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "ruler", options: ["pencil", "ruler", "eraser"], spoken: "ruler", listening: true }, { id: "st3", type: "choice", prompt: "Which word means \u0645\u0645\u062D\u0627\u0629?", ar: "\u0644\u0648 \u0639\u0627\u064A\u0632 \u062A\u0645\u0633\u062D \u062E\u0637 \u0642\u0644\u0645 \u0627\u0644\u0631\u0635\u0627\u0635\u060C \u062A\u062E\u062A\u0627\u0631 \u0625\u064A\u0647\u061F", answer: "eraser", options: ["book", "eraser", "bag"] }, { id: "st4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0645\u0639\u064A \u0643\u062A\u0627\u0628.", words: ["got", "book.", "I", "a", "have"], answer: "I have got a book." }, { id: "st5", type: "pack", prompt: "Pack the ruler and the eraser.", ar: "\u062D\u0637 \u0627\u0644\u0645\u0633\u0637\u0631\u0629 \u0648\u0627\u0644\u0645\u0645\u062D\u0627\u0629 \u0641\u064A \u0627\u0644\u062D\u0642\u064A\u0628\u0629.", answer: "eraser|ruler", items: ["pen", "ruler", "book", "eraser"], required: 2 }, { id: "st6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "pen", options: ["pen", "bag", "book"], spoken: "pen", listening: true }, { id: "st7", type: "choice", prompt: "Nora has got a blue bag. What colour is her bag?", ar: "\u0646\u0648\u0631\u0627 \u0645\u0639\u0627\u0647\u0627 \u062D\u0642\u064A\u0628\u0629 \u0632\u0631\u0642\u0627\u0621. \u0644\u0648\u0646\u0647\u0627 \u0625\u064A\u0647\u061F", answer: "blue", options: ["red", "blue", "green"] }, { id: "st8", type: "choice", prompt: "Have you got a book? Choose a yes answer.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0631\u062F \u0627\u0644\u0644\u064A \u0645\u0639\u0646\u0627\u0647: \u0623\u064A\u0648\u0647\u060C \u0645\u0639\u0627\u064A\u0627.", answer: "Yes, I have.", options: ["No, I have not.", "Yes, I have.", "Goodbye!"] }] }, { id: "positions", name: "\u0644\u0639\u0628\u0629 \u0645\u0643\u0627\u0646\u0647 \u0641\u064A\u0646", en: "Where is the ball?", color: "#bba2f4", x: 78, y: 39, goal: "\u062A\u0641\u0647\u0645 in \u0648on \u0648under \u0645\u0646 \u0645\u0634\u0647\u062F \u0648\u0627\u0636\u062D.", vocab: [["ball", "\u0643\u0631\u0629"], ["box", "\u0635\u0646\u062F\u0648\u0642"], ["in", "\u062F\u0627\u062E\u0644"], ["on", "\u0639\u0644\u0649"], ["under", "\u062A\u062D\u062A"], ["Where is the ball?", "\u0623\u064A\u0646 \u0627\u0644\u0643\u0631\u0629\u061F"], ["It is under the table.", "\u0625\u0646\u0647\u0627 \u062A\u062D\u062A \u0627\u0644\u0637\u0627\u0648\u0644\u0629."]], tasks: [{ id: "po1", type: "place", prompt: "Put the ball in the box.", ar: "\u062D\u0637 \u0627\u0644\u0643\u0631\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0646\u062F\u0648\u0642.", answer: "in", object: "ball", reference: "box", options: ["in", "on", "under"] }, { id: "po2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "under", options: ["on", "in", "under"], spoken: "under", listening: true }, { id: "po3", type: "place", prompt: "Put the ball on the box.", ar: "\u062D\u0637 \u0627\u0644\u0643\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0635\u0646\u062F\u0648\u0642.", answer: "on", object: "ball", reference: "box", options: ["in", "on", "under"] }, { id: "po4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0633\u0624\u0627\u0644: \u0627\u0644\u0643\u0631\u0629 \u0641\u064A\u0646\u061F", words: ["ball?", "is", "Where", "the"], answer: "Where is the ball?" }, { id: "po5", type: "place", prompt: "Put the ball under the box.", ar: "\u062D\u0637 \u0627\u0644\u0643\u0631\u0629 \u062A\u062D\u062A \u0627\u0644\u0635\u0646\u062F\u0648\u0642.", answer: "under", object: "ball", reference: "box", options: ["in", "on", "under"] }, { id: "po6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "in", options: ["under", "on", "in"], spoken: "in", listening: true }, { id: "po7", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0625\u0646\u0647\u0627 \u062A\u062D\u062A \u0627\u0644\u0637\u0627\u0648\u0644\u0629.", words: ["the", "under", "It", "table.", "is"], answer: "It is under the table." }, { id: "po8", type: "choice", prompt: "The ball is in the bag. Where is the ball?", ar: "\u0627\u0644\u0643\u0631\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062D\u0642\u064A\u0628\u0629. \u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 in.", answer: "\u062F\u0627\u062E\u0644", options: ["\u0639\u0644\u0649", "\u062F\u0627\u062E\u0644", "\u062A\u062D\u062A"] }] }, { id: "classroom-mission", name: "\u064A\u0648\u0645 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", en: "Ready for class", color: "#91c7e8", x: 89, y: 14, goal: "\u062A\u0641\u0647\u0645 \u0623\u0648\u0627\u0645\u0631 \u0641\u0635\u0644 \u0628\u0633\u064A\u0637\u0629 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u064A\u062A \u0648\u0627\u0644\u0645\u062F\u0631\u0633\u0629.", vocab: [["teacher", "\u0645\u0639\u0644\u0651\u0645 \u0623\u0648 \u0645\u0639\u0644\u0651\u0645\u0629"], ["school", "\u0645\u062F\u0631\u0633\u0629"], ["classroom", "\u0641\u0635\u0644"], ["Open your book.", "\u0627\u0641\u062A\u062D \u0643\u062A\u0627\u0628\u0643."], ["Close your book.", "\u0627\u0642\u0641\u0644 \u0643\u062A\u0627\u0628\u0643."], ["Listen, please.", "\u0627\u0633\u0645\u0639\u060C \u0645\u0646 \u0641\u0636\u0644\u0643."], ["Here you are.", "\u0627\u062A\u0641\u0636\u0644."]], tasks: [{ id: "cm1", type: "choice", prompt: "Nora is going to school. Who teaches the class?", ar: "\u0641\u064A \u0627\u0644\u0642\u0635\u0629\u060C \u0645\u064A\u0646 \u0628\u064A\u0639\u0644\u0651\u0645 \u0627\u0644\u0641\u0635\u0644\u061F", answer: "teacher", options: ["baby", "teacher", "chair"] }, { id: "cm2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628", options: ["\u0627\u0642\u0641\u0644 \u0627\u0644\u0643\u062A\u0627\u0628", "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628", "\u062C\u0647\u0651\u0632 \u0627\u0644\u062D\u0642\u064A\u0628\u0629"], spoken: "Open your book.", listening: true }, { id: "cm3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0623\u0645\u0631: \u0627\u0641\u062A\u062D \u0643\u062A\u0627\u0628\u0643.", words: ["book.", "Open", "your"], answer: "Open your book." }, { id: "cm4", type: "book", prompt: "Close your book.", ar: "\u0627\u0644\u0643\u062A\u0627\u0628 \u0645\u0641\u062A\u0648\u062D. \u0627\u0642\u0641\u0644\u0647\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0623\u0643\u0651\u062F \u0627\u062E\u062A\u064A\u0627\u0631\u0643.", answer: "close", options: ["open", "close"] }, { id: "cm5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "Listen, please.", options: ["Goodbye!", "Listen, please.", "I am seven."], spoken: "Listen, please.", listening: true }, { id: "cm6", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0623\u0645\u0631: \u0627\u0642\u0641\u0644 \u0643\u062A\u0627\u0628\u0643.", words: ["your", "book.", "Close"], answer: "Close your book." }, { id: "cm7", type: "choice", prompt: "Which word means \u0641\u0635\u0644?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0644\u064A \u0645\u0639\u0646\u0627\u0647\u0627 \u0641\u0635\u0644 \u062F\u0631\u0627\u0633\u064A.", answer: "classroom", options: ["bathroom", "classroom", "bedroom"] }, { id: "cm8", type: "choice", prompt: "Omar needs a pencil. Choose a helpful reply.", ar: "\u0639\u0645\u0631 \u0645\u062D\u062A\u0627\u062C \u0642\u0644\u0645 \u0631\u0635\u0627\u0635. \u0627\u062E\u062A\u0627\u0631 \u0631\u062F \u064A\u0633\u0627\u0639\u062F\u0647.", answer: "Here you are.", options: ["Good night.", "Here you are.", "I am seven."] }, { id: "mr21", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "kitchen", options: ["bedroom", "kitchen", "bathroom"], spoken: "kitchen", listening: true, review: true }, { id: "mr22", type: "scene", prompt: "Find the sofa.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u0631\u064A\u0643\u0629.", answer: "sofa", targets: ["bed", "chair", "table", "sofa", "door", "window"], scene: "furniture", review: true }, { id: "mr23", type: "pack", prompt: "Pack the book and the ruler.", ar: "\u062D\u0637 \u0627\u0644\u0643\u062A\u0627\u0628 \u0648\u0627\u0644\u0645\u0633\u0637\u0631\u0629 \u0641\u064A \u0627\u0644\u062D\u0642\u064A\u0628\u0629.", answer: "book|ruler", items: ["book", "ruler", "pen", "eraser"], required: 2, review: true }, { id: "mr24", type: "place", prompt: "Put the ball under the box.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0644\u0643\u0631\u0629.", answer: "under", object: "ball", reference: "box", options: ["in", "on", "under"], review: true }, { id: "mr25", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0623\u0645\u0631 \u0627\u0644\u0645\u0646\u0627\u0633\u0628: \u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628.", words: ["your", "Open", "book."], answer: "Open your book.", review: true }, { id: "mr26", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "bedroom", options: ["living room", "bedroom", "bathroom"], spoken: "bedroom", listening: true, review: true }, { id: "mr27", type: "choice", prompt: "Which word means \u0646\u0627\u0641\u0630\u0629?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u0646\u0627\u0641\u0630\u0629.", answer: "window", options: ["window", "door", "table"], review: true }, { id: "mr28", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "eraser", options: ["book", "eraser", "pencil"], spoken: "eraser", listening: true, review: true }, { id: "mr29", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0645\u0639\u064A \u0643\u062A\u0627\u0628.", words: ["a", "have", "I", "book.", "got"], answer: "I have got a book.", review: true }, { id: "mr30", type: "choice", prompt: "The ball is on the table. Which word means \u0639\u0644\u0649?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0644\u064A \u0645\u0639\u0646\u0627\u0647\u0627 \u0639\u0644\u0649.", answer: "on", options: ["in", "under", "on"], review: true }] }], [{ id: "garden-pets", name: "\u0623\u0635\u062F\u0642\u0627\u0621 \u0627\u0644\u062D\u062F\u064A\u0642\u0629", en: "Meet the pets", color: "#94cb9b", x: 12, y: 69, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0623\u0644\u064A\u0641\u0629 \u0648\u062A\u0635\u0641\u0647\u0627 \u0628\u0643\u0644\u0645\u0627\u062A \u0645\u0646 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0623\u0648\u0644\u0649.", vocab: [["cat", "\u0642\u0637\u0629"], ["dog", "\u0643\u0644\u0628"], ["fish", "\u0633\u0645\u0643\u0629"], ["bird", "\u0639\u0635\u0641\u0648\u0631"], ["rabbit", "\u0623\u0631\u0646\u0628"], ["It is a cat.", "\u0625\u0646\u0647\u0627 \u0642\u0637\u0629."], ["brown", "\u0628\u0646\u064A"]], tasks: [{ id: "gp1", type: "scene", scene: "animals", prompt: "Find the rabbit.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u0631\u0646\u0628 \u0627\u0644\u0644\u064A \u0647\u064A\u0632\u0648\u0631 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.", answer: "rabbit", targets: ["cat", "dog", "rabbit", "fish"] }, { id: "gp2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "cat", options: ["cat", "dog", "fish"], spoken: "cat", listening: true }, { id: "gp3", type: "scene", scene: "animals", prompt: "Find the bird.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0639\u0635\u0641\u0648\u0631.", answer: "bird", targets: ["rabbit", "fish", "bird", "dog"] }, { id: "gp4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0625\u0646\u0647\u0627 \u0642\u0637\u0629.", words: ["cat.", "a", "It", "is"], answer: "It is a cat." }, { id: "gp5", type: "choice", prompt: "The dog is brown. What colour is it?", ar: "\u0643\u0644\u0628 \u0627\u0644\u0642\u0635\u0629 \u0628\u0646\u064A. \u0627\u062E\u062A\u0627\u0631 \u0644\u0648\u0646\u0647.", answer: "brown", options: ["blue", "brown", "red"] }, { id: "gp6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "fish", options: ["rabbit", "fish", "bird"], spoken: "fish", listening: true }, { id: "gp7", type: "scene", scene: "animals", prompt: "Find the dog.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0643\u0644\u0628.", answer: "dog", targets: ["cat", "dog", "rabbit", "bird"] }, { id: "gp8", type: "choice", prompt: "Which sentence means \u0647\u0630\u0627 \u0623\u0631\u0646\u0628\u061F", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062C\u0645\u0644\u0629 \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u0644\u0623\u0631\u0646\u0628.", answer: "It is a rabbit.", options: ["It is a fish.", "It is a rabbit.", "It is a book."] }] }, { id: "garden-wildlife", name: "\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A", en: "Meet wild animals", color: "#ddbb6b", x: 42, y: 73, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u062E\u0645\u0633\u0629 \u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0648\u062A\u0633\u062A\u062E\u062F\u0645 big \u0648small \u0641\u064A \u0642\u0635\u0629.", vocab: [["lion", "\u0623\u0633\u062F"], ["elephant", "\u0641\u064A\u0644"], ["monkey", "\u0642\u0631\u062F"], ["giraffe", "\u0632\u0631\u0627\u0641\u0629"], ["zebra", "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A"], ["big", "\u0643\u0628\u064A\u0631"], ["small", "\u0635\u063A\u064A\u0631"]], tasks: [{ id: "gw1", type: "scene", scene: "animals", prompt: "Find the elephant.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0641\u064A\u0644.", answer: "elephant", targets: ["lion", "elephant", "monkey", "giraffe"] }, { id: "gw2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "giraffe", options: ["zebra", "giraffe", "monkey"], spoken: "giraffe", listening: true }, { id: "gw3", type: "scene", scene: "animals", prompt: "Find the zebra.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062D\u0645\u0627\u0631 \u0627\u0644\u0648\u062D\u0634\u064A.", answer: "zebra", targets: ["monkey", "zebra", "lion", "elephant"] }, { id: "gw4", type: "choice", prompt: "In the story, the elephant is big and the rabbit is small. Which animal is small?", ar: "\u0641\u064A \u0627\u0644\u0642\u0635\u0629: \u0627\u0644\u0641\u064A\u0644 \u0643\u0628\u064A\u0631 \u0648\u0627\u0644\u0623\u0631\u0646\u0628 \u0635\u063A\u064A\u0631. \u0645\u064A\u0646 \u0627\u0644\u0635\u063A\u064A\u0631\u061F", answer: "rabbit", options: ["elephant", "rabbit", "giraffe"] }, { id: "gw5", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0627\u0644\u0623\u0633\u062F \u0643\u0628\u064A\u0631.", words: ["big.", "lion", "The", "is"], answer: "The lion is big." }, { id: "gw6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "monkey", options: ["lion", "monkey", "zebra"], spoken: "monkey", listening: true }, { id: "gw7", type: "scene", scene: "animals", prompt: "Find the lion.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u0633\u062F\u060C \u062F\u0644\u064A\u0644 \u0627\u0644\u0631\u062D\u0644\u0629.", answer: "lion", targets: ["lion", "elephant", "giraffe", "zebra"] }, { id: "gw8", type: "choice", prompt: "Which word means \u0635\u063A\u064A\u0631?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u0644\u064A \u0645\u0639\u0646\u0627\u0647\u0627 \u0635\u063A\u064A\u0631.", answer: "small", options: ["big", "small", "green"] }] }, { id: "garden-actions", name: "\u0645\u0633\u0631\u062D \u0623\u0642\u062F\u0631 \u0623\u0639\u0645\u0644", en: "I can do it", color: "#83c9d1", x: 38, y: 42, goal: "\u062A\u0641\u0647\u0645 \u0623\u0641\u0639\u0627\u0644 \u062D\u0631\u0643\u0629 \u0628\u0633\u064A\u0637\u0629 \u0648\u062A\u0643\u0648\u0651\u0646 \u062C\u0645\u0644\u0629 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 can.", vocab: [["run", "\u064A\u062C\u0631\u064A"], ["jump", "\u064A\u0642\u0641\u0632"], ["swim", "\u064A\u0633\u0628\u062D"], ["fly", "\u064A\u0637\u064A\u0631"], ["walk", "\u064A\u0645\u0634\u064A"], ["I can jump.", "\u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0642\u0641\u0632."], ["I cannot fly.", "\u0644\u0627 \u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0637\u064A\u0631\u0627\u0646."], ["Can you jump?", "\u0647\u0644 \u062A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0642\u0641\u0632\u061F"], ["Yes, I can.", "\u0623\u064A\u0648\u0647\u060C \u0623\u0642\u062F\u0631."]], tasks: [{ id: "ga1", type: "choice", prompt: "A fish can swim. Choose the action.", ar: "\u0633\u0645\u0643\u0629 \u0627\u0644\u0642\u0635\u0629 \u0628\u062A\u0633\u0628\u062D. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0641\u0639\u0644.", answer: "swim", options: ["swim", "fly", "run"] }, { id: "ga2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "jump", options: ["walk", "jump", "swim"], spoken: "jump", listening: true }, { id: "ga3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u062C\u0631\u064A.", words: ["run.", "can", "I"], answer: "I can run." }, { id: "ga4", type: "choice", prompt: "The bird can fly. Which action can it do?", ar: "\u0627\u0644\u0639\u0635\u0641\u0648\u0631 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u0628\u064A\u0637\u064A\u0631. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0641\u0639\u0644.", answer: "fly", options: ["walk", "fly", "jump"] }, { id: "ga5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "I can swim.", options: ["I can run.", "I can swim.", "I cannot fly."], spoken: "I can swim.", listening: true }, { id: "ga6", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0644\u0627 \u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0637\u064A\u0631\u0627\u0646.", words: ["fly.", "I", "cannot"], answer: "I cannot fly." }, { id: "ga7", type: "choice", prompt: "Can you jump? Choose the yes answer.", ar: "\u062F\u0647 \u062D\u0648\u0627\u0631 \u062E\u064A\u0627\u0644\u064A. \u0627\u062E\u062A\u0627\u0631 \u0631\u062F \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629.", answer: "Yes, I can.", options: ["Yes, I can.", "No, I cannot.", "I am seven."] }, { id: "ga8", type: "choice", prompt: "Which word means \u064A\u0645\u0634\u064A?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u064A\u0645\u0634\u064A.", answer: "walk", options: ["run", "walk", "swim"] }] }, { id: "garden-picnic", name: "\u0633\u0644\u0629 \u0627\u0644\u0646\u0632\u0647\u0629", en: "Pack a picnic", color: "#e9a77a", x: 67, y: 34, goal: "\u062A\u0633\u0645\u0651\u064A \u0623\u0637\u0639\u0645\u0629 \u0648\u062A\u0641\u0647\u0645 \u062A\u0641\u0636\u064A\u0644\u064B\u0627 \u0641\u064A \u062D\u0648\u0627\u0631 \u062E\u064A\u0627\u0644\u064A.", vocab: [["apple", "\u062A\u0641\u0627\u062D\u0629"], ["banana", "\u0645\u0648\u0632\u0629"], ["orange", "\u0628\u0631\u062A\u0642\u0627\u0644\u0629"], ["bread", "\u062E\u0628\u0632"], ["cheese", "\u062C\u0628\u0646"], ["rice", "\u0623\u0631\u0632"], ["I like apples.", "\u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D."], ["I do not like rice.", "\u0644\u0627 \u0623\u062D\u0628 \u0627\u0644\u0623\u0631\u0632."], ["Does she like bananas?", "\u0647\u0644 \u0647\u064A \u0628\u062A\u062D\u0628 \u0627\u0644\u0645\u0648\u0632\u061F"], ["No, she does not.", "\u0644\u0627\u060C \u0647\u064A \u0645\u0634 \u0628\u062A\u062D\u0628\u0647."]], tasks: [{ id: "gf1", type: "pack", prompt: "Pack the apple and the banana.", ar: "\u062D\u0637 \u0627\u0644\u062A\u0641\u0627\u062D\u0629 \u0648\u0627\u0644\u0645\u0648\u0632\u0629 \u0641\u064A \u0633\u0644\u0629 \u0627\u0644\u0646\u0632\u0647\u0629.", answer: "apple|banana", items: ["apple", "banana", "bread", "rice"], required: 2, container: "picnic" }, { id: "gf2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "cheese", options: ["bread", "cheese", "orange"], spoken: "cheese", listening: true }, { id: "gf3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D.", words: ["apples.", "I", "like"], answer: "I like apples." }, { id: "gf4", type: "choice", prompt: "Omar says: I like rice. What food does he like?", ar: "\u0639\u0645\u0631 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u0628\u064A\u062D\u0628 \u0627\u0644\u0623\u0631\u0632. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u0643\u0644.", answer: "rice", options: ["bread", "rice", "banana"] }, { id: "gf5", type: "pack", prompt: "Pack the bread and the cheese.", ar: "\u062D\u0637 \u0627\u0644\u062E\u0628\u0632 \u0648\u0627\u0644\u062C\u0628\u0646 \u0641\u064A \u0627\u0644\u0633\u0644\u0629.", answer: "bread|cheese", items: ["bread", "orange", "cheese", "rice"], required: 2, container: "picnic" }, { id: "gf6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "orange", options: ["apple", "banana", "orange"], spoken: "orange", listening: true }, { id: "gf7", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0644\u0627 \u0623\u062D\u0628 \u0627\u0644\u0623\u0631\u0632.", words: ["not", "rice.", "I", "like", "do"], answer: "I do not like rice." }, { id: "gf8", type: "choice", prompt: "Nora says: I do not like bananas. Does she like bananas?", ar: "\u0641\u064A \u0627\u0644\u062D\u0648\u0627\u0631: \u0646\u0648\u0631\u0627 \u0645\u0634 \u0628\u062A\u062D\u0628 \u0627\u0644\u0645\u0648\u0632. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0631\u062F.", answer: "No, she does not.", options: ["Yes, she does.", "No, she does not.", "Hello!"] }] }, { id: "garden-cafe", name: "\u0645\u0642\u0647\u0649 \u0627\u0644\u0623\u0635\u062F\u0642\u0627\u0621", en: "A friendly garden cafe", color: "#bdabe5", x: 87, y: 15, goal: "\u062A\u0637\u0644\u0628 \u0645\u0634\u0631\u0648\u0628\u064B\u0627 \u0628\u0623\u062F\u0628 \u0648\u062A\u0631\u0627\u062C\u0639 \u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0648\u062D\u0631\u0643\u0629 \u0648\u0623\u0643\u0644.", vocab: [["water", "\u0645\u0627\u0621"], ["milk", "\u062D\u0644\u064A\u0628"], ["juice", "\u0639\u0635\u064A\u0631"], ["Can I have water, please?", "\u0647\u0644 \u064A\u0645\u0643\u0646 \u0623\u0646 \u0622\u062E\u0630 \u0645\u0627\u0621\u064B\u060C \u0645\u0646 \u0641\u0636\u0644\u0643\u061F"], ["Here you are.", "\u0627\u062A\u0641\u0636\u0644."], ["Thank you.", "\u0634\u0643\u0631\u064B\u0627."]], tasks: [{ id: "gc1", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "water", options: ["milk", "water", "juice"], spoken: "water", listening: true }, { id: "gc2", type: "choice", prompt: "Nora is asking politely for water. Choose her words.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0637\u0644\u0628 \u0645\u0627\u0621 \u0628\u0623\u062F\u0628 \u0644\u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0642\u0635\u0629.", answer: "Can I have water, please?", options: ["Can I have water, please?", "I am water.", "It is a chair."] }, { id: "gc3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0637\u0644\u0628: \u0639\u0635\u064A\u0631\u060C \u0645\u0646 \u0641\u0636\u0644\u0643.", words: ["please.", "Juice,"], answer: "Juice, please." }, { id: "gc4", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "milk", options: ["juice", "milk", "water"], spoken: "milk", listening: true }, { id: "gc5", type: "choice", prompt: "Omar gives Nora a drink. What can she say?", ar: "\u0639\u0645\u0631 \u0642\u062F\u0651\u0645 \u0627\u0644\u0645\u0634\u0631\u0648\u0628 \u0644\u0646\u0648\u0631\u0627. \u062A\u062E\u062A\u0627\u0631 \u062A\u0642\u0648\u0644 \u0625\u064A\u0647\u061F", answer: "Thank you.", options: ["Good night.", "Thank you.", "I am seven."] }, { id: "gc6", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0631\u062F: \u0627\u062A\u0641\u0636\u0644.", words: ["are.", "Here", "you"], answer: "Here you are." }, { id: "gc7", type: "choice", prompt: "Can I have juice, please? Choose a helpful reply.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0631\u062F \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0637\u0644\u0628 \u0627\u0644\u0639\u0635\u064A\u0631.", answer: "Here you are.", options: ["Here you are.", "I can jump.", "It is big."] }, { id: "gc8", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "Thank you.", options: ["Goodbye!", "Thank you.", "Good morning."], spoken: "Thank you.", listening: true }, { id: "gr1", type: "scene", scene: "animals", prompt: "Find the rabbit.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u0631\u0646\u0628.", answer: "rabbit", targets: ["cat", "dog", "rabbit", "bird"], review: true }, { id: "gr2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "elephant", options: ["lion", "elephant", "monkey"], spoken: "elephant", listening: true, review: true }, { id: "gr3", type: "choice", prompt: "The bird can fly. Choose fly.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0641\u0639\u0644 \u0627\u0644\u0644\u064A \u0641\u064A \u0627\u0644\u062C\u0645\u0644\u0629.", answer: "fly", options: ["swim", "fly", "run"], review: true }, { id: "gr4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0642\u0641\u0632.", words: ["jump.", "I", "can"], answer: "I can jump.", review: true }, { id: "gr5", type: "pack", prompt: "Pack the orange and the bread.", ar: "\u062D\u0637 \u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644\u0629 \u0648\u0627\u0644\u062E\u0628\u0632 \u0641\u064A \u0627\u0644\u0633\u0644\u0629.", answer: "bread|orange", items: ["banana", "orange", "bread", "rice"], required: 2, container: "picnic", review: true }, { id: "gr6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629.", answer: "juice", options: ["water", "milk", "juice"], spoken: "juice", listening: true, review: true }, { id: "gr7", type: "choice", prompt: "Which word means \u0643\u0628\u064A\u0631?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u0643\u0628\u064A\u0631.", answer: "big", options: ["small", "big", "brown"], review: true }, { id: "gr8", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D.", words: ["like", "apples.", "I"], answer: "I like apples.", review: true }, { id: "gr9", type: "choice", prompt: "Nora asks for water. Choose a polite request.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0637\u0644\u0628 \u0645\u0627\u0621 \u0628\u0623\u062F\u0628.", answer: "Water, please.", options: ["Water, please.", "I can water.", "This is fly."], review: true }, { id: "gr10", type: "choice", prompt: "Your story friend gives you juice. Choose a kind reply.", ar: "\u0635\u062F\u064A\u0642\u0643 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u0642\u062F\u0651\u0645 \u0644\u0643 \u0627\u0644\u0639\u0635\u064A\u0631. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0631\u062F \u0627\u0644\u0645\u0646\u0627\u0633\u0628.", answer: "Thank you.", options: ["I cannot fly.", "Thank you.", "I am seven."], review: true }] }], [{ id: "town-places", name: "\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", en: "Places to explore", color: "#76bbd4", x: 15, y: 70, goal: "\u062A\u0633\u0645\u0651\u064A \u0623\u0645\u0627\u0643\u0646 \u0641\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0648\u062A\u062E\u062A\u0627\u0631 \u0645\u0643\u0627\u0646\u064B\u0627 \u0644\u0647\u062F\u0641 \u0648\u0627\u0636\u062D.", vocab: [["park", "\u062D\u062F\u064A\u0642\u0629"], ["shop", "\u0645\u062D\u0644"], ["school", "\u0645\u062F\u0631\u0633\u0629"], ["library", "\u0645\u0643\u062A\u0628\u0629"], ["hospital", "\u0645\u0633\u062A\u0634\u0641\u0649"], ["Where is the park?", "\u0623\u064A\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629\u061F"]], tasks: [{ id: "tp1", type: "scene", prompt: "Find the library.", ar: "\u0646\u0648\u0631\u0627 \u0639\u0627\u064A\u0632\u0629 \u062A\u0633\u062A\u0639\u064A\u0631 \u0643\u062A\u0627\u0628. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0643\u062A\u0628\u0629.", answer: "library", targets: ["park", "shop", "school", "library", "hospital"], scene: "town" }, { id: "tp2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "park", options: ["shop", "park", "school"], spoken: "park", listening: true }, { id: "tp3", type: "choice", prompt: "Omar wants to buy an apple. Where can he go?", ar: "\u0641\u064A \u0627\u0644\u0642\u0635\u0629\u060C \u0627\u0644\u0645\u062D\u0644 \u0628\u064A\u0628\u064A\u0639 \u0641\u0627\u0643\u0647\u0629. \u0639\u0645\u0631 \u064A\u0631\u0648\u062D \u0641\u064A\u0646\u061F", answer: "shop", options: ["library", "shop", "park"] }, { id: "tp4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0633\u0624\u0627\u0644: \u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0641\u064A\u0646\u061F", words: ["park?", "Where", "the", "is"], answer: "Where is the park?" }, { id: "tp5", type: "scene", prompt: "Find the school.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0639\u0644\u0649 \u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629.", answer: "school", targets: ["park", "shop", "school", "library", "hospital"], scene: "town" }, { id: "tp6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "hospital", options: ["school", "hospital", "shop"], spoken: "hospital", listening: true }, { id: "tp7", type: "choice", prompt: "Which place has story books to borrow?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0644\u064A \u0628\u0646\u0633\u062A\u0639\u064A\u0631 \u0645\u0646\u0647 \u0643\u062A\u0628.", answer: "library", options: ["park", "library", "shop"] }, { id: "tp8", type: "choice", prompt: "Which word means \u062D\u062F\u064A\u0642\u0629?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u062D\u062F\u064A\u0642\u0629.", answer: "park", options: ["shop", "park", "hospital"] }] }, { id: "town-transport", name: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0627\u0646\u0637\u0644\u0627\u0642", en: "Choose a ride", color: "#d6b875", x: 44, y: 72, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0648\u0633\u0627\u0626\u0644 \u0646\u0642\u0644 \u0648\u062A\u0641\u0647\u0645 \u0648\u0635\u0641 \u0631\u062D\u0644\u0629 \u062E\u064A\u0627\u0644\u064A\u0629.", vocab: [["bus", "\u0623\u062A\u0648\u0628\u064A\u0633"], ["car", "\u0633\u064A\u0627\u0631\u0629"], ["train", "\u0642\u0637\u0627\u0631"], ["bike", "\u062F\u0631\u0627\u062C\u0629"], ["boat", "\u0642\u0627\u0631\u0628"], ["I go by bus.", "\u0623\u0630\u0647\u0628 \u0628\u0627\u0644\u0623\u062A\u0648\u0628\u064A\u0633."]], tasks: [{ id: "tt1", type: "scene", prompt: "Find the boat.", ar: "\u0631\u062D\u0644\u0629 \u0646\u0648\u0631\u0627 \u0641\u064A \u0627\u0644\u0645\u064A\u0629. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0642\u0627\u0631\u0628.", answer: "boat", targets: ["bus", "car", "train", "bike", "boat"], scene: "transport" }, { id: "tt2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "train", options: ["bike", "train", "car"], spoken: "train", listening: true }, { id: "tt3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u0630\u0647\u0628 \u0628\u0627\u0644\u0623\u062A\u0648\u0628\u064A\u0633.", words: ["bus.", "go", "I", "by"], answer: "I go by bus." }, { id: "tt4", type: "choice", prompt: "Omar goes by bike. Choose his transport.", ar: "\u0639\u0645\u0631 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u0631\u0627\u0643\u0628 \u062F\u0631\u0627\u062C\u0629. \u0627\u062E\u062A\u0627\u0631 \u0648\u0633\u064A\u0644\u062A\u0647.", answer: "bike", options: ["car", "bike", "boat"] }, { id: "tt5", type: "scene", prompt: "Find the car.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0633\u064A\u0627\u0631\u0629.", answer: "car", targets: ["bus", "car", "train", "bike", "boat"], scene: "transport" }, { id: "tt6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "bus", options: ["boat", "bus", "train"], spoken: "bus", listening: true }, { id: "tt7", type: "choice", prompt: "Nora is on a boat. Where is her boat in this story?", ar: "\u0642\u0627\u0631\u0628 \u0646\u0648\u0631\u0627 \u0641\u064A \u0627\u0644\u0646\u0647\u0631. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0643\u0627\u0646.", answer: "on the water", options: ["on the water", "in the classroom", "under the bed"] }, { id: "tt8", type: "choice", prompt: "Which word means \u0642\u0637\u0627\u0631?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u0642\u0637\u0627\u0631.", answer: "train", options: ["car", "train", "bike"] }] }, { id: "town-clothes", name: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0631\u062D\u0651\u0627\u0644\u0629", en: "Dress for the story", color: "#d5a1c7", x: 47, y: 39, goal: "\u062A\u0633\u0645\u0651\u064A \u0645\u0644\u0627\u0628\u0633 \u0648\u062A\u062C\u0647\u0651\u0632 \u0634\u062E\u0635\u064A\u0629 \u062E\u064A\u0627\u0644\u064A\u0629 \u062D\u0633\u0628 \u0637\u0644\u0628\u0647\u0627.", vocab: [["hat", "\u0642\u0628\u0639\u0629"], ["shirt", "\u0642\u0645\u064A\u0635"], ["trousers", "\u0628\u0646\u0637\u0644\u0648\u0646"], ["shoes", "\u062D\u0630\u0627\u0621"], ["coat", "\u0645\u0639\u0637\u0641"], ["I am wearing a hat.", "\u0623\u0646\u0627 \u0623\u0631\u062A\u062F\u064A \u0642\u0628\u0639\u0629."]], tasks: [{ id: "tc1", type: "dress", prompt: "Give the explorer a hat.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0642\u0628\u0639\u0629 \u0644\u0644\u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u062E\u064A\u0627\u0644\u064A\u0629.", answer: "hat", items: ["hat", "shirt", "coat", "shoes"] }, { id: "tc2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "shoes", options: ["hat", "shoes", "shirt"], spoken: "shoes", listening: true }, { id: "tc3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u0646\u0627 \u0623\u0631\u062A\u062F\u064A \u0642\u0628\u0639\u0629.", words: ["hat.", "am", "a", "I", "wearing"], answer: "I am wearing a hat." }, { id: "tc4", type: "choice", prompt: "Nora is wearing a red shirt. What colour is her shirt?", ar: "\u0642\u0645\u064A\u0635 \u0646\u0648\u0631\u0627 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u0623\u062D\u0645\u0631. \u0627\u062E\u062A\u0627\u0631 \u0644\u0648\u0646\u0647.", answer: "red", options: ["blue", "red", "green"] }, { id: "tc5", type: "dress", prompt: "Give the explorer a coat.", ar: "\u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0637\u0644\u0628\u062A \u0645\u0639\u0637\u0641. \u0627\u062E\u062A\u0627\u0631\u0647.", answer: "coat", items: ["hat", "trousers", "coat", "shirt"] }, { id: "tc6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "trousers", options: ["shirt", "trousers", "shoes"], spoken: "trousers", listening: true }, { id: "tc7", type: "choice", prompt: "Which word means \u0642\u0645\u064A\u0635?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u0642\u0645\u064A\u0635.", answer: "shirt", options: ["hat", "shirt", "coat"] }, { id: "tc8", type: "choice", prompt: "Omar has got blue shoes. Which item is blue?", ar: "\u0639\u0645\u0631 \u0645\u0639\u0627\u0647 \u062D\u0630\u0627\u0621 \u0623\u0632\u0631\u0642. \u0623\u064A \u062D\u0627\u062C\u0629 \u0632\u0631\u0642\u0627\u0621\u061F", answer: "shoes", options: ["hat", "coat", "shoes"] }] }, { id: "town-weather", name: "\u0645\u0631\u0635\u062F \u0627\u0644\u062C\u0648", en: "Look at the weather", color: "#8cbcd8", x: 70, y: 28, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u062D\u0627\u0644\u0629 \u0627\u0644\u062C\u0648 \u0645\u0646 \u0645\u0634\u0647\u062F \u0648\u062A\u0648\u0635\u0641\u0647\u0627 \u0628\u062C\u0645\u0644\u0629.", vocab: [["sunny", "\u0645\u0634\u0645\u0633"], ["rainy", "\u0645\u0645\u0637\u0631"], ["windy", "\u0628\u0647 \u0631\u064A\u0627\u062D"], ["cloudy", "\u063A\u0627\u0626\u0645"], ["hot", "\u062D\u0627\u0631"], ["cold", "\u0628\u0627\u0631\u062F"], ["It is sunny.", "\u0627\u0644\u062C\u0648 \u0645\u0634\u0645\u0633."]], tasks: [{ id: "tw1", type: "scene", prompt: "Find the rainy scene.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0634\u0647\u062F \u0627\u0644\u0645\u0637\u0631.", answer: "rainy", targets: ["sunny", "rainy", "windy", "cloudy"], scene: "weather" }, { id: "tw2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "windy", options: ["sunny", "windy", "cold"], spoken: "windy", listening: true }, { id: "tw3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0627\u0644\u062C\u0648 \u0645\u0634\u0645\u0633.", words: ["sunny.", "is", "It"], answer: "It is sunny." }, { id: "tw4", type: "choice", prompt: "In the story, it is cold. Nora asks for her coat. What does she want?", ar: "\u0627\u0644\u062C\u0648 \u0628\u0627\u0631\u062F \u0641\u064A \u0627\u0644\u0642\u0635\u0629\u060C \u0648\u0646\u0648\u0631\u0627 \u0637\u0644\u0628\u062A \u0627\u0644\u0645\u0639\u0637\u0641. \u0639\u0627\u064A\u0632\u0629 \u0625\u064A\u0647\u061F", answer: "coat", options: ["coat", "book", "ruler"] }, { id: "tw5", type: "scene", prompt: "Find the cloudy scene.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0633\u0645\u0627\u0621 \u0627\u0644\u0645\u0644\u064A\u0627\u0646\u0629 \u0633\u062D\u0627\u0628.", answer: "cloudy", targets: ["sunny", "rainy", "windy", "cloudy"], scene: "weather" }, { id: "tw6", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "hot", options: ["cold", "hot", "rainy"], spoken: "hot", listening: true }, { id: "tw7", type: "choice", prompt: "Which word is the opposite of hot?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0639\u0643\u0633 \u062D\u0627\u0631.", answer: "cold", options: ["cold", "sunny", "windy"] }, { id: "tw8", type: "choice", prompt: "The sky is sunny in the picture story. Choose the sentence.", ar: "\u0627\u062E\u062A\u0627\u0631 \u062C\u0645\u0644\u0629: \u0627\u0644\u062C\u0648 \u0645\u0634\u0645\u0633.", answer: "It is sunny.", options: ["It is rainy.", "It is sunny.", "It is a bus."] }] }, { id: "town-clock", name: "\u0645\u0648\u0639\u062F \u0627\u0644\u0631\u062D\u0644\u0629", en: "Time to go", color: "#cfb486", x: 88, y: 13, goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0648\u062A\u0631\u0627\u062C\u0639 \u0631\u062D\u0644\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629.", vocab: [["eleven", "\u0623\u062D\u062F \u0639\u0634\u0631"], ["twelve", "\u0627\u062B\u0646\u0627 \u0639\u0634\u0631"], ["What time is it?", "\u0643\u0645 \u0627\u0644\u0633\u0627\u0639\u0629\u061F"], ["It is three o'clock.", "\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629."], ["It is eight o'clock.", "\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062B\u0627\u0645\u0646\u0629."], ["Thank you.", "\u0634\u0643\u0631\u064B\u0627."], ["You are welcome.", "\u0627\u0644\u0639\u0641\u0648."]], tasks: [{ id: "tk1", type: "clock", prompt: "Set the clock to three o'clock.", ar: "\u062D\u0631\u0651\u0643 \u0639\u0642\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0644\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0648\u0639\u0642\u0631\u0628 \u0627\u0644\u062F\u0642\u0627\u064A\u0642 \u0639\u0644\u0649 \u0661\u0662.", answer: "3", hour: 3 }, { id: "tk2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "11", options: ["10", "11", "12"], spoken: "eleven", listening: true }, { id: "tk3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0633\u0624\u0627\u0644: \u0627\u0644\u0633\u0627\u0639\u0629 \u0643\u0627\u0645\u061F", words: ["it?", "time", "What", "is"], answer: "What time is it?" }, { id: "tk4", type: "clock", prompt: "Set the clock to eight o'clock.", ar: "\u062D\u0631\u0651\u0643 \u0639\u0642\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0644\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0648\u0639\u0642\u0631\u0628 \u0627\u0644\u062F\u0642\u0627\u064A\u0642 \u0639\u0644\u0649 \u0661\u0662.", answer: "8", hour: 8 }, { id: "tk5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "12", options: ["10", "11", "12"], spoken: "twelve", listening: true }, { id: "tk6", type: "choice", prompt: "It is three o'clock. Choose the hour.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0631\u0642\u0645 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629.", answer: "3", options: ["2", "3", "8"] }, { id: "tk7", type: "clock", prompt: "Set the clock to twelve o'clock.", ar: "\u062D\u0631\u0651\u0643 \u0639\u0642\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0644\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0648\u0639\u0642\u0631\u0628 \u0627\u0644\u062F\u0642\u0627\u064A\u0642 \u0639\u0644\u0649 \u0661\u0662.", answer: "12", hour: 12 }, { id: "tk8", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062B\u0627\u0645\u0646\u0629.", words: ["eight", "o'clock.", "It", "is"], answer: "It is eight o'clock." }, { id: "tr1", type: "scene", prompt: "Find the library.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0643\u062A\u0628\u0629.", answer: "library", targets: ["park", "shop", "school", "library", "hospital"], scene: "town", review: true }, { id: "tr2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "boat", options: ["bus", "boat", "bike"], spoken: "boat", listening: true, review: true }, { id: "tr3", type: "dress", prompt: "Give the explorer shoes.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062D\u0630\u0627\u0621 \u0644\u0644\u0634\u062E\u0635\u064A\u0629.", answer: "shoes", items: ["hat", "shirt", "coat", "shoes"], review: true }, { id: "tr4", type: "scene", prompt: "Find the windy scene.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0634\u0647\u062F \u0627\u0644\u0631\u064A\u0627\u062D.", answer: "windy", targets: ["sunny", "rainy", "windy", "cloudy"], scene: "weather", review: true }, { id: "tr5", type: "clock", prompt: "Set the clock to eleven o'clock.", ar: "\u062D\u0631\u0651\u0643 \u0639\u0642\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0644\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u060C \u0648\u0639\u0642\u0631\u0628 \u0627\u0644\u062F\u0642\u0627\u064A\u0642 \u0639\u0644\u0649 \u0661\u0662.", answer: "11", hour: 11, review: true }, { id: "tr6", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u0630\u0647\u0628 \u0628\u0627\u0644\u0623\u062A\u0648\u0628\u064A\u0633.", words: ["by", "I", "bus.", "go"], answer: "I go by bus.", review: true }, { id: "tr7", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "coat", options: ["hat", "coat", "shoes"], spoken: "coat", listening: true, review: true }, { id: "tr8", type: "choice", prompt: "Which word means \u0628\u0627\u0631\u062F?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u0628\u0627\u0631\u062F.", answer: "cold", options: ["hot", "cold", "cloudy"], review: true }, { id: "tr9", type: "choice", prompt: "Nora wants a story book. Where can she borrow one?", ar: "\u0646\u0648\u0631\u0627 \u0639\u0627\u064A\u0632\u0629 \u062A\u0633\u062A\u0639\u064A\u0631 \u0643\u062A\u0627\u0628 \u0642\u0635\u0629. \u062A\u0631\u0648\u062D \u0641\u064A\u0646\u061F", answer: "library", options: ["shop", "park", "library"], review: true }, { id: "tr10", type: "choice", prompt: "Omar says: Thank you. Choose a friendly reply.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0631\u062F \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0634\u0643\u0631 \u0639\u0645\u0631.", answer: "You are welcome.", options: ["You are welcome.", "I am a bus.", "It is cold."], review: true }] }], [{ id: "festival-days", name: "\u062A\u0642\u0648\u064A\u0645 \u0627\u0644\u0645\u063A\u0627\u0645\u0631\u0629", en: "Plan our week", color: "#dfba78", x: 14, y: 69, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0623\u064A\u0627\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0648\u062A\u0631\u062A\u0628 \u0645\u0648\u0627\u0639\u064A\u062F \u0642\u0635\u0629 \u062E\u064A\u0627\u0644\u064A\u0629.", vocab: [["Monday", "\u0627\u0644\u0627\u062B\u0646\u064A\u0646"], ["Tuesday", "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621"], ["Wednesday", "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621"], ["Thursday", "\u0627\u0644\u062E\u0645\u064A\u0633"], ["Friday", "\u0627\u0644\u062C\u0645\u0639\u0629"], ["Saturday", "\u0627\u0644\u0633\u0628\u062A"], ["Sunday", "\u0627\u0644\u0623\u062D\u062F"], ["Today is Monday.", "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0627\u062B\u0646\u064A\u0646."]], tasks: [{ id: "fd1", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "Monday", options: ["Tuesday", "Monday", "Friday"], spoken: "Monday", listening: true }, { id: "fd2", type: "timeline", prompt: "Put these days in order, starting with Monday.", ar: "\u0631\u062A\u0628 \u0627\u0644\u0623\u064A\u0627\u0645 \u062F\u064A \u0628\u062F\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u0627\u062B\u0646\u064A\u0646\u060C \u0645\u0634 \u0645\u0637\u0644\u0648\u0628 \u062A\u063A\u064A\u0651\u0631 \u0628\u062F\u0627\u064A\u0629 \u0623\u0633\u0628\u0648\u0639\u0643.", events: ["Wednesday", "Monday", "Tuesday"], answer: "Monday|Tuesday|Wednesday" }, { id: "fd3", type: "choice", prompt: "The story festival is on Friday. Choose the day.", ar: "\u0627\u0644\u0645\u0647\u0631\u062C\u0627\u0646 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u064A\u0648\u0645 \u0627\u0644\u062C\u0645\u0639\u0629. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u064A\u0648\u0645.", answer: "Friday", options: ["Sunday", "Friday", "Thursday"] }, { id: "fd4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0627\u062B\u0646\u064A\u0646.", words: ["Monday.", "is", "Today"], answer: "Today is Monday." }, { id: "fd5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "Thursday", options: ["Tuesday", "Thursday", "Saturday"], spoken: "Thursday", listening: true }, { id: "fd6", type: "timeline", prompt: "Put these days in order, starting with Friday.", ar: "\u0631\u062A\u0628 \u0627\u0644\u0623\u064A\u0627\u0645 \u062F\u064A \u0628\u062F\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u062C\u0645\u0639\u0629.", events: ["Sunday", "Friday", "Saturday"], answer: "Friday|Saturday|Sunday" }, { id: "fd7", type: "choice", prompt: "Which day comes after Tuesday?", ar: "\u0623\u064A \u064A\u0648\u0645 \u0628\u0639\u062F \u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621\u061F", answer: "Wednesday", options: ["Monday", "Wednesday", "Sunday"] }, { id: "fd8", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "Sunday", options: ["Saturday", "Sunday", "Monday"], spoken: "Sunday", listening: true }] }, { id: "festival-routine", name: "\u064A\u0648\u0645\u0646\u0627 \u0641\u064A \u0627\u0644\u062C\u0632\u064A\u0631\u0629", en: "A day in the story", color: "#a4c48d", x: 44, y: 72, goal: "\u062A\u0641\u0647\u0645 \u0631\u0648\u062A\u064A\u0646 \u0634\u062E\u0635\u064A\u0629 \u0648\u062A\u0631\u062A\u0628 \u0627\u0644\u0623\u062D\u062F\u0627\u062B \u0645\u0646 \u0643\u0644\u0627\u0645\u0647\u0627.", vocab: [["get up", "\u064A\u0633\u062A\u064A\u0642\u0638"], ["wash", "\u064A\u063A\u0633\u0644"], ["eat breakfast", "\u064A\u0641\u0637\u0631"], ["go to school", "\u064A\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629"], ["play", "\u064A\u0644\u0639\u0628"], ["go to bed", "\u064A\u0630\u0647\u0628 \u0644\u0644\u0646\u0648\u0645"], ["I get up at seven.", "\u0623\u0633\u062A\u064A\u0642\u0638 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0633\u0627\u0628\u0639\u0629."]], tasks: [{ id: "fr1", type: "timeline", prompt: "Nora gets up, washes, then eats breakfast. Put her story in order.", ar: "\u0631\u062A\u0628 \u0623\u062D\u062F\u0627\u062B \u0642\u0635\u0629 \u0646\u0648\u0631\u0627\u060C \u0645\u0634 \u0628\u0646\u0633\u0623\u0644\u0643 \u0639\u0646 \u0631\u0648\u062A\u064A\u0646\u0643.", events: ["eat breakfast", "get up", "wash"], answer: "get up|wash|eat breakfast" }, { id: "fr2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "go to school", options: ["go to bed", "go to school", "play"], spoken: "go to school", listening: true }, { id: "fr3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u0633\u062A\u064A\u0642\u0638 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0633\u0627\u0628\u0639\u0629.", words: ["seven.", "get", "I", "at", "up"], answer: "I get up at seven." }, { id: "fr4", type: "choice", prompt: "Nora says: I go to bed at eight. What does she do at eight?", ar: "\u0646\u0648\u0631\u0627 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u0628\u062A\u0631\u0648\u062D \u062A\u0646\u0627\u0645 \u0627\u0644\u0633\u0627\u0639\u0629\u0668. \u0628\u062A\u0639\u0645\u0644 \u0625\u064A\u0647\u061F", answer: "go to bed", options: ["go to school", "go to bed", "eat breakfast"] }, { id: "fr5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "eat breakfast", options: ["wash", "play", "eat breakfast"], spoken: "eat breakfast", listening: true }, { id: "fr6", type: "timeline", prompt: "Nora goes to school, then plays, then goes to bed.", ar: "\u0631\u062A\u0628 \u0623\u062D\u062F\u0627\u062B \u064A\u0648\u0645 \u0646\u0648\u0631\u0627 \u0632\u064A \u0645\u0627 \u0642\u0631\u0623\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u0645\u0644\u0629.", events: ["go to bed", "go to school", "play"], answer: "go to school|play|go to bed" }, { id: "fr7", type: "choice", prompt: "Which phrase means \u064A\u0644\u0639\u0628?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u064A\u0644\u0639\u0628.", answer: "play", options: ["wash", "play", "get up"] }, { id: "fr8", type: "choice", prompt: "Nora gets up at seven. Choose her time.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0644\u064A \u0641\u064A \u0642\u0635\u0629 \u0646\u0648\u0631\u0627.", answer: "7", options: ["6", "7", "8"] }] }, { id: "festival-feelings", name: "\u0623\u0635\u062F\u0642\u0627\u0621 \u0628\u064A\u0633\u0627\u0639\u062F\u0648\u0627", en: "How do you feel?", color: "#b4a2d6", x: 47, y: 38, goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0645\u0634\u0627\u0639\u0631 \u0648\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A \u0634\u062E\u0635\u064A\u0629 \u0648\u062A\u062E\u062A\u0627\u0631 \u0631\u062F\u064B\u0627 \u0644\u0637\u064A\u0641\u064B\u0627.", vocab: [["happy", "\u0633\u0639\u064A\u062F"], ["sad", "\u062D\u0632\u064A\u0646"], ["tired", "\u0645\u062A\u0639\u0628"], ["hungry", "\u062C\u0627\u0626\u0639"], ["thirsty", "\u0639\u0637\u0634\u0627\u0646"], ["I am happy.", "\u0623\u0646\u0627 \u0633\u0639\u064A\u062F."], ["How do you feel?", "\u0643\u064A\u0641 \u062A\u0634\u0639\u0631\u061F"]], tasks: [{ id: "ff1", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "happy", options: ["sad", "happy", "tired"], spoken: "happy", listening: true }, { id: "ff2", type: "choice", prompt: "Omar says: I am thirsty. What can Nora offer?", ar: "\u0639\u0645\u0631 \u0642\u0627\u0644 \u0625\u0646\u0647 \u0639\u0637\u0634\u0627\u0646. \u0625\u064A\u0647 \u0645\u0646\u0627\u0633\u0628 \u062A\u0639\u0631\u0636\u0647 \u0646\u0648\u0631\u0627\u061F", answer: "water", options: ["water", "a ruler", "a chair"] }, { id: "ff3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u0633\u0624\u0627\u0644: \u062A\u0634\u0639\u0631 \u0628\u0625\u064A\u0647\u061F", words: ["feel?", "How", "you", "do"], answer: "How do you feel?" }, { id: "ff4", type: "choice", prompt: "Nora says: I am sad. Choose a kind reply.", ar: "\u0646\u0648\u0631\u0627 \u0642\u0627\u0644\u062A \u0625\u0646\u0647\u0627 \u062D\u0632\u064A\u0646\u0629. \u0627\u062E\u062A\u0627\u0631 \u0631\u062F \u0644\u0637\u064A\u0641.", answer: "Can I help?", options: ["Can I help?", "Go away.", "I am a book."] }, { id: "ff5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "tired", options: ["hungry", "happy", "tired"], spoken: "tired", listening: true }, { id: "ff6", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u0646\u0627 \u0633\u0639\u064A\u062F.", words: ["happy.", "am", "I"], answer: "I am happy." }, { id: "ff7", type: "choice", prompt: "Which word means \u062C\u0627\u0626\u0639?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u062C\u0627\u0626\u0639.", answer: "hungry", options: ["thirsty", "hungry", "sad"] }, { id: "ff8", type: "choice", prompt: "Omar says: I am tired. He asks for a rest. What does he want?", ar: "\u0639\u0645\u0631 \u0645\u062A\u0639\u0628 \u0648\u0637\u0644\u0628 \u064A\u0631\u062A\u0627\u062D. \u0639\u0627\u064A\u0632 \u0625\u064A\u0647\u061F", answer: "a rest", options: ["a rest", "a train", "a pencil"] }] }, { id: "festival-hobbies", name: "\u0645\u0633\u0631\u062D \u0627\u0644\u0645\u0648\u0627\u0647\u0628", en: "Things we like", color: "#d49c9c", x: 70, y: 27, goal: "\u062A\u0641\u0647\u0645 \u0647\u0648\u0627\u064A\u0627\u062A \u0648\u062A\u0641\u0636\u064A\u0644\u0627\u062A \u0641\u064A \u062D\u0648\u0627\u0631 \u0648\u062A\u0631\u062F \u0639\u0644\u0649 \u062F\u0639\u0648\u0629.", vocab: [["read", "\u064A\u0642\u0631\u0623"], ["draw", "\u064A\u0631\u0633\u0645"], ["sing", "\u064A\u063A\u0646\u064A"], ["dance", "\u064A\u0631\u0642\u0635"], ["play football", "\u064A\u0644\u0639\u0628 \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645"], ["I like drawing.", "\u0623\u062D\u0628 \u0627\u0644\u0631\u0633\u0645."], ["Let us play.", "\u0647\u064A\u0627 \u0646\u0644\u0639\u0628."]], tasks: [{ id: "fh1", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "draw", options: ["sing", "draw", "read"], spoken: "draw", listening: true }, { id: "fh2", type: "choice", prompt: "Nora likes reading. What does she want?", ar: "\u0646\u0648\u0631\u0627 \u0628\u062A\u062D\u0628 \u0627\u0644\u0642\u0631\u0627\u0621\u0629. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0644\u064A \u0647\u064A\u0633\u0627\u0639\u062F\u0647\u0627.", answer: "a book", options: ["a book", "a coat", "a banana"] }, { id: "fh3", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u062D\u0628 \u0627\u0644\u0631\u0633\u0645.", words: ["drawing.", "I", "like"], answer: "I like drawing." }, { id: "fh4", type: "choice", prompt: "Omar says: Let us play football. Choose a friendly yes.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0648\u0627\u0641\u0642\u0629 \u0644\u0637\u064A\u0641\u0629 \u0639\u0644\u0649 \u062F\u0639\u0648\u0629 \u0639\u0645\u0631.", answer: "Yes, let us play.", options: ["Yes, let us play.", "I am a hat.", "It is cold."] }, { id: "fh5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "sing", options: ["dance", "read", "sing"], spoken: "sing", listening: true }, { id: "fh6", type: "choice", prompt: "Which word means \u064A\u0631\u0642\u0635?", ar: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0639\u0646\u0649 \u064A\u0631\u0642\u0635.", answer: "dance", options: ["draw", "dance", "read"] }, { id: "fh7", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0647\u064A\u0627 \u0646\u0644\u0639\u0628.", words: ["play.", "us", "Let"], answer: "Let us play." }, { id: "fh8", type: "choice", prompt: "Nora says: No, thank you. Is she accepting the invitation?", ar: "\u0627\u062E\u062A\u0627\u0631\u062A \u0646\u0648\u0631\u0627 \u062A\u0631\u0641\u0636 \u0628\u0623\u062F\u0628. \u0647\u0644 \u0648\u0627\u0641\u0642\u062A\u061F", answer: "No", options: ["Yes", "No", "Monday"] }] }, { id: "festival-birthday", name: "\u062D\u0643\u0627\u064A\u0629 \u0627\u0644\u0645\u0647\u0631\u062C\u0627\u0646", en: "A birthday mission", color: "#dbbd72", x: 88, y: 13, goal: "\u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0623\u0639\u062F\u0627\u062F \u0648\u0627\u0644\u062A\u062D\u064A\u0629 \u0648\u0627\u0644\u0637\u0644\u0628 \u0648\u0627\u0644\u0648\u0642\u062A \u0641\u064A \u0645\u0647\u0645\u0629 \u062C\u062F\u064A\u062F\u0629.", vocab: [["birthday", "\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F"], ["cake", "\u0643\u0639\u0643\u0629"], ["present", "\u0647\u062F\u064A\u0629"], ["Happy birthday!", "\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F \u0633\u0639\u064A\u062F!"], ["thirteen \xB7 fourteen \xB7 fifteen", "\u0661\u0663 \xB7 \u0661\u0664 \xB7 \u0661\u0665"], ["sixteen \xB7 seventeen \xB7 eighteen", "\u0661\u0666 \xB7 \u0661\u0667 \xB7 \u0661\u0668"], ["nineteen \xB7 twenty", "\u0661\u0669 \xB7 \u0662\u0660"]], tasks: [{ id: "fb1", type: "choice", prompt: "It is Nora's birthday. Choose a greeting.", ar: "\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F \u0646\u0648\u0631\u0627 \u0641\u064A \u0627\u0644\u0642\u0635\u0629. \u062A\u062E\u062A\u0627\u0631 \u062A\u0642\u0648\u0644 \u0625\u064A\u0647\u061F", answer: "Happy birthday!", options: ["Good night!", "Happy birthday!", "I am hungry."] }, { id: "fb2", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "15", options: ["13", "15", "18"], spoken: "fifteen", listening: true }, { id: "fb3", type: "count20", prompt: "Prepare thirteen stars for the festival.", ar: "\u062C\u0647\u0651\u0632\u0661\u0663 \u0646\u062C\u0645\u0629\u060C \u0645\u0645\u0643\u0646 \u062A\u0634\u064A\u0644 \u0648\u062A\u0632\u0648\u062F \u0642\u0628\u0644 \u0627\u0644\u062A\u0623\u0643\u064A\u062F.", answer: 13, max: 20 }, { id: "fb4", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062A\u062D\u064A\u0629: \u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F \u0633\u0639\u064A\u062F!", words: ["birthday!", "Happy"], answer: "Happy birthday!" }, { id: "fb5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "20", options: ["12", "19", "20"], spoken: "twenty", listening: true }, { id: "fb6", type: "choice", prompt: "Omar asks: Can I have juice, please? Choose a helpful reply.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0631\u062F \u0627\u0644\u0645\u0646\u0627\u0633\u0628 \u0644\u0637\u0644\u0628 \u0639\u0645\u0631.", answer: "Here you are.", options: ["Here you are.", "It is a lion.", "Monday."] }, { id: "fb7", type: "count20", prompt: "Prepare sixteen stars.", ar: "\u062C\u0647\u0651\u0632\u0661\u0666 \u0646\u062C\u0645\u0629 \u0644\u0644\u0645\u0647\u0631\u062C\u0627\u0646.", answer: 16, max: 20 }, { id: "fb8", type: "choice", prompt: "The party is at three o'clock on Friday. Choose the day.", ar: "\u0627\u0644\u062D\u0641\u0644\u0629 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u0627\u0644\u0633\u0627\u0639\u0629\u0663 \u064A\u0648\u0645 \u0627\u0644\u062C\u0645\u0639\u0629. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u064A\u0648\u0645.", answer: "Friday", options: ["Sunday", "Friday", "Tuesday"] }, { id: "fcr1", type: "choice", prompt: "A new guest arrives. Choose a greeting.", ar: "\u0636\u064A\u0641 \u062C\u062F\u064A\u062F \u0648\u0635\u0644 \u0627\u0644\u0645\u0647\u0631\u062C\u0627\u0646. \u062A\u062D\u064A\u0651\u064A\u0647 \u0625\u0632\u0627\u064A\u061F", answer: "Hello!", options: ["Goodbye!", "Hello!", "I am tired."], review: true }, { id: "fcr2", type: "letter-pair", prompt: "Match B with its small letter.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u063A\u064A\u0631 \u0627\u0644\u0645\u0646\u0627\u0633\u0628.", upper: "B", answer: "b", options: ["m", "b", "s"], review: true }, { id: "fcr3", type: "pack", prompt: "Pack the book and the pencil.", ar: "\u062C\u0647\u0632 \u0627\u0644\u0643\u062A\u0627\u0628 \u0648\u0642\u0644\u0645 \u0627\u0644\u0631\u0635\u0627\u0635.", answer: "book|pencil", items: ["book", "pencil", "ruler", "eraser"], required: 2, review: true }, { id: "fcr4", type: "choice", prompt: "The rabbit can jump. Choose the action.", ar: "\u0623\u0631\u0646\u0628 \u0627\u0644\u0642\u0635\u0629 \u0628\u064A\u0642\u0641\u0632. \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0641\u0639\u0644.", answer: "jump", options: ["swim", "jump", "fly"], review: true }, { id: "fcr5", type: "choice", prompt: "Listen and choose.", ar: "\u0627\u0633\u0645\u0639\u060C \u0648\u0627\u062E\u062A\u0627\u0631.", answer: "water", options: ["milk", "water", "juice"], spoken: "water", listening: true, review: true }, { id: "fcr6", type: "clock", prompt: "Set the clock to three o'clock.", ar: "\u062D\u0631\u0651\u0643 \u0639\u0642\u0631\u0628 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0644\u0644\u0633\u0627\u0639\u0629\u0663\u060C \u0648\u0627\u0644\u062F\u0642\u0627\u064A\u0642 \u0639\u0644\u0649\u0661\u0662.", hour: 3, answer: "3", review: true }, { id: "fcr7", type: "timeline", prompt: "Put Monday, Tuesday and Wednesday in order.", ar: "\u0631\u062A\u0628 \u0627\u0644\u0623\u064A\u0627\u0645 \u0628\u062F\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u0627\u062B\u0646\u064A\u0646.", events: ["Wednesday", "Monday", "Tuesday"], answer: "Monday|Tuesday|Wednesday", review: true }, { id: "fcr8", type: "choice", prompt: "Nora is thirsty. Choose a polite request for her.", ar: "\u0627\u062E\u062A\u0627\u0631 \u0637\u0644\u0628 \u0645\u0627\u0621 \u0628\u0623\u062F\u0628 \u0644\u0646\u0648\u0631\u0627.", answer: "Water, please.", options: ["Water, please.", "I can water.", "It is a hat."], review: true }, { id: "fcr9", type: "order", prompt: "Put the words in order.", ar: "\u0631\u062A\u0651\u0628 \u0627\u0644\u062C\u0645\u0644\u0629: \u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0633\u0628\u0627\u062D\u0629.", words: ["swim.", "can", "I"], answer: "I can swim.", review: true }, { id: "fcr10", type: "choice", prompt: "Your friend gives you a present. Choose your reply.", ar: "\u0635\u062F\u064A\u0642\u0643 \u0641\u064A \u0627\u0644\u0642\u0635\u0629 \u0642\u062F\u0651\u0645 \u0647\u062F\u064A\u0629. \u062A\u062E\u062A\u0627\u0631 \u062A\u0642\u0648\u0644 \u0625\u064A\u0647\u061F", answer: "Thank you.", options: ["Thank you.", "Go away.", "I am a chair."], review: true }] }]] }, fr: { course: { id: "fr", locale: "fr-FR", name: "\u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629", title: "Voyage en France", alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ", alphabetNote: "\u0662\u0666 \u062D\u0631\u0641\u064B\u0627. \u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641 \u0645\u062E\u062A\u0644\u0641 \u0639\u0646 \u0635\u0648\u062A\u0647 \u062F\u0627\u062E\u0644 \u0627\u0644\u0643\u0644\u0645\u0627\u062A. \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0645\u062B\u0644 \xE9 \u0648\xE8 \u0648\xE7 \u0645\u0647\u0645\u0629 \u0641\u064A \u0627\u0644\u0643\u062A\u0627\u0628\u0629\u060C \u0648\u0644\u064A\u0633\u062A \u062D\u0631\u0648\u0641\u064B\u0627 \u0625\u0636\u0627\u0641\u064A\u0629 \u0641\u064A \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0623\u0628\u062C\u062F\u064A\u0629.", maps: [{ id: "bonjour", title: "\u0628\u0627\u0631\u064A\u0633", art: "starter-world.webp", lessons: [{ id: "salut", title: "\u0645\u064A\u0646\u0627\u0621 \u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u0627\u0644\u062A\u062D\u064A\u0629", goal: "\u062A\u0643\u062A\u0634\u0641 \u0634\u0643\u0644 \u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u062A\u062D\u064A\u0651\u064A \u0635\u062F\u064A\u0642\u064B\u0627 \u0648\u062A\u0639\u0631\u0651\u0641 \u0634\u062E\u0635\u064A\u0629 \u062E\u064A\u0627\u0644\u064A\u0629.", items: [{ text: "Bonjour !", ar: "\u0623\u0647\u0644\u064B\u0627 / \u0635\u0628\u0627\u062D \u0627\u0644\u062E\u064A\u0631" }, { text: "Salut !", ar: "\u0623\u0647\u0644\u064B\u0627 \u0628\u064A\u0646 \u0627\u0644\u0623\u0635\u062F\u0642\u0627\u0621" }, { text: "Au revoir !", ar: "\u0625\u0644\u0649 \u0627\u0644\u0644\u0642\u0627\u0621" }, { text: "Merci !", ar: "\u0634\u0643\u0631\u064B\u0627" }, { text: "Comment tu t\u2019appelles ?", ar: "\u0645\u0627 \u0627\u0633\u0645\u0643\u061F \u0644\u0635\u062F\u064A\u0642" }, { text: "Je m\u2019appelle Lina.", ar: "\u0627\u0633\u0645\u064A \u0644\u064A\u0646\u0627." }], sentence: "Je m\u2019appelle Lina.", meaning: "\u0627\u0633\u0645\u064A \u0644\u064A\u0646\u0627.", note: "\u0628\u0646\u0633\u062A\u062E\u062F\u0645 tu \u0645\u0639 \u0635\u062F\u064A\u0642 \u0641\u064A \u0627\u0644\u0642\u0635\u0629. Bonjour \u062A\u062D\u064A\u0629 \u0639\u0646\u062F \u0627\u0644\u0644\u0642\u0627\u0621\u060C \u0645\u0634 \u0639\u0646\u062F \u0627\u0644\u0648\u062F\u0627\u0639.", scenes: [] }, { id: "nombres", title: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0623\u0639\u062F\u0627\u062F", goal: "\u062A\u0639\u062F\u0651 \u0645\u0646 \u0635\u0641\u0631 \u0644\u0639\u0634\u0631\u0629 \u0648\u062A\u0641\u0647\u0645 \u0639\u0645\u0631 \u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "z\xE9ro", ar: "\u0660" }, { text: "un", ar: "\u0661" }, { text: "deux", ar: "\u0662" }, { text: "trois", ar: "\u0663" }, { text: "quatre", ar: "\u0664" }, { text: "cinq", ar: "\u0665" }, { text: "six", ar: "\u0666" }, { text: "sept", ar: "\u0667" }, { text: "huit", ar: "\u0668" }, { text: "neuf", ar: "\u0669" }, { text: "dix", ar: "\u0661\u0660" }, { text: "J\u2019ai sept ans.", ar: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A." }], sentence: "J\u2019ai sept ans.", meaning: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A.", note: "\u0641\u064A \u0627\u0644\u0641\u0631\u0646\u0633\u064A \u0628\u0646\u0633\u062A\u062E\u062F\u0645 avoir \u0644\u0644\u0639\u0645\u0631: J\u2019ai sept ans. \u0627\u0644\u0642\u0635\u0629 \u062E\u064A\u0627\u0644\u064A\u0629 \u0648\u0645\u0634 \u0628\u0646\u0637\u0644\u0628 \u0633\u0646\u0651\u0643.", scenes: [{ id: "count-3", type: "count", prompt: "Place trois \xE9toiles.", answer: "3", limit: 20 }, { id: "count-7", type: "count", prompt: "Place sept \xE9toiles.", answer: "7", limit: 20 }, { id: "count-0", type: "count", prompt: "Place z\xE9ro \xE9toile.", answer: "0", limit: 20 }, { id: "count-10", type: "count", prompt: "Place dix \xE9toiles.", answer: "10", limit: 20 }] }, { id: "famille", title: "\u0628\u064A\u062A \u0627\u0644\u0623\u0633\u0631\u0629", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0623\u0633\u0631\u0629 \u062E\u064A\u0627\u0644\u064A\u0629 \u0648\u062A\u062D\u0641\u0638 \u0627\u0644\u0627\u0633\u0645 \u0645\u0639 \u0623\u062F\u0627\u062A\u0647.", items: [{ text: "la m\xE8re", ar: "\u0627\u0644\u0623\u0645" }, { text: "le p\xE8re", ar: "\u0627\u0644\u0623\u0628" }, { text: "la s\u0153ur", ar: "\u0627\u0644\u0623\u062E\u062A" }, { text: "le fr\xE8re", ar: "\u0627\u0644\u0623\u062E" }, { text: "la grand-m\xE8re", ar: "\u0627\u0644\u062C\u062F\u0629" }, { text: "le grand-p\xE8re", ar: "\u0627\u0644\u062C\u062F" }, { text: "la famille", ar: "\u0627\u0644\u0623\u0633\u0631\u0629" }], sentence: "Voici ma famille.", meaning: "\u0647\u0630\u0647 \u0623\u0633\u0631\u062A\u064A.", note: "\u0627\u0644\u0623\u062F\u0627\u0629 \u062C\u0632\u0621 \u0645\u0646 \u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0643\u0644\u0645\u0629. ma \u0647\u0646\u0627 \u0645\u0639 famille \u0627\u0644\u0645\u0624\u0646\u062B\u0629.", scenes: [] }, { id: "couleurs", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646", goal: "\u062A\u0642\u0631\u0623 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062C\u0645\u0644\u0629 \u0648\u0635\u0641 \u0642\u0635\u064A\u0631\u0629.", items: [{ text: "rouge", ar: "\u0623\u062D\u0645\u0631" }, { text: "bleu", ar: "\u0623\u0632\u0631\u0642" }, { text: "vert", ar: "\u0623\u062E\u0636\u0631" }, { text: "jaune", ar: "\u0623\u0635\u0641\u0631" }, { text: "noir", ar: "\u0623\u0633\u0648\u062F" }, { text: "blanc", ar: "\u0623\u0628\u064A\u0636" }, { text: "rose", ar: "\u0648\u0631\u062F\u064A" }, { text: "orange", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u064A" }], sentence: "Le ballon est rouge.", meaning: "\u0627\u0644\u0643\u0631\u0629 \u062D\u0645\u0631\u0627\u0621.", note: "\u0623\u0644\u0648\u0627\u0646 \u0645\u0641\u0631\u062F\u0629 \u0647\u0646\u0627. \u0648\u0635\u0641 \u0627\u0644\u0627\u0633\u0645 \u0628\u064A\u062A\u063A\u064A\u0631 \u0623\u062D\u064A\u0627\u0646\u064B\u0627 \u062D\u0633\u0628 \u062C\u0646\u0633\u0647 \u0648\u0639\u062F\u062F\u0647\u060C \u0632\u064A bleu \u0648bleue.", scenes: [{ id: "paint-red", type: "paint", prompt: "Le ballon est rouge.", answer: "rouge", options: ["bleu", "rouge", "jaune", "vert"] }, { id: "paint-blue", type: "paint", prompt: "Le ballon est bleu.", answer: "bleu", options: ["bleu", "rouge", "jaune", "vert"] }] }, { id: "corps", title: "\u0645\u0631\u0635\u062F \u0627\u0644\u062C\u0633\u0645 \u0648\u0645\u0647\u0645\u0629 \u0627\u0644\u0644\u0642\u0627\u0621", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u062C\u0633\u0645 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u062A\u062D\u064A\u0629 \u0648\u0627\u0644\u0639\u0645\u0631.", items: [{ text: "la t\xEAte", ar: "\u0627\u0644\u0631\u0623\u0633" }, { text: "la main", ar: "\u0627\u0644\u064A\u062F" }, { text: "le pied", ar: "\u0627\u0644\u0642\u062F\u0645" }, { text: "le nez", ar: "\u0627\u0644\u0623\u0646\u0641" }, { text: "la bouche", ar: "\u0627\u0644\u0641\u0645" }, { text: "les yeux", ar: "\u0627\u0644\u0639\u064A\u0646\u0627\u0646 / \u0627\u0644\u0639\u064A\u0648\u0646" }, { text: "les oreilles", ar: "\u0627\u0644\u0623\u0630\u0646\u0627\u0646 / \u0627\u0644\u0622\u0630\u0627\u0646" }], sentence: "Touche ta t\xEAte.", meaning: "\u0627\u0644\u0645\u0633 \u0631\u0623\u0633\u0643.", note: "\u0622\u062E\u0631 \u0627\u0644\u062F\u0631\u0633 \u0641\u064A\u0647 \u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u0646 \u062F\u0631\u0648\u0633 \u0627\u0644\u062E\u0631\u064A\u0637\u0629\u060C \u0645\u0634 \u062F\u0631\u0633 \u0633\u0627\u062F\u0633.", scenes: [] }] }, { id: "maison", title: "\u0648\u0627\u062F\u064A \u0627\u0644\u0644\u0648\u0627\u0631", art: "discovery-world.webp", lessons: [{ id: "pieces", title: "\u063A\u0631\u0641 \u0627\u0644\u0628\u064A\u062A", goal: "\u062A\u0643\u062A\u0634\u0641 \u0623\u0633\u0645\u0627\u0621 \u063A\u0631\u0641 \u0627\u0644\u0628\u064A\u062A.", items: [{ text: "la maison", ar: "\u0627\u0644\u0628\u064A\u062A" }, { text: "la cuisine", ar: "\u0627\u0644\u0645\u0637\u0628\u062E" }, { text: "la chambre", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u0646\u0648\u0645" }, { text: "le salon", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u062C\u0644\u0648\u0633" }, { text: "la salle de bains", ar: "\u0627\u0644\u062D\u0645\u0651\u0627\u0645" }, { text: "le jardin", ar: "\u0627\u0644\u062D\u062F\u064A\u0642\u0629" }], sentence: "Voici la cuisine.", meaning: "\u0647\u0630\u0627 \u0647\u0648 \u0627\u0644\u0645\u0637\u0628\u062E.", note: "", scenes: [] }, { id: "meubles", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u062B\u0627\u062B", goal: "\u062A\u0631\u0628\u0637 \u0627\u0644\u0623\u062B\u0627\u062B \u0628\u0623\u062F\u0627\u0629 un \u0623\u0648 une.", items: [{ text: "une table", ar: "\u0637\u0627\u0648\u0644\u0629" }, { text: "une chaise", ar: "\u0643\u0631\u0633\u064A" }, { text: "un lit", ar: "\u0633\u0631\u064A\u0631" }, { text: "un canap\xE9", ar: "\u0623\u0631\u064A\u0643\u0629" }, { text: "une porte", ar: "\u0628\u0627\u0628" }, { text: "une fen\xEAtre", ar: "\u0646\u0627\u0641\u0630\u0629" }], sentence: "Il y a une table.", meaning: "\u062A\u0648\u062C\u062F \u0637\u0627\u0648\u0644\u0629.", note: "un \u0645\u0639 \u0627\u0644\u0645\u0630\u0643\u0631 \u0627\u0644\u0645\u0641\u0631\u062F\u060C une \u0645\u0639 \u0627\u0644\u0645\u0624\u0646\u062B \u0627\u0644\u0645\u0641\u0631\u062F. \u0627\u0644\u0646\u0648\u0639 \u0627\u0644\u0644\u063A\u0648\u064A \u0645\u0634 \u0644\u0627\u0632\u0645 \u064A\u0637\u0627\u0628\u0642 \u0627\u0644\u0639\u0631\u0628\u064A.", scenes: [] }, { id: "cartable", title: "\u062D\u0642\u064A\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", goal: "\u062A\u062C\u0647\u0632 \u062D\u0642\u064A\u0628\u0629 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u0629.", items: [{ text: "un cartable", ar: "\u062D\u0642\u064A\u0628\u0629 \u0645\u062F\u0631\u0633\u0629", art: "schoolbag" }, { text: "un livre", ar: "\u0643\u062A\u0627\u0628" }, { text: "un cahier", ar: "\u0643\u0631\u0627\u0633\u0629" }, { text: "un crayon", ar: "\u0642\u0644\u0645 \u0631\u0635\u0627\u0635" }, { text: "une gomme", ar: "\u0645\u0645\u062D\u0627\u0629" }, { text: "une r\xE8gle", ar: "\u0645\u0633\u0637\u0631\u0629" }], sentence: "J\u2019ai un livre.", meaning: "\u0645\u0639\u064A \u0643\u062A\u0627\u0628.", note: "", scenes: [{ id: "pack-bag", type: "pack", prompt: "Pr\xE9pare le cartable : un livre, un crayon et une gomme.", answer: "un crayon|un livre|une gomme", options: ["un livre", "une chaise", "un crayon", "une gomme", "un lit"] }] }, { id: "positions", title: "\u0644\u0639\u0628\u0629 \u0627\u0644\u0645\u0643\u0627\u0646", goal: "\u062A\u0641\u0647\u0645 dans \u0648sur \u0648sous \u062F\u0627\u062E\u0644 \u062C\u0645\u0644\u0629.", items: [{ text: "dans la bo\xEEte", ar: "\u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0646\u062F\u0648\u0642" }, { text: "sur la table", ar: "\u0641\u0648\u0642 \u0627\u0644\u0637\u0627\u0648\u0644\u0629" }, { text: "sous la chaise", ar: "\u062A\u062D\u062A \u0627\u0644\u0643\u0631\u0633\u064A" }, { text: "la bo\xEEte", ar: "\u0627\u0644\u0635\u0646\u062F\u0648\u0642" }, { text: "le ballon", ar: "\u0627\u0644\u0643\u0631\u0629", art: "ball" }, { text: "le chat", ar: "\u0627\u0644\u0642\u0637", art: "cat" }], sentence: "Le chat est sous la table.", meaning: "\u0627\u0644\u0642\u0637 \u062A\u062D\u062A \u0627\u0644\u0637\u0627\u0648\u0644\u0629.", note: "dans \u0645\u0639\u0646\u0627\u0647\u0627 \u062F\u0627\u062E\u0644. sur \u0641\u0648\u0642 \u0633\u0637\u062D\u060C \u0648sous \u062A\u062D\u062A.", scenes: [{ id: "place-under", type: "position", prompt: "Le chat est sous la table.", answer: "sous", options: ["sur", "sous", "dans"] }, { id: "place-on", type: "position", prompt: "Le ballon est sur la table.", answer: "sur", options: ["sur", "sous", "dans"] }] }, { id: "classe", title: "\u0645\u0647\u0645\u0629 \u0627\u0644\u0641\u0635\u0644", goal: "\u062A\u0641\u0647\u0645 \u0623\u0648\u0627\u0645\u0631 \u0627\u0644\u0641\u0635\u0644 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u064A\u062A \u0648\u0627\u0644\u062D\u0642\u064A\u0628\u0629.", items: [{ text: "\xC9coute !", ar: "\u0627\u0633\u0645\u0639!" }, { text: "Regarde !", ar: "\u0627\u0646\u0638\u0631!" }, { text: "Lis !", ar: "\u0627\u0642\u0631\u0623!" }, { text: "Ouvre le livre !", ar: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628!" }, { text: "Ferme le livre !", ar: "\u0623\u063A\u0644\u0642 \u0627\u0644\u0643\u062A\u0627\u0628!" }, { text: "Assieds-toi !", ar: "\u0627\u062C\u0644\u0633!" }], sentence: "Ouvre le livre !", meaning: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628!", note: "\u0623\u0648\u0627\u0645\u0631 \u0644\u0635\u062F\u064A\u0642 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u0642\u0635\u0629. \u0644\u0627 \u062A\u062D\u062A\u0627\u062C \u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646\u064B\u0627 \u0648\u0644\u0627 \u062D\u0631\u0643\u0629 \u0641\u0639\u0644\u064A\u0629 \u0644\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u0644\u0639\u0628\u0629.", scenes: [] }] }, { id: "jardin", title: "\u0628\u0631\u0648\u0641\u0627\u0646\u0633", art: "garden-world.webp", lessons: [{ id: "animaux", title: "\u0623\u0635\u062F\u0642\u0627\u0621 \u0627\u0644\u062D\u062F\u064A\u0642\u0629", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0623\u0644\u064A\u0641\u0629.", items: [{ text: "un chat", ar: "\u0642\u0637", art: "cat" }, { text: "un chien", ar: "\u0643\u0644\u0628", art: "dog" }, { text: "un lapin", ar: "\u0623\u0631\u0646\u0628", art: "rabbit" }, { text: "un poisson", ar: "\u0633\u0645\u0643\u0629", art: "fish" }, { text: "un oiseau", ar: "\u0637\u0627\u0626\u0631", art: "bird" }, { text: "une tortue", ar: "\u0633\u0644\u062D\u0641\u0627\u0629" }], sentence: "Voici un lapin.", meaning: "\u0647\u0630\u0627 \u0623\u0631\u0646\u0628.", note: "", scenes: [{ id: "pet-cat", type: "gallery", prompt: "Trouve un chat.", answer: "un chat", options: [["un lapin", "rabbit"], ["un chat", "cat"], ["un chien", "dog"]] }, { id: "pet-fish", type: "gallery", prompt: "Trouve un poisson.", answer: "un poisson", options: [["un oiseau", "bird"], ["un chien", "dog"], ["un poisson", "fish"]] }] }, { id: "safari", title: "\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A", goal: "\u062A\u0635\u0641 \u062D\u062C\u0645 \u062D\u064A\u0648\u0627\u0646 \u0641\u064A \u062C\u0645\u0644\u0629 \u0642\u0635\u064A\u0631\u0629.", items: [{ text: "un lion", ar: "\u0623\u0633\u062F", art: "lion" }, { text: "une girafe", ar: "\u0632\u0631\u0627\u0641\u0629", art: "giraffe" }, { text: "un \xE9l\xE9phant", ar: "\u0641\u064A\u0644", art: "elephant" }, { text: "un singe", ar: "\u0642\u0631\u062F", art: "monkey" }, { text: "un z\xE8bre", ar: "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", art: "zebra" }, { text: "grand", ar: "\u0643\u0628\u064A\u0631 / \u0637\u0648\u064A\u0644\u060C \u0645\u0630\u0643\u0631" }, { text: "petit", ar: "\u0635\u063A\u064A\u0631\u060C \u0645\u0630\u0643\u0631" }], sentence: "L\u2019\xE9l\xE9phant est grand.", meaning: "\u0627\u0644\u0641\u064A\u0644 \u0643\u0628\u064A\u0631.", note: "\u0645\u0639 girafe \u0646\u0642\u0648\u0644 grande \u0623\u0648 petite. \u0647\u0646\u0627 \u0627\u0644\u062C\u0645\u0644\u0629 \u0639\u0646 \xE9l\xE9phant \u0627\u0644\u0645\u0630\u0643\u0631.", scenes: [{ id: "safari-giraffe", type: "gallery", prompt: "Trouve une girafe.", answer: "une girafe", options: [["un lion", "lion"], ["une girafe", "giraffe"], ["un z\xE8bre", "zebra"]] }] }, { id: "actions", title: "\u0645\u0633\u0627\u0631 \u0627\u0644\u062D\u0631\u0643\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u0641\u0639\u0627\u0644\u064B\u0627 \u0645\u0639 Je peux.", items: [{ text: "sauter", ar: "\u064A\u0642\u0641\u0632" }, { text: "courir", ar: "\u064A\u062C\u0631\u064A" }, { text: "nager", ar: "\u064A\u0633\u0628\u062D" }, { text: "danser", ar: "\u064A\u0631\u0642\u0635" }, { text: "chanter", ar: "\u064A\u063A\u0646\u064A" }, { text: "marcher", ar: "\u064A\u0645\u0634\u064A" }], sentence: "Je peux sauter.", meaning: "\u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0642\u0641\u0632.", note: "\u0628\u0639\u062F Je peux \u0628\u0646\u0633\u062A\u062E\u062F\u0645 \u0635\u064A\u063A\u0629 \u0627\u0644\u0641\u0639\u0644 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629. \u0627\u0644\u0646\u0634\u0627\u0637 \u0627\u062E\u062A\u064A\u0627\u0631 \u0648\u0642\u0631\u0627\u0621\u0629\u060C \u0645\u0634 \u0627\u062E\u062A\u0628\u0627\u0631 \u0642\u062F\u0631\u0629 \u062C\u0633\u0645\u0627\u0646\u064A\u0629.", scenes: [] }, { id: "pique-nique", title: "\u0633\u0644\u0629 \u0627\u0644\u0646\u0632\u0647\u0629", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u062A\u0642\u0648\u0644 \u0645\u0627 \u062A\u062D\u0628\u0647 \u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "une pomme", ar: "\u062A\u0641\u0627\u062D\u0629", art: "apple" }, { text: "une banane", ar: "\u0645\u0648\u0632\u0629", art: "banana" }, { text: "une orange", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u0629", art: "orange" }, { text: "le pain", ar: "\u0627\u0644\u062E\u0628\u0632", art: "bread" }, { text: "le fromage", ar: "\u0627\u0644\u062C\u0628\u0646", art: "cheese" }, { text: "le riz", ar: "\u0627\u0644\u0623\u0631\u0632", art: "rice" }], sentence: "J\u2019aime les pommes.", meaning: "\u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D.", note: "\u0644\u0644\u062A\u0639\u0628\u064A\u0631 \u0639\u0646 \u062A\u0641\u0636\u064A\u0644 \u0639\u0627\u0645 \u0647\u0646\u0627 \u0628\u0646\u0642\u0648\u0644 J\u2019aime les pommes. \u0645\u0634 \u0643\u0644 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0637\u0639\u0627\u0645 \u0628\u062A\u0627\u062E\u062F \u0646\u0641\u0633 \u0627\u0644\u0623\u062F\u0627\u0629.", scenes: [{ id: "picnic-pack", type: "pack", prompt: "Pr\xE9pare le pique-nique : une pomme et une banane.", answer: "une banane|une pomme", options: ["une pomme", "un chapeau", "une banane", "un crayon"] }] }, { id: "boissons", title: "\u0643\u0634\u0643 \u0627\u0644\u0639\u0635\u064A\u0631 \u0648\u0645\u0647\u0645\u0629 \u0627\u0644\u062D\u062F\u064A\u0642\u0629", goal: "\u062A\u0637\u0644\u0628 \u0645\u0634\u0631\u0648\u0628\u064B\u0627 \u0628\u0623\u062F\u0628 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.", items: [{ text: "de l\u2019eau", ar: "\u0645\u0627\u0621" }, { text: "du lait", ar: "\u062D\u0644\u064A\u0628" }, { text: "du jus", ar: "\u0639\u0635\u064A\u0631" }, { text: "un verre", ar: "\u0643\u0648\u0628" }, { text: "s\u2019il te pla\xEEt", ar: "\u0645\u0646 \u0641\u0636\u0644\u0643\u060C \u0644\u0635\u062F\u064A\u0642" }, { text: "Merci !", ar: "\u0634\u0643\u0631\u064B\u0627" }], sentence: "De l\u2019eau, s\u2019il te pla\xEEt.", meaning: "\u0645\u0627\u0621\u060C \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "\u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0643\u0645\u064A\u0629 \u0647\u0646\u0627 \u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u0639\u0628\u0627\u0631\u0629. s\u2019il te pla\xEEt \u0644\u0635\u062F\u064A\u0642\u060C \u0648s\u2019il vous pla\xEEt \u0644\u0644\u0645\u062E\u0627\u0637\u0628\u0629 \u0627\u0644\u0645\u0647\u0630\u0628\u0629 \u0623\u0648 \u0627\u0644\u062C\u0645\u0627\u0639\u0629.", scenes: [] }] }, { id: "ville", title: "\u0627\u0644\u0631\u064A\u0641\u064A\u0631\u0627 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629", art: "town-world.webp", lessons: [{ id: "lieux", title: "\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0645\u0627\u0643\u0646 \u0641\u064A \u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629.", items: [{ text: "l\u2019\xE9cole", ar: "\u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "school" }, { text: "le parc", ar: "\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0639\u0627\u0645\u0629", art: "park" }, { text: "la biblioth\xE8que", ar: "\u0627\u0644\u0645\u0643\u062A\u0628\u0629", art: "library" }, { text: "l\u2019h\xF4pital", ar: "\u0627\u0644\u0645\u0633\u062A\u0634\u0641\u0649", art: "hospital" }, { text: "le magasin", ar: "\u0627\u0644\u0645\u062A\u062C\u0631", art: "shop" }, { text: "la gare", ar: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0642\u0637\u0627\u0631" }], sentence: "Je vais au parc.", meaning: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0639\u0627\u0645\u0629.", note: "au \u0647\u0646\u0627 \u0646\u0627\u062A\u062C\u0629 \u0639\u0646 \xE0 \u0645\u0639 le. \u0628\u0646\u062D\u0641\u0638 \u0627\u0644\u0639\u0628\u0627\u0631\u0629 \u0643\u0627\u0645\u0644\u0629 \u0641\u064A \u0627\u0644\u0628\u062F\u0627\u064A\u0629.", scenes: [{ id: "town-library", type: "gallery", prompt: "Trouve la biblioth\xE8que.", answer: "la biblioth\xE8que", options: [["le parc", "park"], ["la biblioth\xE8que", "library"], ["le magasin", "shop"]] }] }, { id: "transport", title: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062A", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0648\u0633\u0627\u0626\u0644 \u0627\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062A.", items: [{ text: "le bus", ar: "\u0627\u0644\u062D\u0627\u0641\u0644\u0629", art: "bus" }, { text: "la voiture", ar: "\u0627\u0644\u0633\u064A\u0627\u0631\u0629", art: "car" }, { text: "le v\xE9lo", ar: "\u0627\u0644\u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "le train", ar: "\u0627\u0644\u0642\u0637\u0627\u0631", art: "train" }, { text: "le bateau", ar: "\u0627\u0644\u0642\u0627\u0631\u0628", art: "boat" }, { text: "\xE0 pied", ar: "\u0633\u064A\u0631\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u062F\u0627\u0645" }], sentence: "Je vais \xE0 v\xE9lo.", meaning: "\u0623\u0630\u0647\u0628 \u0628\u0627\u0644\u062F\u0631\u0627\u062C\u0629.", note: "\u0628\u0646\u0642\u0648\u0644 \xE0 v\xE9lo \u0648\xE0 pied\u060C \u0644\u0643\u0646 en voiture \u0648en train.", scenes: [{ id: "transport-train", type: "gallery", prompt: "Trouve le train.", answer: "le train", options: [["le train", "train"], ["le bus", "bus"], ["le bateau", "boat"]] }] }, { id: "vetements", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0645\u0644\u0627\u0628\u0633", goal: "\u062A\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0644\u0627\u0628\u0633 \u0648\u062A\u0642\u0631\u0623 Je porte.", items: [{ text: "un chapeau", ar: "\u0642\u0628\u0639\u0629", art: "hat" }, { text: "un manteau", ar: "\u0645\u0639\u0637\u0641", art: "coat" }, { text: "une chemise", ar: "\u0642\u0645\u064A\u0635", art: "shirt" }, { text: "un pantalon", ar: "\u0628\u0646\u0637\u0627\u0644", art: "trousers" }, { text: "des chaussures", ar: "\u062D\u0630\u0627\u0621 / \u0623\u062D\u0630\u064A\u0629", art: "shoes" }, { text: "une robe", ar: "\u0641\u0633\u062A\u0627\u0646" }], sentence: "Je porte un chapeau.", meaning: "\u0623\u0631\u062A\u062F\u064A \u0642\u0628\u0639\u0629.", note: "", scenes: [{ id: "wear-hat", type: "gallery", prompt: "Je porte un chapeau.", answer: "un chapeau", options: [["un manteau", "coat"], ["une chemise", "shirt"], ["un chapeau", "hat"]] }] }, { id: "meteo", title: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0637\u0642\u0633", goal: "\u062A\u0631\u0628\u0637 \u062C\u0645\u0644 \u0627\u0644\u0637\u0642\u0633 \u0628\u062D\u0627\u0644\u0629 \u0627\u0644\u062C\u0648.", items: [{ text: "Il fait beau.", ar: "\u0627\u0644\u062C\u0648 \u062C\u0645\u064A\u0644", art: "sunny" }, { text: "Il pleut.", ar: "\u062A\u0645\u0637\u0631", art: "rainy" }, { text: "Il y a du vent.", ar: "\u0647\u0646\u0627\u0643 \u0631\u064A\u0627\u062D", art: "windy" }, { text: "Il y a des nuages.", ar: "\u0647\u0646\u0627\u0643 \u0633\u062D\u0628", art: "cloudy" }, { text: "Il fait chaud.", ar: "\u0627\u0644\u062C\u0648 \u062D\u0627\u0631" }, { text: "Il fait froid.", ar: "\u0627\u0644\u062C\u0648 \u0628\u0627\u0631\u062F" }], sentence: "Il pleut.", meaning: "\u062A\u0645\u0637\u0631.", note: "\u062C\u0645\u0644 \u0627\u0644\u0637\u0642\u0633 \u0647\u0646\u0627 \u062B\u0627\u0628\u062A\u0629 \u0644\u0644\u062A\u0639\u0644\u0645. \u0645\u0634 \u0628\u0646\u062A\u0631\u062C\u0645 \u0643\u0644\u0645\u0629 \u0628\u0643\u0644\u0645\u0629 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A.", scenes: [{ id: "weather-rain", type: "gallery", prompt: "Il pleut.", answer: "Il pleut.", options: [["Il fait beau.", "sunny"], ["Il pleut.", "rainy"], ["Il y a du vent.", "windy"]] }] }, { id: "heures", title: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0645\u0647\u0645\u0629 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062F\u064A\u0646\u0629.", items: [{ text: "une heure", ar: "\u0627\u0644\u0648\u0627\u062D\u062F\u0629" }, { text: "deux heures", ar: "\u0627\u0644\u062B\u0627\u0646\u064A\u0629" }, { text: "trois heures", ar: "\u0627\u0644\u062B\u0627\u0644\u062B\u0629" }, { text: "quatre heures", ar: "\u0627\u0644\u0631\u0627\u0628\u0639\u0629" }, { text: "cinq heures", ar: "\u0627\u0644\u062E\u0627\u0645\u0633\u0629" }, { text: "six heures", ar: "\u0627\u0644\u0633\u0627\u062F\u0633\u0629" }], sentence: "Il est trois heures.", meaning: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629.", note: "\u0646\u0642\u0648\u0644 Il est une heure \u0644\u0644\u0645\u0641\u0631\u062F\u060C \u0648heures \u0645\u0639 \u0628\u0627\u0642\u064A \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0647\u0646\u0627.", scenes: [{ id: "clock-1", type: "clock", prompt: "Il est une heure.", answer: "1", options: ["1", "2", "7"] }, { id: "clock-3", type: "clock", prompt: "Il est trois heures.", answer: "3", options: ["3", "4", "9"] }, { id: "clock-6", type: "clock", prompt: "Il est six heures.", answer: "6", options: ["6", "7", "12"] }] }] }, { id: "fete", title: "\u0644\u064A\u0648\u0646", art: "festival-world.webp", lessons: [{ id: "jours", title: "\u0623\u064A\u0627\u0645 \u0627\u0644\u0645\u0647\u0631\u062C\u0627\u0646", goal: "\u062A\u0642\u0631\u0623 \u0623\u064A\u0627\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0641\u064A \u062C\u062F\u0648\u0644 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "lundi", ar: "\u0627\u0644\u0627\u062B\u0646\u064A\u0646" }, { text: "mardi", ar: "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621" }, { text: "mercredi", ar: "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621" }, { text: "jeudi", ar: "\u0627\u0644\u062E\u0645\u064A\u0633" }, { text: "vendredi", ar: "\u0627\u0644\u062C\u0645\u0639\u0629" }, { text: "samedi", ar: "\u0627\u0644\u0633\u0628\u062A" }, { text: "dimanche", ar: "\u0627\u0644\u0623\u062D\u062F" }], sentence: "Aujourd\u2019hui, c\u2019est lundi.", meaning: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0627\u062B\u0646\u064A\u0646.", note: "\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u064A\u0627\u0645 \u0628\u0627\u0644\u0641\u0631\u0646\u0633\u064A \u0628\u062A\u0628\u062F\u0623 \u0628\u062D\u0631\u0641 \u0635\u063A\u064A\u0631 \u0625\u0644\u0627 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u062C\u0645\u0644\u0629.", scenes: [] }, { id: "routine", title: "\u064A\u0648\u0645 \u0644\u064A\u0646\u0627", goal: "\u062A\u0642\u0631\u0623 \u0631\u0648\u062A\u064A\u0646 \u0634\u062E\u0635\u064A\u0629 \u0648\u0627\u062D\u062F\u0629.", items: [{ text: "Je me r\xE9veille.", ar: "\u0623\u0633\u062A\u064A\u0642\u0638", art: "wake-up" }, { text: "Je me lave.", ar: "\u0623\u063A\u062A\u0633\u0644", art: "wash" }, { text: "Je prends mon petit-d\xE9jeuner.", ar: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0641\u0637\u0648\u0631\u064A", art: "have-breakfast" }, { text: "Je vais \xE0 l\u2019\xE9cole.", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "go-to-school" }, { text: "Je joue.", ar: "\u0623\u0644\u0639\u0628", art: "play" }, { text: "Je me couche.", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0646\u0648\u0645", art: "go-to-bed" }], sentence: "Je me lave.", meaning: "\u0623\u063A\u062A\u0633\u0644.", note: "\u0643\u0644 \u0627\u0644\u062C\u0645\u0644 \u0628\u0635\u0648\u062A \u0644\u064A\u0646\u0627 \u0639\u0646 \u0646\u0641\u0633\u0647\u0627. \u0645\u0634 \u0628\u0646\u062E\u0644\u0637 je \u0645\u0639 il \u0623\u0648 elle.", scenes: [{ id: "day-order", type: "sequence", prompt: "\u0631\u062A\u0651\u0628 \u0628\u062F\u0627\u064A\u0629 \u064A\u0648\u0645 \u0644\u064A\u0646\u0627: \u062A\u0633\u062A\u064A\u0642\u0638\u060C \u062A\u063A\u062A\u0633\u0644\u060C \u062A\u062A\u0646\u0627\u0648\u0644 \u0641\u0637\u0648\u0631\u0647\u0627.", answer: "Je me r\xE9veille.|Je me lave.|Je prends mon petit-d\xE9jeuner.", options: [["Je prends mon petit-d\xE9jeuner.", "have-breakfast"], ["Je me r\xE9veille.", "wake-up"], ["Je me lave.", "wash"]] }] }, { id: "besoins", title: "\u062E\u064A\u0645\u0629 \u0627\u0644\u0645\u0634\u0627\u0639\u0631", goal: "\u062A\u0639\u0628\u0651\u0631 \u0639\u0646 \u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A \u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "Je suis contente.", ar: "\u0623\u0646\u0627 \u0633\u0639\u064A\u062F\u0629\u060C \u0644\u064A\u0646\u0627 \u062A\u062A\u062D\u062F\u062B" }, { text: "Je suis triste.", ar: "\u0623\u0646\u0627 \u062D\u0632\u064A\u0646\u0629" }, { text: "J\u2019ai faim.", ar: "\u0623\u0646\u0627 \u062C\u0627\u0626\u0639\u0629" }, { text: "J\u2019ai soif.", ar: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646\u0629" }, { text: "Je suis fatigu\xE9e.", ar: "\u0623\u0646\u0627 \u0645\u062A\u0639\u0628\u0629\u060C \u0644\u064A\u0646\u0627 \u062A\u062A\u062D\u062F\u062B" }, { text: "J\u2019ai besoin d\u2019aide.", ar: "\u0623\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u0629" }], sentence: "J\u2019ai soif.", meaning: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646\u0629.", note: "\u0627\u0644\u062A\u0639\u0628\u064A\u0631 \u0639\u0646 \u0627\u0644\u062C\u0648\u0639 \u0648\u0627\u0644\u0639\u0637\u0634 \u0647\u0646\u0627 \u0628\u0640 J\u2019ai\u060C \u0645\u0634 Je suis. contente \u0648fatigu\xE9e \u0639\u0646 \u0644\u064A\u0646\u0627.", scenes: [] }, { id: "loisirs", title: "\u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u0628", goal: "\u062A\u062E\u062A\u0627\u0631 \u0647\u0648\u0627\u064A\u0629 \u0648\u062A\u0642\u0631\u0623 \u062F\u0639\u0648\u0629 \u0648\u062F\u064A\u0629.", items: [{ text: "dessiner", ar: "\u064A\u0631\u0633\u0645" }, { text: "lire", ar: "\u064A\u0642\u0631\u0623" }, { text: "jouer au ballon", ar: "\u064A\u0644\u0639\u0628 \u0628\u0627\u0644\u0643\u0631\u0629", art: "ball" }, { text: "faire du v\xE9lo", ar: "\u064A\u0631\u0643\u0628 \u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "\xE9couter de la musique", ar: "\u064A\u0633\u062A\u0645\u0639 \u0625\u0644\u0649 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649" }, { text: "Tu veux jouer ?", ar: "\u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0644\u0639\u0628\u061F" }], sentence: "Tu veux jouer ?", meaning: "\u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0644\u0639\u0628\u061F", note: "", scenes: [] }, { id: "finale", title: "\u0645\u0647\u0645\u0629 \u0627\u0644\u0645\u0647\u0631\u062C\u0627\u0646", goal: "\u062A\u0639\u062F\u0651 \u062D\u062A\u0649 \u0639\u0634\u0631\u064A\u0646 \u0648\u062A\u0631\u0627\u062C\u0639 \u0631\u062D\u0644\u0629 \u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u062E\u0645\u0633.", items: [{ text: "onze", ar: "\u0661\u0661" }, { text: "douze", ar: "\u0661\u0662" }, { text: "treize", ar: "\u0661\u0663" }, { text: "quatorze", ar: "\u0661\u0664" }, { text: "quinze", ar: "\u0661\u0665" }, { text: "seize", ar: "\u0661\u0666" }, { text: "dix-sept", ar: "\u0661\u0667" }, { text: "dix-huit", ar: "\u0661\u0668" }, { text: "dix-neuf", ar: "\u0661\u0669" }, { text: "vingt", ar: "\u0662\u0660" }], sentence: "J\u2019ai vingt crayons.", meaning: "\u0645\u0639\u064A \u0639\u0634\u0631\u0648\u0646 \u0642\u0644\u0645 \u0631\u0635\u0627\u0635.", note: "\u0645\u0631\u0627\u062C\u0639\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062E\u0627\u0645\u0633. \u062F\u064A \u0645\u0645\u0627\u0631\u0633\u0629 \u062A\u0645\u0647\u064A\u062F\u064A\u0629\u060C \u0645\u0634 \u0634\u0647\u0627\u062F\u0629 \u0645\u0633\u062A\u0648\u0649 \u0648\u0644\u0627 \u0627\u062E\u062A\u0628\u0627\u0631 \u0646\u0637\u0642.", scenes: [{ id: "festival-12", type: "count", prompt: "Place douze \xE9toiles.", answer: "12", limit: 20 }, { id: "festival-20", type: "count", prompt: "Place vingt \xE9toiles.", answer: "20", limit: 20 }] }] }] }, alphabet: [["A", "arbre", "\u0634\u062C\u0631\u0629", "tree"], ["B", "ballon", "\u0643\u0631\u0629", "ball"], ["C", "chat", "\u0642\u0637", "cat"], ["D", "dauphin", "\u062F\u0648\u0644\u0641\u064A\u0646", "dolphin"], ["E", "\xE9l\xE9phant", "\u0641\u064A\u0644", "elephant"], ["F", "fromage", "\u062C\u0628\u0646", "cheese"], ["G", "girafe", "\u0632\u0631\u0627\u0641\u0629", "giraffe"], ["H", "hibou", "\u0628\u0648\u0645\u0629", "owl"], ["I", "igloo", "\u0628\u064A\u062A \u062C\u0644\u064A\u062F\u064A", "igloo"], ["J", "jus", "\u0639\u0635\u064A\u0631", "juice"], ["K", "kiwi", "\u0643\u064A\u0648\u064A", "kiwi"], ["L", "lion", "\u0623\u0633\u062F", "lion"], ["M", "maison", "\u0628\u064A\u062A", "house"], ["N", "nuage", "\u0633\u062D\u0627\u0628\u0629", "cloud"], ["O", "orange", "\u0628\u0631\u062A\u0642\u0627\u0644\u0629", "orange"], ["P", "poisson", "\u0633\u0645\u0643\u0629", "fish"], ["Q", "quille", "\u0642\u0637\u0639\u0629 \u0628\u0648\u0644\u064A\u0646\u062C", "pin"], ["R", "renard", "\u062B\u0639\u0644\u0628", "fox"], ["S", "soleil", "\u0634\u0645\u0633", "sun"], ["T", "tortue", "\u0633\u0644\u062D\u0641\u0627\u0629", "turtle"], ["U", "usine", "\u0645\u0635\u0646\u0639", "factory"], ["V", "v\xE9lo", "\u062F\u0631\u0627\u062C\u0629", "bike"], ["W", "wagon", "\u0639\u0631\u0628\u0629 \u0642\u0637\u0627\u0631", "wagon"], ["X", "xylophone", "\u0625\u0643\u0633\u064A\u0644\u0648\u0641\u0648\u0646", "xylophone"], ["Y", "yaourt", "\u0632\u0628\u0627\u062F\u064A", "yogurt"], ["Z", "z\xE8bre", "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", "zebra"]], numbers: [{ num: 1, en: "un", ar: "\u0648\u0627\u062D\u062F", emoji: "\u{1F570}\uFE0F", color: "#4CC9F0", gradient: ["#4CC9F0", "#4895EF"] }, { num: 2, en: "deux", ar: "\u0627\u062B\u0646\u0627\u0646", emoji: "\u{1F3A1}", color: "#F72585", gradient: ["#F72585", "#B5179E"] }, { num: 3, en: "trois", ar: "\u062B\u0644\u0627\u062B\u0629", emoji: "\u{1F309}", color: "#7209B7", gradient: ["#7209B7", "#560BAD"] }, { num: 4, en: "quatre", ar: "\u0623\u0631\u0628\u0639\u0629", emoji: "\u{1F451}", color: "#FFD700", gradient: ["#FFD700", "#FF8C00"] }, { num: 5, en: "cinq", ar: "\u062E\u0645\u0633\u0629", emoji: "\u{1F333}", color: "#06D6A0", gradient: ["#06D6A0", "#11998E"] }, { num: 6, en: "six", ar: "\u0633\u062A\u0629", emoji: "\u{1F981}", color: "#58CC02", gradient: ["#58CC02", "#2B9348"] }, { num: 7, en: "sept", ar: "\u0633\u0628\u0639\u0629", emoji: "\u{1F68C}", color: "#FF4D6D", gradient: ["#FF4D6D", "#C70039"] }, { num: 8, en: "huit", ar: "\u062B\u0645\u0627\u0646\u064A\u0629", emoji: "\u2615", color: "#FFB703", gradient: ["#FFB703", "#FB8500"] }, { num: 9, en: "neuf", ar: "\u062A\u0633\u0639\u0629", emoji: "\u{1F3B8}", color: "#8338EC", gradient: ["#8338EC", "#3A0CA3"] }, { num: 10, en: "dix", ar: "\u0639\u0634\u0631\u0629", emoji: "\u{1F680}", color: "#3A86C8", gradient: ["#3A86C8", "#00C9FF"] }] }, it: { course: { id: "it", locale: "it-IT", name: "\u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629", title: "In viaggio con Elio", alphabet: "ABCDEFGHILMNOPQRSTUVZ", alphabetNote: "\u0627\u0644\u0623\u0628\u062C\u062F\u064A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0662\u0661 \u062D\u0631\u0641\u064B\u0627. \u0627\u0644\u062D\u0631\u0648\u0641 J K W X Y \u062A\u0638\u0647\u0631 \u0641\u064A \u0643\u0644\u0645\u0627\u062A \u0645\u0633\u062A\u0639\u0627\u0631\u0629 \u0648\u0623\u0633\u0645\u0627\u0621\u060C \u0648\u0646\u062A\u0639\u0631\u0641 \u0639\u0644\u064A\u0647\u0627 \u0641\u064A \u0645\u062C\u0645\u0648\u0639\u0629 \u0625\u0636\u0627\u0641\u064A\u0629 \u0645\u0633\u062A\u0642\u0644\u0629. \u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641 \u0644\u064A\u0633 \u0635\u0648\u062A\u0647 \u0641\u064A \u0643\u0644 \u0643\u0644\u0645\u0629. H \u0635\u0627\u0645\u062A\u0629 \u0641\u064A \u0623\u0648\u0644 \u0627\u0644\u0643\u0644\u0645\u0629.", maps: [{ id: "roma", title: "\u0631\u0648\u0645\u0627", art: "map-1.webp", lessons: [{ id: "ciao", title: "\u0645\u062D\u0637\u0629 \u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u0627\u0644\u062A\u062D\u064A\u0629", goal: "\u062A\u062A\u0639\u0644\u0645 \u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u062A\u062D\u064A\u0651\u064A \u0635\u062F\u064A\u0642\u064B\u0627 \u0641\u064A \u0642\u0635\u0629.", items: [{ text: "Ciao!", ar: "\u0623\u0647\u0644\u064B\u0627 / \u0645\u0639 \u0627\u0644\u0633\u0644\u0627\u0645\u0629 \u0644\u0635\u062F\u064A\u0642" }, { text: "Buongiorno!", ar: "\u0635\u0628\u0627\u062D \u0627\u0644\u062E\u064A\u0631 / \u0646\u0647\u0627\u0631\u0643 \u0633\u0639\u064A\u062F" }, { text: "Arrivederci!", ar: "\u0625\u0644\u0649 \u0627\u0644\u0644\u0642\u0627\u0621" }, { text: "Grazie!", ar: "\u0634\u0643\u0631\u064B\u0627" }, { text: "Come ti chiami?", ar: "\u0645\u0627 \u0627\u0633\u0645\u0643\u061F \u0644\u0635\u062F\u064A\u0642" }, { text: "Mi chiamo Sofia.", ar: "\u0627\u0633\u0645\u064A \u0635\u0648\u0641\u064A\u0627." }], sentence: "Mi chiamo Sofia.", meaning: "\u0627\u0633\u0645\u064A \u0635\u0648\u0641\u064A\u0627.", note: "\u0635\u0648\u0641\u064A\u0627 \u0634\u062E\u0635\u064A\u0629 \u062E\u064A\u0627\u0644\u064A\u0629. Ciao \u062A\u062D\u064A\u0629 \u063A\u064A\u0631 \u0631\u0633\u0645\u064A\u0629 \u0639\u0646\u062F \u0627\u0644\u0644\u0642\u0627\u0621 \u0648\u0627\u0644\u0648\u062F\u0627\u0639. Buongiorno \u0623\u0643\u062B\u0631 \u062A\u0647\u0630\u064A\u0628\u064B\u0627.", scenes: [] }, { id: "numeri", title: "\u0646\u0627\u0641\u0648\u0631\u0629 \u0627\u0644\u0623\u0639\u062F\u0627\u062F", goal: "\u062A\u0639\u062F\u0651 \u0645\u0646 \u0635\u0641\u0631 \u0625\u0644\u0649 \u0639\u0634\u0631\u0629 \u0648\u062A\u0641\u0647\u0645 \u0639\u0645\u0631 \u0635\u0648\u0641\u064A\u0627.", items: [{ text: "zero", ar: "\u0660" }, { text: "uno", ar: "\u0661" }, { text: "due", ar: "\u0662" }, { text: "tre", ar: "\u0663" }, { text: "quattro", ar: "\u0664" }, { text: "cinque", ar: "\u0665" }, { text: "sei", ar: "\u0666" }, { text: "sette", ar: "\u0667" }, { text: "otto", ar: "\u0668" }, { text: "nove", ar: "\u0669" }, { text: "dieci", ar: "\u0661\u0660" }, { text: "Ho sette anni.", ar: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A." }], sentence: "Ho sette anni.", meaning: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A.", note: "\u0627\u0644\u0639\u0645\u0631 \u0628\u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A \u0645\u0639 avere: Ho sette anni. \u0644\u0627 \u0646\u0637\u0644\u0628 \u0639\u0645\u0631 \u0627\u0644\u0637\u0641\u0644 \u0627\u0644\u062D\u0642\u064A\u0642\u064A.", scenes: [{ id: "stars-3", type: "count", prompt: "Metti tre stelle.", answer: "3", limit: 20 }, { id: "stars-7", type: "count", prompt: "Metti sette stelle.", answer: "7", limit: 20 }, { id: "stars-0", type: "count", prompt: "Metti zero stelle.", answer: "0", limit: 20 }, { id: "stars-10", type: "count", prompt: "Metti dieci stelle.", answer: "10", limit: 20 }] }, { id: "famiglia", title: "\u0628\u064A\u062A \u0627\u0644\u0623\u0633\u0631\u0629", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0623\u0633\u0631\u0629 \u0627\u0644\u0642\u0635\u0629 \u0645\u0639 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0623\u0633\u0645\u0627\u0621.", items: [{ text: "la mamma", ar: "\u0627\u0644\u0623\u0645" }, { text: "il pap\xE0", ar: "\u0627\u0644\u0623\u0628" }, { text: "la sorella", ar: "\u0627\u0644\u0623\u062E\u062A" }, { text: "il fratello", ar: "\u0627\u0644\u0623\u062E" }, { text: "la nonna", ar: "\u0627\u0644\u062C\u062F\u0629" }, { text: "il nonno", ar: "\u0627\u0644\u062C\u062F" }, { text: "la famiglia", ar: "\u0627\u0644\u0623\u0633\u0631\u0629" }], sentence: "Questa \xE8 la mia famiglia.", meaning: "\u0647\u0630\u0647 \u0623\u0633\u0631\u062A\u064A.", note: "\u0646\u062D\u0641\u0638 \u0627\u0644\u0627\u0633\u0645 \u0645\u0639 \u0623\u062F\u0627\u062A\u0647. pap\xE0 \u0628\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0646\u0628\u0631 \u062A\u0639\u0646\u064A \u0623\u0628\u064B\u0627\u060C \u0648\u0644\u064A\u0633\u062A papa.", scenes: [] }, { id: "colori", title: "\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0633\u0627\u062D\u0629", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0644\u0648\u0651\u0646 \u0643\u0631\u0629 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "rosso", ar: "\u0623\u062D\u0645\u0631\u060C \u0645\u0630\u0643\u0631" }, { text: "blu", ar: "\u0623\u0632\u0631\u0642" }, { text: "verde", ar: "\u0623\u062E\u0636\u0631" }, { text: "giallo", ar: "\u0623\u0635\u0641\u0631\u060C \u0645\u0630\u0643\u0631" }, { text: "nero", ar: "\u0623\u0633\u0648\u062F\u060C \u0645\u0630\u0643\u0631" }, { text: "bianco", ar: "\u0623\u0628\u064A\u0636\u060C \u0645\u0630\u0643\u0631" }, { text: "rosa", ar: "\u0648\u0631\u062F\u064A" }, { text: "arancione", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u064A" }], sentence: "La palla \xE8 rossa.", meaning: "\u0627\u0644\u0643\u0631\u0629 \u062D\u0645\u0631\u0627\u0621.", note: "rosso \u062A\u0635\u0628\u062D rossa \u0645\u0639 palla \u0627\u0644\u0645\u0624\u0646\u062B\u0629. blu \u0648rosa \u0644\u0627 \u064A\u062A\u063A\u064A\u0631\u0627\u0646 \u0647\u0646\u0627.", scenes: [{ type: "paint", prompt: "La palla \xE8 rossa.", answer: "rosso", options: ["blu", "rosso", "giallo", "verde"] }, { type: "paint", prompt: "La palla \xE8 blu.", answer: "blu", options: ["blu", "rosso", "giallo", "verde"] }] }, { id: "corpo", title: "\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u062C\u0633\u0645 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0631\u0648\u0645\u0627", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u062C\u0633\u0645 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u062A\u062D\u064A\u0629 \u0648\u0627\u0644\u0639\u0645\u0631.", items: [{ text: "la testa", ar: "\u0627\u0644\u0631\u0623\u0633" }, { text: "la mano", ar: "\u0627\u0644\u064A\u062F" }, { text: "il piede", ar: "\u0627\u0644\u0642\u062F\u0645" }, { text: "il naso", ar: "\u0627\u0644\u0623\u0646\u0641" }, { text: "la bocca", ar: "\u0627\u0644\u0641\u0645" }, { text: "gli occhi", ar: "\u0627\u0644\u0639\u064A\u0646\u0627\u0646 / \u0627\u0644\u0639\u064A\u0648\u0646" }, { text: "le orecchie", ar: "\u0627\u0644\u0623\u0630\u0646\u0627\u0646 / \u0627\u0644\u0622\u0630\u0627\u0646" }], sentence: "Tocca la testa.", meaning: "\u0627\u0644\u0645\u0633 \u0631\u0623\u0633\u0643.", note: "la mano \u0645\u0624\u0646\u062B\u0629 \u0631\u063A\u0645 \u0646\u0647\u0627\u064A\u062A\u0647\u0627. \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062E\u0627\u0645\u0633.", scenes: [] }] }, { id: "firenze", title: "\u0641\u0644\u0648\u0631\u0646\u0633\u0627", art: "map-2.webp", lessons: [{ id: "stanze", title: "\u063A\u0631\u0641 \u0627\u0644\u0628\u064A\u062A", goal: "\u062A\u0643\u062A\u0634\u0641 \u063A\u0631\u0641 \u0628\u064A\u062A \u0635\u0648\u0641\u064A\u0627.", items: [{ text: "la casa", ar: "\u0627\u0644\u0628\u064A\u062A" }, { text: "la cucina", ar: "\u0627\u0644\u0645\u0637\u0628\u062E" }, { text: "la camera", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u0646\u0648\u0645" }, { text: "il salotto", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u062C\u0644\u0648\u0633" }, { text: "il bagno", ar: "\u0627\u0644\u062D\u0645\u0651\u0627\u0645" }, { text: "il giardino", ar: "\u0627\u0644\u062D\u062F\u064A\u0642\u0629" }], sentence: "Questa \xE8 la cucina.", meaning: "\u0647\u0630\u0627 \u0647\u0648 \u0627\u0644\u0645\u0637\u0628\u062E.", note: "", scenes: [] }, { id: "mobili", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u062B\u0627\u062B", goal: "\u062A\u062E\u062A\u0627\u0631 \u0627\u0644\u0623\u062B\u0627\u062B \u0648\u062A\u062D\u0641\u0638 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u062A\u0646\u0643\u064A\u0631.", items: [{ text: "un tavolo", ar: "\u0637\u0627\u0648\u0644\u0629" }, { text: "una sedia", ar: "\u0643\u0631\u0633\u064A" }, { text: "un letto", ar: "\u0633\u0631\u064A\u0631" }, { text: "un divano", ar: "\u0623\u0631\u064A\u0643\u0629" }, { text: "una porta", ar: "\u0628\u0627\u0628" }, { text: "una finestra", ar: "\u0646\u0627\u0641\u0630\u0629" }], sentence: "C\u2019\xE8 una sedia.", meaning: "\u064A\u0648\u062C\u062F \u0643\u0631\u0633\u064A.", note: "un \u0644\u0644\u0645\u0630\u0643\u0631 \u0648una \u0644\u0644\u0645\u0624\u0646\u062B \u0647\u0646\u0627. \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0623\u0633\u0645\u0627\u0621 \u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u062A\u0639\u0644\u0645.", scenes: [] }, { id: "zaino", title: "\u062D\u0642\u064A\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", goal: "\u062A\u062C\u0647\u0632 \u0623\u062F\u0648\u0627\u062A \u0631\u062D\u0644\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629.", items: [{ text: "uno zaino", ar: "\u062D\u0642\u064A\u0628\u0629 \u0638\u0647\u0631", art: "schoolbag" }, { text: "un libro", ar: "\u0643\u062A\u0627\u0628" }, { text: "un quaderno", ar: "\u0643\u0631\u0627\u0633\u0629" }, { text: "una matita", ar: "\u0642\u0644\u0645 \u0631\u0635\u0627\u0635" }, { text: "una gomma", ar: "\u0645\u0645\u062D\u0627\u0629" }, { text: "un righello", ar: "\u0645\u0633\u0637\u0631\u0629" }], sentence: "Ho un libro.", meaning: "\u0645\u0639\u064A \u0643\u062A\u0627\u0628.", note: "\u0646\u0642\u0648\u0644 uno zaino \u0644\u0623\u0646 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0645\u0630\u0643\u0631 \u064A\u0628\u062F\u0623 \u0628\u0640 z\u060C \u0648\u0644\u064A\u0633 un zaino.", scenes: [{ type: "pack", prompt: "Prepara lo zaino: un libro, una matita e una gomma.", answer: "un libro|una gomma|una matita", options: ["un libro", "una sedia", "una matita", "una gomma", "un letto"] }] }, { id: "posizioni", title: "\u0623\u064A\u0646 \u0627\u0644\u0642\u0637\u061F", goal: "\u062A\u0631\u0628\u0637 \u062F\u0627\u062E\u0644 \u0648\u0641\u0648\u0642 \u0648\u062A\u062D\u062A \u0628\u0645\u0643\u0627\u0646 \u0627\u0644\u0634\u064A\u0621.", items: [{ text: "dentro la scatola", ar: "\u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0646\u062F\u0648\u0642" }, { text: "sopra il tavolo", ar: "\u0641\u0648\u0642 \u0627\u0644\u0637\u0627\u0648\u0644\u0629" }, { text: "sotto la sedia", ar: "\u062A\u062D\u062A \u0627\u0644\u0643\u0631\u0633\u064A" }, { text: "la scatola", ar: "\u0627\u0644\u0635\u0646\u062F\u0648\u0642" }, { text: "la palla", ar: "\u0627\u0644\u0643\u0631\u0629", art: "ball" }, { text: "il gatto", ar: "\u0627\u0644\u0642\u0637", art: "cat" }], sentence: "Il gatto \xE8 sotto il tavolo.", meaning: "\u0627\u0644\u0642\u0637 \u062A\u062D\u062A \u0627\u0644\u0637\u0627\u0648\u0644\u0629.", note: "", scenes: [{ type: "position", prompt: "Il gatto \xE8 sotto il tavolo.", answer: "sotto", options: ["sopra", "sotto", "dentro"] }, { type: "position", prompt: "La palla \xE8 sopra il tavolo.", answer: "sopra", options: ["sopra", "sotto", "dentro"] }] }, { id: "classe-it", title: "\u0645\u0647\u0645\u0629 \u0627\u0644\u0641\u0635\u0644", goal: "\u062A\u0641\u0647\u0645 \u0623\u0648\u0627\u0645\u0631 \u0644\u0635\u062F\u064A\u0642 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u064A\u062A \u0648\u0627\u0644\u062D\u0642\u064A\u0628\u0629.", items: [{ text: "Ascolta!", ar: "\u0627\u0633\u0645\u0639!" }, { text: "Guarda!", ar: "\u0627\u0646\u0638\u0631!" }, { text: "Leggi!", ar: "\u0627\u0642\u0631\u0623!" }, { text: "Apri il libro!", ar: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628!" }, { text: "Chiudi il libro!", ar: "\u0623\u063A\u0644\u0642 \u0627\u0644\u0643\u062A\u0627\u0628!" }, { text: "Siediti!", ar: "\u0627\u062C\u0644\u0633!" }], sentence: "Apri il libro!", meaning: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628!", note: "\u0627\u0644\u0623\u0648\u0627\u0645\u0631 \u0644\u0634\u062E\u0635 \u0648\u0627\u062D\u062F. \u0644\u0627 \u062A\u062D\u062A\u0627\u062C \u062D\u0631\u0643\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0646\u0634\u0627\u0637.", scenes: [] }] }, { id: "venezia", title: "\u0627\u0644\u0628\u0646\u062F\u0642\u064A\u0629", art: "map-3.webp", lessons: [{ id: "animali", title: "\u0623\u0635\u062F\u0642\u0627\u0621 \u0627\u0644\u0642\u0646\u0648\u0627\u062A", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0623\u0644\u064A\u0641\u0629.", items: [{ text: "un gatto", ar: "\u0642\u0637", art: "cat" }, { text: "un cane", ar: "\u0643\u0644\u0628", art: "dog" }, { text: "un coniglio", ar: "\u0623\u0631\u0646\u0628", art: "rabbit" }, { text: "un pesce", ar: "\u0633\u0645\u0643\u0629", art: "fish" }, { text: "un uccello", ar: "\u0637\u0627\u0626\u0631", art: "bird" }, { text: "una tartaruga", ar: "\u0633\u0644\u062D\u0641\u0627\u0629" }], sentence: "Ecco un coniglio.", meaning: "\u0647\u0630\u0627 \u0623\u0631\u0646\u0628.", note: "", scenes: [{ id: "cat", type: "gallery", prompt: "Trova un gatto.", answer: "un gatto", options: [["un coniglio", "rabbit"], ["un gatto", "cat"], ["un cane", "dog"]] }, { id: "fish", type: "gallery", prompt: "Trova un pesce.", answer: "un pesce", options: [["un uccello", "bird"], ["un cane", "dog"], ["un pesce", "fish"]] }] }, { id: "safari-it", title: "\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A", goal: "\u062A\u0635\u0641 \u062D\u064A\u0648\u0627\u0646\u064B\u0627 \u0641\u064A \u062C\u0645\u0644\u0629.", items: [{ text: "un leone", ar: "\u0623\u0633\u062F", art: "lion" }, { text: "una giraffa", ar: "\u0632\u0631\u0627\u0641\u0629", art: "giraffe" }, { text: "un elefante", ar: "\u0641\u064A\u0644", art: "elephant" }, { text: "una scimmia", ar: "\u0642\u0631\u062F", art: "monkey" }, { text: "una zebra", ar: "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", art: "zebra" }, { text: "grande", ar: "\u0643\u0628\u064A\u0631" }, { text: "piccolo", ar: "\u0635\u063A\u064A\u0631\u060C \u0645\u0630\u0643\u0631" }], sentence: "L\u2019elefante \xE8 grande.", meaning: "\u0627\u0644\u0641\u064A\u0644 \u0643\u0628\u064A\u0631.", note: "piccolo \u062A\u0635\u0628\u062D piccola \u0645\u0639 giraffa. grande \u0644\u0647\u0627 \u0627\u0644\u0634\u0643\u0644 \u0646\u0641\u0633\u0647 \u0644\u0644\u0645\u0630\u0643\u0631 \u0648\u0627\u0644\u0645\u0624\u0646\u062B \u0627\u0644\u0645\u0641\u0631\u062F.", scenes: [{ id: "giraffe", type: "gallery", prompt: "Trova una giraffa.", answer: "una giraffa", options: [["un leone", "lion"], ["una giraffa", "giraffe"], ["una zebra", "zebra"]] }] }, { id: "azioni", title: "\u062C\u0633\u0648\u0631 \u0627\u0644\u062D\u0631\u0643\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u0641\u0639\u0627\u0644\u064B\u0627 \u0645\u0639 posso.", items: [{ text: "saltare", ar: "\u064A\u0642\u0641\u0632" }, { text: "correre", ar: "\u064A\u062C\u0631\u064A" }, { text: "nuotare", ar: "\u064A\u0633\u0628\u062D" }, { text: "ballare", ar: "\u064A\u0631\u0642\u0635" }, { text: "cantare", ar: "\u064A\u063A\u0646\u064A" }, { text: "camminare", ar: "\u064A\u0645\u0634\u064A" }], sentence: "Posso saltare.", meaning: "\u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0642\u0641\u0632.", note: "\u0628\u0639\u062F posso \u0646\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u0644\u064A\u0633 \u0627\u062E\u062A\u0628\u0627\u0631 \u0642\u062F\u0631\u0629 \u062C\u0633\u0645\u0627\u0646\u064A\u0629.", scenes: [] }, { id: "merenda", title: "\u0646\u0632\u0647\u0629 \u0627\u0644\u0637\u0639\u0627\u0645", goal: "\u062A\u0635\u0641 \u0645\u0627 \u062A\u062D\u0628\u0647 \u0635\u0648\u0641\u064A\u0627.", items: [{ text: "una mela", ar: "\u062A\u0641\u0627\u062D\u0629", art: "apple" }, { text: "una banana", ar: "\u0645\u0648\u0632\u0629", art: "banana" }, { text: "un\u2019arancia", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u0629", art: "orange" }, { text: "il pane", ar: "\u0627\u0644\u062E\u0628\u0632", art: "bread" }, { text: "il formaggio", ar: "\u0627\u0644\u062C\u0628\u0646", art: "cheese" }, { text: "il riso", ar: "\u0627\u0644\u0623\u0631\u0632", art: "rice" }], sentence: "Mi piacciono le mele.", meaning: "\u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D.", note: "Mi piace \u0645\u0639 \u0627\u0644\u0645\u0641\u0631\u062F: Mi piace il pane. \u0645\u0639 \u0627\u0644\u062C\u0645\u0639: Mi piacciono le mele.", scenes: [{ type: "pack", prompt: "Prepara la merenda: una mela e una banana.", answer: "una banana|una mela", options: ["una mela", "un cappello", "una banana", "una matita"] }] }, { id: "bevande", title: "\u0637\u0644\u0628 \u0628\u0623\u062F\u0628 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0628\u0646\u062F\u0642\u064A\u0629", goal: "\u062A\u0637\u0644\u0628 \u0645\u0634\u0631\u0648\u0628\u064B\u0627 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0637\u0639\u0627\u0645.", items: [{ text: "l\u2019acqua", ar: "\u0627\u0644\u0645\u0627\u0621" }, { text: "il latte", ar: "\u0627\u0644\u062D\u0644\u064A\u0628" }, { text: "il succo", ar: "\u0627\u0644\u0639\u0635\u064A\u0631" }, { text: "un bicchiere", ar: "\u0643\u0648\u0628" }, { text: "per favore", ar: "\u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "Grazie!", ar: "\u0634\u0643\u0631\u064B\u0627" }], sentence: "Un bicchiere d\u2019acqua, per favore.", meaning: "\u0643\u0648\u0628 \u0645\u0627\u0621\u060C \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "per favore \u062A\u0639\u0628\u064A\u0631 \u0645\u0647\u0630\u0628. \u0646\u0642\u0648\u0644 d\u2019acqua \u0647\u0646\u0627 \u0642\u0628\u0644 \u062D\u0631\u0641 \u0645\u062A\u062D\u0631\u0643.", scenes: [] }] }, { id: "napoli", title: "\u0646\u0627\u0628\u0648\u0644\u064A", art: "map-4.webp", lessons: [{ id: "luoghi", title: "\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", goal: "\u062A\u0643\u062A\u0634\u0641 \u0623\u0645\u0627\u0643\u0646 \u0646\u0627\u0628\u0648\u0644\u064A \u0641\u064A \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "la scuola", ar: "\u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "school" }, { text: "il parco", ar: "\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0639\u0627\u0645\u0629", art: "park" }, { text: "la biblioteca", ar: "\u0627\u0644\u0645\u0643\u062A\u0628\u0629", art: "library" }, { text: "l\u2019ospedale", ar: "\u0627\u0644\u0645\u0633\u062A\u0634\u0641\u0649", art: "hospital" }, { text: "il negozio", ar: "\u0627\u0644\u0645\u062A\u062C\u0631", art: "shop" }, { text: "la stazione", ar: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0642\u0637\u0627\u0631" }], sentence: "Vado al parco.", meaning: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0639\u0627\u0645\u0629.", note: "al \u0646\u0627\u062A\u062C\u0629 \u0639\u0646 a \u0645\u0639 il. \u0646\u062D\u0641\u0638 \u0627\u0644\u0639\u0628\u0627\u0631\u0629 \u0643\u0627\u0645\u0644\u0629.", scenes: [{ id: "library", type: "gallery", prompt: "Trova la biblioteca.", answer: "la biblioteca", options: [["il parco", "park"], ["la biblioteca", "library"], ["il negozio", "shop"]] }] }, { id: "trasporti", title: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062A", goal: "\u062A\u062E\u062A\u0627\u0631 \u0648\u0633\u064A\u0644\u0629 \u0627\u0644\u0631\u062D\u0644\u0629.", items: [{ text: "l\u2019autobus", ar: "\u0627\u0644\u062D\u0627\u0641\u0644\u0629", art: "bus" }, { text: "la macchina", ar: "\u0627\u0644\u0633\u064A\u0627\u0631\u0629", art: "car" }, { text: "la bicicletta", ar: "\u0627\u0644\u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "il treno", ar: "\u0627\u0644\u0642\u0637\u0627\u0631", art: "train" }, { text: "la barca", ar: "\u0627\u0644\u0642\u0627\u0631\u0628", art: "boat" }, { text: "a piedi", ar: "\u0633\u064A\u0631\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u062F\u0627\u0645" }], sentence: "Vado in bicicletta.", meaning: "\u0623\u0630\u0647\u0628 \u0628\u0627\u0644\u062F\u0631\u0627\u062C\u0629.", note: "in bicicletta \u0648in treno\u060C \u0644\u0643\u0646 a piedi.", scenes: [{ id: "train", type: "gallery", prompt: "Trova il treno.", answer: "il treno", options: [["il treno", "train"], ["l\u2019autobus", "bus"], ["la barca", "boat"]] }] }, { id: "vestiti", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0645\u0644\u0627\u0628\u0633", goal: "\u062A\u062C\u0647\u0632 \u0645\u0644\u0627\u0628\u0633 \u0635\u0648\u0641\u064A\u0627.", items: [{ text: "un cappello", ar: "\u0642\u0628\u0639\u0629", art: "hat" }, { text: "un cappotto", ar: "\u0645\u0639\u0637\u0641", art: "coat" }, { text: "una camicia", ar: "\u0642\u0645\u064A\u0635", art: "shirt" }, { text: "i pantaloni", ar: "\u0627\u0644\u0628\u0646\u0637\u0627\u0644", art: "trousers" }, { text: "le scarpe", ar: "\u0627\u0644\u062D\u0630\u0627\u0621 / \u0627\u0644\u0623\u062D\u0630\u064A\u0629", art: "shoes" }, { text: "un vestito", ar: "\u0641\u0633\u062A\u0627\u0646" }], sentence: "Indosso un cappello.", meaning: "\u0623\u0631\u062A\u062F\u064A \u0642\u0628\u0639\u0629.", note: "", scenes: [{ id: "hat", type: "gallery", prompt: "Indosso un cappello.", answer: "un cappello", options: [["un cappotto", "coat"], ["una camicia", "shirt"], ["un cappello", "hat"]] }] }, { id: "tempo", title: "\u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u0637\u0642\u0633", goal: "\u062A\u062E\u062A\u0627\u0631 \u0648\u0635\u0641 \u0627\u0644\u062C\u0648.", items: [{ text: "C\u2019\xE8 il sole.", ar: "\u0627\u0644\u062C\u0648 \u0645\u0634\u0645\u0633", art: "sunny" }, { text: "Piove.", ar: "\u062A\u0645\u0637\u0631", art: "rainy" }, { text: "C\u2019\xE8 vento.", ar: "\u0647\u0646\u0627\u0643 \u0631\u064A\u0627\u062D", art: "windy" }, { text: "Ci sono le nuvole.", ar: "\u0647\u0646\u0627\u0643 \u0633\u062D\u0628", art: "cloudy" }, { text: "Fa caldo.", ar: "\u0627\u0644\u062C\u0648 \u062D\u0627\u0631" }, { text: "Fa freddo.", ar: "\u0627\u0644\u062C\u0648 \u0628\u0627\u0631\u062F" }], sentence: "Oggi piove.", meaning: "\u0627\u0644\u064A\u0648\u0645 \u062A\u0645\u0637\u0631.", note: "\u062A\u0639\u0627\u0628\u064A\u0631 \u0627\u0644\u0637\u0642\u0633 \u062B\u0627\u0628\u062A\u0629 \u0647\u0646\u0627. \u0644\u0627 \u0646\u062A\u0631\u062C\u0645 \u0643\u0644\u0645\u0629 \u0628\u0643\u0644\u0645\u0629 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629.", scenes: [{ id: "rain", type: "gallery", prompt: "Piove.", answer: "Piove.", options: [["C\u2019\xE8 il sole.", "sunny"], ["Piove.", "rainy"], ["C\u2019\xE8 vento.", "windy"]] }] }, { id: "ore", title: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0646\u0627\u0628\u0648\u0644\u064A", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062F\u064A\u0646\u0629.", items: [{ text: "l\u2019una", ar: "\u0627\u0644\u0648\u0627\u062D\u062F\u0629" }, { text: "le due", ar: "\u0627\u0644\u062B\u0627\u0646\u064A\u0629" }, { text: "le tre", ar: "\u0627\u0644\u062B\u0627\u0644\u062B\u0629" }, { text: "le quattro", ar: "\u0627\u0644\u0631\u0627\u0628\u0639\u0629" }, { text: "le cinque", ar: "\u0627\u0644\u062E\u0627\u0645\u0633\u0629" }, { text: "le sei", ar: "\u0627\u0644\u0633\u0627\u062F\u0633\u0629" }], sentence: "Sono le tre.", meaning: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629.", note: "\u0646\u0642\u0648\u0644 \xC8 l\u2019una. \u0644\u0644\u0645\u0641\u0631\u062F\u060C \u0648Sono le tre. \u0644\u0644\u062C\u0645\u0639.", scenes: [{ id: "one", type: "clock", prompt: "\xC8 l\u2019una.", answer: "1", options: ["1", "2", "7"] }, { id: "three", type: "clock", prompt: "Sono le tre.", answer: "3", options: ["3", "4", "9"] }, { id: "six", type: "clock", prompt: "Sono le sei.", answer: "6", options: ["6", "7", "12"] }] }] }, { id: "sicilia", title: "\u0635\u0642\u0644\u064A\u0629", art: "map-5.webp", lessons: [{ id: "giorni", title: "\u0623\u064A\u0627\u0645 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u064A\u0627\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0641\u064A \u062C\u062F\u0648\u0644 \u062E\u064A\u0627\u0644\u064A.", items: [{ text: "luned\xEC", ar: "\u0627\u0644\u0627\u062B\u0646\u064A\u0646" }, { text: "marted\xEC", ar: "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621" }, { text: "mercoled\xEC", ar: "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621" }, { text: "gioved\xEC", ar: "\u0627\u0644\u062E\u0645\u064A\u0633" }, { text: "venerd\xEC", ar: "\u0627\u0644\u062C\u0645\u0639\u0629" }, { text: "sabato", ar: "\u0627\u0644\u0633\u0628\u062A" }, { text: "domenica", ar: "\u0627\u0644\u0623\u062D\u062F" }], sentence: "Oggi \xE8 luned\xEC.", meaning: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0627\u062B\u0646\u064A\u0646.", note: "\u0627\u0644\u0646\u0628\u0631 \u0641\u064A \u0646\u0647\u0627\u064A\u0629 luned\xEC \u0648\u0628\u0627\u0642\u064A \u0627\u0644\u0623\u064A\u0627\u0645 \u062D\u062A\u0649 venerd\xEC \u0645\u0647\u0645. \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u064A\u0627\u0645 \u062A\u0628\u062F\u0623 \u0628\u062D\u0631\u0641 \u0635\u063A\u064A\u0631 \u0639\u0627\u062F\u0629.", scenes: [] }, { id: "giornata", title: "\u064A\u0648\u0645 \u0635\u0648\u0641\u064A\u0627", goal: "\u062A\u0631\u062A\u0628 \u064A\u0648\u0645 \u0634\u062E\u0635\u064A\u0629 \u0648\u0627\u062D\u062F\u0629.", items: [{ text: "Mi sveglio.", ar: "\u0623\u0633\u062A\u064A\u0642\u0638", art: "wake-up" }, { text: "Mi lavo.", ar: "\u0623\u063A\u062A\u0633\u0644", art: "wash" }, { text: "Faccio colazione.", ar: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631", art: "have-breakfast" }, { text: "Vado a scuola.", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "go-to-school" }, { text: "Gioco.", ar: "\u0623\u0644\u0639\u0628", art: "play" }, { text: "Vado a letto.", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0646\u0648\u0645", art: "go-to-bed" }], sentence: "Mi lavo.", meaning: "\u0623\u063A\u062A\u0633\u0644.", note: "\u0627\u0644\u062C\u0645\u0644 \u0628\u0635\u0648\u062A \u0635\u0648\u0641\u064A\u0627 \u0639\u0646 \u0646\u0641\u0633\u0647\u0627. \u0644\u0627 \u0646\u062E\u0644\u0637 \u0627\u0644\u0645\u062A\u0643\u0644\u0645 \u0648\u0627\u0644\u063A\u0627\u0626\u0628.", scenes: [{ type: "sequence", prompt: "\u0631\u062A\u0628 \u0628\u062F\u0627\u064A\u0629 \u064A\u0648\u0645 \u0635\u0648\u0641\u064A\u0627: \u062A\u0633\u062A\u064A\u0642\u0638\u060C \u062A\u063A\u062A\u0633\u0644\u060C \u062A\u062A\u0646\u0627\u0648\u0644 \u0641\u0637\u0648\u0631\u0647\u0627.", answer: "Mi sveglio.|Mi lavo.|Faccio colazione.", options: [["Faccio colazione.", "have-breakfast"], ["Mi sveglio.", "wake-up"], ["Mi lavo.", "wash"]] }] }, { id: "emozioni", title: "\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u0645\u0634\u0627\u0639\u0631", goal: "\u062A\u0639\u0628\u0651\u0631 \u0639\u0646 \u0645\u0634\u0627\u0639\u0631 \u0648\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A \u0635\u0648\u0641\u064A\u0627.", items: [{ text: "Sono contenta.", ar: "\u0623\u0646\u0627 \u0633\u0639\u064A\u062F\u0629\u060C \u0635\u0648\u0641\u064A\u0627 \u062A\u062A\u062D\u062F\u062B" }, { text: "Sono triste.", ar: "\u0623\u0646\u0627 \u062D\u0632\u064A\u0646\u0629" }, { text: "Ho fame.", ar: "\u0623\u0646\u0627 \u062C\u0627\u0626\u0639\u0629" }, { text: "Ho sete.", ar: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646\u0629" }, { text: "Sono stanca.", ar: "\u0623\u0646\u0627 \u0645\u062A\u0639\u0628\u0629\u060C \u0635\u0648\u0641\u064A\u0627 \u062A\u062A\u062D\u062F\u062B" }, { text: "Ho bisogno di aiuto.", ar: "\u0623\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u0629" }], sentence: "Ho sete.", meaning: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646\u0629.", note: "\u0646\u0633\u062A\u062E\u062F\u0645 Ho \u0645\u0639 fame \u0648sete\u060C \u0648Sono \u0645\u0639 contenta \u0648stanca \u0639\u0646 \u0635\u0648\u0641\u064A\u0627.", scenes: [] }, { id: "hobby", title: "\u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u0628", goal: "\u062A\u062E\u062A\u0627\u0631 \u0647\u0648\u0627\u064A\u0629 \u0648\u062A\u062F\u0639\u0648 \u0635\u062F\u064A\u0642\u064B\u0627.", items: [{ text: "disegnare", ar: "\u064A\u0631\u0633\u0645" }, { text: "leggere", ar: "\u064A\u0642\u0631\u0623" }, { text: "giocare a palla", ar: "\u064A\u0644\u0639\u0628 \u0628\u0627\u0644\u0643\u0631\u0629", art: "ball" }, { text: "andare in bicicletta", ar: "\u064A\u0631\u0643\u0628 \u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "ascoltare la musica", ar: "\u064A\u0633\u062A\u0645\u0639 \u0625\u0644\u0649 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649" }, { text: "Vuoi giocare?", ar: "\u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0644\u0639\u0628\u061F" }], sentence: "Vuoi giocare?", meaning: "\u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0644\u0639\u0628\u061F", note: "", scenes: [] }, { id: "festa-it", title: "\u0645\u0647\u0645\u0629 \u0627\u062D\u062A\u0641\u0627\u0644 \u0635\u0642\u0644\u064A\u0629", goal: "\u062A\u0639\u062F \u062D\u062A\u0649 \u0639\u0634\u0631\u064A\u0646 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0631\u062D\u0644\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062E\u0627\u0645\u0633.", items: [{ text: "undici", ar: "\u0661\u0661" }, { text: "dodici", ar: "\u0661\u0662" }, { text: "tredici", ar: "\u0661\u0663" }, { text: "quattordici", ar: "\u0661\u0664" }, { text: "quindici", ar: "\u0661\u0665" }, { text: "sedici", ar: "\u0661\u0666" }, { text: "diciassette", ar: "\u0661\u0667" }, { text: "diciotto", ar: "\u0661\u0668" }, { text: "diciannove", ar: "\u0661\u0669" }, { text: "venti", ar: "\u0662\u0660" }], sentence: "Ho venti matite.", meaning: "\u0645\u0639\u064A \u0639\u0634\u0631\u0648\u0646 \u0642\u0644\u0645 \u0631\u0635\u0627\u0635.", note: "\u0645\u0631\u0627\u062C\u0639\u0629 \u062A\u0645\u0647\u064A\u062F\u064A\u0629\u060C \u0644\u064A\u0633\u062A \u0634\u0647\u0627\u062F\u0629 \u0645\u0633\u062A\u0648\u0649 \u0623\u0648 \u0627\u062E\u062A\u0628\u0627\u0631 \u0646\u0637\u0642.", scenes: [{ id: "12", type: "count", prompt: "Metti dodici stelle.", answer: "12", limit: 20 }, { id: "20", type: "count", prompt: "Metti venti stelle.", answer: "20", limit: 20 }] }] }] }, alphabet: [["A", "albero", "\u0634\u062C\u0631\u0629", "tree"], ["B", "barca", "\u0642\u0627\u0631\u0628", "boat"], ["C", "cane", "\u0643\u0644\u0628", "dog"], ["D", "delfino", "\u062F\u0648\u0644\u0641\u064A\u0646", "dolphin"], ["E", "elefante", "\u0641\u064A\u0644", "elephant"], ["F", "fiore", "\u0632\u0647\u0631\u0629", "flower"], ["G", "gatto", "\u0642\u0637", "cat"], ["H", "hotel", "\u0641\u0646\u062F\u0642", "hotel"], ["I", "isola", "\u062C\u0632\u064A\u0631\u0629", "island"], ["L", "leone", "\u0623\u0633\u062F", "lion"], ["M", "mela", "\u062A\u0641\u0627\u062D\u0629", "apple"], ["N", "nuvola", "\u0633\u062D\u0627\u0628\u0629", "cloud"], ["O", "orso", "\u062F\u0628", "bear"], ["P", "palla", "\u0643\u0631\u0629", "ball"], ["Q", "quaderno", "\u0643\u0631\u0627\u0633\u0629", "notebook"], ["R", "rana", "\u0636\u0641\u062F\u0639", "frog"], ["S", "sole", "\u0634\u0645\u0633", "sun"], ["T", "tartaruga", "\u0633\u0644\u062D\u0641\u0627\u0629", "turtle"], ["U", "uva", "\u0639\u0646\u0628", "grapes"], ["V", "volpe", "\u062B\u0639\u0644\u0628", "fox"], ["Z", "zebra", "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", "zebra"], ["J", "jeans", "\u0628\u0646\u0637\u0627\u0644 \u062C\u064A\u0646\u0632\u060C \u0643\u0644\u0645\u0629 \u0645\u0633\u062A\u0639\u0627\u0631\u0629", "jeans"], ["K", "kiwi", "\u0643\u064A\u0648\u064A\u060C \u0643\u0644\u0645\u0629 \u0645\u0633\u062A\u0639\u0627\u0631\u0629", "kiwi"], ["W", "web", "\u0634\u0628\u0643\u0629 \u0627\u0644\u0648\u064A\u0628\u060C \u0643\u0644\u0645\u0629 \u0645\u0633\u062A\u0639\u0627\u0631\u0629", "web"], ["X", "xilofono", "\u0625\u0643\u0633\u064A\u0644\u0648\u0641\u0648\u0646\u060C \u0643\u0644\u0645\u0629 \u0645\u0646 \u0623\u0635\u0644 \u064A\u0648\u0646\u0627\u0646\u064A", "xylophone"], ["Y", "yogurt", "\u0632\u0628\u0627\u062F\u064A\u060C \u0643\u0644\u0645\u0629 \u0645\u0633\u062A\u0639\u0627\u0631\u0629", "yogurt"]], numbers: [{ num: 1, en: "uno", ar: "\u0648\u0627\u062D\u062F", emoji: "\u{1F570}\uFE0F", color: "#4CC9F0", gradient: ["#4CC9F0", "#4895EF"] }, { num: 2, en: "due", ar: "\u0627\u062B\u0646\u0627\u0646", emoji: "\u{1F3A1}", color: "#F72585", gradient: ["#F72585", "#B5179E"] }, { num: 3, en: "tre", ar: "\u062B\u0644\u0627\u062B\u0629", emoji: "\u{1F309}", color: "#7209B7", gradient: ["#7209B7", "#560BAD"] }, { num: 4, en: "quattro", ar: "\u0623\u0631\u0628\u0639\u0629", emoji: "\u{1F451}", color: "#FFD700", gradient: ["#FFD700", "#FF8C00"] }, { num: 5, en: "cinque", ar: "\u062E\u0645\u0633\u0629", emoji: "\u{1F333}", color: "#06D6A0", gradient: ["#06D6A0", "#11998E"] }, { num: 6, en: "sei", ar: "\u0633\u062A\u0629", emoji: "\u{1F981}", color: "#58CC02", gradient: ["#58CC02", "#2B9348"] }, { num: 7, en: "sette", ar: "\u0633\u0628\u0639\u0629", emoji: "\u{1F68C}", color: "#FF4D6D", gradient: ["#FF4D6D", "#C70039"] }, { num: 8, en: "otto", ar: "\u062B\u0645\u0627\u0646\u064A\u0629", emoji: "\u2615", color: "#FFB703", gradient: ["#FFB703", "#FB8500"] }, { num: 9, en: "nove", ar: "\u062A\u0633\u0639\u0629", emoji: "\u{1F3B8}", color: "#8338EC", gradient: ["#8338EC", "#3A0CA3"] }, { num: 10, en: "dieci", ar: "\u0639\u0634\u0631\u0629", emoji: "\u{1F680}", color: "#3A86C8", gradient: ["#3A86C8", "#00C9FF"] }] }, ru: { course: { id: "ru", locale: "ru-RU", name: "\u0627\u0644\u0631\u0648\u0633\u064A\u0629", title: "\u041F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0438\u0435 \u0441 \u041C\u0438\u0440\u043E\u043C", alphabet: "\u0410\u0411\u0412\u0413\u0414\u0415\u0401\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042B\u042C\u042D\u042E\u042F", alphabetNote: "\u0663\u0663 \u062D\u0631\u0641\u064B\u0627 \u0641\u064A \u0627\u0644\u0623\u0628\u062C\u062F\u064A\u0629 \u0627\u0644\u0633\u064A\u0631\u064A\u0644\u064A\u0629 \u0627\u0644\u0631\u0648\u0633\u064A\u0629\u060C \u0648\u0645\u0646\u0647\u0627 \u0639\u0644\u0627\u0645\u062A\u0627\u0646 \u0635\u0627\u0645\u062A\u062A\u0627\u0646 \u042A \u0648\u042C. \u0644\u0627 \u0646\u062E\u062A\u0631\u0639 \u0635\u0648\u062A\u064B\u0627 \u0644\u0647\u0645\u0627\u060C \u0628\u0644 \u0646\u0631\u0627\u0647\u0645\u0627 \u062F\u0627\u062E\u0644 \u0643\u0644\u0645\u0629. \u0401 \u062D\u0631\u0641 \u0645\u0633\u062A\u0642\u0644 \u0639\u0646 \u0415. \u0627\u0633\u0645 \u0627\u0644\u062D\u0631\u0641 \u0645\u062E\u062A\u0644\u0641 \u0639\u0646 \u0635\u0648\u062A\u0647 \u0641\u064A \u0627\u0644\u0643\u0644\u0645\u0629.", maps: [{ id: "moskva", title: "\u0645\u0648\u0633\u0643\u0648", art: "map-1.webp", lessons: [{ id: "privet", title: "\u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u0627\u0644\u062A\u062D\u064A\u0629", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u062A\u062D\u064A\u0651\u064A \u0635\u062F\u064A\u0642\u064B\u0627 \u0641\u064A \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u041F\u0440\u0438\u0432\u0435\u0442!", ar: "\u0623\u0647\u0644\u064B\u0627\u060C \u0644\u0635\u062F\u064A\u0642" }, { text: "\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435!", ar: "\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0628\u0623\u062F\u0628" }, { text: "\u0414\u043E \u0441\u0432\u0438\u0434\u0430\u043D\u0438\u044F!", ar: "\u0625\u0644\u0649 \u0627\u0644\u0644\u0642\u0627\u0621" }, { text: "\u0421\u043F\u0430\u0441\u0438\u0431\u043E!", ar: "\u0634\u0643\u0631\u064B\u0627" }, { text: "\u041A\u0430\u043A \u0442\u0435\u0431\u044F \u0437\u043E\u0432\u0443\u0442?", ar: "\u0645\u0627 \u0627\u0633\u0645\u0643\u061F \u0644\u0635\u062F\u064A\u0642" }, { text: "\u041C\u0435\u043D\u044F \u0437\u043E\u0432\u0443\u0442 \u0410\u043D\u044F.", ar: "\u0627\u0633\u0645\u064A \u0622\u0646\u064A\u0627." }], sentence: "\u041C\u0435\u043D\u044F \u0437\u043E\u0432\u0443\u0442 \u0410\u043D\u044F.", meaning: "\u0627\u0633\u0645\u064A \u0622\u0646\u064A\u0627.", note: "\u0622\u0646\u064A\u0627 \u0634\u062E\u0635\u064A\u0629 \u062E\u064A\u0627\u0644\u064A\u0629. \u041F\u0440\u0438\u0432\u0435\u0442 \u063A\u064A\u0631 \u0631\u0633\u0645\u064A\u0629\u060C \u0648\u0417\u0434\u0440\u0430\u0432\u0441\u0442\u0432\u0443\u0439\u0442\u0435 \u0644\u0644\u0645\u062E\u0627\u0637\u0628\u0629 \u0627\u0644\u0645\u0647\u0630\u0628\u0629.", scenes: [] }, { id: "chisla", title: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0623\u0639\u062F\u0627\u062F", goal: "\u062A\u0639\u062F \u062D\u062A\u0649 \u0639\u0634\u0631\u0629 \u0648\u062A\u0641\u0647\u0645 \u0639\u0645\u0631 \u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u043D\u043E\u043B\u044C", ar: "\u0660" }, { text: "\u043E\u0434\u0438\u043D", ar: "\u0661" }, { text: "\u0434\u0432\u0430", ar: "\u0662" }, { text: "\u0442\u0440\u0438", ar: "\u0663" }, { text: "\u0447\u0435\u0442\u044B\u0440\u0435", ar: "\u0664" }, { text: "\u043F\u044F\u0442\u044C", ar: "\u0665" }, { text: "\u0448\u0435\u0441\u0442\u044C", ar: "\u0666" }, { text: "\u0441\u0435\u043C\u044C", ar: "\u0667" }, { text: "\u0432\u043E\u0441\u0435\u043C\u044C", ar: "\u0668" }, { text: "\u0434\u0435\u0432\u044F\u0442\u044C", ar: "\u0669" }, { text: "\u0434\u0435\u0441\u044F\u0442\u044C", ar: "\u0661\u0660" }, { text: "\u041C\u043D\u0435 \u0441\u0435\u043C\u044C \u043B\u0435\u0442.", ar: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A." }], sentence: "\u041C\u043D\u0435 \u0441\u0435\u043C\u044C \u043B\u0435\u0442.", meaning: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A.", note: "\u0627\u0644\u062A\u0639\u0628\u064A\u0631 \u0639\u0646 \u0627\u0644\u0639\u0645\u0631 \u0647\u0646\u0627 \u041C\u043D\u0435 \u0441\u0435\u043C\u044C \u043B\u0435\u0442. \u0644\u0627 \u0646\u0637\u0644\u0628 \u0633\u0646 \u0627\u0644\u0637\u0641\u0644 \u0627\u0644\u062D\u0642\u064A\u0642\u064A.", scenes: [{ id: "3", type: "count", prompt: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0442\u0440\u0438 \u0437\u0432\u0435\u0437\u0434\u044B.", answer: "3", limit: 20 }, { id: "7", type: "count", prompt: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0435\u043C\u044C \u0437\u0432\u0451\u0437\u0434.", answer: "7", limit: 20 }, { id: "0", type: "count", prompt: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u043D\u043E\u043B\u044C \u0437\u0432\u0451\u0437\u0434.", answer: "0", limit: 20 }, { id: "10", type: "count", prompt: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0434\u0435\u0441\u044F\u0442\u044C \u0437\u0432\u0451\u0437\u0434.", answer: "10", limit: 20 }] }, { id: "semya", title: "\u0623\u0633\u0631\u0629 \u0622\u0646\u064A\u0627", goal: "\u062A\u0642\u0631\u0623 \u0623\u0633\u0645\u0627\u0621 \u0623\u0633\u0631\u0629 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u043C\u0430\u043C\u0430", ar: "\u0627\u0644\u0623\u0645" }, { text: "\u043F\u0430\u043F\u0430", ar: "\u0627\u0644\u0623\u0628" }, { text: "\u0441\u0435\u0441\u0442\u0440\u0430", ar: "\u0627\u0644\u0623\u062E\u062A" }, { text: "\u0431\u0440\u0430\u0442", ar: "\u0627\u0644\u0623\u062E" }, { text: "\u0431\u0430\u0431\u0443\u0448\u043A\u0430", ar: "\u0627\u0644\u062C\u062F\u0629" }, { text: "\u0434\u0435\u0434\u0443\u0448\u043A\u0430", ar: "\u0627\u0644\u062C\u062F" }, { text: "\u0441\u0435\u043C\u044C\u044F", ar: "\u0627\u0644\u0623\u0633\u0631\u0629" }], sentence: "\u042D\u0442\u043E \u043C\u043E\u044F \u0441\u0435\u043C\u044C\u044F.", meaning: "\u0647\u0630\u0647 \u0623\u0633\u0631\u062A\u064A.", note: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062F\u0648\u0627\u062A \u0645\u062B\u0644 a \u0648the \u0641\u064A \u0627\u0644\u0631\u0648\u0633\u064A\u0629. \u043F\u0430\u043F\u0430 \u0627\u0633\u0645 \u0645\u0630\u0643\u0631 \u0631\u063A\u0645 \u0646\u0647\u0627\u064A\u062A\u0647.", scenes: [] }, { id: "tsveta", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0648\u062A\u0635\u0641 \u0643\u0631\u0629.", items: [{ text: "\u043A\u0440\u0430\u0441\u043D\u044B\u0439", ar: "\u0623\u062D\u0645\u0631\u060C \u0645\u0630\u0643\u0631" }, { text: "\u0441\u0438\u043D\u0438\u0439", ar: "\u0623\u0632\u0631\u0642\u060C \u0645\u0630\u0643\u0631" }, { text: "\u0437\u0435\u043B\u0451\u043D\u044B\u0439", ar: "\u0623\u062E\u0636\u0631\u060C \u0645\u0630\u0643\u0631" }, { text: "\u0436\u0451\u043B\u0442\u044B\u0439", ar: "\u0623\u0635\u0641\u0631\u060C \u0645\u0630\u0643\u0631" }, { text: "\u0447\u0451\u0440\u043D\u044B\u0439", ar: "\u0623\u0633\u0648\u062F\u060C \u0645\u0630\u0643\u0631" }, { text: "\u0431\u0435\u043B\u044B\u0439", ar: "\u0623\u0628\u064A\u0636\u060C \u0645\u0630\u0643\u0631" }, { text: "\u0440\u043E\u0437\u043E\u0432\u044B\u0439", ar: "\u0648\u0631\u062F\u064A\u060C \u0645\u0630\u0643\u0631" }, { text: "\u043E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u064A\u060C \u0645\u0630\u0643\u0631" }], sentence: "\u041C\u044F\u0447 \u043A\u0440\u0430\u0441\u043D\u044B\u0439.", meaning: "\u0627\u0644\u0643\u0631\u0629 \u062D\u0645\u0631\u0627\u0621.", note: "\u043C\u044F\u0447 \u0645\u0630\u0643\u0631 \u0641\u064A \u0627\u0644\u0631\u0648\u0633\u064A\u0629. \u0627\u0644\u0635\u0641\u0627\u062A \u0647\u0646\u0627 \u0628\u0635\u064A\u063A\u0629 \u0627\u0644\u0645\u0630\u0643\u0631\u060C \u0648\u0642\u062F \u062A\u062A\u063A\u064A\u0631 \u0645\u0639 \u0627\u0633\u0645 \u0622\u062E\u0631.", scenes: [{ type: "paint", prompt: "\u041C\u044F\u0447 \u043A\u0440\u0430\u0441\u043D\u044B\u0439.", answer: "\u043A\u0440\u0430\u0441\u043D\u044B\u0439", options: ["\u0441\u0438\u043D\u0438\u0439", "\u043A\u0440\u0430\u0441\u043D\u044B\u0439", "\u0436\u0451\u043B\u0442\u044B\u0439", "\u0437\u0435\u043B\u0451\u043D\u044B\u0439"] }, { type: "paint", prompt: "\u041C\u044F\u0447 \u0441\u0438\u043D\u0438\u0439.", answer: "\u0441\u0438\u043D\u0438\u0439", options: ["\u0441\u0438\u043D\u0438\u0439", "\u043A\u0440\u0430\u0441\u043D\u044B\u0439", "\u0436\u0451\u043B\u0442\u044B\u0439", "\u0437\u0435\u043B\u0451\u043D\u044B\u0439"] }] }, { id: "telo", title: "\u0627\u0644\u062C\u0633\u0645 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0645\u0648\u0633\u0643\u0648", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u062C\u0633\u0645 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u062A\u062D\u064A\u0629 \u0648\u0627\u0644\u0639\u0645\u0631.", items: [{ text: "\u0433\u043E\u043B\u043E\u0432\u0430", ar: "\u0627\u0644\u0631\u0623\u0633" }, { text: "\u0440\u0443\u043A\u0430", ar: "\u0627\u0644\u064A\u062F / \u0627\u0644\u0630\u0631\u0627\u0639" }, { text: "\u043D\u043E\u0433\u0430", ar: "\u0627\u0644\u0642\u062F\u0645 / \u0627\u0644\u0633\u0627\u0642" }, { text: "\u043D\u043E\u0441", ar: "\u0627\u0644\u0623\u0646\u0641" }, { text: "\u0440\u043E\u0442", ar: "\u0627\u0644\u0641\u0645" }, { text: "\u0433\u043B\u0430\u0437\u0430", ar: "\u0627\u0644\u0639\u064A\u0646\u0627\u0646 / \u0627\u0644\u0639\u064A\u0648\u0646" }, { text: "\u0443\u0448\u0438", ar: "\u0627\u0644\u0623\u0630\u0646\u0627\u0646 / \u0627\u0644\u0622\u0630\u0627\u0646" }], sentence: "\u042D\u0442\u043E \u043C\u043E\u044F \u0440\u0443\u043A\u0430.", meaning: "\u0647\u0630\u0647 \u064A\u062F\u064A.", note: "\u0645\u0631\u0627\u062C\u0639\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062E\u0627\u0645\u0633\u060C \u0644\u0627 \u064A\u0648\u062C\u062F \u062F\u0631\u0633 \u0633\u0627\u062F\u0633.", scenes: [] }] }, { id: "peterburg", title: "\u0633\u0627\u0646\u062A \u0628\u0637\u0631\u0633\u0628\u0631\u063A", art: "map-2.webp", lessons: [{ id: "komnaty", title: "\u063A\u0631\u0641 \u0627\u0644\u0628\u064A\u062A", goal: "\u062A\u0643\u062A\u0634\u0641 \u063A\u0631\u0641 \u0628\u064A\u062A \u0622\u0646\u064A\u0627.", items: [{ text: "\u0434\u043E\u043C", ar: "\u0627\u0644\u0628\u064A\u062A" }, { text: "\u043A\u0443\u0445\u043D\u044F", ar: "\u0627\u0644\u0645\u0637\u0628\u062E" }, { text: "\u0441\u043F\u0430\u043B\u044C\u043D\u044F", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u0646\u0648\u0645" }, { text: "\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u062C\u0644\u0648\u0633" }, { text: "\u0432\u0430\u043D\u043D\u0430\u044F", ar: "\u0627\u0644\u062D\u0645\u0651\u0627\u0645" }, { text: "\u0441\u0430\u0434", ar: "\u0627\u0644\u062D\u062F\u064A\u0642\u0629" }], sentence: "\u042D\u0442\u043E \u043A\u0443\u0445\u043D\u044F.", meaning: "\u0647\u0630\u0627 \u0647\u0648 \u0627\u0644\u0645\u0637\u0628\u062E.", note: "", scenes: [] }, { id: "mebel", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u062B\u0627\u062B", goal: "\u062A\u0631\u0628\u0637 \u0627\u0644\u0623\u062B\u0627\u062B \u0628\u0627\u0644\u0635\u0648\u0631\u0629.", items: [{ text: "\u0441\u0442\u043E\u043B", ar: "\u0637\u0627\u0648\u0644\u0629" }, { text: "\u0441\u0442\u0443\u043B", ar: "\u0643\u0631\u0633\u064A" }, { text: "\u043A\u0440\u043E\u0432\u0430\u0442\u044C", ar: "\u0633\u0631\u064A\u0631" }, { text: "\u0434\u0438\u0432\u0430\u043D", ar: "\u0623\u0631\u064A\u0643\u0629" }, { text: "\u0434\u0432\u0435\u0440\u044C", ar: "\u0628\u0627\u0628" }, { text: "\u043E\u043A\u043D\u043E", ar: "\u0646\u0627\u0641\u0630\u0629" }], sentence: "\u0417\u0434\u0435\u0441\u044C \u0435\u0441\u0442\u044C \u0441\u0442\u043E\u043B.", meaning: "\u062A\u0648\u062C\u062F \u0637\u0627\u0648\u0644\u0629 \u0647\u0646\u0627.", note: "", scenes: [] }, { id: "ryukzak", title: "\u062D\u0642\u064A\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", goal: "\u062A\u062C\u0647\u0632 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u0629.", items: [{ text: "\u0440\u044E\u043A\u0437\u0430\u043A", ar: "\u062D\u0642\u064A\u0628\u0629 \u0638\u0647\u0631", art: "schoolbag" }, { text: "\u043A\u043D\u0438\u0433\u0430", ar: "\u0643\u062A\u0627\u0628" }, { text: "\u0442\u0435\u0442\u0440\u0430\u0434\u044C", ar: "\u0643\u0631\u0627\u0633\u0629" }, { text: "\u043A\u0430\u0440\u0430\u043D\u0434\u0430\u0448", ar: "\u0642\u0644\u0645 \u0631\u0635\u0627\u0635" }, { text: "\u043B\u0430\u0441\u0442\u0438\u043A", ar: "\u0645\u0645\u062D\u0627\u0629" }, { text: "\u043B\u0438\u043D\u0435\u0439\u043A\u0430", ar: "\u0645\u0633\u0637\u0631\u0629" }], sentence: "\u0423 \u043C\u0435\u043D\u044F \u0435\u0441\u0442\u044C \u043A\u043D\u0438\u0433\u0430.", meaning: "\u0645\u0639\u064A \u0643\u062A\u0627\u0628.", note: "\u0423 \u043C\u0435\u043D\u044F \u0435\u0441\u0442\u044C \u062A\u0639\u0628\u064A\u0631 \u0627\u0644\u0645\u0644\u0643\u064A\u0629 \u0647\u0646\u0627\u060C \u0648\u0644\u064A\u0633 \u062A\u0631\u062C\u0645\u0629 \u062D\u0631\u0641\u064A\u0629 \u0644\u0641\u0639\u0644 \u0639\u0646\u062F\u064A.", scenes: [{ type: "pack", prompt: "\u0421\u043E\u0431\u0435\u0440\u0438 \u0440\u044E\u043A\u0437\u0430\u043A: \u043A\u043D\u0438\u0433\u0430, \u043A\u0430\u0440\u0430\u043D\u0434\u0430\u0448, \u043B\u0430\u0441\u0442\u0438\u043A.", answer: "\u043A\u0430\u0440\u0430\u043D\u0434\u0430\u0448|\u043A\u043D\u0438\u0433\u0430|\u043B\u0430\u0441\u0442\u0438\u043A", options: ["\u043A\u043D\u0438\u0433\u0430", "\u0441\u0442\u0443\u043B", "\u043A\u0430\u0440\u0430\u043D\u0434\u0430\u0448", "\u043B\u0430\u0441\u0442\u0438\u043A", "\u043A\u0440\u043E\u0432\u0430\u0442\u044C"] }] }, { id: "mesto", title: "\u0623\u064A\u0646 \u0627\u0644\u0642\u0637\u061F", goal: "\u062A\u0641\u0647\u0645 \u0627\u0644\u0645\u0643\u0627\u0646 \u062F\u0627\u062E\u0644 \u0639\u0628\u0627\u0631\u0629 \u0643\u0627\u0645\u0644\u0629.", items: [{ text: "\u0432 \u043A\u043E\u0440\u043E\u0431\u043A\u0435", ar: "\u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0646\u062F\u0648\u0642" }, { text: "\u043D\u0430 \u0441\u0442\u043E\u043B\u0435", ar: "\u0641\u0648\u0642 \u0627\u0644\u0637\u0627\u0648\u0644\u0629" }, { text: "\u043F\u043E\u0434 \u0441\u0442\u0443\u043B\u043E\u043C", ar: "\u062A\u062D\u062A \u0627\u0644\u0643\u0631\u0633\u064A" }, { text: "\u043A\u043E\u0440\u043E\u0431\u043A\u0430", ar: "\u0627\u0644\u0635\u0646\u062F\u0648\u0642" }, { text: "\u043C\u044F\u0447", ar: "\u0627\u0644\u0643\u0631\u0629", art: "ball" }, { text: "\u043A\u043E\u0442", ar: "\u0627\u0644\u0642\u0637", art: "cat" }], sentence: "\u041A\u043E\u0442 \u043F\u043E\u0434 \u0441\u0442\u043E\u043B\u043E\u043C.", meaning: "\u0627\u0644\u0642\u0637 \u062A\u062D\u062A \u0627\u0644\u0637\u0627\u0648\u0644\u0629.", note: "\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0627\u0633\u0645 \u062A\u062A\u063A\u064A\u0631 \u0628\u0639\u062F \u062D\u0631\u0648\u0641 \u0627\u0644\u062C\u0631: \u0441\u0442\u043E\u043B\u060C \u043D\u0430 \u0441\u0442\u043E\u043B\u0435\u060C \u043F\u043E\u0434 \u0441\u0442\u043E\u043B\u043E\u043C. \u0646\u062A\u0639\u0644\u0645 \u0627\u0644\u0639\u0628\u0627\u0631\u0629 \u0643\u0627\u0645\u0644\u0629.", scenes: [{ type: "position", prompt: "\u041A\u043E\u0442 \u043F\u043E\u0434 \u0441\u0442\u043E\u043B\u043E\u043C.", answer: "\u043F\u043E\u0434", options: ["\u043D\u0430", "\u043F\u043E\u0434", "\u0432"] }, { type: "position", prompt: "\u041C\u044F\u0447 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435.", answer: "\u043D\u0430", options: ["\u043D\u0430", "\u043F\u043E\u0434", "\u0432"] }] }, { id: "klass", title: "\u0645\u0647\u0645\u0629 \u0627\u0644\u0641\u0635\u0644", goal: "\u062A\u0641\u0647\u0645 \u0623\u0648\u0627\u0645\u0631 \u0644\u0635\u062F\u064A\u0642 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u064A\u062A.", items: [{ text: "\u0421\u043B\u0443\u0448\u0430\u0439!", ar: "\u0627\u0633\u0645\u0639!" }, { text: "\u0421\u043C\u043E\u0442\u0440\u0438!", ar: "\u0627\u0646\u0638\u0631!" }, { text: "\u0427\u0438\u0442\u0430\u0439!", ar: "\u0627\u0642\u0631\u0623!" }, { text: "\u041E\u0442\u043A\u0440\u043E\u0439 \u043A\u043D\u0438\u0433\u0443!", ar: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628!" }, { text: "\u0417\u0430\u043A\u0440\u043E\u0439 \u043A\u043D\u0438\u0433\u0443!", ar: "\u0623\u063A\u0644\u0642 \u0627\u0644\u0643\u062A\u0627\u0628!" }, { text: "\u0421\u0430\u0434\u0438\u0441\u044C!", ar: "\u0627\u062C\u0644\u0633!" }], sentence: "\u041E\u0442\u043A\u0440\u043E\u0439 \u043A\u043D\u0438\u0433\u0443!", meaning: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628!", note: "\u0643\u0644\u0645\u0629 \u043A\u043D\u0438\u0433\u0430 \u062A\u0635\u0628\u062D \u043A\u043D\u0438\u0433\u0443 \u0647\u0646\u0627. \u0644\u0627 \u062A\u062D\u062A\u0627\u062C \u062D\u0631\u0643\u0629 \u0641\u0639\u0644\u064A\u0629 \u0644\u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0646\u0634\u0627\u0637.", scenes: [] }] }, { id: "kazan", title: "\u0642\u0627\u0632\u0627\u0646", art: "map-3.webp", lessons: [{ id: "zhivotnye", title: "\u0623\u0635\u062F\u0642\u0627\u0621 \u0627\u0644\u062D\u062F\u064A\u0642\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u0633\u0645\u0627\u0621 \u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0623\u0644\u064A\u0641\u0629.", items: [{ text: "\u043A\u043E\u0442", ar: "\u0642\u0637", art: "cat" }, { text: "\u0441\u043E\u0431\u0430\u043A\u0430", ar: "\u0643\u0644\u0628", art: "dog" }, { text: "\u043A\u0440\u043E\u043B\u0438\u043A", ar: "\u0623\u0631\u0646\u0628", art: "rabbit" }, { text: "\u0440\u044B\u0431\u0430", ar: "\u0633\u0645\u0643\u0629", art: "fish" }, { text: "\u043F\u0442\u0438\u0446\u0430", ar: "\u0637\u0627\u0626\u0631", art: "bird" }, { text: "\u0447\u0435\u0440\u0435\u043F\u0430\u0445\u0430", ar: "\u0633\u0644\u062D\u0641\u0627\u0629" }], sentence: "\u042D\u0442\u043E \u043A\u0440\u043E\u043B\u0438\u043A.", meaning: "\u0647\u0630\u0627 \u0623\u0631\u0646\u0628.", note: "", scenes: [{ id: "cat", type: "gallery", prompt: "\u0413\u0434\u0435 \u043A\u043E\u0442?", answer: "\u043A\u043E\u0442", options: [["\u043A\u0440\u043E\u043B\u0438\u043A", "rabbit"], ["\u043A\u043E\u0442", "cat"], ["\u0441\u043E\u0431\u0430\u043A\u0430", "dog"]] }, { id: "fish", type: "gallery", prompt: "\u0413\u0434\u0435 \u0440\u044B\u0431\u0430?", answer: "\u0440\u044B\u0431\u0430", options: [["\u043F\u0442\u0438\u0446\u0430", "bird"], ["\u0441\u043E\u0431\u0430\u043A\u0430", "dog"], ["\u0440\u044B\u0431\u0430", "fish"]] }] }, { id: "safari-ru", title: "\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A", goal: "\u062A\u0635\u0641 \u062D\u062C\u0645 \u062D\u064A\u0648\u0627\u0646.", items: [{ text: "\u043B\u0435\u0432", ar: "\u0623\u0633\u062F", art: "lion" }, { text: "\u0436\u0438\u0440\u0430\u0444", ar: "\u0632\u0631\u0627\u0641\u0629", art: "giraffe" }, { text: "\u0441\u043B\u043E\u043D", ar: "\u0641\u064A\u0644", art: "elephant" }, { text: "\u043E\u0431\u0435\u0437\u044C\u044F\u043D\u0430", ar: "\u0642\u0631\u062F", art: "monkey" }, { text: "\u0437\u0435\u0431\u0440\u0430", ar: "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", art: "zebra" }, { text: "\u0431\u043E\u043B\u044C\u0448\u043E\u0439", ar: "\u0643\u0628\u064A\u0631\u060C \u0645\u0630\u0643\u0631" }, { text: "\u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439", ar: "\u0635\u063A\u064A\u0631\u060C \u0645\u0630\u0643\u0631" }], sentence: "\u0421\u043B\u043E\u043D \u0431\u043E\u043B\u044C\u0448\u043E\u0439.", meaning: "\u0627\u0644\u0641\u064A\u0644 \u0643\u0628\u064A\u0631.", note: "\u0441\u043B\u043E\u043D \u0645\u0630\u0643\u0631. \u0645\u0639 \u0632\u0631\u0627\u0641\u0629 \u0436\u0438\u0440\u0430\u0444 \u0646\u0633\u062A\u062E\u062F\u0645 \u0623\u064A\u0636\u064B\u0627 \u0627\u0644\u0645\u0630\u0643\u0631 \u0627\u0644\u0644\u063A\u0648\u064A.", scenes: [{ id: "giraffe", type: "gallery", prompt: "\u0413\u0434\u0435 \u0436\u0438\u0440\u0430\u0444?", answer: "\u0436\u0438\u0440\u0430\u0444", options: [["\u043B\u0435\u0432", "lion"], ["\u0436\u0438\u0440\u0430\u0444", "giraffe"], ["\u0437\u0435\u0431\u0440\u0430", "zebra"]] }] }, { id: "deystviya", title: "\u0645\u0633\u0627\u0631 \u0627\u0644\u062D\u0631\u0643\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u0641\u0639\u0627\u0644\u064B\u0627 \u0645\u0639 \u0623\u0633\u062A\u0637\u064A\u0639.", items: [{ text: "\u043F\u0440\u044B\u0433\u0430\u0442\u044C", ar: "\u064A\u0642\u0641\u0632" }, { text: "\u0431\u0435\u0433\u0430\u0442\u044C", ar: "\u064A\u062C\u0631\u064A" }, { text: "\u043F\u043B\u0430\u0432\u0430\u0442\u044C", ar: "\u064A\u0633\u0628\u062D" }, { text: "\u0442\u0430\u043D\u0446\u0435\u0432\u0430\u0442\u044C", ar: "\u064A\u0631\u0642\u0635" }, { text: "\u043F\u0435\u0442\u044C", ar: "\u064A\u063A\u0646\u064A" }, { text: "\u0445\u043E\u0434\u0438\u0442\u044C", ar: "\u064A\u0645\u0634\u064A" }], sentence: "\u042F \u043C\u043E\u0433\u0443 \u043F\u0440\u044B\u0433\u0430\u0442\u044C.", meaning: "\u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0642\u0641\u0632.", note: "\u0628\u0639\u062F \u043C\u043E\u0433\u0443 \u064A\u0623\u062A\u064A \u0627\u0644\u0645\u0635\u062F\u0631. \u0627\u0644\u0646\u0634\u0627\u0637 \u0644\u064A\u0633 \u0627\u062E\u062A\u0628\u0627\u0631 \u0642\u062F\u0631\u0629 \u062C\u0633\u0645\u0627\u0646\u064A\u0629.", scenes: [] }, { id: "eda", title: "\u0633\u0644\u0629 \u0627\u0644\u0646\u0632\u0647\u0629", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u062A\u0641\u0636\u064A\u0644 \u0622\u0646\u064A\u0627.", items: [{ text: "\u044F\u0431\u043B\u043E\u043A\u043E", ar: "\u062A\u0641\u0627\u062D\u0629", art: "apple" }, { text: "\u0431\u0430\u043D\u0430\u043D", ar: "\u0645\u0648\u0632\u0629", art: "banana" }, { text: "\u0430\u043F\u0435\u043B\u044C\u0441\u0438\u043D", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u0629", art: "orange" }, { text: "\u0445\u043B\u0435\u0431", ar: "\u0627\u0644\u062E\u0628\u0632", art: "bread" }, { text: "\u0441\u044B\u0440", ar: "\u0627\u0644\u062C\u0628\u0646", art: "cheese" }, { text: "\u0440\u0438\u0441", ar: "\u0627\u0644\u0623\u0631\u0632", art: "rice" }], sentence: "\u042F \u043B\u044E\u0431\u043B\u044E \u044F\u0431\u043B\u043E\u043A\u0438.", meaning: "\u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D.", note: "\u044F\u0431\u043B\u043E\u043A\u0438 \u062C\u0645\u0639 \u044F\u0431\u043B\u043E\u043A\u043E. \u0646\u062D\u0641\u0638 \u0627\u0644\u062C\u0645\u0644\u0629 \u0643\u0645\u0627 \u0647\u064A.", scenes: [{ type: "pack", prompt: "\u0421\u043E\u0431\u0435\u0440\u0438 \u0435\u0434\u0443: \u044F\u0431\u043B\u043E\u043A\u043E \u0438 \u0431\u0430\u043D\u0430\u043D.", answer: "\u0431\u0430\u043D\u0430\u043D|\u044F\u0431\u043B\u043E\u043A\u043E", options: ["\u044F\u0431\u043B\u043E\u043A\u043E", "\u0448\u0430\u043F\u043A\u0430", "\u0431\u0430\u043D\u0430\u043D", "\u043A\u0430\u0440\u0430\u043D\u0434\u0430\u0448"] }] }, { id: "napitki", title: "\u0645\u0634\u0631\u0648\u0628 \u0628\u0623\u062F\u0628 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0642\u0627\u0632\u0627\u0646", goal: "\u062A\u0637\u0644\u0628 \u0645\u0634\u0631\u0648\u0628\u064B\u0627 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.", items: [{ text: "\u0432\u043E\u0434\u0430", ar: "\u0645\u0627\u0621" }, { text: "\u043C\u043E\u043B\u043E\u043A\u043E", ar: "\u062D\u0644\u064A\u0628" }, { text: "\u0441\u043E\u043A", ar: "\u0639\u0635\u064A\u0631" }, { text: "\u0441\u0442\u0430\u043A\u0430\u043D", ar: "\u0643\u0648\u0628" }, { text: "\u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430", ar: "\u0645\u0646 \u0641\u0636\u0644\u0643 / \u0639\u0641\u0648\u064B\u0627" }, { text: "\u0421\u043F\u0430\u0441\u0438\u0431\u043E!", ar: "\u0634\u0643\u0631\u064B\u0627" }], sentence: "\u0412\u043E\u0434\u044B, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430.", meaning: "\u0645\u0627\u0621\u060C \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "\u0432\u043E\u0434\u0430 \u062A\u0635\u0628\u062D \u0432\u043E\u0434\u044B \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0637\u0644\u0628. \u0646\u062A\u0639\u0644\u0645 \u0627\u0644\u0637\u0644\u0628 \u0627\u0644\u0643\u0627\u0645\u0644\u060C \u0644\u0627 \u0646\u0637\u0628\u0642 \u0646\u0647\u0627\u064A\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0643\u0644 \u0627\u0633\u0645.", scenes: [] }] }, { id: "vladimir", title: "\u0641\u0644\u0627\u062F\u064A\u0645\u064A\u0631 \u0648\u0633\u0648\u0632\u062F\u0627\u0644", art: "map-4.webp", lessons: [{ id: "gorod", title: "\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u0633\u0645\u0627\u0621 \u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0631\u062D\u0644\u0629.", items: [{ text: "\u0448\u043A\u043E\u043B\u0430", ar: "\u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "school" }, { text: "\u043F\u0430\u0440\u043A", ar: "\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0639\u0627\u0645\u0629", art: "park" }, { text: "\u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430", ar: "\u0627\u0644\u0645\u0643\u062A\u0628\u0629", art: "library" }, { text: "\u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430", ar: "\u0627\u0644\u0645\u0633\u062A\u0634\u0641\u0649", art: "hospital" }, { text: "\u043C\u0430\u0433\u0430\u0437\u0438\u043D", ar: "\u0627\u0644\u0645\u062A\u062C\u0631", art: "shop" }, { text: "\u0432\u043E\u043A\u0437\u0430\u043B", ar: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0642\u0637\u0627\u0631" }], sentence: "\u042F \u0438\u0434\u0443 \u0432 \u043F\u0430\u0440\u043A.", meaning: "\u0623\u0630\u0647\u0628 \u0645\u0634\u064A\u064B\u0627 \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.", note: "\u0438\u0434\u0443 \u0647\u0646\u0627 \u062D\u0631\u0643\u0629 \u0645\u0634\u064A\u064B\u0627 \u0628\u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u062D\u062F \u0641\u064A \u0627\u0644\u0642\u0635\u0629.", scenes: [{ id: "library", type: "gallery", prompt: "\u0413\u0434\u0435 \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430?", answer: "\u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430", options: [["\u043F\u0430\u0440\u043A", "park"], ["\u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430", "library"], ["\u043C\u0430\u0433\u0430\u0437\u0438\u043D", "shop"]] }] }, { id: "transport-ru", title: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062A", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0648\u0633\u0627\u0626\u0644 \u0627\u0644\u0631\u062D\u0644\u0629.", items: [{ text: "\u0430\u0432\u0442\u043E\u0431\u0443\u0441", ar: "\u0627\u0644\u062D\u0627\u0641\u0644\u0629", art: "bus" }, { text: "\u043C\u0430\u0448\u0438\u043D\u0430", ar: "\u0627\u0644\u0633\u064A\u0627\u0631\u0629", art: "car" }, { text: "\u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434", ar: "\u0627\u0644\u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "\u043F\u043E\u0435\u0437\u0434", ar: "\u0627\u0644\u0642\u0637\u0627\u0631", art: "train" }, { text: "\u043B\u043E\u0434\u043A\u0430", ar: "\u0627\u0644\u0642\u0627\u0631\u0628", art: "boat" }, { text: "\u043F\u0435\u0448\u043A\u043E\u043C", ar: "\u0633\u064A\u0631\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u062F\u0627\u0645" }], sentence: "\u042F \u0435\u0434\u0443 \u043D\u0430 \u0430\u0432\u0442\u043E\u0431\u0443\u0441\u0435.", meaning: "\u0623\u0630\u0647\u0628 \u0628\u0627\u0644\u062D\u0627\u0641\u0644\u0629.", note: "\u0646\u0633\u062A\u062E\u062F\u0645 \u0435\u0434\u0443 \u0644\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062A \u0647\u0646\u0627\u060C \u0648\u0438\u0434\u0443 \u0644\u0644\u0645\u0634\u064A. \u0430\u0432\u0442\u043E\u0431\u0443\u0441 \u064A\u0635\u0628\u062D \u0430\u0432\u0442\u043E\u0431\u0443\u0441\u0435 \u0641\u064A \u0627\u0644\u0639\u0628\u0627\u0631\u0629.", scenes: [{ id: "train", type: "gallery", prompt: "\u0413\u0434\u0435 \u043F\u043E\u0435\u0437\u0434?", answer: "\u043F\u043E\u0435\u0437\u0434", options: [["\u043F\u043E\u0435\u0437\u0434", "train"], ["\u0430\u0432\u0442\u043E\u0431\u0443\u0441", "bus"], ["\u043B\u043E\u0434\u043A\u0430", "boat"]] }] }, { id: "odezhda", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0645\u0644\u0627\u0628\u0633", goal: "\u062A\u062C\u0647\u0632 \u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u0448\u0430\u043F\u043A\u0430", ar: "\u0642\u0628\u0639\u0629", art: "hat" }, { text: "\u043F\u0430\u043B\u044C\u0442\u043E", ar: "\u0645\u0639\u0637\u0641", art: "coat" }, { text: "\u0440\u0443\u0431\u0430\u0448\u043A\u0430", ar: "\u0642\u0645\u064A\u0635", art: "shirt" }, { text: "\u0431\u0440\u044E\u043A\u0438", ar: "\u0628\u0646\u0637\u0627\u0644", art: "trousers" }, { text: "\u0442\u0443\u0444\u043B\u0438", ar: "\u062D\u0630\u0627\u0621 / \u0623\u062D\u0630\u064A\u0629", art: "shoes" }, { text: "\u043F\u043B\u0430\u0442\u044C\u0435", ar: "\u0641\u0633\u062A\u0627\u0646" }], sentence: "\u041D\u0430 \u043C\u043D\u0435 \u0448\u0430\u043F\u043A\u0430.", meaning: "\u0623\u0631\u062A\u062F\u064A \u0642\u0628\u0639\u0629.", note: "\u041D\u0430 \u043C\u043D\u0435 \u062A\u0635\u0641 \u0645\u0627 \u0623\u0631\u062A\u062F\u064A\u0647 \u0627\u0644\u0622\u0646.", scenes: [{ id: "hat", type: "gallery", prompt: "\u0413\u0434\u0435 \u0448\u0430\u043F\u043A\u0430?", answer: "\u0448\u0430\u043F\u043A\u0430", options: [["\u043F\u0430\u043B\u044C\u0442\u043E", "coat"], ["\u0440\u0443\u0431\u0430\u0448\u043A\u0430", "shirt"], ["\u0448\u0430\u043F\u043A\u0430", "hat"]] }] }, { id: "pogoda", title: "\u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u0637\u0642\u0633", goal: "\u062A\u0631\u0628\u0637 \u062C\u0645\u0644 \u0627\u0644\u0637\u0642\u0633 \u0628\u0627\u0644\u0635\u0648\u0631\u0629.", items: [{ text: "\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u043E.", ar: "\u0627\u0644\u062C\u0648 \u0645\u0634\u0645\u0633", art: "sunny" }, { text: "\u0418\u0434\u0451\u0442 \u0434\u043E\u0436\u0434\u044C.", ar: "\u062A\u0645\u0637\u0631", art: "rainy" }, { text: "\u0412\u0435\u0442\u0440\u0435\u043D\u043E.", ar: "\u0647\u0646\u0627\u0643 \u0631\u064A\u0627\u062D", art: "windy" }, { text: "\u041E\u0431\u043B\u0430\u0447\u043D\u043E.", ar: "\u0627\u0644\u062C\u0648 \u063A\u0627\u0626\u0645", art: "cloudy" }, { text: "\u0416\u0430\u0440\u043A\u043E.", ar: "\u0627\u0644\u062C\u0648 \u062D\u0627\u0631" }, { text: "\u0425\u043E\u043B\u043E\u0434\u043D\u043E.", ar: "\u0627\u0644\u062C\u0648 \u0628\u0627\u0631\u062F" }], sentence: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u0438\u0434\u0451\u0442 \u0434\u043E\u0436\u0434\u044C.", meaning: "\u0627\u0644\u064A\u0648\u0645 \u062A\u0645\u0637\u0631.", note: "\u062C\u0645\u0644 \u0627\u0644\u0637\u0642\u0633 \u0647\u0646\u0627 \u062A\u0639\u0627\u0628\u064A\u0631 \u0643\u0627\u0645\u0644\u0629\u060C \u0644\u0627 \u0646\u062A\u0631\u062C\u0645 \u0643\u0644\u0645\u0629 \u0628\u0643\u0644\u0645\u0629.", scenes: [{ id: "rain", type: "gallery", prompt: "\u0418\u0434\u0451\u0442 \u0434\u043E\u0436\u0434\u044C.", answer: "\u0418\u0434\u0451\u0442 \u0434\u043E\u0436\u0434\u044C.", options: [["\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u043E.", "sunny"], ["\u0418\u0434\u0451\u0442 \u0434\u043E\u0436\u0434\u044C.", "rainy"], ["\u0412\u0435\u0442\u0440\u0435\u043D\u043E.", "windy"]] }] }, { id: "vremya", title: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u062A\u064A\u0646", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u062F\u064A\u0646\u0629.", items: [{ text: "\u043E\u0434\u0438\u043D \u0447\u0430\u0441", ar: "\u0627\u0644\u0648\u0627\u062D\u062F\u0629" }, { text: "\u0434\u0432\u0430 \u0447\u0430\u0441\u0430", ar: "\u0627\u0644\u062B\u0627\u0646\u064A\u0629" }, { text: "\u0442\u0440\u0438 \u0447\u0430\u0441\u0430", ar: "\u0627\u0644\u062B\u0627\u0644\u062B\u0629" }, { text: "\u0447\u0435\u0442\u044B\u0440\u0435 \u0447\u0430\u0441\u0430", ar: "\u0627\u0644\u0631\u0627\u0628\u0639\u0629" }, { text: "\u043F\u044F\u0442\u044C \u0447\u0430\u0441\u043E\u0432", ar: "\u0627\u0644\u062E\u0627\u0645\u0633\u0629" }, { text: "\u0448\u0435\u0441\u0442\u044C \u0447\u0430\u0441\u043E\u0432", ar: "\u0627\u0644\u0633\u0627\u062F\u0633\u0629" }], sentence: "\u0421\u0435\u0439\u0447\u0430\u0441 \u0442\u0440\u0438 \u0447\u0430\u0441\u0430.", meaning: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0622\u0646 \u0627\u0644\u062B\u0627\u0644\u062B\u0629.", note: "\u0628\u0639\u062F \u0661 \u0447\u0430\u0441\u060C \u0648\u0628\u0639\u062F \u0662\u2013\u0664 \u0447\u0430\u0441\u0430\u060C \u0648\u0628\u0639\u062F \u0665\u2013\u0662\u0660 \u0447\u0430\u0441\u043E\u0432 \u0641\u064A \u0623\u0645\u062B\u0644\u0629 \u0627\u0644\u0633\u0627\u0639\u0629 \u0647\u0646\u0627.", scenes: [{ id: "1", type: "clock", prompt: "\u0421\u0435\u0439\u0447\u0430\u0441 \u043E\u0434\u0438\u043D \u0447\u0430\u0441.", answer: "1", options: ["1", "2", "7"] }, { id: "3", type: "clock", prompt: "\u0421\u0435\u0439\u0447\u0430\u0441 \u0442\u0440\u0438 \u0447\u0430\u0441\u0430.", answer: "3", options: ["3", "4", "9"] }, { id: "6", type: "clock", prompt: "\u0421\u0435\u0439\u0447\u0430\u0441 \u0448\u0435\u0441\u0442\u044C \u0447\u0430\u0441\u043E\u0432.", answer: "6", options: ["6", "7", "12"] }] }] }, { id: "baikal", title: "\u0628\u062D\u064A\u0631\u0629 \u0628\u0627\u064A\u0643\u0627\u0644", art: "map-5.webp", lessons: [{ id: "dni", title: "\u0623\u064A\u0627\u0645 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u064A\u0627\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 \u0641\u064A \u062C\u062F\u0648\u0644 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A", ar: "\u0627\u0644\u0627\u062B\u0646\u064A\u0646" }, { text: "\u0432\u0442\u043E\u0440\u043D\u0438\u043A", ar: "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621" }, { text: "\u0441\u0440\u0435\u0434\u0430", ar: "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621" }, { text: "\u0447\u0435\u0442\u0432\u0435\u0440\u0433", ar: "\u0627\u0644\u062E\u0645\u064A\u0633" }, { text: "\u043F\u044F\u0442\u043D\u0438\u0446\u0430", ar: "\u0627\u0644\u062C\u0645\u0639\u0629" }, { text: "\u0441\u0443\u0431\u0431\u043E\u0442\u0430", ar: "\u0627\u0644\u0633\u0628\u062A" }, { text: "\u0432\u043E\u0441\u043A\u0440\u0435\u0441\u0435\u043D\u044C\u0435", ar: "\u0627\u0644\u0623\u062D\u062F" }], sentence: "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u043F\u043E\u043D\u0435\u0434\u0435\u043B\u044C\u043D\u0438\u043A.", meaning: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0627\u062B\u0646\u064A\u0646.", note: "\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u064A\u0627\u0645 \u062A\u0628\u062F\u0623 \u0628\u062D\u0631\u0641 \u0635\u063A\u064A\u0631 \u0639\u0627\u062F\u0629.", scenes: [] }, { id: "den", title: "\u064A\u0648\u0645 \u0622\u0646\u064A\u0627", goal: "\u062A\u0631\u062A\u0628 \u0631\u0648\u062A\u064A\u0646 \u0634\u062E\u0635\u064A\u0629 \u0648\u0627\u062D\u062F\u0629.", items: [{ text: "\u042F \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u044E\u0441\u044C.", ar: "\u0623\u0633\u062A\u064A\u0642\u0638", art: "wake-up" }, { text: "\u042F \u0443\u043C\u044B\u0432\u0430\u044E\u0441\u044C.", ar: "\u0623\u063A\u062A\u0633\u0644", art: "wash" }, { text: "\u042F \u0437\u0430\u0432\u0442\u0440\u0430\u043A\u0430\u044E.", ar: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631", art: "have-breakfast" }, { text: "\u042F \u0438\u0434\u0443 \u0432 \u0448\u043A\u043E\u043B\u0443.", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "go-to-school" }, { text: "\u042F \u0438\u0433\u0440\u0430\u044E.", ar: "\u0623\u0644\u0639\u0628", art: "play" }, { text: "\u042F \u043B\u043E\u0436\u0443\u0441\u044C \u0441\u043F\u0430\u0442\u044C.", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0646\u0648\u0645", art: "go-to-bed" }], sentence: "\u042F \u0443\u043C\u044B\u0432\u0430\u044E\u0441\u044C.", meaning: "\u0623\u063A\u062A\u0633\u0644.", note: "\u0643\u0644 \u0627\u0644\u062C\u0645\u0644 \u0628\u0635\u0648\u062A \u0622\u0646\u064A\u0627 \u0639\u0646 \u0646\u0641\u0633\u0647\u0627.", scenes: [{ type: "sequence", prompt: "\u0631\u062A\u0628 \u0628\u062F\u0627\u064A\u0629 \u064A\u0648\u0645 \u0622\u0646\u064A\u0627: \u062A\u0633\u062A\u064A\u0642\u0638\u060C \u062A\u063A\u062A\u0633\u0644\u060C \u062A\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631.", answer: "\u042F \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u044E\u0441\u044C.|\u042F \u0443\u043C\u044B\u0432\u0430\u044E\u0441\u044C.|\u042F \u0437\u0430\u0432\u0442\u0440\u0430\u043A\u0430\u044E.", options: [["\u042F \u0437\u0430\u0432\u0442\u0440\u0430\u043A\u0430\u044E.", "have-breakfast"], ["\u042F \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u044E\u0441\u044C.", "wake-up"], ["\u042F \u0443\u043C\u044B\u0432\u0430\u044E\u0441\u044C.", "wash"]] }] }, { id: "chuvstva", title: "\u0627\u0644\u0645\u0634\u0627\u0639\u0631 \u0648\u0627\u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A", goal: "\u062A\u0639\u0628\u0651\u0631 \u0639\u0646 \u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A \u0622\u0646\u064A\u0627.", items: [{ text: "\u042F \u0440\u0430\u0434\u0430.", ar: "\u0623\u0646\u0627 \u0633\u0639\u064A\u062F\u0629\u060C \u0622\u0646\u064A\u0627 \u062A\u062A\u062D\u062F\u062B" }, { text: "\u041C\u043D\u0435 \u0433\u0440\u0443\u0441\u0442\u043D\u043E.", ar: "\u0623\u0646\u0627 \u062D\u0632\u064A\u0646\u0629" }, { text: "\u042F \u0445\u043E\u0447\u0443 \u0435\u0441\u0442\u044C.", ar: "\u0623\u0646\u0627 \u062C\u0627\u0626\u0639\u0629 / \u0623\u0631\u064A\u062F \u0623\u0646 \u0622\u0643\u0644" }, { text: "\u042F \u0445\u043E\u0447\u0443 \u043F\u0438\u0442\u044C.", ar: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646\u0629 / \u0623\u0631\u064A\u062F \u0623\u0646 \u0623\u0634\u0631\u0628" }, { text: "\u042F \u0443\u0441\u0442\u0430\u043B\u0430.", ar: "\u0623\u0646\u0627 \u0645\u062A\u0639\u0628\u0629\u060C \u0622\u0646\u064A\u0627 \u062A\u062A\u062D\u062F\u062B" }, { text: "\u041C\u043D\u0435 \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C.", ar: "\u0623\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u0629" }], sentence: "\u042F \u0445\u043E\u0447\u0443 \u043F\u0438\u0442\u044C.", meaning: "\u0623\u0631\u064A\u062F \u0623\u0646 \u0623\u0634\u0631\u0628.", note: "\u0440\u0430\u0434\u0430 \u0648\u0443\u0441\u0442\u0430\u043B\u0430 \u0639\u0646 \u0622\u0646\u064A\u0627. \u0645\u0639 \u0645\u062A\u0643\u0644\u0645 \u0645\u0630\u0643\u0631: \u0440\u0430\u0434 \u0648\u0443\u0441\u0442\u0430\u043B.", scenes: [] }, { id: "uvlecheniya", title: "\u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u0628", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0647\u0648\u0627\u064A\u0627\u062A \u0648\u062A\u062F\u0639\u0648 \u0635\u062F\u064A\u0642\u064B\u0627.", items: [{ text: "\u0440\u0438\u0441\u043E\u0432\u0430\u0442\u044C", ar: "\u064A\u0631\u0633\u0645" }, { text: "\u0447\u0438\u0442\u0430\u0442\u044C", ar: "\u064A\u0642\u0631\u0623" }, { text: "\u0438\u0433\u0440\u0430\u0442\u044C \u0432 \u043C\u044F\u0447", ar: "\u064A\u0644\u0639\u0628 \u0628\u0627\u0644\u0643\u0631\u0629", art: "ball" }, { text: "\u043A\u0430\u0442\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u0435", ar: "\u064A\u0631\u0643\u0628 \u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443", ar: "\u064A\u0633\u062A\u0645\u0639 \u0625\u0644\u0649 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649" }, { text: "\u0425\u043E\u0447\u0435\u0448\u044C \u0438\u0433\u0440\u0430\u0442\u044C?", ar: "\u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0644\u0639\u0628\u061F" }], sentence: "\u0425\u043E\u0447\u0435\u0448\u044C \u0438\u0433\u0440\u0430\u0442\u044C?", meaning: "\u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0644\u0639\u0628\u061F", note: "", scenes: [] }, { id: "prazdnik", title: "\u0627\u062D\u062A\u0641\u0627\u0644 \u0628\u0627\u064A\u0643\u0627\u0644 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0639\u062F \u062D\u062A\u0649 \u0639\u0634\u0631\u064A\u0646 \u0648\u062A\u0631\u0627\u062C\u0639 \u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062E\u0627\u0645\u0633.", items: [{ text: "\u043E\u0434\u0438\u043D\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0661" }, { text: "\u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0662" }, { text: "\u0442\u0440\u0438\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0663" }, { text: "\u0447\u0435\u0442\u044B\u0440\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0664" }, { text: "\u043F\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0665" }, { text: "\u0448\u0435\u0441\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0666" }, { text: "\u0441\u0435\u043C\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0667" }, { text: "\u0432\u043E\u0441\u0435\u043C\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0668" }, { text: "\u0434\u0435\u0432\u044F\u0442\u043D\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0661\u0669" }, { text: "\u0434\u0432\u0430\u0434\u0446\u0430\u0442\u044C", ar: "\u0662\u0660" }], sentence: "\u0423 \u043C\u0435\u043D\u044F \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u043A\u0430\u0440\u0430\u043D\u0434\u0430\u0448\u0435\u0439.", meaning: "\u0645\u0639\u064A \u0639\u0634\u0631\u0648\u0646 \u0642\u0644\u0645 \u0631\u0635\u0627\u0635.", note: "\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0627\u0633\u0645 \u062A\u062A\u063A\u064A\u0631 \u0628\u0639\u062F \u0627\u0644\u0623\u0639\u062F\u0627\u062F. \u0647\u0630\u0647 \u0645\u0645\u0627\u0631\u0633\u0629 \u062A\u0645\u0647\u064A\u062F\u064A\u0629 \u0648\u0644\u064A\u0633\u062A \u0634\u0647\u0627\u062F\u0629 \u0645\u0633\u062A\u0648\u0649.", scenes: [{ id: "12", type: "count", prompt: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0434\u0432\u0435\u043D\u0430\u0434\u0446\u0430\u0442\u044C \u0437\u0432\u0451\u0437\u0434.", answer: "12", limit: 20 }, { id: "20", type: "count", prompt: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u044C \u0437\u0432\u0451\u0437\u0434.", answer: "20", limit: 20 }] }] }] }, alphabet: [["\u0410", "\u0430\u0432\u0442\u043E\u0431\u0443\u0441", "\u062D\u0627\u0641\u0644\u0629", "bus"], ["\u0411", "\u0431\u0430\u043D\u0430\u043D", "\u0645\u0648\u0632\u0629", "banana"], ["\u0412", "\u0432\u043E\u043B\u043A", "\u0630\u0626\u0628", "wolf"], ["\u0413", "\u0433\u0440\u0438\u0431", "\u0641\u0637\u0631", "mushroom"], ["\u0414", "\u0434\u043E\u043C", "\u0628\u064A\u062A", "house"], ["\u0415", "\u0435\u043D\u043E\u0442", "\u0631\u0627\u0643\u0648\u0646", "raccoon"], ["\u0401", "\u0451\u0436", "\u0642\u0646\u0641\u0630", "hedgehog"], ["\u0416", "\u0436\u0438\u0440\u0430\u0444", "\u0632\u0631\u0627\u0641\u0629", "giraffe"], ["\u0417", "\u0437\u043E\u043D\u0442", "\u0645\u0638\u0644\u0629", "umbrella"], ["\u0418", "\u0438\u0433\u043B\u0430", "\u0625\u0628\u0631\u0629", "needle"], ["\u0419", "\u0439\u043E\u0433\u0443\u0440\u0442", "\u0632\u0628\u0627\u062F\u064A", "yogurt"], ["\u041A", "\u043A\u043E\u0442", "\u0642\u0637", "cat"], ["\u041B", "\u043B\u0435\u0432", "\u0623\u0633\u062F", "lion"], ["\u041C", "\u043C\u044F\u0447", "\u0643\u0631\u0629", "ball"], ["\u041D", "\u043D\u043E\u0441", "\u0623\u0646\u0641", "nose"], ["\u041E", "\u043E\u043A\u043D\u043E", "\u0646\u0627\u0641\u0630\u0629", "window"], ["\u041F", "\u043F\u0442\u0438\u0446\u0430", "\u0637\u0627\u0626\u0631", "bird"], ["\u0420", "\u0440\u044B\u0431\u0430", "\u0633\u0645\u0643\u0629", "fish"], ["\u0421", "\u0441\u043E\u043B\u043D\u0446\u0435", "\u0634\u0645\u0633", "sun"], ["\u0422", "\u0442\u043E\u0440\u0442", "\u0643\u0639\u0643\u0629", "cake"], ["\u0423", "\u0443\u0442\u043A\u0430", "\u0628\u0637\u0629", "duck"], ["\u0424", "\u0444\u043B\u0430\u0433", "\u0639\u0644\u0645 \u0628\u0623\u0644\u0648\u0627\u0646 \u062E\u064A\u0627\u0644\u064A\u0629", "flag"], ["\u0425", "\u0445\u043B\u0435\u0431", "\u062E\u0628\u0632", "bread"], ["\u0426", "\u0446\u0432\u0435\u0442\u043E\u043A", "\u0632\u0647\u0631\u0629", "flower"], ["\u0427", "\u0447\u0430\u0448\u043A\u0430", "\u0641\u0646\u062C\u0627\u0646", "cup"], ["\u0428", "\u0448\u0430\u0440", "\u0628\u0627\u0644\u0648\u0646", "balloon"], ["\u0429", "\u0449\u0451\u0442\u043A\u0430", "\u0641\u0631\u0634\u0627\u0629", "brush"], ["\u042A", "\u043F\u043E\u0434\u044A\u0435\u0437\u0434", "\u0645\u062F\u062E\u0644 \u0639\u0645\u0627\u0631\u0629\u060C \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0643\u0644\u0645\u0629", "entrance"], ["\u042B", "\u0441\u044B\u0440", "\u062C\u0628\u0646\u060C \u0627\u0644\u062D\u0631\u0641 \u062F\u0627\u062E\u0644 \u0627\u0644\u0643\u0644\u0645\u0629", "cheese"], ["\u042C", "\u043A\u043E\u043D\u044C", "\u062D\u0635\u0627\u0646\u060C \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0641\u064A \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0643\u0644\u0645\u0629", "horse"], ["\u042D", "\u044D\u043A\u0440\u0430\u043D", "\u0634\u0627\u0634\u0629", "screen"], ["\u042E", "\u044E\u0431\u043A\u0430", "\u062A\u0646\u0648\u0631\u0629", "skirt"], ["\u042F", "\u044F\u0431\u043B\u043E\u043A\u043E", "\u062A\u0641\u0627\u062D\u0629", "apple"]], numbers: [{ num: 1, en: "\u043E\u0434\u0438\u043D", ar: "\u0648\u0627\u062D\u062F", emoji: "\u{1F570}\uFE0F", color: "#4CC9F0", gradient: ["#4CC9F0", "#4895EF"] }, { num: 2, en: "\u0434\u0432\u0430", ar: "\u0627\u062B\u0646\u0627\u0646", emoji: "\u{1F3A1}", color: "#F72585", gradient: ["#F72585", "#B5179E"] }, { num: 3, en: "\u0442\u0440\u0438", ar: "\u062B\u0644\u0627\u062B\u0629", emoji: "\u{1F309}", color: "#7209B7", gradient: ["#7209B7", "#560BAD"] }, { num: 4, en: "\u0447\u0435\u0442\u044B\u0440\u0435", ar: "\u0623\u0631\u0628\u0639\u0629", emoji: "\u{1F451}", color: "#FFD700", gradient: ["#FFD700", "#FF8C00"] }, { num: 5, en: "\u043F\u044F\u0442\u044C", ar: "\u062E\u0645\u0633\u0629", emoji: "\u{1F333}", color: "#06D6A0", gradient: ["#06D6A0", "#11998E"] }, { num: 6, en: "\u0448\u0435\u0441\u0442\u044C", ar: "\u0633\u062A\u0629", emoji: "\u{1F981}", color: "#58CC02", gradient: ["#58CC02", "#2B9348"] }, { num: 7, en: "\u0441\u0435\u043C\u044C", ar: "\u0633\u0628\u0639\u0629", emoji: "\u{1F68C}", color: "#FF4D6D", gradient: ["#FF4D6D", "#C70039"] }, { num: 8, en: "\u0432\u043E\u0441\u0435\u043C\u044C", ar: "\u062B\u0645\u0627\u0646\u064A\u0629", emoji: "\u2615", color: "#FFB703", gradient: ["#FFB703", "#FB8500"] }, { num: 9, en: "\u0434\u0435\u0432\u044F\u0442\u044C", ar: "\u062A\u0633\u0639\u0629", emoji: "\u{1F3B8}", color: "#8338EC", gradient: ["#8338EC", "#3A0CA3"] }, { num: 10, en: "\u0434\u0435\u0441\u044F\u0442\u044C", ar: "\u0639\u0634\u0631\u0629", emoji: "\u{1F680}", color: "#3A86C8", gradient: ["#3A86C8", "#00C9FF"] }] }, zh: { course: { id: "zh", locale: "zh-CN", name: "\u0627\u0644\u0635\u064A\u0646\u064A\u0629 \u0627\u0644\u0645\u0627\u0646\u062F\u0631\u064A\u0646", title: "\u5C0F\u5C9A\u7684\u65C5\u884C", alphabet: "", alphabetNote: "\u0627\u0644\u0635\u064A\u0646\u064A\u0629 \u0644\u064A\u0633\u062A \u0623\u0628\u062C\u062F\u064A\u0629. \u0646\u062A\u0639\u0644\u0645 \u0627\u0644\u062D\u0631\u0648\u0641 \u0627\u0644\u0635\u064A\u0646\u064A\u0629 \u0627\u0644\u0645\u0628\u0633\u0637\u0629 \u6C49\u5B57 \u0645\u0646 \u0627\u0644\u0628\u062F\u0627\u064A\u0629. \u62FC\u97F3 \u0646\u0638\u0627\u0645 \u0645\u0633\u0627\u0639\u062F \u0644\u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0646\u0637\u0642 \u0628\u0627\u0644\u062D\u0631\u0648\u0641 \u0627\u0644\u0644\u0627\u062A\u064A\u0646\u064A\u0629: \u0628\u062F\u0627\u064A\u0627\u062A \u0648\u0646\u0647\u0627\u064A\u0627\u062A \u0648\u0646\u063A\u0645\u0627\u062A\u060C \u0648\u0644\u064A\u0633 \u0628\u062F\u064A\u0644\u064B\u0627 \u0639\u0646 \u0627\u0644\u062D\u0631\u0648\u0641 \u0627\u0644\u0635\u064A\u0646\u064A\u0629.", maps: [{ id: "beijing", title: "\u0628\u0643\u064A\u0646", art: "map-1.webp", lessons: [{ id: "nihao", title: "\u0623\u0635\u0648\u0627\u062A \u0627\u0644\u0645\u0627\u0646\u062F\u0631\u064A\u0646 \u0648\u0627\u0644\u062A\u062D\u064A\u0629", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0628\u064A\u0646\u064A\u0646 \u0648\u0627\u0644\u062D\u0631\u0648\u0641 \u0627\u0644\u0635\u064A\u0646\u064A\u0629 \u0648\u062A\u062D\u064A\u0651\u064A \u0635\u062F\u064A\u0642\u064B\u0627.", items: [{ text: "\u4F60\u597D", pinyin: "n\u01D0 h\u01CEo", ar: "\u0645\u0631\u062D\u0628\u064B\u0627" }, { text: "\u60A8\u597D", pinyin: "n\xEDn h\u01CEo", ar: "\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0628\u0623\u062F\u0628" }, { text: "\u518D\u89C1", pinyin: "z\xE0i ji\xE0n", ar: "\u0625\u0644\u0649 \u0627\u0644\u0644\u0642\u0627\u0621" }, { text: "\u8C22\u8C22", pinyin: "xi\xE8 xie", ar: "\u0634\u0643\u0631\u064B\u0627" }, { text: "\u4F60\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F", pinyin: "n\u01D0 ji\xE0o sh\xE9n me m\xEDng zi", ar: "\u0645\u0627 \u0627\u0633\u0645\u0643\u061F" }, { text: "\u6211\u53EB\u5C0F\u5C9A\u3002", pinyin: "w\u01D2 ji\xE0o Xi\u01CEo L\xE1n", ar: "\u0627\u0633\u0645\u064A \u0634\u064A\u0627\u0648 \u0644\u0627\u0646." }], sentence: "\u6211\u53EB\u5C0F\u5C9A\u3002", meaning: "\u0627\u0633\u0645\u064A \u0634\u064A\u0627\u0648 \u0644\u0627\u0646.", note: "\u0634\u064A\u0627\u0648 \u0644\u0627\u0646 \u0634\u062E\u0635\u064A\u0629 \u062E\u064A\u0627\u0644\u064A\u0629. \u0627\u0644\u0628\u064A\u0646\u064A\u0646 \u062F\u0644\u064A\u0644 \u0646\u0637\u0642\u060C \u0648\u0627\u0644\u0646\u063A\u0645\u0627\u062A \u062A\u063A\u064A\u0631 \u0627\u0644\u0645\u0639\u0646\u0649. \u4F60\u597D \u0642\u062F \u062A\u064F\u0646\u0637\u0642 \u0628\u0646\u063A\u0645\u0629 \u062B\u0627\u0646\u064A\u0629 \u0639\u0644\u0649 \u4F60 \u0642\u0628\u0644 \u0627\u0644\u0646\u063A\u0645\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629\u060C \u0645\u0639 \u0628\u0642\u0627\u0621 \u0627\u0644\u0643\u062A\u0627\u0628\u0629 n\u01D0 h\u01CEo.", scenes: [] }, { id: "shuzi", title: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0623\u0639\u062F\u0627\u062F", goal: "\u062A\u0639\u062F \u062D\u062A\u0649 \u0639\u0634\u0631\u0629 \u0648\u062A\u0642\u0631\u0623 \u0639\u0645\u0631 \u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u96F6", pinyin: "l\xEDng", ar: "\u0660" }, { text: "\u4E00", pinyin: "y\u012B", ar: "\u0661" }, { text: "\u4E8C", pinyin: "\xE8r", ar: "\u0662" }, { text: "\u4E09", pinyin: "s\u0101n", ar: "\u0663" }, { text: "\u56DB", pinyin: "s\xEC", ar: "\u0664" }, { text: "\u4E94", pinyin: "w\u01D4", ar: "\u0665" }, { text: "\u516D", pinyin: "li\xF9", ar: "\u0666" }, { text: "\u4E03", pinyin: "q\u012B", ar: "\u0667" }, { text: "\u516B", pinyin: "b\u0101", ar: "\u0668" }, { text: "\u4E5D", pinyin: "ji\u01D4", ar: "\u0669" }, { text: "\u5341", pinyin: "sh\xED", ar: "\u0661\u0660" }, { text: "\u6211\u4E03\u5C81\u3002", pinyin: "w\u01D2 q\u012B su\xEC", ar: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A." }], sentence: "\u6211\u4E03\u5C81\u3002", meaning: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A.", note: "\u0646\u0642\u0631\u0623 \u0639\u0645\u0631 \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0648\u0644\u0627 \u0646\u0637\u0644\u0628 \u0639\u0645\u0631 \u0627\u0644\u0637\u0641\u0644 \u0627\u0644\u062D\u0642\u064A\u0642\u064A. \u4E8C \u0644\u0644\u0639\u062F\u060C \u0648\u4E24 \u0634\u0627\u0626\u0639\u0629 \u0642\u0628\u0644 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0639\u062F \u0645\u062B\u0644 \u4E24\u672C\u4E66.", scenes: [{ type: "count", prompt: "\u4E09\u9897\u661F\u661F", answer: "3", limit: 20 }, { type: "count", prompt: "\u4E03\u9897\u661F\u661F", answer: "7", limit: 20 }, { type: "count", prompt: "\u96F6\u9897\u661F\u661F", answer: "0", limit: 20 }, { type: "count", prompt: "\u5341\u9897\u661F\u661F", answer: "10", limit: 20 }] }, { id: "jiating", title: "\u0623\u0633\u0631\u0629 \u0634\u064A\u0627\u0648 \u0644\u0627\u0646", goal: "\u062A\u0642\u0631\u0623 \u0623\u0633\u0645\u0627\u0621 \u0623\u0641\u0631\u0627\u062F \u0623\u0633\u0631\u0629 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u5988\u5988", pinyin: "m\u0101 ma", ar: "\u0627\u0644\u0623\u0645" }, { text: "\u7238\u7238", pinyin: "b\xE0 ba", ar: "\u0627\u0644\u0623\u0628" }, { text: "\u59D0\u59D0", pinyin: "ji\u011B jie", ar: "\u0627\u0644\u0623\u062E\u062A \u0627\u0644\u0643\u0628\u0631\u0649" }, { text: "\u5F1F\u5F1F", pinyin: "d\xEC di", ar: "\u0627\u0644\u0623\u062E \u0627\u0644\u0623\u0635\u063A\u0631" }, { text: "\u5976\u5976", pinyin: "n\u01CEi nai", ar: "\u0627\u0644\u062C\u062F\u0629 \u0645\u0646 \u062C\u0647\u0629 \u0627\u0644\u0623\u0628" }, { text: "\u7237\u7237", pinyin: "y\xE9 ye", ar: "\u0627\u0644\u062C\u062F \u0645\u0646 \u062C\u0647\u0629 \u0627\u0644\u0623\u0628" }, { text: "\u5BB6\u4EBA", pinyin: "ji\u0101 r\xE9n", ar: "\u0623\u0641\u0631\u0627\u062F \u0627\u0644\u0623\u0633\u0631\u0629" }], sentence: "\u8FD9\u662F\u6211\u7684\u5988\u5988\u3002", meaning: "\u0647\u0630\u0647 \u0623\u0645\u064A.", note: "\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0642\u0627\u0631\u0628 \u062A\u0641\u0631\u0642 \u0628\u064A\u0646 \u0627\u0644\u0623\u0643\u0628\u0631 \u0648\u0627\u0644\u0623\u0635\u063A\u0631 \u0648\u0628\u064A\u0646 \u062C\u0647\u0629 \u0627\u0644\u0623\u0645 \u0648\u0627\u0644\u0623\u0628. \u0647\u0630\u0647 \u0623\u0645\u062B\u0644\u0629 \u0645\u062D\u062F\u062F\u0629\u060C \u0644\u0627 \u062A\u0631\u062C\u0645\u0629 \u0639\u0627\u0645\u0629 \u0644\u0643\u0644 \u0623\u062E \u0623\u0648 \u062C\u062F.", scenes: [] }, { id: "yanse", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646", goal: "\u062A\u0642\u0631\u0623 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u0644\u0648\u0627\u0646.", items: [{ text: "\u7EA2\u8272", pinyin: "h\xF3ng s\xE8", ar: "\u0627\u0644\u0623\u062D\u0645\u0631" }, { text: "\u84DD\u8272", pinyin: "l\xE1n s\xE8", ar: "\u0627\u0644\u0623\u0632\u0631\u0642" }, { text: "\u7EFF\u8272", pinyin: "l\u01DC s\xE8", ar: "\u0627\u0644\u0623\u062E\u0636\u0631" }, { text: "\u9EC4\u8272", pinyin: "hu\xE1ng s\xE8", ar: "\u0627\u0644\u0623\u0635\u0641\u0631" }, { text: "\u9ED1\u8272", pinyin: "h\u0113i s\xE8", ar: "\u0627\u0644\u0623\u0633\u0648\u062F" }, { text: "\u767D\u8272", pinyin: "b\xE1i s\xE8", ar: "\u0627\u0644\u0623\u0628\u064A\u0636" }, { text: "\u7C89\u7EA2\u8272", pinyin: "f\u011Bn h\xF3ng s\xE8", ar: "\u0627\u0644\u0648\u0631\u062F\u064A" }, { text: "\u6A59\u8272", pinyin: "ch\xE9ng s\xE8", ar: "\u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644\u064A" }], sentence: "\u7403\u662F\u7EA2\u8272\u7684\u3002", meaning: "\u0627\u0644\u0643\u0631\u0629 \u062D\u0645\u0631\u0627\u0621.", note: "\u0646\u0642\u0631\u0623 \u0627\u0644\u062C\u0645\u0644\u0629 \u0643\u0627\u0645\u0644\u0629. \u0644\u0627 \u062A\u062A\u063A\u064A\u0631 \u0627\u0644\u0635\u0641\u0629 \u062D\u0633\u0628 \u062C\u0646\u0633 \u0627\u0644\u0627\u0633\u0645 \u0643\u0645\u0627 \u0641\u064A \u0628\u0639\u0636 \u0627\u0644\u0644\u063A\u0627\u062A.", scenes: [{ type: "paint", prompt: "\u7EA2\u8272\u7684\u7403", answer: "\u7EA2\u8272", options: ["\u84DD\u8272", "\u7EA2\u8272", "\u9EC4\u8272", "\u7EFF\u8272"] }, { type: "paint", prompt: "\u84DD\u8272\u7684\u7403", answer: "\u84DD\u8272", options: ["\u84DD\u8272", "\u7EA2\u8272", "\u9EC4\u8272", "\u7EFF\u8272"] }] }, { id: "shenti", title: "\u0627\u0644\u062C\u0633\u0645 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0628\u0643\u064A\u0646", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u062C\u0633\u0645 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u062A\u062D\u064A\u0629 \u0648\u0627\u0644\u0623\u0639\u062F\u0627\u062F.", items: [{ text: "\u5934", pinyin: "t\xF3u", ar: "\u0627\u0644\u0631\u0623\u0633" }, { text: "\u624B", pinyin: "sh\u01D2u", ar: "\u0627\u0644\u064A\u062F" }, { text: "\u811A", pinyin: "ji\u01CEo", ar: "\u0627\u0644\u0642\u062F\u0645" }, { text: "\u9F3B\u5B50", pinyin: "b\xED zi", ar: "\u0627\u0644\u0623\u0646\u0641" }, { text: "\u5634\u5DF4", pinyin: "zu\u01D0 ba", ar: "\u0627\u0644\u0641\u0645" }, { text: "\u773C\u775B", pinyin: "y\u01CEn jing", ar: "\u0627\u0644\u0639\u064A\u0646\u0627\u0646" }, { text: "\u8033\u6735", pinyin: "\u011Br duo", ar: "\u0627\u0644\u0623\u0630\u0646\u0627\u0646" }], sentence: "\u8FD9\u662F\u6211\u7684\u624B\u3002", meaning: "\u0647\u0630\u0647 \u064A\u062F\u064A.", note: "\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062E\u0627\u0645\u0633. \u0627\u0644\u062D\u0631\u0641 \u0627\u0644\u0635\u064A\u0646\u064A \u0644\u064A\u0633 \u062D\u0631\u0641\u064B\u0627 \u0644\u0627\u062A\u064A\u0646\u064A\u064B\u0627\u060C \u0648\u0642\u062F \u062A\u0645\u062B\u0644 \u0627\u0644\u0643\u0644\u0645\u0629 \u062D\u0631\u0641\u064B\u0627 \u0623\u0648 \u0623\u0643\u062B\u0631.", scenes: [] }] }, { id: "xian", title: "\u0634\u064A\u0622\u0646", art: "map-2.webp", lessons: [{ id: "fangjian", title: "\u063A\u0631\u0641 \u0627\u0644\u0628\u064A\u062A", goal: "\u062A\u0643\u062A\u0634\u0641 \u063A\u0631\u0641 \u0628\u064A\u062A \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u5BB6", pinyin: "ji\u0101", ar: "\u0627\u0644\u0628\u064A\u062A / \u0627\u0644\u0645\u0646\u0632\u0644" }, { text: "\u53A8\u623F", pinyin: "ch\xFA f\xE1ng", ar: "\u0627\u0644\u0645\u0637\u0628\u062E" }, { text: "\u5367\u5BA4", pinyin: "w\xF2 sh\xEC", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u0646\u0648\u0645" }, { text: "\u5BA2\u5385", pinyin: "k\xE8 t\u012Bng", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u062C\u0644\u0648\u0633" }, { text: "\u6D74\u5BA4", pinyin: "y\xF9 sh\xEC", ar: "\u0627\u0644\u062D\u0645\u0651\u0627\u0645" }, { text: "\u82B1\u56ED", pinyin: "hu\u0101 yu\xE1n", ar: "\u0627\u0644\u062D\u062F\u064A\u0642\u0629" }], sentence: "\u8FD9\u662F\u53A8\u623F\u3002", meaning: "\u0647\u0630\u0627 \u0647\u0648 \u0627\u0644\u0645\u0637\u0628\u062E.", note: "", scenes: [] }, { id: "jiaju", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u062B\u0627\u062B", goal: "\u062A\u0631\u0628\u0637 \u0627\u0644\u0623\u062B\u0627\u062B \u0628\u0627\u0644\u0635\u0648\u0631\u0629.", items: [{ text: "\u684C\u5B50", pinyin: "zhu\u014D zi", ar: "\u0637\u0627\u0648\u0644\u0629" }, { text: "\u6905\u5B50", pinyin: "y\u01D0 zi", ar: "\u0643\u0631\u0633\u064A" }, { text: "\u5E8A", pinyin: "chu\xE1ng", ar: "\u0633\u0631\u064A\u0631" }, { text: "\u6C99\u53D1", pinyin: "sh\u0101 f\u0101", ar: "\u0623\u0631\u064A\u0643\u0629" }, { text: "\u95E8", pinyin: "m\xE9n", ar: "\u0628\u0627\u0628" }, { text: "\u7A97\u6237", pinyin: "chu\u0101ng hu", ar: "\u0646\u0627\u0641\u0630\u0629" }], sentence: "\u8FD9\u91CC\u6709\u4E00\u5F20\u684C\u5B50\u3002", meaning: "\u062A\u0648\u062C\u062F \u0637\u0627\u0648\u0644\u0629 \u0647\u0646\u0627.", note: "\u5F20 \u0623\u062F\u0627\u0629 \u0639\u062F \u0644\u0644\u0637\u0627\u0648\u0644\u0627\u062A \u0648\u063A\u064A\u0631\u0647\u0627 \u0645\u0646 \u0627\u0644\u0623\u0634\u064A\u0627\u0621 \u0630\u0627\u062A \u0627\u0644\u0633\u0637\u062D. \u0644\u0627 \u0646\u0633\u062A\u062E\u062F\u0645 \u0623\u062F\u0627\u0629 \u0648\u0627\u062D\u062F\u0629 \u0644\u0643\u0644 \u0627\u0644\u0623\u0633\u0645\u0627\u0621.", scenes: [] }, { id: "shubao", title: "\u062D\u0642\u064A\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", goal: "\u062A\u062C\u0647\u0632 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u0629.", items: [{ text: "\u4E66\u5305", pinyin: "sh\u016B b\u0101o", ar: "\u062D\u0642\u064A\u0628\u0629 \u0645\u062F\u0631\u0633\u064A\u0629", art: "schoolbag" }, { text: "\u4E66", pinyin: "sh\u016B", ar: "\u0643\u062A\u0627\u0628" }, { text: "\u672C\u5B50", pinyin: "b\u011Bn zi", ar: "\u0643\u0631\u0627\u0633\u0629" }, { text: "\u94C5\u7B14", pinyin: "qi\u0101n b\u01D0", ar: "\u0642\u0644\u0645 \u0631\u0635\u0627\u0635" }, { text: "\u6A61\u76AE", pinyin: "xi\xE0ng p\xED", ar: "\u0645\u0645\u062D\u0627\u0629" }, { text: "\u5C3A\u5B50", pinyin: "ch\u01D0 zi", ar: "\u0645\u0633\u0637\u0631\u0629" }], sentence: "\u6211\u6709\u4E00\u672C\u4E66\u3002", meaning: "\u0645\u0639\u064A \u0643\u062A\u0627\u0628.", note: "\u672C \u0623\u062F\u0627\u0629 \u0639\u062F \u0644\u0644\u0643\u062A\u0628. \u6709 \u062A\u0639\u0646\u064A \u064A\u0648\u062C\u062F \u0623\u0648 \u064A\u0645\u0644\u0643 \u062D\u0633\u0628 \u0627\u0644\u062C\u0645\u0644\u0629.", scenes: [{ type: "pack", prompt: "\u062C\u0647\u0632 \u062D\u0642\u064A\u0628\u0629 \u0641\u064A\u0647\u0627 \u0643\u062A\u0627\u0628 \u0648\u0642\u0644\u0645 \u0648\u0645\u0645\u062D\u0627\u0629.", answer: "\u4E66|\u6A61\u76AE|\u94C5\u7B14", options: ["\u4E66", "\u6905\u5B50", "\u94C5\u7B14", "\u6A61\u76AE", "\u5E8A"] }] }, { id: "weizhi", title: "\u0623\u064A\u0646 \u0627\u0644\u0642\u0637\u061F", goal: "\u062A\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0645\u0643\u0627\u0646 \u062F\u0627\u062E\u0644 \u062C\u0645\u0644\u0629.", items: [{ text: "\u91CC\u9762", pinyin: "l\u01D0 mi\xE0n", ar: "\u0641\u064A \u0627\u0644\u062F\u0627\u062E\u0644" }, { text: "\u4E0A\u9762", pinyin: "sh\xE0ng mi\xE0n", ar: "\u0641\u064A \u0627\u0644\u0623\u0639\u0644\u0649 / \u0641\u0648\u0642" }, { text: "\u4E0B\u9762", pinyin: "xi\xE0 mi\xE0n", ar: "\u0641\u064A \u0627\u0644\u0623\u0633\u0641\u0644 / \u062A\u062D\u062A" }, { text: "\u76D2\u5B50", pinyin: "h\xE9 zi", ar: "\u0635\u0646\u062F\u0648\u0642" }, { text: "\u7403", pinyin: "qi\xFA", ar: "\u0643\u0631\u0629", art: "ball" }, { text: "\u732B", pinyin: "m\u0101o", ar: "\u0642\u0637", art: "cat" }], sentence: "\u732B\u5728\u684C\u5B50\u4E0B\u9762\u3002", meaning: "\u0627\u0644\u0642\u0637 \u062A\u062D\u062A \u0627\u0644\u0637\u0627\u0648\u0644\u0629.", note: "\u0627\u0644\u0645\u0643\u0627\u0646 \u064A\u0623\u062A\u064A \u0628\u0639\u062F \u0627\u0644\u0627\u0633\u0645 \u0647\u0646\u0627: \u684C\u5B50\u4E0B\u9762 \u062A\u0639\u0646\u064A \u062A\u062D\u062A \u0627\u0644\u0637\u0627\u0648\u0644\u0629\u060C \u0648\u5728 \u062A\u062D\u062F\u062F \u0627\u0644\u0645\u0643\u0627\u0646.", scenes: [{ type: "position", prompt: "\u732B\u5728\u684C\u5B50\u4E0B\u9762\u3002", answer: "\u4E0B\u9762", options: ["\u4E0A\u9762", "\u4E0B\u9762", "\u91CC\u9762"] }, { type: "position", prompt: "\u7403\u5728\u684C\u5B50\u4E0A\u9762\u3002", answer: "\u4E0A\u9762", options: ["\u4E0A\u9762", "\u4E0B\u9762", "\u91CC\u9762"] }] }, { id: "ketang", title: "\u0645\u0647\u0645\u0629 \u0627\u0644\u0641\u0635\u0644", goal: "\u062A\u0641\u0647\u0645 \u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0645\u0647\u0630\u0628\u0629 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u064A\u062A.", items: [{ text: "\u8BF7\u542C", pinyin: "q\u01D0ng t\u012Bng", ar: "\u0627\u0633\u0645\u0639 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u8BF7\u770B", pinyin: "q\u01D0ng k\xE0n", ar: "\u0627\u0646\u0638\u0631 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u8BF7\u8BFB", pinyin: "q\u01D0ng d\xFA", ar: "\u0627\u0642\u0631\u0623 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u8BF7\u6253\u5F00\u4E66", pinyin: "q\u01D0ng d\u01CE k\u0101i sh\u016B", ar: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u8BF7\u5408\u4E0A\u4E66", pinyin: "q\u01D0ng h\xE9 sh\xE0ng sh\u016B", ar: "\u0623\u063A\u0644\u0642 \u0627\u0644\u0643\u062A\u0627\u0628 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u8BF7\u5750", pinyin: "q\u01D0ng zu\xF2", ar: "\u0627\u062C\u0644\u0633 \u0645\u0646 \u0641\u0636\u0644\u0643" }], sentence: "\u8BF7\u6253\u5F00\u4E66\u3002", meaning: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628 \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "\u8BF7 \u064A\u0636\u064A\u0641 \u0627\u0644\u0623\u062F\u0628 \u0647\u0646\u0627. \u0627\u0644\u0646\u0634\u0627\u0637 \u0644\u0627 \u064A\u062A\u0637\u0644\u0628 \u062D\u0631\u0643\u0629 \u062C\u0633\u0645\u0627\u0646\u064A\u0629 \u0641\u0639\u0644\u064A\u0629.", scenes: [] }] }, { id: "shanghai", title: "\u0634\u0646\u063A\u0647\u0627\u064A", art: "map-3.webp", lessons: [{ id: "dongwu", title: "\u0623\u0635\u062F\u0642\u0627\u0621 \u0627\u0644\u062D\u062F\u064A\u0642\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A.", items: [{ text: "\u732B", pinyin: "m\u0101o", ar: "\u0642\u0637", art: "cat" }, { text: "\u72D7", pinyin: "g\u01D2u", ar: "\u0643\u0644\u0628", art: "dog" }, { text: "\u5154\u5B50", pinyin: "t\xF9 zi", ar: "\u0623\u0631\u0646\u0628", art: "rabbit" }, { text: "\u9C7C", pinyin: "y\xFA", ar: "\u0633\u0645\u0643\u0629", art: "fish" }, { text: "\u9E1F", pinyin: "ni\u01CEo", ar: "\u0637\u0627\u0626\u0631", art: "bird" }, { text: "\u4E4C\u9F9F", pinyin: "w\u016B gu\u012B", ar: "\u0633\u0644\u062D\u0641\u0627\u0629" }], sentence: "\u8FD9\u662F\u4E00\u53EA\u5154\u5B50\u3002", meaning: "\u0647\u0630\u0627 \u0623\u0631\u0646\u0628.", note: "\u53EA \u0623\u062F\u0627\u0629 \u0639\u062F \u0644\u0643\u062B\u064A\u0631 \u0645\u0646 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A\u060C \u0648\u0644\u064A\u0633\u062A \u0644\u0643\u0644 \u0627\u0644\u0623\u0633\u0645\u0627\u0621.", scenes: [{ type: "gallery", prompt: "\u732B\u5728\u54EA\u91CC\uFF1F", answer: "\u732B", options: [["\u5154\u5B50", "rabbit"], ["\u732B", "cat"], ["\u72D7", "dog"]] }, { type: "gallery", prompt: "\u9C7C\u5728\u54EA\u91CC\uFF1F", answer: "\u9C7C", options: [["\u9E1F", "bird"], ["\u72D7", "dog"], ["\u9C7C", "fish"]] }] }, { id: "safari-zh", title: "\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A", goal: "\u062A\u0635\u0641 \u0627\u0644\u062D\u062C\u0645.", items: [{ text: "\u72EE\u5B50", pinyin: "sh\u012B zi", ar: "\u0623\u0633\u062F", art: "lion" }, { text: "\u957F\u9888\u9E7F", pinyin: "ch\xE1ng j\u01D0ng l\xF9", ar: "\u0632\u0631\u0627\u0641\u0629", art: "giraffe" }, { text: "\u5927\u8C61", pinyin: "d\xE0 xi\xE0ng", ar: "\u0641\u064A\u0644", art: "elephant" }, { text: "\u7334\u5B50", pinyin: "h\xF3u zi", ar: "\u0642\u0631\u062F", art: "monkey" }, { text: "\u6591\u9A6C", pinyin: "b\u0101n m\u01CE", ar: "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", art: "zebra" }, { text: "\u5927", pinyin: "d\xE0", ar: "\u0643\u0628\u064A\u0631" }, { text: "\u5C0F", pinyin: "xi\u01CEo", ar: "\u0635\u063A\u064A\u0631" }], sentence: "\u5927\u8C61\u5F88\u5927\u3002", meaning: "\u0627\u0644\u0641\u064A\u0644 \u0643\u0628\u064A\u0631.", note: "\u5F88 \u062A\u0631\u0628\u0637 \u0627\u0644\u0635\u0641\u0629 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0646\u0645\u0637. \u0644\u0627 \u0646\u0636\u0639 \u662F \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0642\u0628\u0644 \u0643\u0644 \u0635\u0641\u0629.", scenes: [{ type: "gallery", prompt: "\u957F\u9888\u9E7F\u5728\u54EA\u91CC\uFF1F", answer: "\u957F\u9888\u9E7F", options: [["\u72EE\u5B50", "lion"], ["\u957F\u9888\u9E7F", "giraffe"], ["\u6591\u9A6C", "zebra"]] }] }, { id: "dongzuo", title: "\u0645\u0633\u0627\u0631 \u0627\u0644\u062D\u0631\u0643\u0629", goal: "\u062A\u0642\u0631\u0623 \u0645\u0627 \u062A\u062C\u064A\u062F \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0641\u0639\u0644\u0647.", items: [{ text: "\u8DF3", pinyin: "ti\xE0o", ar: "\u064A\u0642\u0641\u0632" }, { text: "\u8DD1\u6B65", pinyin: "p\u01CEo b\xF9", ar: "\u064A\u062C\u0631\u064A" }, { text: "\u6E38\u6CF3", pinyin: "y\xF3u y\u01D2ng", ar: "\u064A\u0633\u0628\u062D" }, { text: "\u8DF3\u821E", pinyin: "ti\xE0o w\u01D4", ar: "\u064A\u0631\u0642\u0635" }, { text: "\u5531\u6B4C", pinyin: "ch\xE0ng g\u0113", ar: "\u064A\u063A\u0646\u064A" }, { text: "\u8D70\u8DEF", pinyin: "z\u01D2u l\xF9", ar: "\u064A\u0645\u0634\u064A" }], sentence: "\u6211\u4F1A\u6E38\u6CF3\u3002", meaning: "\u0623\u062C\u064A\u062F \u0627\u0644\u0633\u0628\u0627\u062D\u0629.", note: "\u4F1A \u0647\u0646\u0627 \u0645\u0647\u0627\u0631\u0629 \u0645\u062A\u0639\u0644\u0645\u0629. \u0644\u0627 \u0646\u062E\u062A\u0628\u0631 \u0642\u062F\u0631\u0629 \u0627\u0644\u0637\u0641\u0644 \u0627\u0644\u062C\u0633\u062F\u064A\u0629.", scenes: [] }, { id: "shiwu", title: "\u0633\u0644\u0629 \u0627\u0644\u0646\u0632\u0647\u0629", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u062A\u0641\u0636\u064A\u0644 \u0627\u0644\u0634\u062E\u0635\u064A\u0629.", items: [{ text: "\u82F9\u679C", pinyin: "p\xEDng gu\u01D2", ar: "\u062A\u0641\u0627\u062D\u0629", art: "apple" }, { text: "\u9999\u8549", pinyin: "xi\u0101ng ji\u0101o", ar: "\u0645\u0648\u0632\u0629", art: "banana" }, { text: "\u6A59\u5B50", pinyin: "ch\xE9ng zi", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u0629", art: "orange" }, { text: "\u9762\u5305", pinyin: "mi\xE0n b\u0101o", ar: "\u062E\u0628\u0632", art: "bread" }, { text: "\u5976\u916A", pinyin: "n\u01CEi l\xE0o", ar: "\u062C\u0628\u0646", art: "cheese" }, { text: "\u7C73\u996D", pinyin: "m\u01D0 f\xE0n", ar: "\u0623\u0631\u0632 \u0645\u0637\u0628\u0648\u062E", art: "rice" }], sentence: "\u6211\u559C\u6B22\u82F9\u679C\u3002", meaning: "\u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D.", note: "\u559C\u6B22 \u062A\u0639\u0646\u064A \u064A\u0639\u062C\u0628 \u0623\u0648 \u064A\u062D\u0628\u060C \u0648\u0644\u0627 \u062A\u062A\u063A\u064A\u0631 \u0628\u062A\u063A\u064A\u0631 \u0627\u0644\u0645\u062A\u0643\u0644\u0645 \u0641\u064A \u0623\u0645\u062B\u0644\u062A\u0646\u0627.", scenes: [{ type: "pack", prompt: "\u062C\u0647\u0632 \u0633\u0644\u0629 \u0641\u064A\u0647\u0627 \u062A\u0641\u0627\u062D \u0648\u0645\u0648\u0632.", answer: "\u82F9\u679C|\u9999\u8549", options: ["\u82F9\u679C", "\u5E3D\u5B50", "\u9999\u8549", "\u94C5\u7B14"] }] }, { id: "yinliao", title: "\u0645\u0634\u0631\u0648\u0628 \u0628\u0623\u062F\u0628 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0634\u0646\u063A\u0647\u0627\u064A", goal: "\u062A\u0637\u0644\u0628 \u0645\u0634\u0631\u0648\u0628\u064B\u0627 \u0648\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0637\u0639\u0627\u0645.", items: [{ text: "\u6C34", pinyin: "shu\u01D0", ar: "\u0645\u0627\u0621" }, { text: "\u725B\u5976", pinyin: "ni\xFA n\u01CEi", ar: "\u062D\u0644\u064A\u0628" }, { text: "\u679C\u6C41", pinyin: "gu\u01D2 zh\u012B", ar: "\u0639\u0635\u064A\u0631" }, { text: "\u676F\u5B50", pinyin: "b\u0113i zi", ar: "\u0643\u0648\u0628" }, { text: "\u8BF7", pinyin: "q\u01D0ng", ar: "\u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u8C22\u8C22", pinyin: "xi\xE8 xie", ar: "\u0634\u0643\u0631\u064B\u0627" }], sentence: "\u8BF7\u7ED9\u6211\u4E00\u676F\u6C34\u3002", meaning: "\u0623\u0639\u0637\u0646\u064A \u0643\u0648\u0628 \u0645\u0627\u0621 \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "\u4E00 \u0642\u062F \u062A\u062A\u063A\u064A\u0631 \u0646\u063A\u0645\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u0643\u0644\u0627\u0645 \u0627\u0644\u0645\u062A\u0635\u0644. \u0627\u0644\u0643\u0645\u064A\u0629 \u0647\u0646\u0627 \u4E00\u676F\u060C \u0643\u0648\u0628 \u0648\u0627\u062D\u062F.", scenes: [] }] }, { id: "chengdu", title: "\u062A\u0634\u0646\u063A\u062F\u0648", art: "map-4.webp", lessons: [{ id: "chengshi", title: "\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0631\u062D\u0644\u0629.", items: [{ text: "\u5B66\u6821", pinyin: "xu\xE9 xi\xE0o", ar: "\u0645\u062F\u0631\u0633\u0629", art: "school" }, { text: "\u516C\u56ED", pinyin: "g\u014Dng yu\xE1n", ar: "\u062D\u062F\u064A\u0642\u0629 \u0639\u0627\u0645\u0629", art: "park" }, { text: "\u56FE\u4E66\u9986", pinyin: "t\xFA sh\u016B gu\u01CEn", ar: "\u0645\u0643\u062A\u0628\u0629", art: "library" }, { text: "\u533B\u9662", pinyin: "y\u012B yu\xE0n", ar: "\u0645\u0633\u062A\u0634\u0641\u0649", art: "hospital" }, { text: "\u5546\u5E97", pinyin: "sh\u0101ng di\xE0n", ar: "\u0645\u062A\u062C\u0631", art: "shop" }, { text: "\u706B\u8F66\u7AD9", pinyin: "hu\u01D2 ch\u0113 zh\xE0n", ar: "\u0645\u062D\u0637\u0629 \u0642\u0637\u0627\u0631" }], sentence: "\u6211\u53BB\u516C\u56ED\u3002", meaning: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.", note: "\u53BB \u062A\u0639\u0646\u064A \u064A\u0630\u0647\u0628. \u0627\u0644\u0632\u0645\u0646 \u064A\u0645\u0643\u0646 \u062A\u0648\u0636\u064A\u062D\u0647 \u0628\u0627\u0644\u0633\u064A\u0627\u0642 \u0623\u0648 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0632\u0645\u0646\u060C \u0644\u0627 \u0628\u062A\u0635\u0631\u064A\u0641 \u0627\u0644\u0641\u0639\u0644 \u0643\u0645\u0627 \u0641\u064A \u0627\u0644\u0639\u0631\u0628\u064A\u0629.", scenes: [{ type: "gallery", prompt: "\u56FE\u4E66\u9986\u5728\u54EA\u91CC\uFF1F", answer: "\u56FE\u4E66\u9986", options: [["\u516C\u56ED", "park"], ["\u56FE\u4E66\u9986", "library"], ["\u5546\u5E97", "shop"]] }] }, { id: "jiaotong", title: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u0633\u0627\u0626\u0644 \u0627\u0644\u0631\u062D\u0644\u0629.", items: [{ text: "\u516C\u5171\u6C7D\u8F66", pinyin: "g\u014Dng g\xF2ng q\xEC ch\u0113", ar: "\u062D\u0627\u0641\u0644\u0629", art: "bus" }, { text: "\u6C7D\u8F66", pinyin: "q\xEC ch\u0113", ar: "\u0633\u064A\u0627\u0631\u0629", art: "car" }, { text: "\u81EA\u884C\u8F66", pinyin: "z\xEC x\xEDng ch\u0113", ar: "\u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "\u706B\u8F66", pinyin: "hu\u01D2 ch\u0113", ar: "\u0642\u0637\u0627\u0631", art: "train" }, { text: "\u8239", pinyin: "chu\xE1n", ar: "\u0642\u0627\u0631\u0628", art: "boat" }, { text: "\u6B65\u884C", pinyin: "b\xF9 x\xEDng", ar: "\u0633\u064A\u0631\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u062F\u0627\u0645" }], sentence: "\u6211\u5750\u516C\u5171\u6C7D\u8F66\u3002", meaning: "\u0623\u0631\u0643\u0628 \u0627\u0644\u062D\u0627\u0641\u0644\u0629.", note: "\u5750 \u0647\u0646\u0627 \u0631\u0643\u0648\u0628 \u0648\u0633\u064A\u0644\u0629 \u0646\u0642\u0644. \u0631\u0643\u0648\u0628 \u0627\u0644\u062F\u0631\u0627\u062C\u0629 \u064A\u064F\u0642\u0627\u0644 \u0639\u0627\u062F\u0629 \u9A91\u81EA\u884C\u8F66.", scenes: [{ type: "gallery", prompt: "\u706B\u8F66\u5728\u54EA\u91CC\uFF1F", answer: "\u706B\u8F66", options: [["\u706B\u8F66", "train"], ["\u516C\u5171\u6C7D\u8F66", "bus"], ["\u8239", "boat"]] }] }, { id: "yifu", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0645\u0644\u0627\u0628\u0633", goal: "\u062A\u062C\u0647\u0632 \u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u0642\u0635\u0629.", items: [{ text: "\u5E3D\u5B50", pinyin: "m\xE0o zi", ar: "\u0642\u0628\u0639\u0629", art: "hat" }, { text: "\u5916\u5957", pinyin: "w\xE0i t\xE0o", ar: "\u0645\u0639\u0637\u0641", art: "coat" }, { text: "\u886C\u886B", pinyin: "ch\xE8n sh\u0101n", ar: "\u0642\u0645\u064A\u0635", art: "shirt" }, { text: "\u88E4\u5B50", pinyin: "k\xF9 zi", ar: "\u0628\u0646\u0637\u0627\u0644", art: "trousers" }, { text: "\u978B\u5B50", pinyin: "xi\xE9 zi", ar: "\u062D\u0630\u0627\u0621 / \u0623\u062D\u0630\u064A\u0629", art: "shoes" }, { text: "\u8FDE\u8863\u88D9", pinyin: "li\xE1n y\u012B q\xFAn", ar: "\u0641\u0633\u062A\u0627\u0646" }], sentence: "\u6211\u6234\u5E3D\u5B50\u3002", meaning: "\u0623\u0631\u062A\u062F\u064A \u0642\u0628\u0639\u0629.", note: "\u6234 \u0644\u0644\u0642\u0628\u0639\u0629 \u0647\u0646\u0627\u060C \u0648\u7A7F \u0644\u0643\u062B\u064A\u0631 \u0645\u0646 \u0627\u0644\u0645\u0644\u0627\u0628\u0633. \u0644\u0627 \u0646\u0633\u062A\u062E\u062F\u0645 \u0641\u0639\u0644\u064B\u0627 \u0648\u0627\u062D\u062F\u064B\u0627 \u0644\u0643\u0644 \u0645\u0627 \u0646\u0631\u062A\u062F\u064A\u0647.", scenes: [{ type: "gallery", prompt: "\u5E3D\u5B50\u5728\u54EA\u91CC\uFF1F", answer: "\u5E3D\u5B50", options: [["\u5916\u5957", "coat"], ["\u886C\u886B", "shirt"], ["\u5E3D\u5B50", "hat"]] }] }, { id: "tianqi", title: "\u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u0637\u0642\u0633", goal: "\u062A\u0642\u0631\u0623 \u062C\u0645\u0644 \u0627\u0644\u0637\u0642\u0633.", items: [{ text: "\u6674\u5929", pinyin: "q\xEDng ti\u0101n", ar: "\u062C\u0648 \u0645\u0634\u0645\u0633", art: "sunny" }, { text: "\u4E0B\u96E8", pinyin: "xi\xE0 y\u01D4", ar: "\u062A\u0645\u0637\u0631", art: "rainy" }, { text: "\u522E\u98CE", pinyin: "gu\u0101 f\u0113ng", ar: "\u062A\u0647\u0628 \u0627\u0644\u0631\u064A\u0627\u062D", art: "windy" }, { text: "\u591A\u4E91", pinyin: "du\u014D y\xFAn", ar: "\u063A\u0627\u0626\u0645", art: "cloudy" }, { text: "\u70ED", pinyin: "r\xE8", ar: "\u062D\u0627\u0631" }, { text: "\u51B7", pinyin: "l\u011Bng", ar: "\u0628\u0627\u0631\u062F" }], sentence: "\u4ECA\u5929\u4E0B\u96E8\u3002", meaning: "\u0627\u0644\u064A\u0648\u0645 \u062A\u0645\u0637\u0631.", note: "", scenes: [{ type: "gallery", prompt: "\u4E0B\u96E8", answer: "\u4E0B\u96E8", options: [["\u6674\u5929", "sunny"], ["\u4E0B\u96E8", "rainy"], ["\u522E\u98CE", "windy"]] }] }, { id: "shijian", title: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u062A\u0634\u0646\u063A\u062F\u0648", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0643\u0627\u0645\u0644\u0629.", items: [{ text: "\u4E00\u70B9", pinyin: "y\u012B di\u01CEn", ar: "\u0627\u0644\u0648\u0627\u062D\u062F\u0629" }, { text: "\u4E24\u70B9", pinyin: "li\u01CEng di\u01CEn", ar: "\u0627\u0644\u062B\u0627\u0646\u064A\u0629" }, { text: "\u4E09\u70B9", pinyin: "s\u0101n di\u01CEn", ar: "\u0627\u0644\u062B\u0627\u0644\u062B\u0629" }, { text: "\u56DB\u70B9", pinyin: "s\xEC di\u01CEn", ar: "\u0627\u0644\u0631\u0627\u0628\u0639\u0629" }, { text: "\u4E94\u70B9", pinyin: "w\u01D4 di\u01CEn", ar: "\u0627\u0644\u062E\u0627\u0645\u0633\u0629" }, { text: "\u516D\u70B9", pinyin: "li\xF9 di\u01CEn", ar: "\u0627\u0644\u0633\u0627\u062F\u0633\u0629" }], sentence: "\u73B0\u5728\u4E09\u70B9\u3002", meaning: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0622\u0646 \u0627\u0644\u062B\u0627\u0644\u062B\u0629.", note: "\u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u4E24\u70B9 \u0648\u0644\u064A\u0633 \u4E8C\u70B9 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062F\u0631\u0633. \u70B9 \u062A\u0633\u062A\u062E\u062F\u0645 \u0644\u0644\u0633\u0627\u0639\u0629.", scenes: [{ type: "clock", prompt: "\u73B0\u5728\u4E00\u70B9\u3002", answer: "1", options: ["1", "2", "7"] }, { type: "clock", prompt: "\u73B0\u5728\u4E09\u70B9\u3002", answer: "3", options: ["3", "4", "9"] }, { type: "clock", prompt: "\u73B0\u5728\u516D\u70B9\u3002", answer: "6", options: ["6", "7", "12"] }] }] }, { id: "guilin", title: "\u0642\u0648\u064A\u0644\u064A\u0646", art: "map-5.webp", lessons: [{ id: "xingqi", title: "\u0623\u064A\u0627\u0645 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0642\u0631\u0623 \u0623\u064A\u0627\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639.", items: [{ text: "\u661F\u671F\u4E00", pinyin: "x\u012Bng q\u012B y\u012B", ar: "\u0627\u0644\u0627\u062B\u0646\u064A\u0646" }, { text: "\u661F\u671F\u4E8C", pinyin: "x\u012Bng q\u012B \xE8r", ar: "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621" }, { text: "\u661F\u671F\u4E09", pinyin: "x\u012Bng q\u012B s\u0101n", ar: "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621" }, { text: "\u661F\u671F\u56DB", pinyin: "x\u012Bng q\u012B s\xEC", ar: "\u0627\u0644\u062E\u0645\u064A\u0633" }, { text: "\u661F\u671F\u4E94", pinyin: "x\u012Bng q\u012B w\u01D4", ar: "\u0627\u0644\u062C\u0645\u0639\u0629" }, { text: "\u661F\u671F\u516D", pinyin: "x\u012Bng q\u012B li\xF9", ar: "\u0627\u0644\u0633\u0628\u062A" }, { text: "\u661F\u671F\u65E5", pinyin: "x\u012Bng q\u012B r\xEC", ar: "\u0627\u0644\u0623\u062D\u062F" }], sentence: "\u4ECA\u5929\u661F\u671F\u4E00\u3002", meaning: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0627\u062B\u0646\u064A\u0646.", note: "\u661F\u671F\u5929 \u0637\u0631\u064A\u0642\u0629 \u0623\u062E\u0631\u0649 \u0644\u0642\u0648\u0644 \u0627\u0644\u0623\u062D\u062F.", scenes: [] }, { id: "yitian", title: "\u064A\u0648\u0645 \u0634\u064A\u0627\u0648 \u0644\u0627\u0646", goal: "\u062A\u0631\u062A\u0628 \u0631\u0648\u062A\u064A\u0646 \u0627\u0644\u0634\u062E\u0635\u064A\u0629.", items: [{ text: "\u6211\u8D77\u5E8A\u3002", pinyin: "w\u01D2 q\u01D0 chu\xE1ng", ar: "\u0623\u0633\u062A\u064A\u0642\u0638", art: "wake-up" }, { text: "\u6211\u6D17\u8138\u3002", pinyin: "w\u01D2 x\u01D0 li\u01CEn", ar: "\u0623\u063A\u0633\u0644 \u0648\u062C\u0647\u064A", art: "wash" }, { text: "\u6211\u5403\u65E9\u996D\u3002", pinyin: "w\u01D2 ch\u012B z\u01CEo f\xE0n", ar: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631", art: "have-breakfast" }, { text: "\u6211\u53BB\u5B66\u6821\u3002", pinyin: "w\u01D2 q\xF9 xu\xE9 xi\xE0o", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "go-to-school" }, { text: "\u6211\u73A9\u3002", pinyin: "w\u01D2 w\xE1n", ar: "\u0623\u0644\u0639\u0628", art: "play" }, { text: "\u6211\u7761\u89C9\u3002", pinyin: "w\u01D2 shu\xEC ji\xE0o", ar: "\u0623\u0646\u0627\u0645", art: "go-to-bed" }], sentence: "\u6211\u5403\u65E9\u996D\u3002", meaning: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631.", note: "\u0627\u0644\u062C\u0645\u0644 \u0639\u0646 \u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0642\u0635\u0629 \u0648\u0644\u064A\u0633\u062A \u062A\u0633\u062C\u064A\u0644\u064B\u0627 \u0644\u0631\u0648\u062A\u064A\u0646 \u0627\u0644\u0637\u0641\u0644.", scenes: [{ type: "sequence", prompt: "\u0631\u062A\u0628 \u0628\u062F\u0627\u064A\u0629 \u064A\u0648\u0645 \u0644\u0627\u0646: \u0627\u0644\u0627\u0633\u062A\u064A\u0642\u0627\u0638 \u062B\u0645 \u063A\u0633\u0644 \u0627\u0644\u0648\u062C\u0647 \u062B\u0645 \u0627\u0644\u0641\u0637\u0648\u0631.", answer: "\u6211\u8D77\u5E8A\u3002|\u6211\u6D17\u8138\u3002|\u6211\u5403\u65E9\u996D\u3002", options: [["\u6211\u5403\u65E9\u996D\u3002", "have-breakfast"], ["\u6211\u8D77\u5E8A\u3002", "wake-up"], ["\u6211\u6D17\u8138\u3002", "wash"]] }] }, { id: "ganjue", title: "\u0627\u0644\u0645\u0634\u0627\u0639\u0631 \u0648\u0627\u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A", goal: "\u062A\u0642\u0631\u0623 \u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629.", items: [{ text: "\u6211\u5F88\u9AD8\u5174\u3002", pinyin: "w\u01D2 h\u011Bn g\u0101o x\xECng", ar: "\u0623\u0646\u0627 \u0633\u0639\u064A\u062F / \u0633\u0639\u064A\u062F\u0629" }, { text: "\u6211\u5F88\u96BE\u8FC7\u3002", pinyin: "w\u01D2 h\u011Bn n\xE1n gu\xF2", ar: "\u0623\u0646\u0627 \u062D\u0632\u064A\u0646 / \u062D\u0632\u064A\u0646\u0629" }, { text: "\u6211\u997F\u4E86\u3002", pinyin: "w\u01D2 \xE8 le", ar: "\u0623\u0646\u0627 \u062C\u0627\u0626\u0639 / \u062C\u0627\u0626\u0639\u0629" }, { text: "\u6211\u6E34\u4E86\u3002", pinyin: "w\u01D2 k\u011B le", ar: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646 / \u0639\u0637\u0634\u0627\u0646\u0629" }, { text: "\u6211\u7D2F\u4E86\u3002", pinyin: "w\u01D2 l\xE8i le", ar: "\u0623\u0646\u0627 \u0645\u062A\u0639\u0628 / \u0645\u062A\u0639\u0628\u0629" }, { text: "\u6211\u9700\u8981\u5E2E\u52A9\u3002", pinyin: "w\u01D2 x\u016B y\xE0o b\u0101ng zh\xF9", ar: "\u0623\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u0629" }], sentence: "\u6211\u9700\u8981\u5E2E\u52A9\u3002", meaning: "\u0623\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u0629.", note: "\u0647\u0630\u0647 \u0627\u0644\u0639\u0628\u0627\u0631\u0627\u062A \u0644\u0627 \u062A\u062A\u063A\u064A\u0631 \u062D\u0633\u0628 \u062C\u0646\u0633 \u0627\u0644\u0645\u062A\u0643\u0644\u0645. \u4E86 \u0647\u0646\u0627 \u062C\u0632\u0621 \u0645\u0646 \u0627\u0644\u062A\u0639\u0628\u064A\u0631 \u0627\u0644\u0643\u0627\u0645\u0644.", scenes: [] }, { id: "aihao", title: "\u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u0628", goal: "\u062A\u0642\u0631\u0623 \u0627\u0644\u0647\u0648\u0627\u064A\u0627\u062A \u0648\u062A\u062F\u0639\u0648 \u0635\u062F\u064A\u0642\u064B\u0627.", items: [{ text: "\u753B\u753B", pinyin: "hu\xE0 hu\xE0", ar: "\u064A\u0631\u0633\u0645" }, { text: "\u770B\u4E66", pinyin: "k\xE0n sh\u016B", ar: "\u064A\u0642\u0631\u0623 \u0643\u062A\u0627\u0628\u064B\u0627" }, { text: "\u8E22\u7403", pinyin: "t\u012B qi\xFA", ar: "\u064A\u0644\u0639\u0628 \u0628\u0627\u0644\u0643\u0631\u0629 \u0628\u0627\u0644\u0642\u062F\u0645", art: "ball" }, { text: "\u9A91\u81EA\u884C\u8F66", pinyin: "q\xED z\xEC x\xEDng ch\u0113", ar: "\u064A\u0631\u0643\u0628 \u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "\u542C\u97F3\u4E50", pinyin: "t\u012Bng y\u012Bn yu\xE8", ar: "\u064A\u0633\u062A\u0645\u0639 \u0625\u0644\u0649 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649" }, { text: "\u4E00\u8D77\u73A9\u5427\uFF01", pinyin: "y\xEC q\u01D0 w\xE1n ba", ar: "\u0647\u064A\u0627 \u0646\u0644\u0639\u0628 \u0645\u0639\u064B\u0627!" }], sentence: "\u4E00\u8D77\u73A9\u5427\uFF01", meaning: "\u0647\u064A\u0627 \u0646\u0644\u0639\u0628 \u0645\u0639\u064B\u0627!", note: "\u5427 \u0647\u0646\u0627 \u0627\u0642\u062A\u0631\u0627\u062D \u0644\u0637\u064A\u0641 \u0648\u0644\u064A\u0633 \u0623\u0645\u0631\u064B\u0627 \u0642\u0627\u0633\u064A\u064B\u0627.", scenes: [] }, { id: "qingzhu", title: "\u0627\u062D\u062A\u0641\u0627\u0644 \u0642\u0648\u064A\u0644\u064A\u0646 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0639\u062F \u062D\u062A\u0649 \u0639\u0634\u0631\u064A\u0646 \u0648\u062A\u0631\u0627\u062C\u0639.", items: [{ text: "\u5341\u4E00", pinyin: "sh\xED y\u012B", ar: "\u0661\u0661" }, { text: "\u5341\u4E8C", pinyin: "sh\xED \xE8r", ar: "\u0661\u0662" }, { text: "\u5341\u4E09", pinyin: "sh\xED s\u0101n", ar: "\u0661\u0663" }, { text: "\u5341\u56DB", pinyin: "sh\xED s\xEC", ar: "\u0661\u0664" }, { text: "\u5341\u4E94", pinyin: "sh\xED w\u01D4", ar: "\u0661\u0665" }, { text: "\u5341\u516D", pinyin: "sh\xED li\xF9", ar: "\u0661\u0666" }, { text: "\u5341\u4E03", pinyin: "sh\xED q\u012B", ar: "\u0661\u0667" }, { text: "\u5341\u516B", pinyin: "sh\xED b\u0101", ar: "\u0661\u0668" }, { text: "\u5341\u4E5D", pinyin: "sh\xED ji\u01D4", ar: "\u0661\u0669" }, { text: "\u4E8C\u5341", pinyin: "\xE8r sh\xED", ar: "\u0662\u0660" }], sentence: "\u6211\u6709\u4E8C\u5341\u652F\u94C5\u7B14\u3002", meaning: "\u0645\u0639\u064A \u0639\u0634\u0631\u0648\u0646 \u0642\u0644\u0645 \u0631\u0635\u0627\u0635.", note: "\u652F \u0623\u062F\u0627\u0629 \u0639\u062F \u0644\u0644\u0623\u0642\u0644\u0627\u0645. \u0639\u0634\u0631\u0648\u0646 \u4E8C\u5341\u060C \u0648\u0627\u062B\u0646\u0627 \u0639\u0634\u0631 \u5341\u4E8C. \u0647\u0630\u0647 \u0645\u0645\u0627\u0631\u0633\u0629 \u062A\u0645\u0647\u064A\u062F\u064A\u0629 \u0644\u0627 \u0634\u0647\u0627\u062F\u0629 \u0645\u0633\u062A\u0648\u0649.", scenes: [{ type: "count", prompt: "\u5341\u4E8C\u9897\u661F\u661F", answer: "12", limit: 20 }, { type: "count", prompt: "\u4E8C\u5341\u9897\u661F\u661F", answer: "20", limit: 20 }] }] }] }, alphabet: [["b", "\u5305", "b\u0101o", "\u062D\u0642\u064A\u0628\u0629", "schoolbag", "\u0628\u062F\u0627\u064A\u0629"], ["p", "\u82F9\u679C", "p\xEDng gu\u01D2", "\u062A\u0641\u0627\u062D", "apple", "\u0628\u062F\u0627\u064A\u0629"], ["m", "\u732B", "m\u0101o", "\u0642\u0637", "cat", "\u0628\u062F\u0627\u064A\u0629"], ["f", "\u98CE", "f\u0113ng", "\u0631\u064A\u0627\u062D", "windy", "\u0628\u062F\u0627\u064A\u0629"], ["d", "\u5927\u8C61", "d\xE0 xi\xE0ng", "\u0641\u064A\u0644", "elephant", "\u0628\u062F\u0627\u064A\u0629"], ["t", "\u5154\u5B50", "t\xF9 zi", "\u0623\u0631\u0646\u0628", "rabbit", "\u0628\u062F\u0627\u064A\u0629"], ["n", "\u9E1F", "ni\u01CEo", "\u0637\u0627\u0626\u0631", "bird", "\u0628\u062F\u0627\u064A\u0629"], ["l", "\u84DD\u8272", "l\xE1n s\xE8", "\u0623\u0632\u0631\u0642", "blue", "\u0628\u062F\u0627\u064A\u0629"], ["g", "\u72D7", "g\u01D2u", "\u0643\u0644\u0628", "dog", "\u0628\u062F\u0627\u064A\u0629"], ["k", "\u88E4\u5B50", "k\xF9 zi", "\u0628\u0646\u0637\u0627\u0644", "trousers", "\u0628\u062F\u0627\u064A\u0629"], ["h", "\u82B1", "hu\u0101", "\u0632\u0647\u0631\u0629", "flower", "\u0628\u062F\u0627\u064A\u0629"], ["j", "\u5BB6", "ji\u0101", "\u0628\u064A\u062A", "house", "\u0628\u062F\u0627\u064A\u0629"], ["q", "\u7403", "qi\xFA", "\u0643\u0631\u0629", "ball", "\u0628\u062F\u0627\u064A\u0629"], ["x", "\u897F\u74DC", "x\u012B gu\u0101", "\u0628\u0637\u064A\u062E", "watermelon", "\u0628\u062F\u0627\u064A\u0629"], ["zh", "\u732A", "zh\u016B", "\u062E\u0646\u0632\u064A\u0631", "pig", "\u0628\u062F\u0627\u064A\u0629"], ["ch", "\u8F66", "ch\u0113", "\u0645\u0631\u0643\u0628\u0629", "car", "\u0628\u062F\u0627\u064A\u0629"], ["sh", "\u72EE\u5B50", "sh\u012B zi", "\u0623\u0633\u062F", "lion", "\u0628\u062F\u0627\u064A\u0629"], ["r", "\u70ED\u6C34", "r\xE8 shu\u01D0", "\u0645\u0627\u0621 \u0633\u0627\u062E\u0646", "hotwater", "\u0628\u062F\u0627\u064A\u0629"], ["z", "\u81EA\u884C\u8F66", "z\xEC x\xEDng ch\u0113", "\u062F\u0631\u0627\u062C\u0629", "bike", "\u0628\u062F\u0627\u064A\u0629"], ["c", "\u8349", "c\u01CEo", "\u0639\u0634\u0628", "grass", "\u0628\u062F\u0627\u064A\u0629"], ["s", "\u4F1E", "s\u01CEn", "\u0645\u0638\u0644\u0629", "umbrella", "\u0628\u062F\u0627\u064A\u0629"], ["a", "\u9E2D", "y\u0101", "\u0628\u0637\u0629\u060C a \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0642\u0637\u0639", "duck", "\u0646\u0647\u0627\u064A\u0629 \u0628\u0633\u064A\u0637\u0629"], ["o", "\u841D\u535C", "lu\xF3 bo", "\u0641\u062C\u0644\u060C o \u0641\u064A \u0627\u0644\u0645\u062B\u0627\u0644", "radish", "\u0646\u0647\u0627\u064A\u0629 \u0628\u0633\u064A\u0637\u0629"], ["e", "\u9E45", "\xE9", "\u0625\u0648\u0632\u0629", "goose", "\u0646\u0647\u0627\u064A\u0629 \u0628\u0633\u064A\u0637\u0629"], ["i", "\u8863\u670D", "y\u012B fu", "\u0645\u0644\u0627\u0628\u0633\u060C i \u062A\u0643\u062A\u0628 yi \u0645\u0646\u0641\u0631\u062F\u0629", "clothes", "\u0646\u0647\u0627\u064A\u0629 \u0628\u0633\u064A\u0637\u0629"], ["u", "\u4E4C\u9F9F", "w\u016B gu\u012B", "\u0633\u0644\u062D\u0641\u0627\u0629\u060C u \u062A\u0643\u062A\u0628 wu \u0645\u0646\u0641\u0631\u062F\u0629", "turtle", "\u0646\u0647\u0627\u064A\u0629 \u0628\u0633\u064A\u0637\u0629"], ["\xFC", "\u9C7C", "y\xFA", "\u0633\u0645\u0643\u0629\u060C \xFC \u062A\u0643\u062A\u0628 yu \u0645\u0646\u0641\u0631\u062F\u0629", "fish", "\u0646\u0647\u0627\u064A\u0629 \u0628\u0633\u064A\u0637\u0629"], ["ai", "\u767D\u83DC", "b\xE1i c\xE0i", "\u0645\u0644\u0641\u0648\u0641 \u0635\u064A\u0646\u064A", "cabbage", "\u0646\u0647\u0627\u064A\u0629 \u0645\u0631\u0643\u0628\u0629"], ["ei", "\u676F\u5B50", "b\u0113i zi", "\u0643\u0648\u0628", "cup", "\u0646\u0647\u0627\u064A\u0629 \u0645\u0631\u0643\u0628\u0629"], ["ao", "\u5E3D\u5B50", "m\xE0o zi", "\u0642\u0628\u0639\u0629", "hat", "\u0646\u0647\u0627\u064A\u0629 \u0645\u0631\u0643\u0628\u0629"], ["ou", "\u72D7", "g\u01D2u", "\u0643\u0644\u0628", "dog", "\u0646\u0647\u0627\u064A\u0629 \u0645\u0631\u0643\u0628\u0629"], ["an", "\u4F1E", "s\u01CEn", "\u0645\u0638\u0644\u0629", "umbrella", "\u0646\u0647\u0627\u064A\u0629 \u0623\u0646\u0641\u064A\u0629"], ["en", "\u95E8", "m\xE9n", "\u0628\u0627\u0628", "door", "\u0646\u0647\u0627\u064A\u0629 \u0623\u0646\u0641\u064A\u0629"], ["ang", "\u7CD6", "t\xE1ng", "\u062D\u0644\u0648\u0649", "candy", "\u0646\u0647\u0627\u064A\u0629 \u0623\u0646\u0641\u064A\u0629"], ["eng", "\u706F", "d\u0113ng", "\u0645\u0635\u0628\u0627\u062D", "lamp", "\u0646\u0647\u0627\u064A\u0629 \u0623\u0646\u0641\u064A\u0629"], ["ong", "\u949F", "zh\u014Dng", "\u0633\u0627\u0639\u0629 / \u062C\u0631\u0633", "clock", "\u0646\u0647\u0627\u064A\u0629 \u0623\u0646\u0641\u064A\u0629"], ["\u0101", "\u732B", "m\u0101o", "\u0627\u0644\u0646\u063A\u0645\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0645\u0633\u062A\u0648\u064A\u0629\u060C \u0643\u0645\u0627 \u0641\u064A \u732B", "cat", "\u0646\u063A\u0645\u0629 \u0661"], ["\xE1", "\u68A8", "l\xED", "\u0627\u0644\u0646\u063A\u0645\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u0635\u0627\u0639\u062F\u0629\u060C \u0643\u0645\u0627 \u0641\u064A \u68A8", "pear", "\u0646\u063A\u0645\u0629 \u0662"], ["\u01CE", "\u9A6C", "m\u01CE", "\u0627\u0644\u0646\u063A\u0645\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629 \u0645\u0646\u062E\u0641\u0636\u0629 \u0648\u0642\u062F \u062A\u0635\u0639\u062F \u0645\u0646\u0641\u0631\u062F\u0629\u060C \u0643\u0645\u0627 \u0641\u064A \u9A6C", "horse", "\u0646\u063A\u0645\u0629 \u0663"], ["\xE0", "\u6811", "sh\xF9", "\u0627\u0644\u0646\u063A\u0645\u0629 \u0627\u0644\u0631\u0627\u0628\u0639\u0629 \u0647\u0627\u0628\u0637\u0629\u060C \u0643\u0645\u0627 \u0641\u064A \u6811", "tree", "\u0646\u063A\u0645\u0629 \u0664"]], numbers: [{ num: 1, en: "\u4E00", ar: "\u0648\u0627\u062D\u062F", emoji: "\u{1F570}\uFE0F", color: "#4CC9F0", gradient: ["#4CC9F0", "#4895EF"] }, { num: 2, en: "\u4E8C", ar: "\u0627\u062B\u0646\u0627\u0646", emoji: "\u{1F3A1}", color: "#F72585", gradient: ["#F72585", "#B5179E"] }, { num: 3, en: "\u4E09", ar: "\u062B\u0644\u0627\u062B\u0629", emoji: "\u{1F309}", color: "#7209B7", gradient: ["#7209B7", "#560BAD"] }, { num: 4, en: "\u56DB", ar: "\u0623\u0631\u0628\u0639\u0629", emoji: "\u{1F451}", color: "#FFD700", gradient: ["#FFD700", "#FF8C00"] }, { num: 5, en: "\u4E94", ar: "\u062E\u0645\u0633\u0629", emoji: "\u{1F333}", color: "#06D6A0", gradient: ["#06D6A0", "#11998E"] }, { num: 6, en: "\u516D", ar: "\u0633\u062A\u0629", emoji: "\u{1F981}", color: "#58CC02", gradient: ["#58CC02", "#2B9348"] }, { num: 7, en: "\u4E03", ar: "\u0633\u0628\u0639\u0629", emoji: "\u{1F68C}", color: "#FF4D6D", gradient: ["#FF4D6D", "#C70039"] }, { num: 8, en: "\u516B", ar: "\u062B\u0645\u0627\u0646\u064A\u0629", emoji: "\u2615", color: "#FFB703", gradient: ["#FFB703", "#FB8500"] }, { num: 9, en: "\u4E5D", ar: "\u062A\u0633\u0639\u0629", emoji: "\u{1F3B8}", color: "#8338EC", gradient: ["#8338EC", "#3A0CA3"] }, { num: 10, en: "\u5341", ar: "\u0639\u0634\u0631\u0629", emoji: "\u{1F680}", color: "#3A86C8", gradient: ["#3A86C8", "#00C9FF"] }] }, ja: { course: { id: "ja", locale: "ja-JP", name: "\u0627\u0644\u064A\u0627\u0628\u0627\u0646\u064A\u0629", title: "\u3072\u304B\u308A\u306E\u65C5", alphabet: "", alphabetNote: "\u0646\u062A\u0639\u0644\u0645 \u0664\u0666 \u0631\u0645\u0632 \u0647\u064A\u0631\u0627\u063A\u0627\u0646\u0627 \u0623\u0633\u0627\u0633\u064A\u064B\u0627 \u0645\u0639 \u0664\u0666 \u0642\u0631\u064A\u0646\u064B\u0627 \u0628\u0627\u0644\u0643\u0627\u062A\u0627\u0643\u0627\u0646\u0627. \u0647\u0645\u0627 \u0646\u0638\u0627\u0645\u0627 \u0645\u0642\u0627\u0637\u0639 \u0635\u0648\u062A\u064A\u0629 \u0648\u0644\u064A\u0633\u0627 \u062D\u0631\u0648\u0641\u064B\u0627 \u0644\u0627\u062A\u064A\u0646\u064A\u0629. \u062A\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u064A\u0627\u0628\u0627\u0646\u064A\u0629 \u0627\u0644\u0643\u0627\u0646\u062C\u064A \u0623\u064A\u0636\u064B\u0627. \u0627\u0644\u0643\u0627\u0646\u0627 \u0648\u0627\u0644\u0631\u0648\u0645\u0646\u0629 \u062A\u0633\u0627\u0639\u062F\u0627\u0646 \u0639\u0644\u0649 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0623\u0645\u062B\u0644\u0629.", maps: [{ id: "tokyo", title: "\u0637\u0648\u0643\u064A\u0648", art: "map-1.webp", lessons: [{ id: "aisatsu", title: "\u0627\u0644\u0643\u0627\u0646\u0627 \u0648\u0627\u0644\u062A\u062D\u064A\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u3053\u3093\u306B\u3061\u306F", pinyin: "konnichiwa", ar: "\u0645\u0631\u062D\u0628\u064B\u0627" }, { text: "\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059", pinyin: "ohay\u014D gozaimasu", ar: "\u0635\u0628\u0627\u062D \u0627\u0644\u062E\u064A\u0631\u060C \u0628\u0623\u062F\u0628" }, { text: "\u3055\u3088\u3046\u306A\u3089", pinyin: "say\u014Dnara", ar: "\u0625\u0644\u0649 \u0627\u0644\u0644\u0642\u0627\u0621" }, { text: "\u3042\u308A\u304C\u3068\u3046", pinyin: "arigat\u014D", ar: "\u0634\u0643\u0631\u064B\u0627" }, { text: "\u304A\u540D\u524D\u306F\u4F55\u3067\u3059\u304B\u3002", pinyin: "onamae wa nan desu ka", ar: "\u0645\u0627 \u0627\u0633\u0645\u0643\u061F" }, { text: "\u3072\u304B\u308A\u3067\u3059\u3002", pinyin: "Hikari desu", ar: "\u0623\u0646\u0627 \u0647\u064A\u0643\u0627\u0631\u064A." }], sentence: "\u3072\u304B\u308A\u3067\u3059\u3002", meaning: "\u0623\u0646\u0627 \u0647\u064A\u0643\u0627\u0631\u064A.", note: "\u0647\u064A\u0643\u0627\u0631\u064A \u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u0642\u0635\u0629. \u3053\u3093\u306B\u3061\u306F \u0648\u3055\u3088\u3046\u306A\u3089 \u0644\u0647\u0645\u0627 \u0633\u064A\u0627\u0642 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u060C \u0648\u0644\u064A\u0633\u062A\u0627 \u0628\u062F\u064A\u0644\u064B\u0627 \u0644\u0643\u0644 \u062A\u062D\u064A\u0629. \u306F \u0641\u064A \u0627\u0644\u062A\u062D\u064A\u0629 \u062A\u0646\u0637\u0642 wa. \u0646\u062A\u0639\u0644\u0645 \u0627\u0644\u0647\u064A\u0631\u0627\u063A\u0627\u0646\u0627 \u0648\u0627\u0644\u0643\u0627\u062A\u0627\u0643\u0627\u0646\u0627\u060C \u0648\u0647\u0645\u0627 \u0646\u0638\u0627\u0645\u0627 \u0645\u0642\u0627\u0637\u0639 \u0635\u0648\u062A\u064A\u0629 \u0644\u0627 \u0623\u0628\u062C\u062F\u064A\u0629 \u0644\u0627\u062A\u064A\u0646\u064A\u0629.", scenes: [] }, { id: "kazu", title: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0623\u0639\u062F\u0627\u062F", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u30BC\u30ED", pinyin: "zero", ar: "\u0660" }, { text: "\u3044\u3061", pinyin: "ichi", ar: "\u0661" }, { text: "\u306B", pinyin: "ni", ar: "\u0662" }, { text: "\u3055\u3093", pinyin: "san", ar: "\u0663" }, { text: "\u3088\u3093", pinyin: "yon", ar: "\u0664" }, { text: "\u3054", pinyin: "go", ar: "\u0665" }, { text: "\u308D\u304F", pinyin: "roku", ar: "\u0666" }, { text: "\u306A\u306A", pinyin: "nana", ar: "\u0667" }, { text: "\u306F\u3061", pinyin: "hachi", ar: "\u0668" }, { text: "\u304D\u3085\u3046", pinyin: "ky\u016B", ar: "\u0669" }, { text: "\u3058\u3085\u3046", pinyin: "j\u016B", ar: "\u0661\u0660" }, { text: "\u4E03\u6B73\u3067\u3059\u3002", pinyin: "nana-sai desu", ar: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A." }], sentence: "\u4E03\u6B73\u3067\u3059\u3002", meaning: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A.", note: "\u0627\u0644\u0639\u0645\u0631 \u0639\u0645\u0631 \u0634\u062E\u0635\u064A\u0629 \u062E\u064A\u0627\u0644\u064A\u0629. \u062A\u0648\u062C\u062F \u0642\u0631\u0627\u0621\u0627\u062A \u0628\u062F\u064A\u0644\u0629 \u0645\u062B\u0644 \u3057 \u0648\u3057\u3061\u061B \u0646\u0633\u062A\u062E\u062F\u0645 \u3088\u3093 \u0648\u306A\u306A \u0641\u064A \u0627\u0644\u0639\u062F \u0647\u0646\u0627. \u30BC\u30ED \u0643\u0644\u0645\u0629 \u0645\u0633\u062A\u0639\u0627\u0631\u0629 \u0628\u0627\u0644\u0643\u0627\u062A\u0627\u0643\u0627\u0646\u0627.", scenes: [{ type: "count", prompt: "\u3055\u3093", answer: "3", limit: 20 }, { type: "count", prompt: "\u306A\u306A", answer: "7", limit: 20 }, { type: "count", prompt: "\u30BC\u30ED", answer: "0", limit: 20 }, { type: "count", prompt: "\u3058\u3085\u3046", answer: "10", limit: 20 }] }, { id: "kazoku", title: "\u0623\u0633\u0631\u0629 \u0647\u064A\u0643\u0627\u0631\u064A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u6BCD", pinyin: "\u306F\u306F \xB7 haha", ar: "\u0623\u0645\u064A\u060C \u0639\u0646\u062F \u0627\u0644\u062D\u062F\u064A\u062B \u0639\u0646\u0647\u0627 \u0644\u0644\u063A\u064A\u0631" }, { text: "\u7236", pinyin: "\u3061\u3061 \xB7 chichi", ar: "\u0623\u0628\u064A\u060C \u0639\u0646\u062F \u0627\u0644\u062D\u062F\u064A\u062B \u0639\u0646\u0647 \u0644\u0644\u063A\u064A\u0631" }, { text: "\u59C9", pinyin: "\u3042\u306D \xB7 ane", ar: "\u0623\u062E\u062A\u064A \u0627\u0644\u0643\u0628\u0631\u0649" }, { text: "\u5F1F", pinyin: "\u304A\u3068\u3046\u3068 \xB7 ot\u014Dto", ar: "\u0623\u062E\u064A \u0627\u0644\u0623\u0635\u063A\u0631" }, { text: "\u7956\u6BCD", pinyin: "\u305D\u307C \xB7 sobo", ar: "\u062C\u062F\u062A\u064A\u060C \u0639\u0646\u062F \u0627\u0644\u062D\u062F\u064A\u062B \u0639\u0646\u0647\u0627" }, { text: "\u7956\u7236", pinyin: "\u305D\u3075 \xB7 sofu", ar: "\u062C\u062F\u064A\u060C \u0639\u0646\u062F \u0627\u0644\u062D\u062F\u064A\u062B \u0639\u0646\u0647" }, { text: "\u5BB6\u65CF", pinyin: "\u304B\u305E\u304F \xB7 kazoku", ar: "\u0627\u0644\u0623\u0633\u0631\u0629" }], sentence: "\u79C1\u306E\u6BCD\u3067\u3059\u3002", meaning: "\u0647\u0630\u0647 \u0623\u0645\u064A.", note: "\u0623\u0633\u0645\u0627\u0621 \u0623\u0633\u0631\u062A\u064A \u0644\u0644\u062D\u062F\u064A\u062B \u0639\u0646\u0647\u0627 \u062A\u062E\u062A\u0644\u0641 \u0639\u0646 \u0627\u0644\u0646\u062F\u0627\u0621 \u0627\u0644\u0645\u0647\u0630\u0628 \u0645\u062B\u0644 \u304A\u6BCD\u3055\u3093. \u0627\u0644\u0623\u0643\u0628\u0631 \u0648\u0627\u0644\u0623\u0635\u063A\u0631 \u0645\u0647\u0645\u0627\u0646. \u79C1 \u062A\u0642\u0631\u0623 \u308F\u305F\u3057.", scenes: [] }, { id: "iro", title: "\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u8D64", pinyin: "\u3042\u304B \xB7 aka", ar: "\u0627\u0644\u0623\u062D\u0645\u0631" }, { text: "\u9752", pinyin: "\u3042\u304A \xB7 ao", ar: "\u0627\u0644\u0623\u0632\u0631\u0642" }, { text: "\u7DD1", pinyin: "\u307F\u3069\u308A \xB7 midori", ar: "\u0627\u0644\u0623\u062E\u0636\u0631" }, { text: "\u9EC4\u8272", pinyin: "\u304D\u3044\u308D \xB7 kiiro", ar: "\u0627\u0644\u0623\u0635\u0641\u0631" }, { text: "\u9ED2", pinyin: "\u304F\u308D \xB7 kuro", ar: "\u0627\u0644\u0623\u0633\u0648\u062F" }, { text: "\u767D", pinyin: "\u3057\u308D \xB7 shiro", ar: "\u0627\u0644\u0623\u0628\u064A\u0636" }, { text: "\u30D4\u30F3\u30AF", pinyin: "pinku", ar: "\u0627\u0644\u0648\u0631\u062F\u064A" }, { text: "\u30AA\u30EC\u30F3\u30B8", pinyin: "orenji", ar: "\u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644\u064A" }], sentence: "\u8D64\u3044\u30DC\u30FC\u30EB\u3067\u3059\u3002", meaning: "\u0647\u0630\u0647 \u0643\u0631\u0629 \u062D\u0645\u0631\u0627\u0621.", note: "\u8D64 \u0627\u0633\u0645 \u0627\u0644\u0644\u0648\u0646\u060C \u0648\u8D64\u3044 \u0635\u0641\u0629. \u0644\u064A\u0633\u062A \u0643\u0644 \u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0644\u0647\u0627 \u0635\u0641\u0629 \u062A\u0646\u062A\u0647\u064A \u0628\u0640\u3044\u060C \u0641\u0646\u0642\u0648\u0644 \u7DD1\u306E. \u30DC\u30FC\u30EB \u0641\u064A\u0647\u0627 \u0635\u0648\u062A \u0637\u0648\u064A\u0644.", scenes: [{ type: "paint", prompt: "\u8D64\u3044\u30DC\u30FC\u30EB", answer: "\u8D64", options: ["\u9752", "\u8D64", "\u9EC4\u8272", "\u7DD1"] }, { type: "paint", prompt: "\u9752\u3044\u30DC\u30FC\u30EB", answer: "\u9752", options: ["\u9752", "\u8D64", "\u9EC4\u8272", "\u7DD1"] }] }, { id: "karada", title: "\u0627\u0644\u062C\u0633\u0645 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0637\u0648\u0643\u064A\u0648", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u982D", pinyin: "\u3042\u305F\u307E \xB7 atama", ar: "\u0627\u0644\u0631\u0623\u0633" }, { text: "\u624B", pinyin: "\u3066 \xB7 te", ar: "\u0627\u0644\u064A\u062F" }, { text: "\u8DB3", pinyin: "\u3042\u3057 \xB7 ashi", ar: "\u0627\u0644\u0642\u062F\u0645 / \u0627\u0644\u0633\u0627\u0642" }, { text: "\u9F3B", pinyin: "\u306F\u306A \xB7 hana", ar: "\u0627\u0644\u0623\u0646\u0641" }, { text: "\u53E3", pinyin: "\u304F\u3061 \xB7 kuchi", ar: "\u0627\u0644\u0641\u0645" }, { text: "\u76EE", pinyin: "\u3081 \xB7 me", ar: "\u0627\u0644\u0639\u064A\u0646" }, { text: "\u8033", pinyin: "\u307F\u307F \xB7 mimi", ar: "\u0627\u0644\u0623\u0630\u0646" }], sentence: "\u3053\u308C\u306F\u624B\u3067\u3059\u3002", meaning: "\u0647\u0630\u0647 \u064A\u062F.", note: "\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u062D\u064A\u0629 \u0648\u0627\u0644\u0623\u0639\u062F\u0627\u062F \u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u062E\u0627\u0645\u0633. \u0646\u0642\u0631\u0623 \u0627\u0644\u0643\u0627\u0646\u062C\u064A \u0628\u062F\u0639\u0645 \u0627\u0644\u0643\u0627\u0646\u0627\u061B \u0627\u0644\u0631\u0648\u0645\u0646\u0629 \u0645\u0633\u0627\u0639\u062F\u0629 \u0645\u0624\u0642\u062A\u0629 \u0648\u0644\u064A\u0633\u062A \u0628\u062F\u064A\u0644\u064B\u0627.", scenes: [] }] }, { id: "kyoto", title: "\u0643\u064A\u0648\u062A\u0648", art: "map-2.webp", lessons: [{ id: "ie", title: "\u063A\u0631\u0641 \u0627\u0644\u0628\u064A\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u5BB6", pinyin: "\u3044\u3048 \xB7 ie", ar: "\u0628\u064A\u062A" }, { text: "\u53F0\u6240", pinyin: "\u3060\u3044\u3069\u3053\u308D \xB7 daidokoro", ar: "\u0645\u0637\u0628\u062E" }, { text: "\u5BDD\u5BA4", pinyin: "\u3057\u3093\u3057\u3064 \xB7 shinshitsu", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u0646\u0648\u0645" }, { text: "\u5C45\u9593", pinyin: "\u3044\u307E \xB7 ima", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u062C\u0644\u0648\u0633" }, { text: "\u304A\u98A8\u5442", pinyin: "\u304A\u3075\u308D \xB7 ofuro", ar: "\u062D\u0645\u0651\u0627\u0645 \u0627\u0644\u0627\u0633\u062A\u062D\u0645\u0627\u0645" }, { text: "\u5EAD", pinyin: "\u306B\u308F \xB7 niwa", ar: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0628\u064A\u062A" }], sentence: "\u3053\u3053\u306F\u53F0\u6240\u3067\u3059\u3002", meaning: "\u0647\u0646\u0627 \u0627\u0644\u0645\u0637\u0628\u062E.", note: "\u304A\u98A8\u5442 \u062D\u0645\u0627\u0645 \u0644\u0644\u0627\u0633\u062A\u062D\u0645\u0627\u0645\u060C \u0648\u0644\u064A\u0633 \u0627\u0644\u0645\u0631\u062D\u0627\u0636 \u0627\u0644\u0630\u064A \u064A\u0642\u0627\u0644 \u0644\u0647 \u30C8\u30A4\u30EC.", scenes: [] }, { id: "kagu", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u062B\u0627\u062B", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u673A", pinyin: "\u3064\u304F\u3048 \xB7 tsukue", ar: "\u0645\u0643\u062A\u0628 / \u0645\u0646\u0636\u062F\u0629 \u0644\u0644\u0639\u0645\u0644" }, { text: "\u6905\u5B50", pinyin: "\u3044\u3059 \xB7 isu", ar: "\u0643\u0631\u0633\u064A" }, { text: "\u30D9\u30C3\u30C9", pinyin: "beddo", ar: "\u0633\u0631\u064A\u0631" }, { text: "\u30BD\u30D5\u30A1\u30FC", pinyin: "sof\u0101", ar: "\u0623\u0631\u064A\u0643\u0629" }, { text: "\u30C9\u30A2", pinyin: "doa", ar: "\u0628\u0627\u0628" }, { text: "\u7A93", pinyin: "\u307E\u3069 \xB7 mado", ar: "\u0646\u0627\u0641\u0630\u0629" }], sentence: "\u6905\u5B50\u304C\u3042\u308A\u307E\u3059\u3002", meaning: "\u064A\u0648\u062C\u062F \u0643\u0631\u0633\u064A.", note: "\u3042\u308A\u307E\u3059 \u0644\u0648\u062C\u0648\u062F \u0623\u0634\u064A\u0627\u0621 \u063A\u064A\u0631 \u062D\u064A\u0629 \u0647\u0646\u0627\u060C \u0623\u0645\u0627 \u0627\u0644\u0643\u0627\u0626\u0646 \u0627\u0644\u062D\u064A \u0641\u0639\u0627\u062F\u0629 \u3044\u307E\u3059.", scenes: [] }, { id: "gakko", title: "\u062D\u0642\u064A\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u304B\u3070\u3093", pinyin: "kaban", ar: "\u062D\u0642\u064A\u0628\u0629", art: "schoolbag" }, { text: "\u672C", pinyin: "\u307B\u3093 \xB7 hon", ar: "\u0643\u062A\u0627\u0628" }, { text: "\u30CE\u30FC\u30C8", pinyin: "n\u014Dto", ar: "\u0643\u0631\u0627\u0633\u0629" }, { text: "\u925B\u7B46", pinyin: "\u3048\u3093\u3074\u3064 \xB7 enpitsu", ar: "\u0642\u0644\u0645 \u0631\u0635\u0627\u0635" }, { text: "\u6D88\u3057\u30B4\u30E0", pinyin: "\u3051\u3057\u30B4\u30E0 \xB7 keshigomu", ar: "\u0645\u0645\u062D\u0627\u0629" }, { text: "\u5B9A\u898F", pinyin: "\u3058\u3087\u3046\u304E \xB7 j\u014Dgi", ar: "\u0645\u0633\u0637\u0631\u0629" }], sentence: "\u672C\u304C\u3042\u308A\u307E\u3059\u3002", meaning: "\u064A\u0648\u062C\u062F \u0643\u062A\u0627\u0628.", note: "\u30FC \u062A\u0637\u064A\u0644 \u0627\u0644\u0635\u0648\u062A \u0627\u0644\u0633\u0627\u0628\u0642 \u0641\u064A \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0643\u0627\u062A\u0627\u0643\u0627\u0646\u0627 \u0645\u062B\u0644 \u30CE\u30FC\u30C8. \u0644\u0627 \u0646\u0637\u0644\u0628 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629.", scenes: [{ type: "pack", prompt: "\u062C\u0647\u0632 \u062D\u0642\u064A\u0628\u0629 \u0641\u064A\u0647\u0627 \u0643\u062A\u0627\u0628 \u0648\u0642\u0644\u0645 \u0648\u0645\u0645\u062D\u0627\u0629.", answer: "\u672C|\u6D88\u3057\u30B4\u30E0|\u925B\u7B46", options: ["\u672C", "\u6905\u5B50", "\u925B\u7B46", "\u6D88\u3057\u30B4\u30E0", "\u30D9\u30C3\u30C9"] }] }, { id: "basho", title: "\u0623\u064A\u0646 \u0627\u0644\u0642\u0637\u061F", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u4E2D", pinyin: "\u306A\u304B \xB7 naka", ar: "\u062F\u0627\u062E\u0644" }, { text: "\u4E0A", pinyin: "\u3046\u3048 \xB7 ue", ar: "\u0641\u0648\u0642" }, { text: "\u4E0B", pinyin: "\u3057\u305F \xB7 shita", ar: "\u062A\u062D\u062A" }, { text: "\u7BB1", pinyin: "\u306F\u3053 \xB7 hako", ar: "\u0635\u0646\u062F\u0648\u0642" }, { text: "\u30DC\u30FC\u30EB", pinyin: "b\u014Dru", ar: "\u0643\u0631\u0629", art: "ball" }, { text: "\u732B", pinyin: "\u306D\u3053 \xB7 neko", ar: "\u0642\u0637", art: "cat" }], sentence: "\u732B\u306F\u673A\u306E\u4E0B\u306B\u3044\u307E\u3059\u3002", meaning: "\u0627\u0644\u0642\u0637 \u062A\u062D\u062A \u0627\u0644\u0645\u0643\u062A\u0628.", note: "\u306F \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0648\u0636\u0648\u0639 \u0648\u062A\u0646\u0637\u0642 wa. \u306E \u062A\u0631\u0628\u0637 \u0627\u0644\u0645\u0643\u062A\u0628 \u0628\u0627\u0644\u0645\u0643\u0627\u0646\u060C \u0648\u306B \u062A\u062D\u062F\u062F \u0627\u0644\u0645\u0648\u0642\u0639 \u0647\u0646\u0627. \u732B \u064A\u0642\u0631\u0623 \u306D\u3053.", scenes: [{ type: "position", prompt: "\u732B\u306F\u673A\u306E\u4E0B\u306B\u3044\u307E\u3059\u3002", answer: "\u4E0B", options: ["\u4E0A", "\u4E0B", "\u4E2D"] }, { type: "position", prompt: "\u30DC\u30FC\u30EB\u306F\u673A\u306E\u4E0A\u306B\u3042\u308A\u307E\u3059\u3002", answer: "\u4E0A", options: ["\u4E0A", "\u4E0B", "\u4E2D"] }] }, { id: "kyoshitsu", title: "\u0645\u0647\u0645\u0629 \u0627\u0644\u0641\u0635\u0644", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u805E\u3044\u3066\u304F\u3060\u3055\u3044", pinyin: "\u304D\u3044\u3066\u304F\u3060\u3055\u3044 \xB7 kiite kudasai", ar: "\u0627\u0633\u0645\u0639 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u898B\u3066\u304F\u3060\u3055\u3044", pinyin: "\u307F\u3066\u304F\u3060\u3055\u3044 \xB7 mite kudasai", ar: "\u0627\u0646\u0638\u0631 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u8AAD\u3093\u3067\u304F\u3060\u3055\u3044", pinyin: "\u3088\u3093\u3067\u304F\u3060\u3055\u3044 \xB7 yonde kudasai", ar: "\u0627\u0642\u0631\u0623 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u672C\u3092\u958B\u3051\u3066\u304F\u3060\u3055\u3044", pinyin: "\u307B\u3093\u3092\u3042\u3051\u3066\u304F\u3060\u3055\u3044 \xB7 hon o akete kudasai", ar: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u672C\u3092\u9589\u3058\u3066\u304F\u3060\u3055\u3044", pinyin: "\u307B\u3093\u3092\u3068\u3058\u3066\u304F\u3060\u3055\u3044 \xB7 hon o tojite kudasai", ar: "\u0623\u063A\u0644\u0642 \u0627\u0644\u0643\u062A\u0627\u0628 \u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "\u5EA7\u3063\u3066\u304F\u3060\u3055\u3044", pinyin: "\u3059\u308F\u3063\u3066\u304F\u3060\u3055\u3044 \xB7 suwatte kudasai", ar: "\u0627\u062C\u0644\u0633 \u0645\u0646 \u0641\u0636\u0644\u0643" }], sentence: "\u672C\u3092\u958B\u3051\u3066\u304F\u3060\u3055\u3044\u3002", meaning: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628 \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "\u3092 \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0641\u0639\u0648\u0644 \u0648\u062A\u064F\u0646\u0637\u0642 o. \u0635\u064A\u063A\u0629 \u3066\u304F\u3060\u3055\u3044 \u0637\u0644\u0628 \u0645\u0647\u0630\u0628. \u0644\u0627 \u064A\u0634\u062A\u0631\u0637 \u062A\u0646\u0641\u064A\u0630 \u062D\u0631\u0643\u0629 \u0641\u0639\u0644\u064A\u0629.", scenes: [] }] }, { id: "osaka", title: "\u0623\u0648\u0633\u0627\u0643\u0627", art: "map-3.webp", lessons: [{ id: "dobutsu", title: "\u0623\u0635\u062F\u0642\u0627\u0621 \u0627\u0644\u062D\u062F\u064A\u0642\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u732B", pinyin: "\u306D\u3053 \xB7 neko", ar: "\u0642\u0637", art: "cat" }, { text: "\u72AC", pinyin: "\u3044\u306C \xB7 inu", ar: "\u0643\u0644\u0628", art: "dog" }, { text: "\u3046\u3055\u304E", pinyin: "usagi", ar: "\u0623\u0631\u0646\u0628", art: "rabbit" }, { text: "\u9B5A", pinyin: "\u3055\u304B\u306A \xB7 sakana", ar: "\u0633\u0645\u0643\u0629", art: "fish" }, { text: "\u9CE5", pinyin: "\u3068\u308A \xB7 tori", ar: "\u0637\u0627\u0626\u0631", art: "bird" }, { text: "\u4E80", pinyin: "\u304B\u3081 \xB7 kame", ar: "\u0633\u0644\u062D\u0641\u0627\u0629" }], sentence: "\u3046\u3055\u304E\u304C\u3044\u307E\u3059\u3002", meaning: "\u064A\u0648\u062C\u062F \u0623\u0631\u0646\u0628.", note: "\u3044\u307E\u3059 \u0644\u0648\u062C\u0648\u062F \u0627\u0644\u062D\u064A\u0648\u0627\u0646 \u0623\u0648 \u0627\u0644\u0634\u062E\u0635 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0646\u0645\u0637.", scenes: [{ type: "gallery", prompt: "\u732B\u306F\u3069\u308C\u3067\u3059\u304B\u3002", answer: "\u732B", options: [["\u3046\u3055\u304E", "rabbit"], ["\u732B", "cat"], ["\u72AC", "dog"]] }, { type: "gallery", prompt: "\u9B5A\u306F\u3069\u308C\u3067\u3059\u304B\u3002", answer: "\u9B5A", options: [["\u9CE5", "bird"], ["\u72AC", "dog"], ["\u9B5A", "fish"]] }] }, { id: "safari-ja", title: "\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u30E9\u30A4\u30AA\u30F3", pinyin: "raion", ar: "\u0623\u0633\u062F", art: "lion" }, { text: "\u30AD\u30EA\u30F3", pinyin: "kirin", ar: "\u0632\u0631\u0627\u0641\u0629", art: "giraffe" }, { text: "\u8C61", pinyin: "\u305E\u3046 \xB7 z\u014D", ar: "\u0641\u064A\u0644", art: "elephant" }, { text: "\u733F", pinyin: "\u3055\u308B \xB7 saru", ar: "\u0642\u0631\u062F", art: "monkey" }, { text: "\u30B7\u30DE\u30A6\u30DE", pinyin: "shimauma", ar: "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", art: "zebra" }, { text: "\u5927\u304D\u3044", pinyin: "\u304A\u304A\u304D\u3044 \xB7 \u014Dkii", ar: "\u0643\u0628\u064A\u0631" }, { text: "\u5C0F\u3055\u3044", pinyin: "\u3061\u3044\u3055\u3044 \xB7 chiisai", ar: "\u0635\u063A\u064A\u0631" }], sentence: "\u8C61\u306F\u5927\u304D\u3044\u3067\u3059\u3002", meaning: "\u0627\u0644\u0641\u064A\u0644 \u0643\u0628\u064A\u0631.", note: "\u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0642\u062F \u062A\u0643\u062A\u0628 \u0628\u0627\u0644\u0643\u0627\u062A\u0627\u0643\u0627\u0646\u0627 \u0641\u064A \u0627\u0644\u0643\u062A\u0628 \u0627\u0644\u0639\u0644\u0645\u064A\u0629\u061B \u0646\u0639\u0631\u0636 \u0643\u062A\u0627\u0628\u0629 \u0634\u0627\u0626\u0639\u0629 \u062A\u0645\u0647\u064A\u062F\u064A\u0629 \u062F\u0648\u0646 \u0627\u062F\u0639\u0627\u0621 \u0623\u0646\u0647\u0627 \u0627\u0644\u0648\u062D\u064A\u062F\u0629.", scenes: [{ type: "gallery", prompt: "\u30AD\u30EA\u30F3\u306F\u3069\u308C\u3067\u3059\u304B\u3002", answer: "\u30AD\u30EA\u30F3", options: [["\u30E9\u30A4\u30AA\u30F3", "lion"], ["\u30AD\u30EA\u30F3", "giraffe"], ["\u30B7\u30DE\u30A6\u30DE", "zebra"]] }] }, { id: "ugoki", title: "\u0645\u0633\u0627\u0631 \u0627\u0644\u062D\u0631\u0643\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u8DF3\u3073\u307E\u3059", pinyin: "\u3068\u3073\u307E\u3059 \xB7 tobimasu", ar: "\u064A\u0642\u0641\u0632" }, { text: "\u8D70\u308A\u307E\u3059", pinyin: "\u306F\u3057\u308A\u307E\u3059 \xB7 hashirimasu", ar: "\u064A\u062C\u0631\u064A" }, { text: "\u6CF3\u304E\u307E\u3059", pinyin: "\u304A\u3088\u304E\u307E\u3059 \xB7 oyogimasu", ar: "\u064A\u0633\u0628\u062D" }, { text: "\u8E0A\u308A\u307E\u3059", pinyin: "\u304A\u3069\u308A\u307E\u3059 \xB7 odorimasu", ar: "\u064A\u0631\u0642\u0635" }, { text: "\u6B4C\u3044\u307E\u3059", pinyin: "\u3046\u305F\u3044\u307E\u3059 \xB7 utaimasu", ar: "\u064A\u063A\u0646\u064A" }, { text: "\u6B69\u304D\u307E\u3059", pinyin: "\u3042\u308B\u304D\u307E\u3059 \xB7 arukimasu", ar: "\u064A\u0645\u0634\u064A" }], sentence: "\u79C1\u306F\u6CF3\u304E\u307E\u3059\u3002", meaning: "\u0623\u0646\u0627 \u0623\u0633\u0628\u062D.", note: "\u0647\u0630\u0647 \u0623\u0641\u0639\u0627\u0644 \u0628\u0635\u064A\u063A\u0629 \u0645\u0647\u0630\u0628\u0629 \u307E\u3059\u060C \u0648\u0644\u064A\u0633\u062A \u0627\u062E\u062A\u0628\u0627\u0631\u064B\u0627 \u0644\u0642\u062F\u0631\u0629 \u0627\u0644\u0637\u0641\u0644 \u0627\u0644\u062C\u0633\u062F\u064A\u0629.", scenes: [] }, { id: "tabemono", title: "\u0633\u0644\u0629 \u0627\u0644\u0646\u0632\u0647\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u308A\u3093\u3054", pinyin: "ringo", ar: "\u062A\u0641\u0627\u062D\u0629", art: "apple" }, { text: "\u30D0\u30CA\u30CA", pinyin: "banana", ar: "\u0645\u0648\u0632\u0629", art: "banana" }, { text: "\u307F\u304B\u3093", pinyin: "mikan", ar: "\u064A\u0648\u0633\u0641\u064A", art: "orange" }, { text: "\u30D1\u30F3", pinyin: "pan", ar: "\u062E\u0628\u0632", art: "bread" }, { text: "\u30C1\u30FC\u30BA", pinyin: "ch\u012Bzu", ar: "\u062C\u0628\u0646", art: "cheese" }, { text: "\u3054\u98EF", pinyin: "\u3054\u306F\u3093 \xB7 gohan", ar: "\u0623\u0631\u0632 \u0645\u0637\u0628\u0648\u062E / \u0648\u062C\u0628\u0629", art: "rice" }], sentence: "\u308A\u3093\u3054\u304C\u597D\u304D\u3067\u3059\u3002", meaning: "\u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D.", note: "\u597D\u304D \u062A\u0635\u0641 \u0627\u0644\u0625\u0639\u062C\u0627\u0628 \u0647\u0646\u0627\u060C \u0648\u064A\u0623\u062A\u064A \u0627\u0644\u0634\u064A\u0621 \u0627\u0644\u0645\u062D\u0628\u0648\u0628 \u0645\u0639 \u304C \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0646\u0645\u0637. \u307F\u304B\u3093 \u064A\u0648\u0633\u0641\u064A \u0644\u0627 \u0628\u0631\u062A\u0642\u0627\u0644 \u0643\u0628\u064A\u0631.", scenes: [{ type: "pack", prompt: "\u062C\u0647\u0632 \u0633\u0644\u0629 \u0641\u064A\u0647\u0627 \u062A\u0641\u0627\u062D \u0648\u0645\u0648\u0632.", answer: "\u308A\u3093\u3054|\u30D0\u30CA\u30CA", options: ["\u308A\u3093\u3054", "\u5E3D\u5B50", "\u30D0\u30CA\u30CA", "\u925B\u7B46"] }] }, { id: "nomimono", title: "\u0645\u0634\u0631\u0648\u0628 \u0628\u0623\u062F\u0628 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0623\u0648\u0633\u0627\u0643\u0627", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u6C34", pinyin: "\u307F\u305A \xB7 mizu", ar: "\u0645\u0627\u0621" }, { text: "\u725B\u4E73", pinyin: "\u304E\u3085\u3046\u306B\u3085\u3046 \xB7 gy\u016Bny\u016B", ar: "\u062D\u0644\u064A\u0628" }, { text: "\u30B8\u30E5\u30FC\u30B9", pinyin: "j\u016Bsu", ar: "\u0639\u0635\u064A\u0631" }, { text: "\u30B3\u30C3\u30D7", pinyin: "koppu", ar: "\u0643\u0648\u0628" }, { text: "\u304A\u9858\u3044\u3057\u307E\u3059", pinyin: "\u304A\u306D\u304C\u3044\u3057\u307E\u3059 \xB7 onegai shimasu", ar: "\u0645\u0646 \u0641\u0636\u0644\u0643\u060C \u0644\u0637\u0644\u0628 \u062E\u062F\u0645\u0629" }, { text: "\u3042\u308A\u304C\u3068\u3046", pinyin: "arigat\u014D", ar: "\u0634\u0643\u0631\u064B\u0627" }], sentence: "\u6C34\u3092\u304A\u9858\u3044\u3057\u307E\u3059\u3002", meaning: "\u0645\u0627\u0621 \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "\u3063 \u0627\u0644\u0635\u063A\u064A\u0631\u0629 \u0641\u064A \u30B3\u30C3\u30D7 \u062A\u0648\u0642\u0641 \u0642\u0635\u064A\u0631 \u0642\u0628\u0644 p. \u0644\u0627 \u062A\u0646\u0637\u0642 \u0643\u0640\u3064 \u0643\u0627\u0645\u0644\u0629.", scenes: [] }] }, { id: "nara", title: "\u0646\u0627\u0631\u0627", art: "map-4.webp", lessons: [{ id: "machi", title: "\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u5B66\u6821", pinyin: "\u304C\u3063\u3053\u3046 \xB7 gakk\u014D", ar: "\u0645\u062F\u0631\u0633\u0629", art: "school" }, { text: "\u516C\u5712", pinyin: "\u3053\u3046\u3048\u3093 \xB7 k\u014Den", ar: "\u062D\u062F\u064A\u0642\u0629 \u0639\u0627\u0645\u0629", art: "park" }, { text: "\u56F3\u66F8\u9928", pinyin: "\u3068\u3057\u3087\u304B\u3093 \xB7 toshokan", ar: "\u0645\u0643\u062A\u0628\u0629", art: "library" }, { text: "\u75C5\u9662", pinyin: "\u3073\u3087\u3046\u3044\u3093 \xB7 by\u014Din", ar: "\u0645\u0633\u062A\u0634\u0641\u0649", art: "hospital" }, { text: "\u5E97", pinyin: "\u307F\u305B \xB7 mise", ar: "\u0645\u062A\u062C\u0631", art: "shop" }, { text: "\u99C5", pinyin: "\u3048\u304D \xB7 eki", ar: "\u0645\u062D\u0637\u0629 \u0642\u0637\u0627\u0631" }], sentence: "\u516C\u5712\u306B\u884C\u304D\u307E\u3059\u3002", meaning: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.", note: "\u884C\u304D\u307E\u3059 \u062A\u0642\u0631\u0623 \u3044\u304D\u307E\u3059. \u306B \u0644\u0644\u0648\u062C\u0647\u0629 \u0647\u0646\u0627. \u3073\u3087\u3046 \u0635\u0648\u062A \u0645\u0631\u0643\u0628\u060C \u0644\u064A\u0633 \u062B\u0644\u0627\u062B\u0629 \u0645\u0642\u0627\u0637\u0639 \u0645\u0646\u0641\u0635\u0644\u0629.", scenes: [{ type: "gallery", prompt: "\u56F3\u66F8\u9928\u306F\u3069\u308C\u3067\u3059\u304B\u3002", answer: "\u56F3\u66F8\u9928", options: [["\u516C\u5712", "park"], ["\u56F3\u66F8\u9928", "library"], ["\u5E97", "shop"]] }] }, { id: "norimono", title: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u30D0\u30B9", pinyin: "basu", ar: "\u062D\u0627\u0641\u0644\u0629", art: "bus" }, { text: "\u8ECA", pinyin: "\u304F\u308B\u307E \xB7 kuruma", ar: "\u0633\u064A\u0627\u0631\u0629", art: "car" }, { text: "\u81EA\u8EE2\u8ECA", pinyin: "\u3058\u3066\u3093\u3057\u3083 \xB7 jitensha", ar: "\u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "\u96FB\u8ECA", pinyin: "\u3067\u3093\u3057\u3083 \xB7 densha", ar: "\u0642\u0637\u0627\u0631 \u0643\u0647\u0631\u0628\u0627\u0626\u064A", art: "train" }, { text: "\u8239", pinyin: "\u3075\u306D \xB7 fune", ar: "\u0642\u0627\u0631\u0628 / \u0633\u0641\u064A\u0646\u0629", art: "boat" }, { text: "\u6B69\u3044\u3066", pinyin: "\u3042\u308B\u3044\u3066 \xB7 aruite", ar: "\u0633\u064A\u0631\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u062F\u0627\u0645" }], sentence: "\u30D0\u30B9\u3067\u884C\u304D\u307E\u3059\u3002", meaning: "\u0623\u0630\u0647\u0628 \u0628\u0627\u0644\u062D\u0627\u0641\u0644\u0629.", note: "\u3067 \u062A\u062D\u062F\u062F \u0648\u0633\u064A\u0644\u0629 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0647\u0646\u0627. \u6B69\u3044\u3066 \u062A\u0639\u0628\u064A\u0631 \u0627\u0644\u0633\u064A\u0631 \u0648\u0644\u0627 \u0646\u0636\u0639 \u0628\u0639\u062F\u0647\u0627 \u3067.", scenes: [{ type: "gallery", prompt: "\u96FB\u8ECA\u306F\u3069\u308C\u3067\u3059\u304B\u3002", answer: "\u96FB\u8ECA", options: [["\u96FB\u8ECA", "train"], ["\u30D0\u30B9", "bus"], ["\u8239", "boat"]] }] }, { id: "fuku", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0645\u0644\u0627\u0628\u0633", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u5E3D\u5B50", pinyin: "\u307C\u3046\u3057 \xB7 b\u014Dshi", ar: "\u0642\u0628\u0639\u0629", art: "hat" }, { text: "\u30B3\u30FC\u30C8", pinyin: "k\u014Dto", ar: "\u0645\u0639\u0637\u0641", art: "coat" }, { text: "\u30B7\u30E3\u30C4", pinyin: "shatsu", ar: "\u0642\u0645\u064A\u0635", art: "shirt" }, { text: "\u30BA\u30DC\u30F3", pinyin: "zubon", ar: "\u0628\u0646\u0637\u0627\u0644", art: "trousers" }, { text: "\u9774", pinyin: "\u304F\u3064 \xB7 kutsu", ar: "\u062D\u0630\u0627\u0621 / \u0623\u062D\u0630\u064A\u0629", art: "shoes" }, { text: "\u30EF\u30F3\u30D4\u30FC\u30B9", pinyin: "wanp\u012Bsu", ar: "\u0641\u0633\u062A\u0627\u0646" }], sentence: "\u5E3D\u5B50\u3092\u304B\u3076\u308A\u307E\u3059\u3002", meaning: "\u0623\u0631\u062A\u062F\u064A \u0642\u0628\u0639\u0629.", note: "\u304B\u3076\u308A\u307E\u3059 \u0644\u0644\u0642\u0628\u0639\u0629\u060C \u7740\u307E\u3059 \u0644\u0645\u0644\u0627\u0628\u0633 \u0627\u0644\u062C\u0632\u0621 \u0627\u0644\u0639\u0644\u0648\u064A \u0648\u306F\u304D\u307E\u3059 \u0644\u0644\u062D\u0630\u0627\u0621 \u0648\u0627\u0644\u0628\u0646\u0637\u0627\u0644. \u0644\u0627 \u064A\u0648\u062C\u062F \u0641\u0639\u0644 \u0648\u0627\u062D\u062F \u0644\u0643\u0644 \u0627\u0644\u0645\u0644\u0627\u0628\u0633.", scenes: [{ type: "gallery", prompt: "\u5E3D\u5B50\u306F\u3069\u308C\u3067\u3059\u304B\u3002", answer: "\u5E3D\u5B50", options: [["\u30B3\u30FC\u30C8", "coat"], ["\u30B7\u30E3\u30C4", "shirt"], ["\u5E3D\u5B50", "hat"]] }] }, { id: "tenki", title: "\u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u0637\u0642\u0633", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u6674\u308C", pinyin: "\u306F\u308C \xB7 hare", ar: "\u062C\u0648 \u0635\u062D\u0648", art: "sunny" }, { text: "\u96E8", pinyin: "\u3042\u3081 \xB7 ame", ar: "\u0645\u0637\u0631", art: "rainy" }, { text: "\u98A8", pinyin: "\u304B\u305C \xB7 kaze", ar: "\u0631\u064A\u0627\u062D", art: "windy" }, { text: "\u66C7\u308A", pinyin: "\u304F\u3082\u308A \xB7 kumori", ar: "\u062C\u0648 \u063A\u0627\u0626\u0645", art: "cloudy" }, { text: "\u6691\u3044", pinyin: "\u3042\u3064\u3044 \xB7 atsui", ar: "\u062D\u0627\u0631\u060C \u0644\u0644\u062C\u0648" }, { text: "\u5BD2\u3044", pinyin: "\u3055\u3080\u3044 \xB7 samui", ar: "\u0628\u0627\u0631\u062F\u060C \u0644\u0644\u062C\u0648" }], sentence: "\u4ECA\u65E5\u306F\u96E8\u3067\u3059\u3002", meaning: "\u0627\u0644\u064A\u0648\u0645 \u0645\u0645\u0637\u0631.", note: "\u4ECA\u65E5 \u062A\u0642\u0631\u0623 \u304D\u3087\u3046\u060C \u0648\u306F \u062A\u0646\u0637\u0642 wa \u0628\u0648\u0635\u0641\u0647\u0627 \u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u0645\u0648\u0636\u0648\u0639. \u6691\u3044 \u0644\u062D\u0631 \u0627\u0644\u062C\u0648 \u0644\u0627 \u0644\u0644\u0645\u0634\u0631\u0648\u0628 \u0627\u0644\u0633\u0627\u062E\u0646.", scenes: [{ type: "gallery", prompt: "\u96E8", answer: "\u96E8", options: [["\u6674\u308C", "sunny"], ["\u96E8", "rainy"], ["\u98A8", "windy"]] }] }, { id: "jikan", title: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0646\u0627\u0631\u0627", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u4E00\u6642", pinyin: "\u3044\u3061\u3058 \xB7 ichiji", ar: "\u0627\u0644\u0648\u0627\u062D\u062F\u0629" }, { text: "\u4E8C\u6642", pinyin: "\u306B\u3058 \xB7 niji", ar: "\u0627\u0644\u062B\u0627\u0646\u064A\u0629" }, { text: "\u4E09\u6642", pinyin: "\u3055\u3093\u3058 \xB7 sanji", ar: "\u0627\u0644\u062B\u0627\u0644\u062B\u0629" }, { text: "\u56DB\u6642", pinyin: "\u3088\u3058 \xB7 yoji", ar: "\u0627\u0644\u0631\u0627\u0628\u0639\u0629" }, { text: "\u4E94\u6642", pinyin: "\u3054\u3058 \xB7 goji", ar: "\u0627\u0644\u062E\u0627\u0645\u0633\u0629" }, { text: "\u516D\u6642", pinyin: "\u308D\u304F\u3058 \xB7 rokuji", ar: "\u0627\u0644\u0633\u0627\u062F\u0633\u0629" }], sentence: "\u4ECA\u3001\u4E09\u6642\u3067\u3059\u3002", meaning: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0622\u0646 \u0627\u0644\u062B\u0627\u0644\u062B\u0629.", note: "\u4ECA \u062A\u0642\u0631\u0623 \u3044\u307E. \u0627\u0644\u0631\u0627\u0628\u0639\u0629 \u3088\u3058 \u0644\u0627 \u3088\u3093\u3058. \u0646\u062A\u0645\u0631\u0646 \u0639\u0644\u0649 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0643\u0627\u0645\u0644\u0629.", scenes: [{ type: "clock", prompt: "\u4E00\u6642", answer: "1", options: ["1", "2", "7"] }, { type: "clock", prompt: "\u4E09\u6642", answer: "3", options: ["3", "4", "9"] }, { type: "clock", prompt: "\u516D\u6642", answer: "6", options: ["6", "7", "12"] }] }] }, { id: "nikko", title: "\u0646\u064A\u0643\u0648", art: "map-5.webp", lessons: [{ id: "yobi", title: "\u0623\u064A\u0627\u0645 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u6708\u66DC\u65E5", pinyin: "\u3052\u3064\u3088\u3046\u3073 \xB7 getsuy\u014Dbi", ar: "\u0627\u0644\u0627\u062B\u0646\u064A\u0646" }, { text: "\u706B\u66DC\u65E5", pinyin: "\u304B\u3088\u3046\u3073 \xB7 kay\u014Dbi", ar: "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621" }, { text: "\u6C34\u66DC\u65E5", pinyin: "\u3059\u3044\u3088\u3046\u3073 \xB7 suiy\u014Dbi", ar: "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621" }, { text: "\u6728\u66DC\u65E5", pinyin: "\u3082\u304F\u3088\u3046\u3073 \xB7 mokuy\u014Dbi", ar: "\u0627\u0644\u062E\u0645\u064A\u0633" }, { text: "\u91D1\u66DC\u65E5", pinyin: "\u304D\u3093\u3088\u3046\u3073 \xB7 kiny\u014Dbi", ar: "\u0627\u0644\u062C\u0645\u0639\u0629" }, { text: "\u571F\u66DC\u65E5", pinyin: "\u3069\u3088\u3046\u3073 \xB7 doy\u014Dbi", ar: "\u0627\u0644\u0633\u0628\u062A" }, { text: "\u65E5\u66DC\u65E5", pinyin: "\u306B\u3061\u3088\u3046\u3073 \xB7 nichiy\u014Dbi", ar: "\u0627\u0644\u0623\u062D\u062F" }], sentence: "\u4ECA\u65E5\u306F\u6708\u66DC\u65E5\u3067\u3059\u3002", meaning: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0627\u062B\u0646\u064A\u0646.", note: "\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0643\u0627\u0646\u062C\u064A \u062A\u062A\u063A\u064A\u0631 \u062D\u0633\u0628 \u0627\u0644\u0643\u0644\u0645\u0629\u061B \u65E5 \u0641\u064A \u65E5\u66DC\u65E5 \u0644\u0647\u0627 \u0642\u0631\u0627\u0621\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0643\u0644\u0645\u0629 \u0646\u0641\u0633\u0647\u0627.", scenes: [] }, { id: "ichinichi", title: "\u064A\u0648\u0645 \u0647\u064A\u0643\u0627\u0631\u064A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u8D77\u304D\u307E\u3059", pinyin: "\u304A\u304D\u307E\u3059 \xB7 okimasu", ar: "\u0623\u0633\u062A\u064A\u0642\u0638", art: "wake-up" }, { text: "\u9854\u3092\u6D17\u3044\u307E\u3059", pinyin: "\u304B\u304A\u3092\u3042\u3089\u3044\u307E\u3059 \xB7 kao o araimasu", ar: "\u0623\u063A\u0633\u0644 \u0648\u062C\u0647\u064A", art: "wash" }, { text: "\u671D\u3054\u98EF\u3092\u98DF\u3079\u307E\u3059", pinyin: "\u3042\u3055\u3054\u306F\u3093\u3092\u305F\u3079\u307E\u3059 \xB7 asagohan o tabemasu", ar: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631", art: "have-breakfast" }, { text: "\u5B66\u6821\u306B\u884C\u304D\u307E\u3059", pinyin: "\u304C\u3063\u3053\u3046\u306B\u3044\u304D\u307E\u3059 \xB7 gakk\u014D ni ikimasu", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "go-to-school" }, { text: "\u904A\u3073\u307E\u3059", pinyin: "\u3042\u305D\u3073\u307E\u3059 \xB7 asobimasu", ar: "\u0623\u0644\u0639\u0628", art: "play" }, { text: "\u5BDD\u307E\u3059", pinyin: "\u306D\u307E\u3059 \xB7 nemasu", ar: "\u0623\u0646\u0627\u0645", art: "go-to-bed" }], sentence: "\u671D\u3054\u98EF\u3092\u98DF\u3079\u307E\u3059\u3002", meaning: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631.", note: "\u0627\u0644\u062C\u0645\u0644 \u0639\u0646 \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u062E\u064A\u0627\u0644\u064A\u0629\u060C \u0648\u0644\u0627 \u062A\u0633\u062C\u0644 \u0631\u0648\u062A\u064A\u0646 \u0627\u0644\u0637\u0641\u0644. \u3092 \u062A\u0646\u0637\u0642 o.", scenes: [{ type: "sequence", prompt: "\u0631\u062A\u0628 \u0628\u062F\u0627\u064A\u0629 \u064A\u0648\u0645 \u0647\u064A\u0643\u0627\u0631\u064A: \u0627\u0644\u0627\u0633\u062A\u064A\u0642\u0627\u0638 \u062B\u0645 \u063A\u0633\u0644 \u0627\u0644\u0648\u062C\u0647 \u062B\u0645 \u0627\u0644\u0641\u0637\u0648\u0631.", answer: "\u8D77\u304D\u307E\u3059|\u9854\u3092\u6D17\u3044\u307E\u3059|\u671D\u3054\u98EF\u3092\u98DF\u3079\u307E\u3059", options: [["\u671D\u3054\u98EF\u3092\u98DF\u3079\u307E\u3059", "have-breakfast"], ["\u8D77\u304D\u307E\u3059", "wake-up"], ["\u9854\u3092\u6D17\u3044\u307E\u3059", "wash"]] }] }, { id: "kimochi", title: "\u0627\u0644\u0645\u0634\u0627\u0639\u0631 \u0648\u0627\u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u3046\u308C\u3057\u3044\u3067\u3059", pinyin: "ureshii desu", ar: "\u0623\u0646\u0627 \u0633\u0639\u064A\u062F / \u0633\u0639\u064A\u062F\u0629" }, { text: "\u60B2\u3057\u3044\u3067\u3059", pinyin: "\u304B\u306A\u3057\u3044\u3067\u3059 \xB7 kanashii desu", ar: "\u0623\u0646\u0627 \u062D\u0632\u064A\u0646 / \u062D\u0632\u064A\u0646\u0629" }, { text: "\u304A\u8179\u304C\u3059\u304D\u307E\u3057\u305F", pinyin: "\u304A\u306A\u304B\u304C\u3059\u304D\u307E\u3057\u305F \xB7 onaka ga sukimashita", ar: "\u0623\u0646\u0627 \u062C\u0627\u0626\u0639 / \u062C\u0627\u0626\u0639\u0629" }, { text: "\u5589\u304C\u6E07\u304D\u307E\u3057\u305F", pinyin: "\u306E\u3069\u304C\u304B\u308F\u304D\u307E\u3057\u305F \xB7 nodo ga kawakimashita", ar: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646 / \u0639\u0637\u0634\u0627\u0646\u0629" }, { text: "\u75B2\u308C\u307E\u3057\u305F", pinyin: "\u3064\u304B\u308C\u307E\u3057\u305F \xB7 tsukaremashita", ar: "\u0623\u0646\u0627 \u0645\u062A\u0639\u0628 / \u0645\u062A\u0639\u0628\u0629" }, { text: "\u624B\u4F1D\u3063\u3066\u304F\u3060\u3055\u3044", pinyin: "\u3066\u3064\u3060\u3063\u3066\u304F\u3060\u3055\u3044 \xB7 tetsudatte kudasai", ar: "\u0633\u0627\u0639\u062F\u0646\u064A \u0645\u0646 \u0641\u0636\u0644\u0643" }], sentence: "\u624B\u4F1D\u3063\u3066\u304F\u3060\u3055\u3044\u3002", meaning: "\u0633\u0627\u0639\u062F\u0646\u064A \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "\u0644\u0627 \u064A\u062A\u063A\u064A\u0631 \u0627\u0644\u062A\u0639\u0628\u064A\u0631 \u0647\u0646\u0627 \u062D\u0633\u0628 \u062C\u0646\u0633 \u0627\u0644\u0645\u062A\u0643\u0644\u0645. \u064A\u0645\u0643\u0646 \u062A\u062E\u0637\u064A \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u062F\u0627\u0626\u0645\u064B\u0627.", scenes: [] }, { id: "shumi", title: "\u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u0628", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u7D75\u3092\u63CF\u304D\u307E\u3059", pinyin: "\u3048\u3092\u304B\u304D\u307E\u3059 \xB7 e o kakimasu", ar: "\u064A\u0631\u0633\u0645 \u0635\u0648\u0631\u0629" }, { text: "\u672C\u3092\u8AAD\u307F\u307E\u3059", pinyin: "\u307B\u3093\u3092\u3088\u307F\u307E\u3059 \xB7 hon o yomimasu", ar: "\u064A\u0642\u0631\u0623 \u0643\u062A\u0627\u0628\u064B\u0627" }, { text: "\u30B5\u30C3\u30AB\u30FC\u3092\u3057\u307E\u3059", pinyin: "sakk\u0101 o shimasu", ar: "\u064A\u0644\u0639\u0628 \u0643\u0631\u0629 \u0627\u0644\u0642\u062F\u0645", art: "ball" }, { text: "\u81EA\u8EE2\u8ECA\u306B\u4E57\u308A\u307E\u3059", pinyin: "\u3058\u3066\u3093\u3057\u3083\u306B\u306E\u308A\u307E\u3059 \xB7 jitensha ni norimasu", ar: "\u064A\u0631\u0643\u0628 \u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "\u97F3\u697D\u3092\u805E\u304D\u307E\u3059", pinyin: "\u304A\u3093\u304C\u304F\u3092\u304D\u304D\u307E\u3059 \xB7 ongaku o kikimasu", ar: "\u064A\u0633\u062A\u0645\u0639 \u0625\u0644\u0649 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649" }, { text: "\u4E00\u7DD2\u306B\u904A\u3073\u307E\u305B\u3093\u304B\u3002", pinyin: "\u3044\u3063\u3057\u3087\u306B\u3042\u305D\u3073\u307E\u305B\u3093\u304B \xB7 issho ni asobimasen ka", ar: "\u0647\u0644 \u0646\u0644\u0639\u0628 \u0645\u0639\u064B\u0627\u061F" }], sentence: "\u4E00\u7DD2\u306B\u904A\u3073\u307E\u305B\u3093\u304B\u3002", meaning: "\u0647\u0644 \u0646\u0644\u0639\u0628 \u0645\u0639\u064B\u0627\u061F", note: "\u307E\u305B\u3093\u304B \u062F\u0639\u0648\u0629 \u0645\u0647\u0630\u0628\u0629 \u0647\u0646\u0627 \u0631\u063A\u0645 \u0634\u0643\u0644 \u0627\u0644\u0646\u0641\u064A. \u5C0F\u3055\u3044 \u3083 \u0648\u3085 \u0648\u3087 \u062A\u0646\u062F\u0645\u062C \u0645\u0639 \u0627\u0644\u0645\u0642\u0637\u0639 \u0627\u0644\u0633\u0627\u0628\u0642 \u0645\u062B\u0644 \u3057\u3087.", scenes: [] }, { id: "matsuri", title: "\u0627\u062D\u062A\u0641\u0627\u0644 \u0646\u064A\u0643\u0648 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u3058\u3085\u3046\u3044\u3061", pinyin: "j\u016Bichi", ar: "\u0661\u0661" }, { text: "\u3058\u3085\u3046\u306B", pinyin: "j\u016Bni", ar: "\u0661\u0662" }, { text: "\u3058\u3085\u3046\u3055\u3093", pinyin: "j\u016Bsan", ar: "\u0661\u0663" }, { text: "\u3058\u3085\u3046\u3088\u3093", pinyin: "j\u016Byon", ar: "\u0661\u0664" }, { text: "\u3058\u3085\u3046\u3054", pinyin: "j\u016Bgo", ar: "\u0661\u0665" }, { text: "\u3058\u3085\u3046\u308D\u304F", pinyin: "j\u016Broku", ar: "\u0661\u0666" }, { text: "\u3058\u3085\u3046\u306A\u306A", pinyin: "j\u016Bnana", ar: "\u0661\u0667" }, { text: "\u3058\u3085\u3046\u306F\u3061", pinyin: "j\u016Bhachi", ar: "\u0661\u0668" }, { text: "\u3058\u3085\u3046\u304D\u3085\u3046", pinyin: "j\u016Bky\u016B", ar: "\u0661\u0669" }, { text: "\u306B\u3058\u3085\u3046", pinyin: "nij\u016B", ar: "\u0662\u0660" }], sentence: "\u925B\u7B46\u304C\u4E8C\u5341\u672C\u3042\u308A\u307E\u3059\u3002", meaning: "\u064A\u0648\u062C\u062F \u0639\u0634\u0631\u0648\u0646 \u0642\u0644\u0645 \u0631\u0635\u0627\u0635.", note: "\u4E8C\u5341\u672C \u062A\u0642\u0631\u0623 \u306B\u3058\u3085\u3063\u307D\u3093. \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0639\u062F \u0644\u0647\u0627 \u062A\u063A\u064A\u0631\u0627\u062A \u0635\u0648\u062A\u064A\u0629\u061B \u0627\u0644\u0639\u062F \u0627\u0644\u0645\u062C\u0631\u062F \u0644\u064A\u0633 \u0646\u0637\u0642 \u0643\u0644 \u0643\u0645\u064A\u0629. \u0647\u0630\u0647 \u0645\u0645\u0627\u0631\u0633\u0629 \u062A\u0645\u0647\u064A\u062F\u064A\u0629 \u0644\u0627 \u0634\u0647\u0627\u062F\u0629 \u0645\u0633\u062A\u0648\u0649.", scenes: [{ type: "count", prompt: "\u3058\u3085\u3046\u306B", answer: "12", limit: 20 }, { type: "count", prompt: "\u306B\u3058\u3085\u3046", answer: "20", limit: 20 }] }] }] }, alphabet: [["\u3042", "\u30A2", "a", "\u3042\u3081", "\u062D\u0644\u0648\u0649", "candy"], ["\u3044", "\u30A4", "i", "\u3044\u306C", "\u0643\u0644\u0628", "dog"], ["\u3046", "\u30A6", "u", "\u3046\u3055\u304E", "\u0623\u0631\u0646\u0628", "rabbit"], ["\u3048", "\u30A8", "e", "\u3048\u3093\u3074\u3064", "\u0642\u0644\u0645 \u0631\u0635\u0627\u0635", "pencil"], ["\u304A", "\u30AA", "o", "\u304A\u306B\u304E\u308A", "\u0643\u0631\u0629 \u0623\u0631\u0632", "rice"], ["\u304B", "\u30AB", "ka", "\u304B\u3055", "\u0645\u0638\u0644\u0629", "umbrella"], ["\u304D", "\u30AD", "ki", "\u304D", "\u0634\u062C\u0631\u0629", "tree"], ["\u304F", "\u30AF", "ku", "\u304F\u3064", "\u062D\u0630\u0627\u0621", "shoes"], ["\u3051", "\u30B1", "ke", "\u3051\u3057\u30B4\u30E0", "\u0645\u0645\u062D\u0627\u0629", "eraser"], ["\u3053", "\u30B3", "ko", "\u30B3\u30C3\u30D7", "\u0643\u0648\u0628", "cup"], ["\u3055", "\u30B5", "sa", "\u3055\u304B\u306A", "\u0633\u0645\u0643\u0629", "fish"], ["\u3057", "\u30B7", "shi", "\u3057\u307E\u3046\u307E", "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", "zebra"], ["\u3059", "\u30B9", "su", "\u3059\u3044\u304B", "\u0628\u0637\u064A\u062E", "watermelon"], ["\u305B", "\u30BB", "se", "\u305B\u3093\u305B\u3044", "\u0645\u0639\u0644\u0645", "teacher"], ["\u305D", "\u30BD", "so", "\u305D\u3089", "\u0633\u0645\u0627\u0621", "sky"], ["\u305F", "\u30BF", "ta", "\u305F\u307E\u3054", "\u0628\u064A\u0636\u0629", "egg"], ["\u3061", "\u30C1", "chi", "\u3061\u3087\u3046", "\u0641\u0631\u0627\u0634\u0629", "butterfly"], ["\u3064", "\u30C4", "tsu", "\u3064\u304F\u3048", "\u0645\u0643\u062A\u0628", "table"], ["\u3066", "\u30C6", "te", "\u3066", "\u064A\u062F", "hand"], ["\u3068", "\u30C8", "to", "\u3068\u308A", "\u0637\u0627\u0626\u0631", "bird"], ["\u306A", "\u30CA", "na", "\u306A\u3059", "\u0628\u0627\u0630\u0646\u062C\u0627\u0646", "aubergine"], ["\u306B", "\u30CB", "ni", "\u306B\u3093\u3058\u3093", "\u062C\u0632\u0631", "carrot"], ["\u306C", "\u30CC", "nu", "\u306C\u3044\u3050\u308B\u307F", "\u062F\u0645\u064A\u0629 \u0645\u062D\u0634\u0648\u0629", "teddy"], ["\u306D", "\u30CD", "ne", "\u306D\u3053", "\u0642\u0637", "cat"], ["\u306E", "\u30CE", "no", "\u30CE\u30FC\u30C8", "\u0643\u0631\u0627\u0633\u0629", "notebook"], ["\u306F", "\u30CF", "ha", "\u306F\u306A", "\u0632\u0647\u0631\u0629", "flower"], ["\u3072", "\u30D2", "hi", "\u3072\u3053\u3046\u304D", "\u0637\u0627\u0626\u0631\u0629", "plane"], ["\u3075", "\u30D5", "fu", "\u3075\u306D", "\u0642\u0627\u0631\u0628", "boat"], ["\u3078", "\u30D8", "he", "\u3078\u3073", "\u062B\u0639\u0628\u0627\u0646", "snake"], ["\u307B", "\u30DB", "ho", "\u307B\u3093", "\u0643\u062A\u0627\u0628", "book"], ["\u307E", "\u30DE", "ma", "\u307E\u3069", "\u0646\u0627\u0641\u0630\u0629", "window"], ["\u307F", "\u30DF", "mi", "\u307F\u304B\u3093", "\u064A\u0648\u0633\u0641\u064A", "orange"], ["\u3080", "\u30E0", "mu", "\u3080\u3057", "\u062D\u0634\u0631\u0629", "insect"], ["\u3081", "\u30E1", "me", "\u3081", "\u0639\u064A\u0646", "eyes"], ["\u3082", "\u30E2", "mo", "\u3082\u3082", "\u062E\u0648\u062E", "peach"], ["\u3084", "\u30E4", "ya", "\u3084\u307E", "\u062C\u0628\u0644", "mountain"], ["\u3086", "\u30E6", "yu", "\u3086\u304D", "\u062B\u0644\u062C", "snow"], ["\u3088", "\u30E8", "yo", "\u3088\u308B", "\u0644\u064A\u0644", "night"], ["\u3089", "\u30E9", "ra", "\u30E9\u30A4\u30AA\u30F3", "\u0623\u0633\u062F", "lion"], ["\u308A", "\u30EA", "ri", "\u308A\u3093\u3054", "\u062A\u0641\u0627\u062D\u0629", "apple"], ["\u308B", "\u30EB", "ru", "\u3055\u308B", "\u0642\u0631\u062F\u060C \u308B \u0622\u062E\u0631 \u0627\u0644\u0643\u0644\u0645\u0629", "monkey"], ["\u308C", "\u30EC", "re", "\u308C\u3082\u3093", "\u0644\u064A\u0645\u0648\u0646", "lemon"], ["\u308D", "\u30ED", "ro", "\u308D\u3046\u305D\u304F", "\u0634\u0645\u0639\u0629", "candle"], ["\u308F", "\u30EF", "wa", "\u308F\u306B", "\u062A\u0645\u0633\u0627\u062D", "crocodile"], ["\u3092", "\u30F2", "o (particle)", "\u307B\u3093\u3092\u3088\u307F\u307E\u3059", "\u0623\u0642\u0631\u0623 \u0643\u062A\u0627\u0628\u064B\u0627\u060C \u3092 \u0639\u0644\u0627\u0645\u0629 \u0645\u0641\u0639\u0648\u0644", "book"], ["\u3093", "\u30F3", "n", "\u30D1\u30F3", "\u062E\u0628\u0632\u060C \u3093 \u0641\u064A \u0622\u062E\u0631 \u0627\u0644\u0643\u0644\u0645\u0629", "bread"]], numbers: [{ num: 1, en: "\u3044\u3061", ar: "\u0648\u0627\u062D\u062F", emoji: "\u{1F570}\uFE0F", color: "#4CC9F0", gradient: ["#4CC9F0", "#4895EF"] }, { num: 2, en: "\u306B", ar: "\u0627\u062B\u0646\u0627\u0646", emoji: "\u{1F3A1}", color: "#F72585", gradient: ["#F72585", "#B5179E"] }, { num: 3, en: "\u3055\u3093", ar: "\u062B\u0644\u0627\u062B\u0629", emoji: "\u{1F309}", color: "#7209B7", gradient: ["#7209B7", "#560BAD"] }, { num: 4, en: "\u3088\u3093", ar: "\u0623\u0631\u0628\u0639\u0629", emoji: "\u{1F451}", color: "#FFD700", gradient: ["#FFD700", "#FF8C00"] }, { num: 5, en: "\u3054", ar: "\u062E\u0645\u0633\u0629", emoji: "\u{1F333}", color: "#06D6A0", gradient: ["#06D6A0", "#11998E"] }, { num: 6, en: "\u308D\u304F", ar: "\u0633\u062A\u0629", emoji: "\u{1F981}", color: "#58CC02", gradient: ["#58CC02", "#2B9348"] }, { num: 7, en: "\u306A\u306A", ar: "\u0633\u0628\u0639\u0629", emoji: "\u{1F68C}", color: "#FF4D6D", gradient: ["#FF4D6D", "#C70039"] }, { num: 8, en: "\u306F\u3061", ar: "\u062B\u0645\u0627\u0646\u064A\u0629", emoji: "\u2615", color: "#FFB703", gradient: ["#FFB703", "#FB8500"] }, { num: 9, en: "\u304D\u3085\u3046", ar: "\u062A\u0633\u0639\u0629", emoji: "\u{1F3B8}", color: "#8338EC", gradient: ["#8338EC", "#3A0CA3"] }, { num: 10, en: "\u3058\u3085\u3046", ar: "\u0639\u0634\u0631\u0629", emoji: "\u{1F680}", color: "#3A86C8", gradient: ["#3A86C8", "#00C9FF"] }] }, tr: { course: { id: "tr", locale: "tr-TR", name: "\u0627\u0644\u062A\u0631\u0643\u064A\u0629", title: "Deniz'in yolculu\u011Fu", alphabet: "", alphabetNote: "\u0662\u0669 \u062D\u0631\u0641\u064B\u0627 \u0641\u064A \u0627\u0644\u0623\u0628\u062C\u062F\u064A\u0629 \u0627\u0644\u062A\u0631\u0643\u064A\u0629. \u0646\u0645\u064A\u0632 I/\u0131 \u0639\u0646 \u0130/i\u060C \u0648C \u0639\u0646 \xC7\u060C \u0648S \u0639\u0646 \u015E\u060C \u0648O \u0639\u0646 \xD6\u060C \u0648U \u0639\u0646 \xDC. \u011E \u062A\u0638\u0647\u0631 \u062F\u0627\u062E\u0644 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0648\u0644\u0627 \u0646\u0642\u062F\u0645\u0647\u0627 \u0643\u062D\u0631\u0641 \u0628\u062F\u0627\u064A\u0629 \u0645\u0635\u0637\u0646\u0639.", maps: [{ id: "istanbul", title: "\u0625\u0633\u0637\u0646\u0628\u0648\u0644", art: "map-1.webp", lessons: [{ id: "merhaba", title: "\u0627\u0644\u062D\u0631\u0648\u0641 \u0648\u0627\u0644\u062A\u062D\u064A\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "Merhaba!", ar: "\u0645\u0631\u062D\u0628\u064B\u0627" }, { text: "Selam!", ar: "\u0623\u0647\u0644\u064B\u0627" }, { text: "G\xFCle g\xFCle!", ar: "\u0625\u0644\u0649 \u0627\u0644\u0644\u0642\u0627\u0621\u060C \u064A\u0642\u0648\u0644\u0647\u0627 \u0645\u0646 \u064A\u0628\u0642\u0649" }, { text: "Te\u015Fekk\xFCr ederim.", ar: "\u0634\u0643\u0631\u064B\u0627" }, { text: "Ad\u0131n ne?", ar: "\u0645\u0627 \u0627\u0633\u0645\u0643\u061F" }, { text: "Benim ad\u0131m Deniz.", ar: "\u0627\u0633\u0645\u064A \u062F\u0646\u064A\u0632." }], sentence: "Benim ad\u0131m Deniz.", meaning: "\u0627\u0633\u0645\u064A \u062F\u0646\u064A\u0632.", note: "Deniz \u0634\u062E\u0635\u064A\u0629 \u062E\u064A\u0627\u0644\u064A\u0629. G\xFCle g\xFCle \u064A\u0642\u0648\u0644\u0647\u0627 \u0645\u0646 \u064A\u0628\u0642\u0649\u060C \u0648Ho\u015F\xE7a kal \u064A\u0642\u0648\u0644\u0647\u0627 \u0627\u0644\u0645\u063A\u0627\u062F\u0631. I \u0648\u0130 \u062D\u0631\u0641\u0627\u0646 \u0645\u062E\u062A\u0644\u0641\u0627\u0646: I/\u0131 \u0648\u0130/i. \u0644\u0627 \u0646\u0637\u0644\u0628 \u0627\u0633\u0645 \u0627\u0644\u0637\u0641\u0644 \u0627\u0644\u062D\u0642\u064A\u0642\u064A.", scenes: [] }, { id: "sayilar", title: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0623\u0639\u062F\u0627\u062F", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "s\u0131f\u0131r", ar: "\u0660" }, { text: "bir", ar: "\u0661" }, { text: "iki", ar: "\u0662" }, { text: "\xFC\xE7", ar: "\u0663" }, { text: "d\xF6rt", ar: "\u0664" }, { text: "be\u015F", ar: "\u0665" }, { text: "alt\u0131", ar: "\u0666" }, { text: "yedi", ar: "\u0667" }, { text: "sekiz", ar: "\u0668" }, { text: "dokuz", ar: "\u0669" }, { text: "on", ar: "\u0661\u0660" }, { text: "Yedi ya\u015F\u0131nday\u0131m.", ar: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A." }], sentence: "Yedi ya\u015F\u0131nday\u0131m.", meaning: "\u0639\u0645\u0631\u064A \u0633\u0628\u0639 \u0633\u0646\u0648\u0627\u062A.", note: "\u0627\u0644\u0639\u0645\u0631 \u0639\u0645\u0631 \u0627\u0644\u0634\u062E\u0635\u064A\u0629. \u0627\u0644\u0644\u0627\u062D\u0642\u0629 \u062A\u062A\u063A\u064A\u0631 \u0645\u0639 \u0627\u0646\u0633\u062C\u0627\u0645 \u0627\u0644\u062D\u0631\u0643\u0627\u062A: ya\u015F\u0131nday\u0131m. \u0646\u0642\u0631\u0623 \u0627\u0644\u0623\u0639\u062F\u0627\u062F \u0648\u0644\u0627 \u0646\u0637\u0644\u0628 \u0639\u0645\u0631 \u0627\u0644\u0637\u0641\u0644.", scenes: [{ type: "count", prompt: "\xFC\xE7 y\u0131ld\u0131z", answer: "3", limit: 20 }, { type: "count", prompt: "yedi y\u0131ld\u0131z", answer: "7", limit: 20 }, { type: "count", prompt: "s\u0131f\u0131r y\u0131ld\u0131z", answer: "0", limit: 20 }, { type: "count", prompt: "on y\u0131ld\u0131z", answer: "10", limit: 20 }] }, { id: "aile", title: "\u0623\u0633\u0631\u0629 \u062F\u0646\u064A\u0632", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "anne", ar: "\u0627\u0644\u0623\u0645" }, { text: "baba", ar: "\u0627\u0644\u0623\u0628" }, { text: "abla", ar: "\u0627\u0644\u0623\u062E\u062A \u0627\u0644\u0643\u0628\u0631\u0649" }, { text: "erkek karde\u015F", ar: "\u0627\u0644\u0623\u062E\u060C \u062F\u0648\u0646 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0639\u0645\u0631" }, { text: "b\xFCy\xFCkanne", ar: "\u0627\u0644\u062C\u062F\u0629" }, { text: "b\xFCy\xFCkbaba", ar: "\u0627\u0644\u062C\u062F" }, { text: "aile", ar: "\u0627\u0644\u0623\u0633\u0631\u0629" }], sentence: "Bu benim annem.", meaning: "\u0647\u0630\u0647 \u0623\u0645\u064A.", note: "abla \u0623\u062E\u062A \u0643\u0628\u0631\u0649\u060C \u0648a\u011Fabey \u0623\u062E \u0623\u0643\u0628\u0631. karde\u015F \u0623\u062E \u0623\u0648 \u0623\u062E\u062A \u062D\u0633\u0628 \u0627\u0644\u0633\u064A\u0627\u0642\u060C \u0644\u0630\u0644\u0643 \u0646\u0648\u0636\u062D erkek karde\u015F \u0647\u0646\u0627. annem \u062A\u0639\u0646\u064A \u0623\u0645\u064A.", scenes: [] }, { id: "renkler", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u0644\u0648\u0627\u0646", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "k\u0131rm\u0131z\u0131", ar: "\u0623\u062D\u0645\u0631" }, { text: "mavi", ar: "\u0623\u0632\u0631\u0642" }, { text: "ye\u015Fil", ar: "\u0623\u062E\u0636\u0631" }, { text: "sar\u0131", ar: "\u0623\u0635\u0641\u0631" }, { text: "siyah", ar: "\u0623\u0633\u0648\u062F" }, { text: "beyaz", ar: "\u0623\u0628\u064A\u0636" }, { text: "pembe", ar: "\u0648\u0631\u062F\u064A" }, { text: "turuncu", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u064A" }], sentence: "Top k\u0131rm\u0131z\u0131.", meaning: "\u0627\u0644\u0643\u0631\u0629 \u062D\u0645\u0631\u0627\u0621.", note: "\u0627\u0644\u0623\u0644\u0648\u0627\u0646 \u0644\u0627 \u062A\u062A\u063A\u064A\u0631 \u0645\u0639 \u062C\u0646\u0633 \u0627\u0644\u0627\u0633\u0645. \u0644\u0627 \u064A\u0648\u062C\u062F \u062C\u0646\u0633 \u0646\u062D\u0648\u064A \u0644\u0644\u0645\u0630\u0643\u0631 \u0648\u0627\u0644\u0645\u0624\u0646\u062B \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0646\u0645\u0637.", scenes: [{ type: "paint", prompt: "k\u0131rm\u0131z\u0131 top", answer: "k\u0131rm\u0131z\u0131", options: ["mavi", "k\u0131rm\u0131z\u0131", "sar\u0131", "ye\u015Fil"] }, { type: "paint", prompt: "mavi top", answer: "mavi", options: ["mavi", "k\u0131rm\u0131z\u0131", "sar\u0131", "ye\u015Fil"] }] }, { id: "vucut", title: "\u0627\u0644\u062C\u0633\u0645 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0625\u0633\u0637\u0646\u0628\u0648\u0644", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "ba\u015F", ar: "\u0627\u0644\u0631\u0623\u0633" }, { text: "el", ar: "\u0627\u0644\u064A\u062F" }, { text: "ayak", ar: "\u0627\u0644\u0642\u062F\u0645" }, { text: "burun", ar: "\u0627\u0644\u0623\u0646\u0641" }, { text: "a\u011F\u0131z", ar: "\u0627\u0644\u0641\u0645" }, { text: "g\xF6z", ar: "\u0627\u0644\u0639\u064A\u0646" }, { text: "kulak", ar: "\u0627\u0644\u0623\u0630\u0646" }], sentence: "Bu benim elim.", meaning: "\u0647\u0630\u0647 \u064A\u062F\u064A.", note: "el \u064A\u062F\u060C \u0648elim \u064A\u062F\u064A. \u011F \u0644\u064A\u0633\u062A g \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629\u061B \u0646\u0633\u0645\u0639\u0647\u0627 \u062F\u0627\u062E\u0644 \u0643\u0644\u0645\u0629 \u0645\u062B\u0644 a\u011F\u0131z. \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u062D\u0637\u0629 \u0627\u0644\u062E\u0627\u0645\u0633\u0629.", scenes: [] }] }, { id: "ankara", title: "\u0623\u0646\u0642\u0631\u0629", art: "map-2.webp", lessons: [{ id: "ev", title: "\u063A\u0631\u0641 \u0627\u0644\u0628\u064A\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "ev", ar: "\u0628\u064A\u062A" }, { text: "mutfak", ar: "\u0645\u0637\u0628\u062E" }, { text: "yatak odas\u0131", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u0646\u0648\u0645" }, { text: "oturma odas\u0131", ar: "\u063A\u0631\u0641\u0629 \u0627\u0644\u062C\u0644\u0648\u0633" }, { text: "banyo", ar: "\u062D\u0645\u0651\u0627\u0645" }, { text: "bah\xE7e", ar: "\u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0628\u064A\u062A" }], sentence: "Buras\u0131 mutfak.", meaning: "\u0647\u0646\u0627 \u0627\u0644\u0645\u0637\u0628\u062E.", note: "odas\u0131 \u062C\u0632\u0621 \u0645\u0646 \u062A\u0631\u0643\u064A\u0628 \u0627\u0633\u0645\u064A. \u0644\u0627 \u0646\u062D\u0630\u0641 \u0627\u0644\u0644\u0627\u062D\u0642\u0629 \u0639\u0646\u062F \u062D\u0641\u0638 yatak odas\u0131.", scenes: [] }, { id: "mobilya", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0623\u062B\u0627\u062B", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "masa", ar: "\u0637\u0627\u0648\u0644\u0629" }, { text: "sandalye", ar: "\u0643\u0631\u0633\u064A" }, { text: "yatak", ar: "\u0633\u0631\u064A\u0631" }, { text: "kanepe", ar: "\u0623\u0631\u064A\u0643\u0629" }, { text: "kap\u0131", ar: "\u0628\u0627\u0628" }, { text: "pencere", ar: "\u0646\u0627\u0641\u0630\u0629" }], sentence: "Burada bir masa var.", meaning: "\u062A\u0648\u062C\u062F \u0637\u0627\u0648\u0644\u0629 \u0647\u0646\u0627.", note: "var \u062A\u0639\u0646\u064A \u064A\u0648\u062C\u062F \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0646\u0645\u0637\u061B bir \u0642\u062F \u062A\u0639\u0646\u064A \u0648\u0627\u062D\u062F\u064B\u0627 \u0623\u0648 \u0623\u062F\u0627\u0629 \u062A\u0646\u0643\u064A\u0631.", scenes: [] }, { id: "canta", title: "\u062D\u0642\u064A\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "okul \xE7antas\u0131", ar: "\u062D\u0642\u064A\u0628\u0629 \u0645\u062F\u0631\u0633\u064A\u0629", art: "schoolbag" }, { text: "kitap", ar: "\u0643\u062A\u0627\u0628" }, { text: "defter", ar: "\u0643\u0631\u0627\u0633\u0629" }, { text: "kur\u015Fun kalem", ar: "\u0642\u0644\u0645 \u0631\u0635\u0627\u0635" }, { text: "silgi", ar: "\u0645\u0645\u062D\u0627\u0629" }, { text: "cetvel", ar: "\u0645\u0633\u0637\u0631\u0629" }], sentence: "Bir kitab\u0131m var.", meaning: "\u0645\u0639\u064A \u0643\u062A\u0627\u0628.", note: "kitap \u062A\u0635\u0628\u062D kitab\u0131m \u0639\u0646\u062F \u0625\u0636\u0627\u0641\u0629 \u0644\u0627\u062D\u0642\u0629 \u0627\u0644\u0645\u0644\u0643\u064A\u0629 \u0647\u0646\u0627. \u0644\u0627 \u0646\u062D\u0641\u0638 \u0642\u0648\u0627\u0639\u062F \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u062D\u0631\u0648\u0641 \u0645\u0646 \u0645\u062B\u0627\u0644 \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0623\u0646\u0647\u0627 \u062A\u0646\u0637\u0628\u0642 \u062F\u0627\u0626\u0645\u064B\u0627.", scenes: [{ type: "pack", prompt: "\u062C\u0647\u0632 \u062D\u0642\u064A\u0628\u0629 \u0641\u064A\u0647\u0627 \u0643\u062A\u0627\u0628 \u0648\u0642\u0644\u0645 \u0648\u0645\u0645\u062D\u0627\u0629.", answer: "kitap|kur\u015Fun kalem|silgi", options: ["kitap", "sandalye", "kur\u015Fun kalem", "silgi", "yatak"] }] }, { id: "yer", title: "\u0623\u064A\u0646 \u0627\u0644\u0642\u0637\u061F", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "i\xE7inde", ar: "\u062F\u0627\u062E\u0644" }, { text: "\xFCst\xFCnde", ar: "\u0641\u0648\u0642" }, { text: "alt\u0131nda", ar: "\u062A\u062D\u062A" }, { text: "kutu", ar: "\u0635\u0646\u062F\u0648\u0642" }, { text: "top", ar: "\u0643\u0631\u0629", art: "ball" }, { text: "kedi", ar: "\u0642\u0637", art: "cat" }], sentence: "Kedi masan\u0131n alt\u0131nda.", meaning: "\u0627\u0644\u0642\u0637 \u062A\u062D\u062A \u0627\u0644\u0637\u0627\u0648\u0644\u0629.", note: "masan\u0131n alt\u0131nda \u062A\u0631\u0643\u064A\u0628 \u064A\u0631\u0628\u0637 \u0627\u0644\u0634\u064A\u0621 \u0628\u0627\u0644\u0645\u0643\u0627\u0646. \u0644\u0627 \u0646\u062A\u0631\u062C\u0645 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u062D\u0631\u0641\u064A\u064B\u0627 \u0645\u0646 \u0627\u0644\u0639\u0631\u0628\u064A\u0629.", scenes: [{ type: "position", prompt: "Kedi masan\u0131n alt\u0131nda.", answer: "alt\u0131nda", options: ["\xFCst\xFCnde", "alt\u0131nda", "i\xE7inde"] }, { type: "position", prompt: "Top masan\u0131n \xFCst\xFCnde.", answer: "\xFCst\xFCnde", options: ["\xFCst\xFCnde", "alt\u0131nda", "i\xE7inde"] }] }, { id: "sinif", title: "\u0645\u0647\u0645\u0629 \u0627\u0644\u0641\u0635\u0644", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "Dinle!", ar: "\u0627\u0633\u0645\u0639" }, { text: "Bak!", ar: "\u0627\u0646\u0638\u0631" }, { text: "Oku!", ar: "\u0627\u0642\u0631\u0623" }, { text: "Kitab\u0131 a\xE7!", ar: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628" }, { text: "Kitab\u0131 kapat!", ar: "\u0623\u063A\u0644\u0642 \u0627\u0644\u0643\u062A\u0627\u0628" }, { text: "Otur!", ar: "\u0627\u062C\u0644\u0633" }], sentence: "L\xFCtfen kitab\u0131 a\xE7.", meaning: "\u0627\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628 \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "L\xFCtfen \u062A\u0636\u064A\u0641 \u0627\u0644\u0623\u062F\u0628. \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0644\u0644\u062A\u0639\u0631\u0641 \u0627\u0644\u0644\u063A\u0648\u064A \u0648\u0644\u0627 \u062A\u062A\u0637\u0644\u0628 \u062D\u0631\u0643\u0629 \u062C\u0633\u062F\u064A\u0629 \u0641\u0639\u0644\u064A\u0629.", scenes: [] }] }, { id: "cappadocia", title: "\u0643\u0627\u0628\u0627\u062F\u0648\u0643\u064A\u0627", art: "map-3.webp", lessons: [{ id: "hayvanlar", title: "\u0623\u0635\u062F\u0642\u0627\u0621 \u0627\u0644\u062D\u062F\u064A\u0642\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "kedi", ar: "\u0642\u0637", art: "cat" }, { text: "k\xF6pek", ar: "\u0643\u0644\u0628", art: "dog" }, { text: "tav\u015Fan", ar: "\u0623\u0631\u0646\u0628", art: "rabbit" }, { text: "bal\u0131k", ar: "\u0633\u0645\u0643\u0629", art: "fish" }, { text: "ku\u015F", ar: "\u0637\u0627\u0626\u0631", art: "bird" }, { text: "kaplumba\u011Fa", ar: "\u0633\u0644\u062D\u0641\u0627\u0629" }], sentence: "Bu bir tav\u015Fan.", meaning: "\u0647\u0630\u0627 \u0623\u0631\u0646\u0628.", note: "\u0627\u0644\u062C\u0645\u0644\u0629 \u0644\u0627 \u062A\u062D\u062A\u0627\u062C \u0641\u0639\u0644 \u064A\u0643\u0648\u0646 \u0645\u0633\u062A\u0642\u0644\u064B\u0627 \u0647\u0646\u0627. \u0646\u0646\u062A\u0628\u0647 \u0644\u0644\u0641\u0631\u0642 \u0628\u064A\u0646 s \u0648\u015F.", scenes: [{ type: "gallery", prompt: "Kedi nerede?", answer: "kedi", options: [["tav\u015Fan", "rabbit"], ["kedi", "cat"], ["k\xF6pek", "dog"]] }, { type: "gallery", prompt: "Bal\u0131k nerede?", answer: "bal\u0131k", options: [["ku\u015F", "bird"], ["k\xF6pek", "dog"], ["bal\u0131k", "fish"]] }] }, { id: "safari-tr", title: "\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "aslan", ar: "\u0623\u0633\u062F", art: "lion" }, { text: "z\xFCrafa", ar: "\u0632\u0631\u0627\u0641\u0629", art: "giraffe" }, { text: "fil", ar: "\u0641\u064A\u0644", art: "elephant" }, { text: "maymun", ar: "\u0642\u0631\u062F", art: "monkey" }, { text: "zebra", ar: "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A", art: "zebra" }, { text: "b\xFCy\xFCk", ar: "\u0643\u0628\u064A\u0631" }, { text: "k\xFC\xE7\xFCk", ar: "\u0635\u063A\u064A\u0631" }], sentence: "Fil b\xFCy\xFCk.", meaning: "\u0627\u0644\u0641\u064A\u0644 \u0643\u0628\u064A\u0631.", note: "\u0627\u0644\u0635\u0641\u0629 \u0644\u0627 \u062A\u062A\u063A\u064A\u0631 \u062D\u0633\u0628 \u062C\u0646\u0633 \u0627\u0644\u062D\u064A\u0648\u0627\u0646. \xFC \u0648u \u0635\u0648\u062A\u0627\u0646 \u0645\u062E\u062A\u0644\u0641\u0627\u0646.", scenes: [{ type: "gallery", prompt: "Z\xFCrafa nerede?", answer: "z\xFCrafa", options: [["aslan", "lion"], ["z\xFCrafa", "giraffe"], ["zebra", "zebra"]] }] }, { id: "hareket", title: "\u0645\u0633\u0627\u0631 \u0627\u0644\u062D\u0631\u0643\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "z\u0131plamak", ar: "\u064A\u0642\u0641\u0632\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }, { text: "ko\u015Fmak", ar: "\u064A\u062C\u0631\u064A\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }, { text: "y\xFCzmek", ar: "\u064A\u0633\u0628\u062D\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }, { text: "dans etmek", ar: "\u064A\u0631\u0642\u0635\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }, { text: "\u015Fark\u0131 s\xF6ylemek", ar: "\u064A\u063A\u0646\u064A\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }, { text: "y\xFCr\xFCmek", ar: "\u064A\u0645\u0634\u064A\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }], sentence: "Ben y\xFCz\xFCyorum.", meaning: "\u0623\u0646\u0627 \u0623\u0633\u0628\u062D.", note: "\u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0645\u0635\u0627\u062F\u0631 \u062A\u0646\u062A\u0647\u064A \u0628\u0640mak/mek. y\xFCz\xFCyorum \u0635\u064A\u063A\u0629 \u0641\u0639\u0644 \u0641\u064A \u0627\u0644\u062C\u0645\u0644\u0629\u060C \u0641\u0644\u0627 \u0646\u0636\u0639 \u0627\u0644\u0645\u0635\u062F\u0631 \u0645\u0643\u0627\u0646\u0647\u0627 \u0645\u0628\u0627\u0634\u0631\u0629.", scenes: [] }, { id: "yiyecek", title: "\u0633\u0644\u0629 \u0627\u0644\u0646\u0632\u0647\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "elma", ar: "\u062A\u0641\u0627\u062D\u0629", art: "apple" }, { text: "muz", ar: "\u0645\u0648\u0632\u0629", art: "banana" }, { text: "portakal", ar: "\u0628\u0631\u062A\u0642\u0627\u0644\u0629", art: "orange" }, { text: "ekmek", ar: "\u062E\u0628\u0632", art: "bread" }, { text: "peynir", ar: "\u062C\u0628\u0646", art: "cheese" }, { text: "pilav", ar: "\u0623\u0631\u0632 \u0645\u0637\u0628\u0648\u062E \u0643\u0637\u0628\u0642", art: "rice" }], sentence: "Elmay\u0131 seviyorum.", meaning: "\u0623\u062D\u0628 \u0627\u0644\u062A\u0641\u0627\u062D\u0629.", note: "elma \u062A\u0635\u0628\u062D elmay\u0131 \u0644\u0644\u0645\u0641\u0639\u0648\u0644 \u0627\u0644\u0645\u062D\u062F\u062F \u0647\u0646\u0627. pilav \u0637\u0628\u0642 \u0623\u0631\u0632\u060C \u0648pirin\xE7 \u0644\u0644\u0623\u0631\u0632 \u063A\u064A\u0631 \u0627\u0644\u0645\u0637\u0628\u0648\u062E.", scenes: [{ type: "pack", prompt: "\u062C\u0647\u0632 \u0633\u0644\u0629 \u0641\u064A\u0647\u0627 \u062A\u0641\u0627\u062D \u0648\u0645\u0648\u0632.", answer: "elma|muz", options: ["elma", "\u015Fapka", "muz", "kur\u015Fun kalem"] }] }, { id: "icecek", title: "\u0645\u0634\u0631\u0648\u0628 \u0628\u0623\u062F\u0628 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0643\u0627\u0628\u0627\u062F\u0648\u0643\u064A\u0627", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "su", ar: "\u0645\u0627\u0621" }, { text: "s\xFCt", ar: "\u062D\u0644\u064A\u0628" }, { text: "meyve suyu", ar: "\u0639\u0635\u064A\u0631" }, { text: "bardak", ar: "\u0643\u0648\u0628" }, { text: "l\xFCtfen", ar: "\u0645\u0646 \u0641\u0636\u0644\u0643" }, { text: "te\u015Fekk\xFCrler", ar: "\u0634\u0643\u0631\u064B\u0627" }], sentence: "Bir bardak su l\xFCtfen.", meaning: "\u0643\u0648\u0628 \u0645\u0627\u0621 \u0645\u0646 \u0641\u0636\u0644\u0643.", note: "meyve suyu \u062A\u0631\u0643\u064A\u0628 \u0627\u0633\u0645\u064A\u061B \u0646\u062D\u0641\u0638\u0647 \u0643\u0627\u0645\u0644\u064B\u0627. \xFC \u0641\u064A s\xFCt \u063A\u064A\u0631 u \u0641\u064A su.", scenes: [] }] }, { id: "antalya", title: "\u0623\u0646\u0637\u0627\u0644\u064A\u0627", art: "map-4.webp", lessons: [{ id: "sehir", title: "\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0645\u062F\u064A\u0646\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "okul", ar: "\u0645\u062F\u0631\u0633\u0629", art: "school" }, { text: "park", ar: "\u062D\u062F\u064A\u0642\u0629 \u0639\u0627\u0645\u0629", art: "park" }, { text: "k\xFCt\xFCphane", ar: "\u0645\u0643\u062A\u0628\u0629", art: "library" }, { text: "hastane", ar: "\u0645\u0633\u062A\u0634\u0641\u0649", art: "hospital" }, { text: "ma\u011Faza", ar: "\u0645\u062A\u062C\u0631", art: "shop" }, { text: "tren istasyonu", ar: "\u0645\u062D\u0637\u0629 \u0642\u0637\u0627\u0631" }], sentence: "Parka gidiyorum.", meaning: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629.", note: "park \u062A\u0635\u0628\u062D parka \u0645\u0639 \u0644\u0627\u062D\u0642\u0629 \u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0647\u0646\u0627. \u062A\u062E\u062A\u0644\u0641 \u0627\u0644\u0644\u0627\u062D\u0642\u0629 \u0645\u0639 \u0627\u0646\u0633\u062C\u0627\u0645 \u0627\u0644\u062D\u0631\u0643\u0627\u062A.", scenes: [{ type: "gallery", prompt: "K\xFCt\xFCphane nerede?", answer: "k\xFCt\xFCphane", options: [["park", "park"], ["k\xFCt\xFCphane", "library"], ["ma\u011Faza", "shop"]] }] }, { id: "ulasim", title: "\u0645\u062D\u0637\u0629 \u0627\u0644\u0645\u0648\u0627\u0635\u0644\u0627\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "otob\xFCs", ar: "\u062D\u0627\u0641\u0644\u0629", art: "bus" }, { text: "araba", ar: "\u0633\u064A\u0627\u0631\u0629", art: "car" }, { text: "bisiklet", ar: "\u062F\u0631\u0627\u062C\u0629", art: "bike" }, { text: "tren", ar: "\u0642\u0637\u0627\u0631", art: "train" }, { text: "tekne", ar: "\u0642\u0627\u0631\u0628", art: "boat" }, { text: "y\xFCr\xFCyerek", ar: "\u0633\u064A\u0631\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u062F\u0627\u0645" }], sentence: "Otob\xFCsle gidiyorum.", meaning: "\u0623\u0630\u0647\u0628 \u0628\u0627\u0644\u062D\u0627\u0641\u0644\u0629.", note: "otob\xFCsle \u062A\u0639\u0646\u064A \u0628\u0627\u0644\u062D\u0627\u0641\u0644\u0629. \u0644\u0627 \u0646\u0633\u062A\u062E\u062F\u0645 \u0646\u0641\u0633 \u0627\u0644\u0644\u0627\u062D\u0642\u0629 \u0644\u0643\u0644 \u0645\u0639\u0627\u0646\u064A \u062D\u0631\u0648\u0641 \u0627\u0644\u062C\u0631 \u0627\u0644\u0639\u0631\u0628\u064A\u0629.", scenes: [{ type: "gallery", prompt: "Tren nerede?", answer: "tren", options: [["tren", "train"], ["otob\xFCs", "bus"], ["tekne", "boat"]] }] }, { id: "kiyafet", title: "\u0648\u0631\u0634\u0629 \u0627\u0644\u0645\u0644\u0627\u0628\u0633", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "\u015Fapka", ar: "\u0642\u0628\u0639\u0629", art: "hat" }, { text: "palto", ar: "\u0645\u0639\u0637\u0641", art: "coat" }, { text: "g\xF6mlek", ar: "\u0642\u0645\u064A\u0635", art: "shirt" }, { text: "pantolon", ar: "\u0628\u0646\u0637\u0627\u0644", art: "trousers" }, { text: "ayakkab\u0131", ar: "\u062D\u0630\u0627\u0621", art: "shoes" }, { text: "elbise", ar: "\u0641\u0633\u062A\u0627\u0646" }], sentence: "\u015Eapka tak\u0131yorum.", meaning: "\u0623\u0631\u062A\u062F\u064A \u0642\u0628\u0639\u0629.", note: "takmak \u0644\u0644\u0642\u0628\u0639\u0629 \u0647\u0646\u0627\u060C \u0648giymek \u0644\u0643\u062B\u064A\u0631 \u0645\u0646 \u0627\u0644\u0645\u0644\u0627\u0628\u0633. \u0644\u0627 \u0646\u0633\u062A\u0628\u062F\u0644 \u0627\u0644\u0623\u0641\u0639\u0627\u0644 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627.", scenes: [{ type: "gallery", prompt: "\u015Eapka nerede?", answer: "\u015Fapka", options: [["palto", "coat"], ["g\xF6mlek", "shirt"], ["\u015Fapka", "hat"]] }] }, { id: "hava", title: "\u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u0637\u0642\u0633", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "g\xFCne\u015Fli", ar: "\u0645\u0634\u0645\u0633", art: "sunny" }, { text: "ya\u011Fmurlu", ar: "\u0645\u0645\u0637\u0631", art: "rainy" }, { text: "r\xFCzg\xE2rl\u0131", ar: "\u0630\u0648 \u0631\u064A\u0627\u062D", art: "windy" }, { text: "bulutlu", ar: "\u063A\u0627\u0626\u0645", art: "cloudy" }, { text: "s\u0131cak", ar: "\u062D\u0627\u0631" }, { text: "so\u011Fuk", ar: "\u0628\u0627\u0631\u062F" }], sentence: "Bug\xFCn hava ya\u011Fmurlu.", meaning: "\u0627\u0644\u062C\u0648 \u0627\u0644\u064A\u0648\u0645 \u0645\u0645\u0637\u0631.", note: "\u011F \u0644\u064A\u0633\u062A \u062D\u0631\u0641\u064B\u0627 \u0646\u0646\u0637\u0642\u0647 \u0643\u0640g \u0642\u0648\u064A\u0629. \u0648\xE2 \u0639\u0644\u0627\u0645\u0629 \u0641\u064A \u0628\u0639\u0636 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0648\u0644\u064A\u0633\u062A \u062D\u0631\u0641\u064B\u0627 \u0625\u0636\u0627\u0641\u064A\u064B\u0627 \u0641\u064A \u0627\u0644\u0623\u0628\u062C\u062F\u064A\u0629 \u0627\u0644\u0640\u0662\u0669.", scenes: [{ type: "gallery", prompt: "ya\u011Fmurlu", answer: "ya\u011Fmurlu", options: [["g\xFCne\u015Fli", "sunny"], ["ya\u011Fmurlu", "rainy"], ["r\xFCzg\xE2rl\u0131", "windy"]] }] }, { id: "saat", title: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0623\u0646\u0637\u0627\u0644\u064A\u0627", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "saat bir", ar: "\u0627\u0644\u0648\u0627\u062D\u062F\u0629" }, { text: "saat iki", ar: "\u0627\u0644\u062B\u0627\u0646\u064A\u0629" }, { text: "saat \xFC\xE7", ar: "\u0627\u0644\u062B\u0627\u0644\u062B\u0629" }, { text: "saat d\xF6rt", ar: "\u0627\u0644\u0631\u0627\u0628\u0639\u0629" }, { text: "saat be\u015F", ar: "\u0627\u0644\u062E\u0627\u0645\u0633\u0629" }, { text: "saat alt\u0131", ar: "\u0627\u0644\u0633\u0627\u062F\u0633\u0629" }], sentence: "\u015Eimdi saat \xFC\xE7.", meaning: "\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0622\u0646 \u0627\u0644\u062B\u0627\u0644\u062B\u0629.", note: "\u0646\u062A\u0639\u0644\u0645 \u0627\u0644\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u0647\u0646\u0627\u060C \u0644\u0627 \u0642\u0648\u0627\u0639\u062F \u0643\u0644 \u0627\u0644\u062F\u0642\u0627\u0626\u0642 \u0648\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F.", scenes: [{ type: "clock", prompt: "Saat bir.", answer: "1", options: ["1", "2", "7"] }, { type: "clock", prompt: "Saat \xFC\xE7.", answer: "3", options: ["3", "4", "9"] }, { type: "clock", prompt: "Saat alt\u0131.", answer: "6", options: ["6", "7", "12"] }] }] }, { id: "izmir", title: "\u0625\u0632\u0645\u064A\u0631", art: "map-5.webp", lessons: [{ id: "gunler", title: "\u0623\u064A\u0627\u0645 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "pazartesi", ar: "\u0627\u0644\u0627\u062B\u0646\u064A\u0646" }, { text: "sal\u0131", ar: "\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621" }, { text: "\xE7ar\u015Famba", ar: "\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621" }, { text: "per\u015Fembe", ar: "\u0627\u0644\u062E\u0645\u064A\u0633" }, { text: "cuma", ar: "\u0627\u0644\u062C\u0645\u0639\u0629" }, { text: "cumartesi", ar: "\u0627\u0644\u0633\u0628\u062A" }, { text: "pazar", ar: "\u0627\u0644\u0623\u062D\u062F" }], sentence: "Bug\xFCn pazartesi.", meaning: "\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0627\u062B\u0646\u064A\u0646.", note: "\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0623\u064A\u0627\u0645 \u062A\u0628\u062F\u0623 \u0628\u062D\u0631\u0641 \u0635\u063A\u064A\u0631 \u0641\u064A \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0639\u0627\u0645 \u0647\u0646\u0627. \u0646\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0646\u0642\u0627\u0637 \u0641\u064A i \u0648\u0644\u0627 \u0646\u062E\u0644\u0637\u0647\u0627 \u0645\u0639 \u0131.", scenes: [] }, { id: "gun", title: "\u064A\u0648\u0645 \u062F\u0646\u064A\u0632", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "Uyan\u0131yorum.", ar: "\u0623\u0633\u062A\u064A\u0642\u0638", art: "wake-up" }, { text: "Y\xFCz\xFCm\xFC y\u0131k\u0131yorum.", ar: "\u0623\u063A\u0633\u0644 \u0648\u062C\u0647\u064A", art: "wash" }, { text: "Kahvalt\u0131 yap\u0131yorum.", ar: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631", art: "have-breakfast" }, { text: "Okula gidiyorum.", ar: "\u0623\u0630\u0647\u0628 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629", art: "go-to-school" }, { text: "Oynuyorum.", ar: "\u0623\u0644\u0639\u0628", art: "play" }, { text: "Uyuyorum.", ar: "\u0623\u0646\u0627\u0645", art: "go-to-bed" }], sentence: "Kahvalt\u0131 yap\u0131yorum.", meaning: "\u0623\u062A\u0646\u0627\u0648\u0644 \u0627\u0644\u0641\u0637\u0648\u0631.", note: "\u0627\u0644\u062C\u0645\u0644 \u0639\u0646 \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0627\u0644\u062E\u064A\u0627\u0644\u064A\u0629\u060C \u0648\u0644\u064A\u0633\u062A \u062A\u0633\u062C\u064A\u0644\u064B\u0627 \u0644\u0631\u0648\u062A\u064A\u0646 \u0627\u0644\u0637\u0641\u0644.", scenes: [{ type: "sequence", prompt: "\u0631\u062A\u0628 \u0628\u062F\u0627\u064A\u0629 \u064A\u0648\u0645 \u062F\u0646\u064A\u0632: \u0627\u0644\u0627\u0633\u062A\u064A\u0642\u0627\u0638 \u062B\u0645 \u063A\u0633\u0644 \u0627\u0644\u0648\u062C\u0647 \u062B\u0645 \u0627\u0644\u0641\u0637\u0648\u0631.", answer: "Uyan\u0131yorum.|Y\xFCz\xFCm\xFC y\u0131k\u0131yorum.|Kahvalt\u0131 yap\u0131yorum.", options: [["Kahvalt\u0131 yap\u0131yorum.", "have-breakfast"], ["Uyan\u0131yorum.", "wake-up"], ["Y\xFCz\xFCm\xFC y\u0131k\u0131yorum.", "wash"]] }] }, { id: "duygular", title: "\u0627\u0644\u0645\u0634\u0627\u0639\u0631 \u0648\u0627\u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "Mutluyum.", ar: "\u0623\u0646\u0627 \u0633\u0639\u064A\u062F / \u0633\u0639\u064A\u062F\u0629" }, { text: "\xDCzg\xFCn\xFCm.", ar: "\u0623\u0646\u0627 \u062D\u0632\u064A\u0646 / \u062D\u0632\u064A\u0646\u0629" }, { text: "A\xE7\u0131m.", ar: "\u0623\u0646\u0627 \u062C\u0627\u0626\u0639 / \u062C\u0627\u0626\u0639\u0629" }, { text: "Susad\u0131m.", ar: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646 / \u0639\u0637\u0634\u0627\u0646\u0629" }, { text: "Yorgunum.", ar: "\u0623\u0646\u0627 \u0645\u062A\u0639\u0628 / \u0645\u062A\u0639\u0628\u0629" }, { text: "Yard\u0131ma ihtiyac\u0131m var.", ar: "\u0623\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u0629" }], sentence: "Yard\u0131ma ihtiyac\u0131m var.", meaning: "\u0623\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0645\u0633\u0627\u0639\u062F\u0629.", note: "\u0647\u0630\u0647 \u0627\u0644\u0639\u0628\u0627\u0631\u0627\u062A \u0644\u0627 \u062A\u062A\u063A\u064A\u0631 \u0628\u062D\u0633\u0628 \u062C\u0646\u0633 \u0627\u0644\u0645\u062A\u0643\u0644\u0645. \u0646\u062D\u0641\u0638 \u0643\u0644 \u062A\u0639\u0628\u064A\u0631 \u0643\u0627\u0645\u0644\u064B\u0627.", scenes: [] }, { id: "hobi", title: "\u062F\u0639\u0648\u0629 \u0644\u0644\u0639\u0628", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "resim \xE7izmek", ar: "\u064A\u0631\u0633\u0645\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }, { text: "kitap okumak", ar: "\u064A\u0642\u0631\u0623 \u0643\u062A\u0627\u0628\u064B\u0627\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }, { text: "top oynamak", ar: "\u064A\u0644\u0639\u0628 \u0628\u0627\u0644\u0643\u0631\u0629\u060C \u0627\u0644\u0645\u0635\u062F\u0631", art: "ball" }, { text: "bisiklete binmek", ar: "\u064A\u0631\u0643\u0628 \u062F\u0631\u0627\u062C\u0629\u060C \u0627\u0644\u0645\u0635\u062F\u0631", art: "bike" }, { text: "m\xFCzik dinlemek", ar: "\u064A\u0633\u062A\u0645\u0639 \u0644\u0644\u0645\u0648\u0633\u064A\u0642\u0649\u060C \u0627\u0644\u0645\u0635\u062F\u0631" }, { text: "Birlikte oynayal\u0131m m\u0131?", ar: "\u0647\u0644 \u0646\u0644\u0639\u0628 \u0645\u0639\u064B\u0627\u061F" }], sentence: "Birlikte oynayal\u0131m m\u0131?", meaning: "\u0647\u0644 \u0646\u0644\u0639\u0628 \u0645\u0639\u064B\u0627\u061F", note: "m\u0131 \u0623\u062F\u0627\u0629 \u0633\u0624\u0627\u0644 \u0645\u0646\u0641\u0635\u0644\u0629 \u0647\u0646\u0627. \u0627\u0644\u0645\u0635\u062F\u0631 \u064A\u062E\u062A\u0644\u0641 \u0639\u0646 \u0635\u064A\u063A\u0629 \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D oynayal\u0131m.", scenes: [] }, { id: "kutlama", title: "\u0627\u062D\u062A\u0641\u0627\u0644 \u0625\u0632\u0645\u064A\u0631 \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0631\u062D\u0644\u0629", goal: "\u062A\u0642\u0631\u0623 \u0648\u062A\u0633\u0645\u0639 \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0642\u0635\u0629 \u0648\u062A\u0633\u062A\u062E\u062F\u0645\u0647\u0627 \u0641\u064A \u0646\u0634\u0627\u0637 \u0645\u0635\u0648\u0631.", items: [{ text: "on bir", ar: "\u0661\u0661" }, { text: "on iki", ar: "\u0661\u0662" }, { text: "on \xFC\xE7", ar: "\u0661\u0663" }, { text: "on d\xF6rt", ar: "\u0661\u0664" }, { text: "on be\u015F", ar: "\u0661\u0665" }, { text: "on alt\u0131", ar: "\u0661\u0666" }, { text: "on yedi", ar: "\u0661\u0667" }, { text: "on sekiz", ar: "\u0661\u0668" }, { text: "on dokuz", ar: "\u0661\u0669" }, { text: "yirmi", ar: "\u0662\u0660" }], sentence: "Yirmi kalem var.", meaning: "\u064A\u0648\u062C\u062F \u0639\u0634\u0631\u0648\u0646 \u0642\u0644\u0645\u064B\u0627.", note: "\u0628\u0639\u062F \u0627\u0644\u0639\u062F\u062F \u064A\u0623\u062A\u064A \u0627\u0644\u0627\u0633\u0645 \u0645\u0641\u0631\u062F\u064B\u0627 \u0647\u0646\u0627: yirmi kalem\u060C \u0644\u0627 \u0646\u0636\u064A\u0641 \u062C\u0645\u0639\u064B\u0627 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627. \u0647\u0630\u0647 \u0645\u0645\u0627\u0631\u0633\u0629 \u062A\u0645\u0647\u064A\u062F\u064A\u0629 \u0644\u0627 \u0634\u0647\u0627\u062F\u0629 \u0645\u0633\u062A\u0648\u0649.", scenes: [{ type: "count", prompt: "on iki y\u0131ld\u0131z", answer: "12", limit: 20 }, { type: "count", prompt: "yirmi y\u0131ld\u0131z", answer: "20", limit: 20 }] }] }] }, alphabet: [["A", "a", "ar\u0131", "\u0646\u062D\u0644\u0629", "bee"], ["B", "b", "bal\u0131k", "\u0633\u0645\u0643\u0629", "fish"], ["C", "c", "civciv", "\u0643\u062A\u0643\u0648\u062A\u060C C \u0635\u0648\u062A \u0642\u0631\u064A\u0628 \u0645\u0646 \u062C", "chick"], ["\xC7", "\xE7", "\xE7i\xE7ek", "\u0632\u0647\u0631\u0629\u060C \xC7 \u0635\u0648\u062A \u062A\u0634", "flower"], ["D", "d", "defter", "\u0643\u0631\u0627\u0633\u0629", "notebook"], ["E", "e", "elma", "\u062A\u0641\u0627\u062D\u0629", "apple"], ["F", "f", "fil", "\u0641\u064A\u0644", "elephant"], ["G", "g", "g\xFCne\u015F", "\u0634\u0645\u0633\u060C G \u063A\u064A\u0631 \u011E", "sun"], ["\u011E", "\u011F", "da\u011F", "\u062C\u0628\u0644\u060C \u011E \u062F\u0627\u062E\u0644 \u0627\u0644\u0643\u0644\u0645\u0629 \u0648\u0644\u0627 \u062A\u0628\u062F\u0623 \u0628\u0647\u0627 \u0643\u0644\u0645\u0629 \u0623\u0635\u0644\u064A\u0629 \u0634\u0627\u0626\u0639\u0629", "mountain"], ["H", "h", "havu\xE7", "\u062C\u0632\u0631", "carrot"], ["I", "\u0131", "\u0131spanak", "\u0633\u0628\u0627\u0646\u062E\u060C I \u0628\u0644\u0627 \u0646\u0642\u0637\u0629 \u0648\u0635\u063A\u064A\u0631\u0647\u0627 \u0131", "spinach"], ["\u0130", "i", "inek", "\u0628\u0642\u0631\u0629\u060C \u0130 \u0628\u0646\u0642\u0637\u0629 \u0648\u0635\u063A\u064A\u0631\u0647\u0627 i", "cow"], ["J", "j", "jet", "\u0637\u0627\u0626\u0631\u0629 \u0646\u0641\u0627\u062B\u0629\u060C J \u0635\u0648\u062A \u0698", "jet"], ["K", "k", "kedi", "\u0642\u0637", "cat"], ["L", "l", "limon", "\u0644\u064A\u0645\u0648\u0646", "lemon"], ["M", "m", "masa", "\u0637\u0627\u0648\u0644\u0629", "table"], ["N", "n", "nar", "\u0631\u0645\u0627\u0646", "pomegranate"], ["O", "o", "okul", "\u0645\u062F\u0631\u0633\u0629", "school"], ["\xD6", "\xF6", "\xF6rdek", "\u0628\u0637\u0629\u060C \xD6 \u063A\u064A\u0631 O", "duck"], ["P", "p", "pencere", "\u0646\u0627\u0641\u0630\u0629", "window"], ["R", "r", "roket", "\u0635\u0627\u0631\u0648\u062E", "rocket"], ["S", "s", "su", "\u0645\u0627\u0621", "water"], ["\u015E", "\u015F", "\u015Fapka", "\u0642\u0628\u0639\u0629\u060C \u015E \u0635\u0648\u062A \u0634", "hat"], ["T", "t", "top", "\u0643\u0631\u0629", "ball"], ["U", "u", "u\xE7urtma", "\u0637\u0627\u0626\u0631\u0629 \u0648\u0631\u0642\u064A\u0629", "kite"], ["\xDC", "\xFC", "\xFCz\xFCm", "\u0639\u0646\u0628\u060C \xDC \u063A\u064A\u0631 U", "grapes"], ["V", "v", "vazo", "\u0645\u0632\u0647\u0631\u064A\u0629", "vase"], ["Y", "y", "y\u0131ld\u0131z", "\u0646\u062C\u0645\u0629", "star"], ["Z", "z", "z\xFCrafa", "\u0632\u0631\u0627\u0641\u0629", "giraffe"]], numbers: [{ num: 1, en: "bir", ar: "\u0648\u0627\u062D\u062F", emoji: "\u{1F570}\uFE0F", color: "#4CC9F0", gradient: ["#4CC9F0", "#4895EF"] }, { num: 2, en: "iki", ar: "\u0627\u062B\u0646\u0627\u0646", emoji: "\u{1F3A1}", color: "#F72585", gradient: ["#F72585", "#B5179E"] }, { num: 3, en: "\xFC\xE7", ar: "\u062B\u0644\u0627\u062B\u0629", emoji: "\u{1F309}", color: "#7209B7", gradient: ["#7209B7", "#560BAD"] }, { num: 4, en: "d\xF6rt", ar: "\u0623\u0631\u0628\u0639\u0629", emoji: "\u{1F451}", color: "#FFD700", gradient: ["#FFD700", "#FF8C00"] }, { num: 5, en: "be\u015F", ar: "\u062E\u0645\u0633\u0629", emoji: "\u{1F333}", color: "#06D6A0", gradient: ["#06D6A0", "#11998E"] }, { num: 6, en: "alt\u0131", ar: "\u0633\u062A\u0629", emoji: "\u{1F981}", color: "#58CC02", gradient: ["#58CC02", "#2B9348"] }, { num: 7, en: "yedi", ar: "\u0633\u0628\u0639\u0629", emoji: "\u{1F68C}", color: "#FF4D6D", gradient: ["#FF4D6D", "#C70039"] }, { num: 8, en: "sekiz", ar: "\u062B\u0645\u0627\u0646\u064A\u0629", emoji: "\u2615", color: "#FFB703", gradient: ["#FFB703", "#FB8500"] }, { num: 9, en: "dokuz", ar: "\u062A\u0633\u0639\u0629", emoji: "\u{1F3B8}", color: "#8338EC", gradient: ["#8338EC", "#3A0CA3"] }, { num: 10, en: "on", ar: "\u0639\u0634\u0631\u0629", emoji: "\u{1F680}", color: "#3A86C8", gradient: ["#3A86C8", "#00C9FF"] }] } } };

// src/lib/englishAdventure/specialized-manifest.json
var specialized_manifest_default = {
  version: 1,
  note: "Specialized English React phases. Letters stages first (104), then numbers (40). Stage order = component order. index fields are relative to each component block. Not yet a pin input until owner regenerates the catalog.",
  letters: {
    groups: [
      [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      [
        "F",
        "G",
        "H",
        "I",
        "J"
      ],
      [
        "K",
        "L",
        "M",
        "N",
        "O"
      ],
      [
        "P",
        "Q",
        "R",
        "S",
        "T"
      ],
      [
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z"
      ]
    ],
    words: {
      A: "Apple",
      B: "Ball",
      C: "Cat",
      D: "Dog",
      E: "Egg",
      F: "Fish",
      G: "Goat",
      H: "Hat",
      I: "Iguana",
      J: "Juice",
      K: "Kite",
      L: "Lion",
      M: "Monkey",
      N: "Nest",
      O: "Orange",
      P: "Pencil",
      Q: "Queen",
      R: "Rabbit",
      S: "Sun",
      T: "Tiger",
      U: "Umbrella",
      V: "Violin",
      W: "Watch",
      X: "Xylophone",
      Y: "Yo-yo",
      Z: "Zebra"
    }
  },
  numbers: {
    words: {
      "1": "One",
      "2": "Two",
      "3": "Three",
      "4": "Four",
      "5": "Five",
      "6": "Six",
      "7": "Seven",
      "8": "Eight",
      "9": "Nine",
      "10": "Ten"
    }
  },
  stages: [
    {
      id: "en-alpha:A:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "A",
      caseInsensitive: true
    },
    {
      id: "en-alpha:A:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Apple",
      caseInsensitive: true
    },
    {
      id: "en-alpha:A:speech",
      component: "letters",
      kind: "speech",
      expected: "Apple",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:B:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "B",
      caseInsensitive: true
    },
    {
      id: "en-alpha:B:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Ball",
      caseInsensitive: true
    },
    {
      id: "en-alpha:B:speech",
      component: "letters",
      kind: "speech",
      expected: "Ball",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:C:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "C",
      caseInsensitive: true
    },
    {
      id: "en-alpha:C:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Cat",
      caseInsensitive: true
    },
    {
      id: "en-alpha:C:speech",
      component: "letters",
      kind: "speech",
      expected: "Cat",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:D:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "D",
      caseInsensitive: true
    },
    {
      id: "en-alpha:D:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Dog",
      caseInsensitive: true
    },
    {
      id: "en-alpha:D:speech",
      component: "letters",
      kind: "speech",
      expected: "Dog",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:E:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "E",
      caseInsensitive: true
    },
    {
      id: "en-alpha:E:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Egg",
      caseInsensitive: true
    },
    {
      id: "en-alpha:E:speech",
      component: "letters",
      kind: "speech",
      expected: "Egg",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:A:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "A",
      caseInsensitive: true
    },
    {
      id: "en-alpha:B:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "B",
      caseInsensitive: true
    },
    {
      id: "en-alpha:C:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "C",
      caseInsensitive: true
    },
    {
      id: "en-alpha:D:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "D",
      caseInsensitive: true
    },
    {
      id: "en-alpha:E:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "E",
      caseInsensitive: true
    },
    {
      id: "en-alpha:F:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "F",
      caseInsensitive: true
    },
    {
      id: "en-alpha:F:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Fish",
      caseInsensitive: true
    },
    {
      id: "en-alpha:F:speech",
      component: "letters",
      kind: "speech",
      expected: "Fish",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:G:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "G",
      caseInsensitive: true
    },
    {
      id: "en-alpha:G:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Goat",
      caseInsensitive: true
    },
    {
      id: "en-alpha:G:speech",
      component: "letters",
      kind: "speech",
      expected: "Goat",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:H:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "H",
      caseInsensitive: true
    },
    {
      id: "en-alpha:H:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Hat",
      caseInsensitive: true
    },
    {
      id: "en-alpha:H:speech",
      component: "letters",
      kind: "speech",
      expected: "Hat",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:I:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "I",
      caseInsensitive: true
    },
    {
      id: "en-alpha:I:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Iguana",
      caseInsensitive: true
    },
    {
      id: "en-alpha:I:speech",
      component: "letters",
      kind: "speech",
      expected: "Iguana",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:J:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "J",
      caseInsensitive: true
    },
    {
      id: "en-alpha:J:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Juice",
      caseInsensitive: true
    },
    {
      id: "en-alpha:J:speech",
      component: "letters",
      kind: "speech",
      expected: "Juice",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:F:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "F",
      caseInsensitive: true
    },
    {
      id: "en-alpha:G:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "G",
      caseInsensitive: true
    },
    {
      id: "en-alpha:H:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "H",
      caseInsensitive: true
    },
    {
      id: "en-alpha:I:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "I",
      caseInsensitive: true
    },
    {
      id: "en-alpha:J:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "J",
      caseInsensitive: true
    },
    {
      id: "en-alpha:K:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "K",
      caseInsensitive: true
    },
    {
      id: "en-alpha:K:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Kite",
      caseInsensitive: true
    },
    {
      id: "en-alpha:K:speech",
      component: "letters",
      kind: "speech",
      expected: "Kite",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:L:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "L",
      caseInsensitive: true
    },
    {
      id: "en-alpha:L:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Lion",
      caseInsensitive: true
    },
    {
      id: "en-alpha:L:speech",
      component: "letters",
      kind: "speech",
      expected: "Lion",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:M:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "M",
      caseInsensitive: true
    },
    {
      id: "en-alpha:M:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Monkey",
      caseInsensitive: true
    },
    {
      id: "en-alpha:M:speech",
      component: "letters",
      kind: "speech",
      expected: "Monkey",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:N:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "N",
      caseInsensitive: true
    },
    {
      id: "en-alpha:N:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Nest",
      caseInsensitive: true
    },
    {
      id: "en-alpha:N:speech",
      component: "letters",
      kind: "speech",
      expected: "Nest",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:O:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "O",
      caseInsensitive: true
    },
    {
      id: "en-alpha:O:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Orange",
      caseInsensitive: true
    },
    {
      id: "en-alpha:O:speech",
      component: "letters",
      kind: "speech",
      expected: "Orange",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:K:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "K",
      caseInsensitive: true
    },
    {
      id: "en-alpha:L:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "L",
      caseInsensitive: true
    },
    {
      id: "en-alpha:M:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "M",
      caseInsensitive: true
    },
    {
      id: "en-alpha:N:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "N",
      caseInsensitive: true
    },
    {
      id: "en-alpha:O:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "O",
      caseInsensitive: true
    },
    {
      id: "en-alpha:P:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "P",
      caseInsensitive: true
    },
    {
      id: "en-alpha:P:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Pencil",
      caseInsensitive: true
    },
    {
      id: "en-alpha:P:speech",
      component: "letters",
      kind: "speech",
      expected: "Pencil",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:Q:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "Q",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Q:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Queen",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Q:speech",
      component: "letters",
      kind: "speech",
      expected: "Queen",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:R:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "R",
      caseInsensitive: true
    },
    {
      id: "en-alpha:R:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Rabbit",
      caseInsensitive: true
    },
    {
      id: "en-alpha:R:speech",
      component: "letters",
      kind: "speech",
      expected: "Rabbit",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:S:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "S",
      caseInsensitive: true
    },
    {
      id: "en-alpha:S:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Sun",
      caseInsensitive: true
    },
    {
      id: "en-alpha:S:speech",
      component: "letters",
      kind: "speech",
      expected: "Sun",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:T:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "T",
      caseInsensitive: true
    },
    {
      id: "en-alpha:T:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Tiger",
      caseInsensitive: true
    },
    {
      id: "en-alpha:T:speech",
      component: "letters",
      kind: "speech",
      expected: "Tiger",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:P:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "P",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Q:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "Q",
      caseInsensitive: true
    },
    {
      id: "en-alpha:R:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "R",
      caseInsensitive: true
    },
    {
      id: "en-alpha:S:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "S",
      caseInsensitive: true
    },
    {
      id: "en-alpha:T:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "T",
      caseInsensitive: true
    },
    {
      id: "en-alpha:U:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "U",
      caseInsensitive: true
    },
    {
      id: "en-alpha:U:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Umbrella",
      caseInsensitive: true
    },
    {
      id: "en-alpha:U:speech",
      component: "letters",
      kind: "speech",
      expected: "Umbrella",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:V:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "V",
      caseInsensitive: true
    },
    {
      id: "en-alpha:V:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Violin",
      caseInsensitive: true
    },
    {
      id: "en-alpha:V:speech",
      component: "letters",
      kind: "speech",
      expected: "Violin",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:W:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "W",
      caseInsensitive: true
    },
    {
      id: "en-alpha:W:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Watch",
      caseInsensitive: true
    },
    {
      id: "en-alpha:W:speech",
      component: "letters",
      kind: "speech",
      expected: "Watch",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:X:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "X",
      caseInsensitive: true
    },
    {
      id: "en-alpha:X:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Xylophone",
      caseInsensitive: true
    },
    {
      id: "en-alpha:X:speech",
      component: "letters",
      kind: "speech",
      expected: "Xylophone",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:Y:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "Y",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Y:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Yo-yo",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Y:speech",
      component: "letters",
      kind: "speech",
      expected: "Yo-yo",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:Z:letter",
      component: "letters",
      kind: "en-alpha-letter",
      expected: "Z",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Z:word",
      component: "letters",
      kind: "en-alpha-word",
      expected: "Zebra",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Z:speech",
      component: "letters",
      kind: "speech",
      expected: "Zebra",
      caseInsensitive: true,
      technicalSkip: true
    },
    {
      id: "en-alpha:U:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "U",
      caseInsensitive: true
    },
    {
      id: "en-alpha:V:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "V",
      caseInsensitive: true
    },
    {
      id: "en-alpha:W:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "W",
      caseInsensitive: true
    },
    {
      id: "en-alpha:X:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "X",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Y:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "Y",
      caseInsensitive: true
    },
    {
      id: "en-alpha:Z:find",
      component: "letters",
      kind: "en-alpha-find",
      expected: "Z",
      caseInsensitive: true
    },
    {
      id: "en-number:1:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "1"
    },
    {
      id: "en-number:1:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "One",
      caseInsensitive: true
    },
    {
      id: "en-number:1:speech",
      component: "numbers",
      kind: "speech",
      expected: "One",
      technicalSkip: true
    },
    {
      id: "en-number:2:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "2"
    },
    {
      id: "en-number:2:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Two",
      caseInsensitive: true
    },
    {
      id: "en-number:2:speech",
      component: "numbers",
      kind: "speech",
      expected: "Two",
      technicalSkip: true
    },
    {
      id: "en-number:3:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "3"
    },
    {
      id: "en-number:3:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Three",
      caseInsensitive: true
    },
    {
      id: "en-number:3:speech",
      component: "numbers",
      kind: "speech",
      expected: "Three",
      technicalSkip: true
    },
    {
      id: "en-number:4:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "4"
    },
    {
      id: "en-number:4:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Four",
      caseInsensitive: true
    },
    {
      id: "en-number:4:speech",
      component: "numbers",
      kind: "speech",
      expected: "Four",
      technicalSkip: true
    },
    {
      id: "en-number:5:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "5"
    },
    {
      id: "en-number:5:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Five",
      caseInsensitive: true
    },
    {
      id: "en-number:5:speech",
      component: "numbers",
      kind: "speech",
      expected: "Five",
      technicalSkip: true
    },
    {
      id: "en-number:1:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "1"
    },
    {
      id: "en-number:2:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "2"
    },
    {
      id: "en-number:3:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "3"
    },
    {
      id: "en-number:4:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "4"
    },
    {
      id: "en-number:5:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "5"
    },
    {
      id: "en-number:6:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "6"
    },
    {
      id: "en-number:6:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Six",
      caseInsensitive: true
    },
    {
      id: "en-number:6:speech",
      component: "numbers",
      kind: "speech",
      expected: "Six",
      technicalSkip: true
    },
    {
      id: "en-number:7:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "7"
    },
    {
      id: "en-number:7:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Seven",
      caseInsensitive: true
    },
    {
      id: "en-number:7:speech",
      component: "numbers",
      kind: "speech",
      expected: "Seven",
      technicalSkip: true
    },
    {
      id: "en-number:8:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "8"
    },
    {
      id: "en-number:8:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Eight",
      caseInsensitive: true
    },
    {
      id: "en-number:8:speech",
      component: "numbers",
      kind: "speech",
      expected: "Eight",
      technicalSkip: true
    },
    {
      id: "en-number:9:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "9"
    },
    {
      id: "en-number:9:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Nine",
      caseInsensitive: true
    },
    {
      id: "en-number:9:speech",
      component: "numbers",
      kind: "speech",
      expected: "Nine",
      technicalSkip: true
    },
    {
      id: "en-number:10:listen",
      component: "numbers",
      kind: "en-number-listen",
      expected: "10"
    },
    {
      id: "en-number:10:write",
      component: "numbers",
      kind: "en-number-write",
      expected: "Ten",
      caseInsensitive: true
    },
    {
      id: "en-number:10:speech",
      component: "numbers",
      kind: "speech",
      expected: "Ten",
      technicalSkip: true
    },
    {
      id: "en-number:6:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "6"
    },
    {
      id: "en-number:7:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "7"
    },
    {
      id: "en-number:8:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "8"
    },
    {
      id: "en-number:9:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "9"
    },
    {
      id: "en-number:10:find",
      component: "numbers",
      kind: "en-number-find",
      expected: "10"
    }
  ],
  resume: [
    {
      index: 0,
      id: "en-alpha:A:letter",
      component: "letters",
      group: 0,
      letterIdx: 0,
      phase: "learn-letter"
    },
    {
      index: 1,
      id: "en-alpha:A:word",
      component: "letters",
      group: 0,
      letterIdx: 0,
      phase: "learn-word"
    },
    {
      index: 2,
      id: "en-alpha:A:speech",
      component: "letters",
      group: 0,
      letterIdx: 0,
      phase: "speak-word"
    },
    {
      index: 3,
      id: "en-alpha:B:letter",
      component: "letters",
      group: 0,
      letterIdx: 1,
      phase: "learn-letter"
    },
    {
      index: 4,
      id: "en-alpha:B:word",
      component: "letters",
      group: 0,
      letterIdx: 1,
      phase: "learn-word"
    },
    {
      index: 5,
      id: "en-alpha:B:speech",
      component: "letters",
      group: 0,
      letterIdx: 1,
      phase: "speak-word"
    },
    {
      index: 6,
      id: "en-alpha:C:letter",
      component: "letters",
      group: 0,
      letterIdx: 2,
      phase: "learn-letter"
    },
    {
      index: 7,
      id: "en-alpha:C:word",
      component: "letters",
      group: 0,
      letterIdx: 2,
      phase: "learn-word"
    },
    {
      index: 8,
      id: "en-alpha:C:speech",
      component: "letters",
      group: 0,
      letterIdx: 2,
      phase: "speak-word"
    },
    {
      index: 9,
      id: "en-alpha:D:letter",
      component: "letters",
      group: 0,
      letterIdx: 3,
      phase: "learn-letter"
    },
    {
      index: 10,
      id: "en-alpha:D:word",
      component: "letters",
      group: 0,
      letterIdx: 3,
      phase: "learn-word"
    },
    {
      index: 11,
      id: "en-alpha:D:speech",
      component: "letters",
      group: 0,
      letterIdx: 3,
      phase: "speak-word"
    },
    {
      index: 12,
      id: "en-alpha:E:letter",
      component: "letters",
      group: 0,
      letterIdx: 4,
      phase: "learn-letter"
    },
    {
      index: 13,
      id: "en-alpha:E:word",
      component: "letters",
      group: 0,
      letterIdx: 4,
      phase: "learn-word"
    },
    {
      index: 14,
      id: "en-alpha:E:speech",
      component: "letters",
      group: 0,
      letterIdx: 4,
      phase: "speak-word"
    },
    {
      index: 15,
      id: "en-alpha:A:find",
      component: "letters",
      group: 0,
      phase: "test",
      testIdx: 0
    },
    {
      index: 16,
      id: "en-alpha:B:find",
      component: "letters",
      group: 0,
      phase: "test",
      testIdx: 1
    },
    {
      index: 17,
      id: "en-alpha:C:find",
      component: "letters",
      group: 0,
      phase: "test",
      testIdx: 2
    },
    {
      index: 18,
      id: "en-alpha:D:find",
      component: "letters",
      group: 0,
      phase: "test",
      testIdx: 3
    },
    {
      index: 19,
      id: "en-alpha:E:find",
      component: "letters",
      group: 0,
      phase: "test",
      testIdx: 4
    },
    {
      index: 20,
      id: "en-alpha:F:letter",
      component: "letters",
      group: 1,
      letterIdx: 0,
      phase: "learn-letter"
    },
    {
      index: 21,
      id: "en-alpha:F:word",
      component: "letters",
      group: 1,
      letterIdx: 0,
      phase: "learn-word"
    },
    {
      index: 22,
      id: "en-alpha:F:speech",
      component: "letters",
      group: 1,
      letterIdx: 0,
      phase: "speak-word"
    },
    {
      index: 23,
      id: "en-alpha:G:letter",
      component: "letters",
      group: 1,
      letterIdx: 1,
      phase: "learn-letter"
    },
    {
      index: 24,
      id: "en-alpha:G:word",
      component: "letters",
      group: 1,
      letterIdx: 1,
      phase: "learn-word"
    },
    {
      index: 25,
      id: "en-alpha:G:speech",
      component: "letters",
      group: 1,
      letterIdx: 1,
      phase: "speak-word"
    },
    {
      index: 26,
      id: "en-alpha:H:letter",
      component: "letters",
      group: 1,
      letterIdx: 2,
      phase: "learn-letter"
    },
    {
      index: 27,
      id: "en-alpha:H:word",
      component: "letters",
      group: 1,
      letterIdx: 2,
      phase: "learn-word"
    },
    {
      index: 28,
      id: "en-alpha:H:speech",
      component: "letters",
      group: 1,
      letterIdx: 2,
      phase: "speak-word"
    },
    {
      index: 29,
      id: "en-alpha:I:letter",
      component: "letters",
      group: 1,
      letterIdx: 3,
      phase: "learn-letter"
    },
    {
      index: 30,
      id: "en-alpha:I:word",
      component: "letters",
      group: 1,
      letterIdx: 3,
      phase: "learn-word"
    },
    {
      index: 31,
      id: "en-alpha:I:speech",
      component: "letters",
      group: 1,
      letterIdx: 3,
      phase: "speak-word"
    },
    {
      index: 32,
      id: "en-alpha:J:letter",
      component: "letters",
      group: 1,
      letterIdx: 4,
      phase: "learn-letter"
    },
    {
      index: 33,
      id: "en-alpha:J:word",
      component: "letters",
      group: 1,
      letterIdx: 4,
      phase: "learn-word"
    },
    {
      index: 34,
      id: "en-alpha:J:speech",
      component: "letters",
      group: 1,
      letterIdx: 4,
      phase: "speak-word"
    },
    {
      index: 35,
      id: "en-alpha:F:find",
      component: "letters",
      group: 1,
      phase: "test",
      testIdx: 0
    },
    {
      index: 36,
      id: "en-alpha:G:find",
      component: "letters",
      group: 1,
      phase: "test",
      testIdx: 1
    },
    {
      index: 37,
      id: "en-alpha:H:find",
      component: "letters",
      group: 1,
      phase: "test",
      testIdx: 2
    },
    {
      index: 38,
      id: "en-alpha:I:find",
      component: "letters",
      group: 1,
      phase: "test",
      testIdx: 3
    },
    {
      index: 39,
      id: "en-alpha:J:find",
      component: "letters",
      group: 1,
      phase: "test",
      testIdx: 4
    },
    {
      index: 40,
      id: "en-alpha:K:letter",
      component: "letters",
      group: 2,
      letterIdx: 0,
      phase: "learn-letter"
    },
    {
      index: 41,
      id: "en-alpha:K:word",
      component: "letters",
      group: 2,
      letterIdx: 0,
      phase: "learn-word"
    },
    {
      index: 42,
      id: "en-alpha:K:speech",
      component: "letters",
      group: 2,
      letterIdx: 0,
      phase: "speak-word"
    },
    {
      index: 43,
      id: "en-alpha:L:letter",
      component: "letters",
      group: 2,
      letterIdx: 1,
      phase: "learn-letter"
    },
    {
      index: 44,
      id: "en-alpha:L:word",
      component: "letters",
      group: 2,
      letterIdx: 1,
      phase: "learn-word"
    },
    {
      index: 45,
      id: "en-alpha:L:speech",
      component: "letters",
      group: 2,
      letterIdx: 1,
      phase: "speak-word"
    },
    {
      index: 46,
      id: "en-alpha:M:letter",
      component: "letters",
      group: 2,
      letterIdx: 2,
      phase: "learn-letter"
    },
    {
      index: 47,
      id: "en-alpha:M:word",
      component: "letters",
      group: 2,
      letterIdx: 2,
      phase: "learn-word"
    },
    {
      index: 48,
      id: "en-alpha:M:speech",
      component: "letters",
      group: 2,
      letterIdx: 2,
      phase: "speak-word"
    },
    {
      index: 49,
      id: "en-alpha:N:letter",
      component: "letters",
      group: 2,
      letterIdx: 3,
      phase: "learn-letter"
    },
    {
      index: 50,
      id: "en-alpha:N:word",
      component: "letters",
      group: 2,
      letterIdx: 3,
      phase: "learn-word"
    },
    {
      index: 51,
      id: "en-alpha:N:speech",
      component: "letters",
      group: 2,
      letterIdx: 3,
      phase: "speak-word"
    },
    {
      index: 52,
      id: "en-alpha:O:letter",
      component: "letters",
      group: 2,
      letterIdx: 4,
      phase: "learn-letter"
    },
    {
      index: 53,
      id: "en-alpha:O:word",
      component: "letters",
      group: 2,
      letterIdx: 4,
      phase: "learn-word"
    },
    {
      index: 54,
      id: "en-alpha:O:speech",
      component: "letters",
      group: 2,
      letterIdx: 4,
      phase: "speak-word"
    },
    {
      index: 55,
      id: "en-alpha:K:find",
      component: "letters",
      group: 2,
      phase: "test",
      testIdx: 0
    },
    {
      index: 56,
      id: "en-alpha:L:find",
      component: "letters",
      group: 2,
      phase: "test",
      testIdx: 1
    },
    {
      index: 57,
      id: "en-alpha:M:find",
      component: "letters",
      group: 2,
      phase: "test",
      testIdx: 2
    },
    {
      index: 58,
      id: "en-alpha:N:find",
      component: "letters",
      group: 2,
      phase: "test",
      testIdx: 3
    },
    {
      index: 59,
      id: "en-alpha:O:find",
      component: "letters",
      group: 2,
      phase: "test",
      testIdx: 4
    },
    {
      index: 60,
      id: "en-alpha:P:letter",
      component: "letters",
      group: 3,
      letterIdx: 0,
      phase: "learn-letter"
    },
    {
      index: 61,
      id: "en-alpha:P:word",
      component: "letters",
      group: 3,
      letterIdx: 0,
      phase: "learn-word"
    },
    {
      index: 62,
      id: "en-alpha:P:speech",
      component: "letters",
      group: 3,
      letterIdx: 0,
      phase: "speak-word"
    },
    {
      index: 63,
      id: "en-alpha:Q:letter",
      component: "letters",
      group: 3,
      letterIdx: 1,
      phase: "learn-letter"
    },
    {
      index: 64,
      id: "en-alpha:Q:word",
      component: "letters",
      group: 3,
      letterIdx: 1,
      phase: "learn-word"
    },
    {
      index: 65,
      id: "en-alpha:Q:speech",
      component: "letters",
      group: 3,
      letterIdx: 1,
      phase: "speak-word"
    },
    {
      index: 66,
      id: "en-alpha:R:letter",
      component: "letters",
      group: 3,
      letterIdx: 2,
      phase: "learn-letter"
    },
    {
      index: 67,
      id: "en-alpha:R:word",
      component: "letters",
      group: 3,
      letterIdx: 2,
      phase: "learn-word"
    },
    {
      index: 68,
      id: "en-alpha:R:speech",
      component: "letters",
      group: 3,
      letterIdx: 2,
      phase: "speak-word"
    },
    {
      index: 69,
      id: "en-alpha:S:letter",
      component: "letters",
      group: 3,
      letterIdx: 3,
      phase: "learn-letter"
    },
    {
      index: 70,
      id: "en-alpha:S:word",
      component: "letters",
      group: 3,
      letterIdx: 3,
      phase: "learn-word"
    },
    {
      index: 71,
      id: "en-alpha:S:speech",
      component: "letters",
      group: 3,
      letterIdx: 3,
      phase: "speak-word"
    },
    {
      index: 72,
      id: "en-alpha:T:letter",
      component: "letters",
      group: 3,
      letterIdx: 4,
      phase: "learn-letter"
    },
    {
      index: 73,
      id: "en-alpha:T:word",
      component: "letters",
      group: 3,
      letterIdx: 4,
      phase: "learn-word"
    },
    {
      index: 74,
      id: "en-alpha:T:speech",
      component: "letters",
      group: 3,
      letterIdx: 4,
      phase: "speak-word"
    },
    {
      index: 75,
      id: "en-alpha:P:find",
      component: "letters",
      group: 3,
      phase: "test",
      testIdx: 0
    },
    {
      index: 76,
      id: "en-alpha:Q:find",
      component: "letters",
      group: 3,
      phase: "test",
      testIdx: 1
    },
    {
      index: 77,
      id: "en-alpha:R:find",
      component: "letters",
      group: 3,
      phase: "test",
      testIdx: 2
    },
    {
      index: 78,
      id: "en-alpha:S:find",
      component: "letters",
      group: 3,
      phase: "test",
      testIdx: 3
    },
    {
      index: 79,
      id: "en-alpha:T:find",
      component: "letters",
      group: 3,
      phase: "test",
      testIdx: 4
    },
    {
      index: 80,
      id: "en-alpha:U:letter",
      component: "letters",
      group: 4,
      letterIdx: 0,
      phase: "learn-letter"
    },
    {
      index: 81,
      id: "en-alpha:U:word",
      component: "letters",
      group: 4,
      letterIdx: 0,
      phase: "learn-word"
    },
    {
      index: 82,
      id: "en-alpha:U:speech",
      component: "letters",
      group: 4,
      letterIdx: 0,
      phase: "speak-word"
    },
    {
      index: 83,
      id: "en-alpha:V:letter",
      component: "letters",
      group: 4,
      letterIdx: 1,
      phase: "learn-letter"
    },
    {
      index: 84,
      id: "en-alpha:V:word",
      component: "letters",
      group: 4,
      letterIdx: 1,
      phase: "learn-word"
    },
    {
      index: 85,
      id: "en-alpha:V:speech",
      component: "letters",
      group: 4,
      letterIdx: 1,
      phase: "speak-word"
    },
    {
      index: 86,
      id: "en-alpha:W:letter",
      component: "letters",
      group: 4,
      letterIdx: 2,
      phase: "learn-letter"
    },
    {
      index: 87,
      id: "en-alpha:W:word",
      component: "letters",
      group: 4,
      letterIdx: 2,
      phase: "learn-word"
    },
    {
      index: 88,
      id: "en-alpha:W:speech",
      component: "letters",
      group: 4,
      letterIdx: 2,
      phase: "speak-word"
    },
    {
      index: 89,
      id: "en-alpha:X:letter",
      component: "letters",
      group: 4,
      letterIdx: 3,
      phase: "learn-letter"
    },
    {
      index: 90,
      id: "en-alpha:X:word",
      component: "letters",
      group: 4,
      letterIdx: 3,
      phase: "learn-word"
    },
    {
      index: 91,
      id: "en-alpha:X:speech",
      component: "letters",
      group: 4,
      letterIdx: 3,
      phase: "speak-word"
    },
    {
      index: 92,
      id: "en-alpha:Y:letter",
      component: "letters",
      group: 4,
      letterIdx: 4,
      phase: "learn-letter"
    },
    {
      index: 93,
      id: "en-alpha:Y:word",
      component: "letters",
      group: 4,
      letterIdx: 4,
      phase: "learn-word"
    },
    {
      index: 94,
      id: "en-alpha:Y:speech",
      component: "letters",
      group: 4,
      letterIdx: 4,
      phase: "speak-word"
    },
    {
      index: 95,
      id: "en-alpha:Z:letter",
      component: "letters",
      group: 4,
      letterIdx: 5,
      phase: "learn-letter"
    },
    {
      index: 96,
      id: "en-alpha:Z:word",
      component: "letters",
      group: 4,
      letterIdx: 5,
      phase: "learn-word"
    },
    {
      index: 97,
      id: "en-alpha:Z:speech",
      component: "letters",
      group: 4,
      letterIdx: 5,
      phase: "speak-word"
    },
    {
      index: 98,
      id: "en-alpha:U:find",
      component: "letters",
      group: 4,
      phase: "test",
      testIdx: 0
    },
    {
      index: 99,
      id: "en-alpha:V:find",
      component: "letters",
      group: 4,
      phase: "test",
      testIdx: 1
    },
    {
      index: 100,
      id: "en-alpha:W:find",
      component: "letters",
      group: 4,
      phase: "test",
      testIdx: 2
    },
    {
      index: 101,
      id: "en-alpha:X:find",
      component: "letters",
      group: 4,
      phase: "test",
      testIdx: 3
    },
    {
      index: 102,
      id: "en-alpha:Y:find",
      component: "letters",
      group: 4,
      phase: "test",
      testIdx: 4
    },
    {
      index: 103,
      id: "en-alpha:Z:find",
      component: "letters",
      group: 4,
      phase: "test",
      testIdx: 5
    },
    {
      index: 0,
      id: "en-number:1:listen",
      component: "numbers",
      group: 0,
      numIdx: 0,
      phase: "listen"
    },
    {
      index: 1,
      id: "en-number:1:write",
      component: "numbers",
      group: 0,
      numIdx: 0,
      phase: "write"
    },
    {
      index: 2,
      id: "en-number:1:speech",
      component: "numbers",
      group: 0,
      numIdx: 0,
      phase: "speak"
    },
    {
      index: 3,
      id: "en-number:2:listen",
      component: "numbers",
      group: 0,
      numIdx: 1,
      phase: "listen"
    },
    {
      index: 4,
      id: "en-number:2:write",
      component: "numbers",
      group: 0,
      numIdx: 1,
      phase: "write"
    },
    {
      index: 5,
      id: "en-number:2:speech",
      component: "numbers",
      group: 0,
      numIdx: 1,
      phase: "speak"
    },
    {
      index: 6,
      id: "en-number:3:listen",
      component: "numbers",
      group: 0,
      numIdx: 2,
      phase: "listen"
    },
    {
      index: 7,
      id: "en-number:3:write",
      component: "numbers",
      group: 0,
      numIdx: 2,
      phase: "write"
    },
    {
      index: 8,
      id: "en-number:3:speech",
      component: "numbers",
      group: 0,
      numIdx: 2,
      phase: "speak"
    },
    {
      index: 9,
      id: "en-number:4:listen",
      component: "numbers",
      group: 0,
      numIdx: 3,
      phase: "listen"
    },
    {
      index: 10,
      id: "en-number:4:write",
      component: "numbers",
      group: 0,
      numIdx: 3,
      phase: "write"
    },
    {
      index: 11,
      id: "en-number:4:speech",
      component: "numbers",
      group: 0,
      numIdx: 3,
      phase: "speak"
    },
    {
      index: 12,
      id: "en-number:5:listen",
      component: "numbers",
      group: 0,
      numIdx: 4,
      phase: "listen"
    },
    {
      index: 13,
      id: "en-number:5:write",
      component: "numbers",
      group: 0,
      numIdx: 4,
      phase: "write"
    },
    {
      index: 14,
      id: "en-number:5:speech",
      component: "numbers",
      group: 0,
      numIdx: 4,
      phase: "speak"
    },
    {
      index: 15,
      id: "en-number:1:find",
      component: "numbers",
      group: 0,
      phase: "test",
      testIdx: 0
    },
    {
      index: 16,
      id: "en-number:2:find",
      component: "numbers",
      group: 0,
      phase: "test",
      testIdx: 1
    },
    {
      index: 17,
      id: "en-number:3:find",
      component: "numbers",
      group: 0,
      phase: "test",
      testIdx: 2
    },
    {
      index: 18,
      id: "en-number:4:find",
      component: "numbers",
      group: 0,
      phase: "test",
      testIdx: 3
    },
    {
      index: 19,
      id: "en-number:5:find",
      component: "numbers",
      group: 0,
      phase: "test",
      testIdx: 4
    },
    {
      index: 20,
      id: "en-number:6:listen",
      component: "numbers",
      group: 1,
      numIdx: 0,
      phase: "listen"
    },
    {
      index: 21,
      id: "en-number:6:write",
      component: "numbers",
      group: 1,
      numIdx: 0,
      phase: "write"
    },
    {
      index: 22,
      id: "en-number:6:speech",
      component: "numbers",
      group: 1,
      numIdx: 0,
      phase: "speak"
    },
    {
      index: 23,
      id: "en-number:7:listen",
      component: "numbers",
      group: 1,
      numIdx: 1,
      phase: "listen"
    },
    {
      index: 24,
      id: "en-number:7:write",
      component: "numbers",
      group: 1,
      numIdx: 1,
      phase: "write"
    },
    {
      index: 25,
      id: "en-number:7:speech",
      component: "numbers",
      group: 1,
      numIdx: 1,
      phase: "speak"
    },
    {
      index: 26,
      id: "en-number:8:listen",
      component: "numbers",
      group: 1,
      numIdx: 2,
      phase: "listen"
    },
    {
      index: 27,
      id: "en-number:8:write",
      component: "numbers",
      group: 1,
      numIdx: 2,
      phase: "write"
    },
    {
      index: 28,
      id: "en-number:8:speech",
      component: "numbers",
      group: 1,
      numIdx: 2,
      phase: "speak"
    },
    {
      index: 29,
      id: "en-number:9:listen",
      component: "numbers",
      group: 1,
      numIdx: 3,
      phase: "listen"
    },
    {
      index: 30,
      id: "en-number:9:write",
      component: "numbers",
      group: 1,
      numIdx: 3,
      phase: "write"
    },
    {
      index: 31,
      id: "en-number:9:speech",
      component: "numbers",
      group: 1,
      numIdx: 3,
      phase: "speak"
    },
    {
      index: 32,
      id: "en-number:10:listen",
      component: "numbers",
      group: 1,
      numIdx: 4,
      phase: "listen"
    },
    {
      index: 33,
      id: "en-number:10:write",
      component: "numbers",
      group: 1,
      numIdx: 4,
      phase: "write"
    },
    {
      index: 34,
      id: "en-number:10:speech",
      component: "numbers",
      group: 1,
      numIdx: 4,
      phase: "speak"
    },
    {
      index: 35,
      id: "en-number:6:find",
      component: "numbers",
      group: 1,
      phase: "test",
      testIdx: 0
    },
    {
      index: 36,
      id: "en-number:7:find",
      component: "numbers",
      group: 1,
      phase: "test",
      testIdx: 1
    },
    {
      index: 37,
      id: "en-number:8:find",
      component: "numbers",
      group: 1,
      phase: "test",
      testIdx: 2
    },
    {
      index: 38,
      id: "en-number:9:find",
      component: "numbers",
      group: 1,
      phase: "test",
      testIdx: 3
    },
    {
      index: 39,
      id: "en-number:10:find",
      component: "numbers",
      group: 1,
      phase: "test",
      testIdx: 4
    }
  ]
};

// src/lib/languageAdventure/engine.mjs
function activitiesFor(course, mapIndex, lessonIndex) {
  const map = course.maps[mapIndex], lesson = map?.lessons[lessonIndex];
  if (!lesson) return [];
  const tasks = [];
  const add = (t) => tasks.push({ id: lesson.id + "-" + tasks.length, ...t });
  lesson.items.forEach((item, i) => {
    const others = lesson.items.filter((_, j) => i !== j);
    const pool = [item, ...others.slice(0, 2)];
    const offset = i % pool.length;
    const options = pool.slice(offset).concat(pool.slice(0, offset));
    add({ type: item.art ? "picture" : "meaning", prompt: item.ar, answer: item.text, options: options.map((x) => x.text), art: item.art || null, review: false });
  });
  for (const scene of lesson.scenes || []) add({ ...scene, review: false });
  add({ type: "order", prompt: lesson.meaning, answer: lesson.sentence, words: lesson.sentence.split(" ").map((word, i) => ({ word, id: i })).reverse(), review: false });
  if (mapIndex === 0 && lessonIndex === 0) {
    Array.from(course.alphabet).forEach((letter, i, letters) => add({ type: "letter", prompt: letter, answer: letter.toLowerCase(), options: [letter.toLowerCase(), letters[(i + 3) % letters.length].toLowerCase(), letters[(i + 7) % letters.length].toLowerCase()].sort(), review: false }));
  }
  if (lessonIndex === 4) {
    const pool = map.lessons.flatMap((l) => l.items);
    for (let i = 0; i < Math.min(10, pool.length); i++) {
      const item = pool[Math.floor(i * pool.length / 10)];
      const distractors = pool.filter((x) => x.text !== item.text).slice(i, i + 2);
      if (distractors.length < 2) continue;
      const options = [...distractors.map((x) => x.text), item.text];
      const offset = i % 3;
      add({ type: "review", prompt: item.ar, answer: item.text, options: options.slice(offset).concat(options.slice(0, offset)), review: true });
    }
  }
  return tasks;
}

// src/lib/adventure/plan.ts
var catalogVersion = catalog_default.version;
var semanticHash = catalog_default.semanticHash;
var languages = ["en", "fr", "it", "ru", "zh", "ja", "tr"];
function alphaStages(lang, rows) {
  const result = [];
  const sizes = { fr: [5, 5, 5, 5, 6], it: [5, 5, 5, 5, 1, 5], ru: [5, 5, 5, 5, 5, 5, 3], zh: Array(8).fill(5), ja: [5, 5, 5, 5, 5, 5, 5, 5, 5, 1], tr: [5, 5, 5, 5, 5, 4] };
  let offset = 0;
  for (const size of sizes[lang]) {
    const group = rows.slice(offset, offset + size);
    group.forEach((r, j) => {
      const i = offset + j;
      const word = lang === "ja" ? r[3] : lang === "tr" ? r[2] : r[1];
      const symbol = lang === "ja" || lang === "tr" ? r[1] : r[0];
      result.push({ id: `alpha:${i}:symbol`, kind: "alphabet-symbol", expected: symbol, ...["fr", "it", "ru"].includes(lang) ? { caseLocale: lang } : {} }, { id: `alpha:${i}:word`, kind: "alphabet-word", expected: word, ...["fr", "it", "ru"].includes(lang) ? { caseLocale: lang } : {} }, { id: `alpha:${i}:speech`, kind: "speech", expected: word, technicalSkip: true });
    });
    group.forEach((r, j) => result.push({ id: `alpha:search:${offset + j}`, kind: "alphabet-search", expected: lang === "ja" ? r[3] : lang === "tr" ? r[2] : r[1] }));
    offset += size;
  }
  return result;
}
function numbersStages(rows, locale) {
  const a = [];
  for (let g = 0; g < 2; g++) {
    for (const n of rows.slice(g * 5, g * 5 + 5)) {
      a.push({ id: `number:${n.num}:listen`, kind: "number-listen", expected: String(n.num) }, { id: `number:${n.num}:write`, kind: "number-write", expected: n.en, caseLocale: locale }, { id: `number:${n.num}:speech`, kind: "speech", expected: n.en, technicalSkip: true });
    }
    for (const n of rows.slice(g * 5, g * 5 + 5)) a.push({ id: `number:${n.num}:search`, kind: "number-search", expected: String(n.num) });
  }
  return a;
}
var plans = languages.flatMap((language) => {
  const data = catalog_default.data[language];
  const maps = language === "en" ? data.maps : data.course.maps.map((m) => m.lessons);
  return maps.flatMap((lessons, mi) => lessons.map((l, li) => {
    const stages = [];
    if (language !== "en") {
      if (mi === 0 && li === 0) stages.push(...alphaStages(language, data.alphabet));
      if (mi === 0 && li === 1) stages.push(...numbersStages(data.numbers, data.course.locale));
      l.items.forEach((item, i) => stages.push({ id: `word:${i}:listen`, kind: "word-listen", expected: item.text, caseLocale: data.course.locale }, { id: `word:${i}:write`, kind: "word-write", expected: item.text, caseLocale: data.course.locale }, { id: `word:${i}:speech`, kind: "speech", expected: item.text, technicalSkip: true }));
      stages.push({ id: "sentence:speech", kind: "speech", expected: l.sentence, technicalSkip: true });
      for (const t of activitiesFor(data.course, mi, li)) stages.push({ id: t.id, kind: t.type, expected: String(t.answer), review: t.review });
    } else {
      if (mi === 0 && (li === 0 || li === 1)) for (const t of specialized_manifest_default.stages.filter((t2) => t2.component === (li === 0 ? "letters" : "numbers"))) stages.push({ id: t.id, kind: t.kind, expected: t.expected, ..."caseInsensitive" in t && t.caseInsensitive ? { caseLocale: "en" } : {}, ..."technicalSkip" in t && t.technicalSkip ? { technicalSkip: true } : {} });
      for (const t of l.tasks) stages.push({ id: t.id, kind: t.type, expected: String(t.answer), technicalSkip: t.type === "speech", review: t.review, listening: t.listening, english: true });
    }
    return { language, lessonId: l.id, order: mi * 5 + li + 1, map: mi + 1, lesson: li + 1, stages };
  }));
});
function initialState(p2) {
  return { version: catalogVersion, language: p2.language, lessonId: p2.lessonId, index: 0, correct: 0, technicalSkips: 0, retries: 0, reviewCorrect: 0 };
}
function acceptStage(p2, state, input) {
  if (state.version !== catalogVersion || state.language !== p2.language || state.lessonId !== p2.lessonId) throw Error("catalog_stale");
  if (!Number.isInteger(state.index) || state.index < 0 || state.index >= p2.stages.length) throw Error("attempt_finished");
  const stage = p2.stages[state.index];
  if (input.taskId !== stage.id) throw Error("out_of_sequence");
  const skip = input.outcome === "technical-skip";
  if (skip && (!stage.technicalSkip || stage.kind !== "speech")) throw Error("forbidden");
  if (!skip && typeof input.answer !== "string" && typeof input.answer !== "number") throw Error("invalid_answer");
  if (typeof input.answer === "string" && input.answer.length > 1024) throw Error("invalid_answer");
  const normalize = (x) => {
    const v = x.normalize("NFC").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
    return stage.caseLocale ? v.toLocaleLowerCase(stage.caseLocale) : v;
  };
  const correct = !skip && (stage.english ? String(input.answer).trim() === stage.expected.trim() : normalize(String(input.answer)) === normalize(stage.expected));
  const advanced = correct || skip || Boolean(stage.english && stage.review);
  const index = state.index + (advanced ? 1 : 0);
  const next = { ...state, index, reviewCorrect: state.reviewCorrect + (stage.review && correct && !(stage.listening && input.readingAlternative === true) ? 1 : 0), correct: state.correct + (correct && !(stage.listening && input.readingAlternative === true) ? 1 : 0), technicalSkips: state.technicalSkips + (skip ? 1 : 0), retries: state.retries + (advanced ? 0 : 1) };
  const reviews = p2.stages.filter((t) => t.review);
  const passed = p2.language !== "en" || reviews.length === 0 || next.reviewCorrect >= Math.ceil(reviews.length * 0.8);
  if (index === p2.stages.length && !passed) next.terminal = true;
  return { state: next, correct, advanced, completed: index === p2.stages.length && passed, score: Math.floor(next.correct / p2.stages.length * 100), position: { index, stage: p2.stages[index]?.id || "finished" } };
}

// qa/plan-test.mts
var import_strict = __toESM(require("node:assert/strict"), 1);
var count = 0;
function test(name, f) {
  f();
  count++;
  console.log("PASS", name);
}
test("175 plans, seven languages, 25 each", () => {
  import_strict.default.equal(plans.length, 175);
  for (const l of ["en", "fr", "it", "ru", "zh", "ja", "tr"]) import_strict.default.equal(plans.filter((p2) => p2.language === l).length, 25);
});
for (const p2 of plans) {
  test(p2.language + ":" + p2.lessonId + " all stages server graded", () => {
    let s = initialState(p2);
    for (const t of p2.stages) {
      const a = acceptStage(p2, s, { taskId: t.id, answer: t.expected });
      import_strict.default.equal(a.correct, true);
      s = a.state;
    }
    import_strict.default.equal(s.index, p2.stages.length);
  });
}
var p = plans.find((p2) => p2.language === "fr");
test("wrong answer retries without advancing", () => {
  const a = acceptStage(p, initialState(p), { taskId: p.stages[0].id, answer: "wrong" });
  import_strict.default.equal(a.state.index, 0);
  import_strict.default.equal(a.state.retries, 1);
});
test("task skip/out of sequence denied", () => import_strict.default.throws(() => acceptStage(p, initialState(p), { taskId: p.stages[1].id, answer: p.stages[1].expected }), /out_of_sequence/));
test("technical skip denied on non speech", () => import_strict.default.throws(() => acceptStage(p, initialState(p), { taskId: p.stages[0].id, outcome: "technical-skip" }), /forbidden/));
test("technical skip advances speech with no correct credit", () => {
  const s = { ...initialState(p), index: 2 };
  const a = acceptStage(p, s, { taskId: p.stages[2].id, outcome: "technical-skip" });
  import_strict.default.equal(a.state.index, 3);
  import_strict.default.equal(a.state.correct, 0);
  import_strict.default.equal(a.state.technicalSkips, 1);
});
test("stale version denied", () => import_strict.default.throws(() => acceptStage(p, { ...initialState(p), version: "old" }, { taskId: p.stages[0].id, answer: "A" }), /catalog_stale/));
test("Turkish dotted I remains distinct", () => {
  const tr = plans.find((p2) => p2.language === "tr" && p2.order === 2);
  const i = tr.stages.findIndex((t) => t.kind === "number-write" && t.expected === "bir");
  import_strict.default.equal(acceptStage(tr, { ...initialState(tr), index: i }, { taskId: tr.stages[i].id, answer: "B\u0130R" }).correct, true);
  import_strict.default.equal(acceptStage(tr, { ...initialState(tr), index: i }, { taskId: tr.stages[i].id, answer: "BIR" }).correct, false);
});
console.log("TOTAL", count, "PASS", plans.reduce((n, p2) => n + p2.stages.length, 0), "stages", catalogVersion);
for (const p2 of plans.filter((p3) => p3.language === "en" && p3.stages.some((t) => t.review))) {
  test(p2.lessonId + " failed review terminal and review-only score", () => {
    let state = initialState(p2);
    let last;
    for (const t of p2.stages) {
      last = acceptStage(p2, state, { taskId: t.id, answer: t.review ? "!wrong!" : t.expected });
      state = last.state;
    }
    import_strict.default.equal(last.completed, false);
    import_strict.default.equal(state.terminal, true);
  });
}
for (const language of ["fr", "it", "ru", "zh", "ja", "tr"]) {
  const lesson = plans.find((p2) => p2.language === language && p2.order === 1);
  test(language + " unique ordered stage identifiers", () => import_strict.default.equal(new Set(lesson.stages.map((s) => s.id)).size, lesson.stages.length));
  test(language + " final alphabet search leads to word practice", () => {
    const i = lesson.stages.map((s) => s.kind).lastIndexOf("alphabet-search");
    import_strict.default.equal(lesson.stages[i + 1].id, "word:0:listen");
  });
  const number = plans.find((p2) => p2.language === language && p2.order === 2);
  test(language + " numbers two groups end before vocabulary", () => {
    const search = number.stages.filter((s) => s.kind === "number-search");
    import_strict.default.equal(search.length, 10);
    import_strict.default.equal(number.stages[39].id, "number:10:search");
    import_strict.default.equal(number.stages[40].id, "word:0:listen");
  });
  test(language + " browser speech match and technical skip are distinct", () => {
    const i = lesson.stages.findIndex((s) => s.kind === "speech"), state = { ...initialState(lesson), index: i };
    const match = acceptStage(lesson, state, { taskId: lesson.stages[i].id, answer: lesson.stages[i].expected });
    const skip = acceptStage(lesson, state, { taskId: lesson.stages[i].id, outcome: "technical-skip" });
    import_strict.default.equal(match.state.correct, 1);
    import_strict.default.equal(skip.state.correct, 0);
    import_strict.default.equal(skip.state.technicalSkips, 1);
    import_strict.default.equal(match.state.index, skip.state.index);
  });
}
