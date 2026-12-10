"use strict";

const fs = require("node:fs");
const path = require("node:path");

const pluginHtmlDescriptionFile = path.normalize(
  `${process.cwd()}/our-store/changelog.html`,
);

if (!fs.existsSync(pluginHtmlDescriptionFile)) {
  throw new Error("error! plugin changelog file not found.");
}

const data = fs.readFileSync(pluginHtmlDescriptionFile).toString();

fs.writeFileSync(
  pluginHtmlDescriptionFile,
  `<p><strong>v##NEW_VERSION##</strong></p>\n<ul>\n##NEW_VERSION_CONTENT##\n</ul>\n\n${data}`,
);
