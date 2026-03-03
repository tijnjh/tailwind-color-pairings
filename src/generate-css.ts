const colorNames = [
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "taupe",
  "mauve",
  "mist",
  "olive",
];

const shadePairs = [50, 100, 200, 300, 400, 600, 700, 800, 900, 950];

let css = "@theme inline {";

for (const color of colorNames) {
  css += `\n  /* ${color} */`;
  for (const shade of shadePairs) {
    const opposite = 1000 - shade;
    css += `\n  --color-${color}-${shade}-${opposite}: light-dark(var(--color-${color}-${shade}), var(--color-${color}-${opposite}));`;
  }
}

css += "\n}";

Bun.write("./dist/index.css", css);
