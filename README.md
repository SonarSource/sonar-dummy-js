# sonar-dummy-js

[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=SonarSource_sonar-dummy-js&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=SonarSource_sonar-dummy-js)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=SonarSource_sonar-dummy-js&metric=coverage)](https://sonarcloud.io/summary/new_code?id=SonarSource_sonar-dummy-js)
[![Releasability status](https://github.com/SonarSource/sonar-dummy-js/actions/workflows/releasability.yml/badge.svg)](https://github.com/SonarSource/sonar-dummy-js/actions/workflows/releasability.yml)

A sample project used for testing purposes

This project uses NPM and is published to Repox and npmjs.com

## Smoke tests

For DV 00108, run these suggested checks from the repository root:

1. Install dependencies with `npm ci`.
   Expect the command to complete successfully with the locked dependencies installed.
2. Run `npm test`.
   Expect all Jest tests to pass and a coverage report to be generated.
3. Run `npm run build`.
   Expect the command to print the npm version and exit successfully.

## Artifact Verification

Provenance attestations are available at: <https://github.com/SonarSource/sonar-dummy-js/attestations>

To verify an artifact:

```bash
gh attestation verify <artifact-file> --repo SonarSource/sonar-dummy-js
```
