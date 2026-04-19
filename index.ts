import { readFile } from "node:fs/promises";

await Bun.build({
    entrypoints: ["/input.html"],
    outdir: "dist",
    files: {
        "/input.html": `<img src="./logo.svg">`,
        "/logo.svg": await readFile("logo.svg", "utf-8"),
    },
});
