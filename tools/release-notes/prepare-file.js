"use strict";

const fs = require("node:fs");

const currentChangeLog = fs.readFileSync("CHANGELOG.md", "utf8");

fs.writeFileSync(".github/.release_notes.md", currentChangeLog);
