"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { version } = require(path.normalize(`${process.cwd()}/package.json`));

const pluginHtmlDescriptionFile = path.normalize(
  `${process.cwd()}/codecanyon/html_description.html`,
);

if (!fs.existsSync(pluginHtmlDescriptionFile)) {
  throw new Error("error! plugin description file not found.");
}

const data = fs.readFileSync(pluginHtmlDescriptionFile).toString();

fs.writeFileSync(
  pluginHtmlDescriptionFile,
  data.replace("##NEW_VERSION##", version),
);
