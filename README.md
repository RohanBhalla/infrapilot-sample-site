# InfraPilot sample site

A small static site for demoing InfraPilot's GitHub Actions target. InfraPilot opens a pull
request here with a generated workflow (`.github/workflows/ci.yml`).

No dependencies. The scripts the workflow runs:

| Command | What it does |
|---|---|
| `npm run lint` | Checks every JS file parses and the page links its assets |
| `npm test` | Runs the unit tests (`node --test`) |
| `npm run build` | Copies `src/` to `dist/` |

To deploy, the workflow needs a repository variable `S3_BUCKET` and an AWS role it can assume
through GitHub's OIDC; the pull request lists the exact setup.
