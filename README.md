# sonar-dummy-js

[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=SonarSource_sonar-dummy-js&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=SonarSource_sonar-dummy-js)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=SonarSource_sonar-dummy-js&metric=coverage)](https://sonarcloud.io/summary/new_code?id=SonarSource_sonar-dummy-js)
[![Releasability status](https://github.com/SonarSource/sonar-dummy-js/actions/workflows/releasability.yml/badge.svg)](https://github.com/SonarSource/sonar-dummy-js/actions/workflows/releasability.yml)

A sample project used for testing purposes

This project uses NPM and is published to Repox and npmjs.com

## Artifact Verification

Provenance attestations are available at: <https://github.com/SonarSource/sonar-dummy-js/attestations>

To verify an artifact:

```bash
gh attestation verify <artifact-file> --repo SonarSource/sonar-dummy-js
```

## Smoke tests

For DV 00107, complete these checks:

1. Open `README.md` and find the `Smoke tests` section.
   Expected result: The section identifies DV 00107 and lists these checks.
2. Inspect the pull request diff.
   Expected result: Only `README.md` changes.
3. Inspect the pull request status.
   Expected result: The pull request remains a draft.
