import {defineConfig} from "oxfmt";

export default defineConfig({
    tabWidth: 4,
    bracketSpacing: false,
    htmlWhitespaceSensitivity: "css",
    printWidth: 100,
    associations: [
        {
            files: ["*.html"],
            language: "angular-html",
        },
    ],
    ignorePatterns: ["*.json", "*.md", "dist/", ".angular"],
});
