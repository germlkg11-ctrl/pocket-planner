// The word shown on the badge (kept in one place)
const BADGE_TEXT = "New";

const features = [
  {
    name: "Habit tracker",
    description: "Build streaks for the habits that matter to you.",
    tags: ["habits", "new"]
  },
  {
    name: "Daily planner",
    description: "Drag your tasks into a simple plan for today.",
    tags: ["tasks", "planning"]
  },
  {
    name: "Smart reminders",
    description: "Get a nudge at the right time, not all day long.",
    tags: ["reminders", "new"]
  },
  {
    name: "Weekly review",
    description: "See what you finished and what to carry forward.",
    tags: ["planning", "review"]
  }
];

const featureGrid = document.querySelector("#feature-grid");

// Builds one feature card and returns it.
function makeFeatureCard(feature) {
  const card = document.createElement("article");
  card.className = "feature";

  const heading = document.createElement("h3");
  heading.textContent = feature.name;

  const description = document.createElement("p");
  description.textContent = feature.description;

  const tagLine = document.createElement("p");
  tagLine.className = "tags";
  tagLine.textContent = "Tags: " + feature.tags.join(", ");

  card.append(heading, description, tagLine);

  if (feature.tags.includes("new")) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = BADGE_TEXT;
    card.append(badge);
  }

  return card;
}

// One loop builds the whole grid.
for (const feature of features) {
  featureGrid.append(makeFeatureCard(feature));
}
