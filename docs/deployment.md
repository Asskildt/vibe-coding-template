# Deployment
> The living description of how the app is actually published. Keep it current when the pipeline
> changes (rule 8). Not the same as `planning/05-deploy-strategy.md`: that file holds the questions
> and the decision made during planning, this one records what runs today. Delete it for a project
> that is never deployed. Who may publish: "Roles" in [`ai-workflow.md`](ai-workflow.md).
>
> - **Owner:** {name / role}
> - **Last updated:** {YYYY-MM-DD}
## Environments
{One line each: name, URL, which branch deploys to it. Example: `main` → production.}
## Pipeline
{How a change reaches each environment: the CI/CD workflow file, the build command, what gates a deploy (tests, review, approval).}
CI runs at least the checks in the Definition of Done in [`testing.md`](testing.md). Example for GitHub Actions, saved as `.github/workflows/ci.yml` in the project (not in the template, where it would run and fail). Check current action versions in the [GitHub Actions docs](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs).
```yaml
name: CI
on:
  pull_request:
  push:
    branches: [{deploy branch}]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@{current version}
      - uses: actions/setup-node@{current version}
        with:
          node-version: {version}
      - run: {install command, e.g. npm ci}
      - run: {lint command}
      - run: {type check command}
      - run: {test command}
      - run: {build command}
```
The `push` trigger on the deploy branch is what Railway's "Wait for CI" requires. Remove it if the host does not need it.
## Branch protection
Protect the deploy branch: require a PR and passing status checks before merge ([GitHub docs](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)). Name the required checks here.
## Secrets and configuration
{Where they live (platform env config, secrets manager), who can change or rotate them. Variables are listed in `.env.example`.}
## Rollback
{The one command or button that reverts a bad deploy, and who may use it.}
## Who can publish
{Names or roles. The agent publishes only through the approved process above.}
