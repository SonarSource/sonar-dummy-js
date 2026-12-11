/*
 * Copyright (C) 2014-2024 SonarSource SA
 * All rights reserved
 * mailto:info AT sonarsource DOT com
 */

function helloNpm() {
  return "hello NPM"
}

function farewell(name) {
  return `Goodbye, ${name}!`
}

helloNpm.farewell = farewell

module.exports = helloNpm
