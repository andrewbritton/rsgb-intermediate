// Syllabus v1.6b sections, with the number of questions each takes in the real 46-question paper
window.SECTIONS = [
  { n: 1, name: "Licensing", short: "Licence", weight: 6, blurb: "Callsigns, supervision, user services, remote control, EMF limits and reading Schedule 1." },
  { n: 2, name: "Technical basics", short: "Technical", weight: 14, blurb: "Resistors, capacitors, inductors, AC, reactance, sampling, transformers, tuned circuits, diodes, transistors and power supplies. The biggest section." },
  { n: 3, name: "Transmitters & receivers", short: "Tx / Rx", weight: 7, blurb: "Modulation, oscillators, SSB and FM generation, key clicks, superhets, detectors, AGC and SDR." },
  { n: 4, name: "Feeders & antennas", short: "Antennas", weight: 4, blurb: "Coax and twin feeder, baluns, dipoles, Yagis, traps, SWR and matching units." },
  { n: 5, name: "Propagation", short: "Propagation", weight: 3, blurb: "Ground wave, sky wave, ionospheric layers, MUF and LUF, sporadic E and multipath." },
  { n: 6, name: "EMC", short: "EMC", weight: 4, blurb: "How interference happens and how to cure it: filters, ferrites, common mode, RF earths." },
  { n: 7, name: "Operating", short: "Operating", weight: 2, blurb: "Q codes, prefixes, band plans, contests, satellites and data modes." },
  { n: 8, name: "Safety", short: "Safety", weight: 3, blurb: "Capacitors, fuses, tools, batteries and working on equipment." },
  { n: 9, name: "Measurement & construction", short: "Measure", weight: 3, blurb: "Meters, decibels, colour codes and soldering." }
];

// RSGB Intermediate Licence Manual (3rd edition) chapters.
// Topic-to-chapter links checked against Andy's Kindle searches (6 Dec 2026): page numbers come from
// where each topic is properly explained, and figure numbers ("Fig 10.6") confirm the chapter.
// Only locations are stored here, never the book's text.
window.MANUAL = {
  1: "Licence Conditions", 2: "Operating Techniques", 3: "Tools, Construction & Safe Practice",
  4: "Basic Electronics", 5: "Semiconductors", 6: "RF Oscillators", 7: "Transmitters & Receivers",
  8: "Good Radio Housekeeping", 9: "Harmonics and Spurious Emissions", 10: "Antenna Matching", 11: "Feeders and Baluns",
  12: "Antenna Concepts", 13: "Propagation", 14: "Measurements"
};
// Most specific prefix wins: "3G4" beats "3G" beats "3".
window.MANUAL_MAP = {
  "1": 1, "7": 2, "8": 3, "9C": 3, "9D": 3, "9E": 3,
  "2": 4, "2F": 7, "2I": 5, "2J": 5, "2I5": 6, "3C": 6,
  "3": 7, "3G": 9, "3G4": 7, "3G5": 7, "6D3": 9, "6": 8,
  "4A": 11, "4B": 11, "4H": 11, "4E": 10, "4F": 10, "4C": 12, "4D": 12,
  "5": 13, "9A": 14, "9B": 11
};
// Page where the topic is explained (Kindle page numbers). Only used when it sits in the topic's chapter.
window.MANUAL_PAGE = {
  "8A4": 44, "9E": 32, "9A": 247, "9B": 213, "2H": 102,
  "2I5": 127, "3C": 127, "3C1": 129, "3C2": 130, "3B1": 136, "3G4": 138, "3G5": 136, "3E2": 143, "3E3": 144,
  "3I": 157, "3K1": 162, "3G2": 185, "3G3": 184, "6D3": 185, "6D1": 174, "6D2": 174,
  "4B1": 218, "4E": 202, "4F": 204, "4A": 213, "4B": 217, "4C": 222, "4D1": 224, "4D2": 229,
  "1G": 19, "1H": 20, "7G": 26, "7F": 28, "2E3": 83, "2J4": 119, "3C3": 131, "3L": 163,
  "2F": 166, "3M1": 165, "3M2": 168, "3M3": 166, "4C2": 224, "4C3": 220, "4C4": 226,
  "5": 230, "5B": 237
};
window.manualPage = code => {
  for (let n = code.length; n > 0; n--) { const pg = window.MANUAL_PAGE[code.slice(0, n)]; if (pg) return pg; }
  return null;
};
window.manualChapter = code => {
  for (let n = code.length; n > 0; n--) { const ch = window.MANUAL_MAP[code.slice(0, n)]; if (ch) return ch; }
  return null;
};
