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
## Secrets and configuration
{Where they live (platform env config, secrets manager), who can change or rotate them. Variables are listed in `.env.example`.}
## Rollback
{The one command or button that reverts a bad deploy, and who may use it.}
## Who can publish
{Names or roles. The agent publishes only through the approved process above.}
