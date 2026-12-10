"use strict";

const { exec } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { version } = require(path.normalize(`${process.cwd()}/package.json`));

const pluginHtmlDescriptionFile = path.normalize(
  `${process.cwd()}/codecanyon/html_description.html`,
);

if (!fs.existsSync(pluginHtmlDescriptionFile)) {
  throw new Error("error! plugin description file not found.");
}

const gitLastCommits = exec(`git log v${version}..HEAD --format="%s"`);
const commits = [];

function prepareCommitByType() {
  const preparedCommits = {
    feat: [],
    fix: [],
    chore: [],
  };

  for (const commitMessage of commits) {
    if (commitMessage.startsWith("feat")) {
      preparedCommits.feat.push(commitMessage.split(": ", 2)[1]);
    }

    if (commitMessage.startsWith("fix")) {
      preparedCommits.fix.push(commitMessage.split(": ", 2)[1]);
    }

    if (commitMessage.startsWith("chore")) {
      preparedCommits.chore.push(commitMessage.split(": ", 2)[1]);
    }
  }

  return preparedCommits;
}

function resolveAndWriteNewVersionContent(preparedCommits) {
  const newVersionContent = Array.from(
    preparedCommits.feat,
    (commitMessage) => `- Feature: ${commitMessage}.`,
  );

  for (const commitMessage of preparedCommits.fix) {
    newVersionContent.push(`- Fixed: ${commitMessage}.`);
  }

  for (const commitMessage of preparedCommits.chore) {
    newVersionContent.push(`- Chore: ${commitMessage}.`);
  }

  const data = fs.readFileSync(pluginHtmlDescriptionFile).toString();

  fs.writeFileSync(
    pluginHtmlDescriptionFile,
    data.replace("##NEW_VERSION_CONTENT##", newVersionContent.join("\n")),
  );
}

gitLastCommits.stdout.on("data", (data) => {
  const list = data.split("\n");

  for (const commitMessage of list) {
    if (commitMessage.length <= 0) {
      continue;
    }

    if (
      !commitMessage.startsWith("feat") &&
      !commitMessage.startsWith("fix") &&
      !commitMessage.includes("!:")
    ) {
      continue;
    }

    commits.push(commitMessage);
  }
});

gitLastCommits.stdout.on("end", () => {
  resolveAndWriteNewVersionContent(prepareCommitByType());
});
