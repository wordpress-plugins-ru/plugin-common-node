"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { version } = require(path.normalize(`${process.cwd()}/package.json`));

const pluginHtmlDescriptionFile = path.normalize(
  `${process.cwd()}/our-store/changelog.html`,
);

if (!fs.existsSync(pluginHtmlDescriptionFile)) {
  throw new Error("error! plugin changelog file not found.");
}

const data = fs.readFileSync(pluginHtmlDescriptionFile).toString();

fs.writeFileSync(
  pluginHtmlDescriptionFile,
  data.replace("##NEW_VERSION##", version),
);
