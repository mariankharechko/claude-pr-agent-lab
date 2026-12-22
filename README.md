# claude-pr-agent-lab

A training repository. On every pull request, a GitHub Actions workflow asks Claude to review the diff and writes the result to the run summary.

- Workflow: [.github/workflows/claude-review.yml](.github/workflows/claude-review.yml)
- Permissions: `contents: read` only
- Budget: $0.20 per run, 5 minutes
- Secret required: `CLAUDE_CODE_OAUTH_TOKEN`

The code in `src` is a made-up example.
