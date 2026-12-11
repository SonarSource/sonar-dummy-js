/*
 * Copyright (C) 2014-2024 SonarSource SA
 * All rights reserved
 * mailto:info AT sonarsource DOT com
 */

function helloNpm() {
  return "hello NPM"
}

function greet(name) {
  return `Hello, ${name}!`
}

module.exports = helloNpm
module.exports.greet = greet
