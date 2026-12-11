# sonar-dummy-js

[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=SonarSource_sonar-dummy-js&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=SonarSource_sonar-dummy-js)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=SonarSource_sonar-dummy-js&metric=coverage)](https://sonarcloud.io/summary/new_code?id=SonarSource_sonar-dummy-js)
[![Releasability status](https://github.com/SonarSource/sonar-dummy-js/actions/workflows/releasability.yml/badge.svg)](https://github.com/SonarSource/sonar-dummy-js/actions/workflows/releasability.yml)

A sample project used for testing purposes

This project uses NPM and is published to Repox and npmjs.com

## Smoke tests

For DV 00123, run these checks from the repository root in the order shown:

| Check | Action | Expected result |
| --- | --- | --- |
| Install dependencies | Run `npm ci --ignore-scripts`. | The locked dependencies install without errors. |
| Run tests | Run `npm test`. | All Jest tests pass and a coverage report is generated. |
| Check the build script | Run `npm run build`. | The npm version is printed and the command succeeds. |

This project's build script checks the npm version; it does not compile an artifact.

## Artifact Verification

Provenance attestations are available at: <https://github.com/SonarSource/sonar-dummy-js/attestations>

To verify an artifact:

```bash
gh attestation verify <artifact-file> --repo SonarSource/sonar-dummy-js
```
