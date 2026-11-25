import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Office Joke, Judged Head to Head
// One line: setup (HR morale survey) + turn (the only place they let you
// speak freely is about the snacks). Punchline lands on the final noun.
// Revision: "free-text box" beats "free-text question" — a concrete office
// object the reader can picture, and it makes the turn sharper: the box
// itself is the joke's vehicle, not a generic question.
const joke =
  "HR sent a survey about morale, and the only question with a free-text box was the one about the vending machine.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke, "utf8");
console.log(joke);
