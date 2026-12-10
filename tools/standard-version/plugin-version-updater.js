"use strict";

module.exports.readVersion = function () {
  return false;
};

module.exports.writeVersion = function (contents, version) {
  let result = contents.replaceAll(/\* Version: .*/gm, `* Version: ${version}`);

  result = result.replaceAll(
    /const PLUGIN_VERSION = .*;/gm,
    `const PLUGIN_VERSION = '${version}';`,
  );

  return result;
};
