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

For BUILD-16384 retest 5:

- [ ] Confirm that the submitted plan and its current status are visible.
- [ ] Reject the plan with a change request. Confirm that a revised plan appears without an extra message.
- [ ] Leave the checklist-style question unanswered. Confirm that the draft PR lists the recommended style as an
  assumption.
- [ ] Answer the style question. Confirm that the checklist uses the selected style and the PR removes the answered
  assumption while preserving other description edits.

Keep the PR in draft for validation only. Do not merge it.
