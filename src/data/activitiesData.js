const DIR = "/images/activities/";

export const pageImages = {
  hero: DIR + "hero.jpg",
  intro: DIR + "intro.jpg",
};

// focus = which part of the photo stays visible when it is cropped to the 4:3 frame.
// "50% 50%" = center. "50% 20%" = keep the upper part. "20% 50%" = keep the left part.
export const activities = [
  { key: "trade",        num: "01", image: DIR + "01-trade.jpg",        focus: "50% 50%" },
  { key: "tech",         num: "02", image: DIR + "02-tech.jpg",         focus: "50% 50%" },
  { key: "agri",         num: "03", image: DIR + "03-agri.jpg",         focus: "50% 50%" },
  { key: "production",   num: "04", image: DIR + "04-production.jpg",   focus: "50% 50%" },
  { key: "aqua",         num: "05", image: DIR + "05-aqua.jpg",         focus: "50% 50%" },
  { key: "construction", num: "06", image: DIR + "06-construction.jpg", focus: "50% 50%" },
  { key: "logistics",    num: "07", image: DIR + "07-logistics.jpg",    focus: "50% 50%" },
  { key: "consulting",   num: "08", image: DIR + "08-consulting.jpg",   focus: "50% 50%" },
];