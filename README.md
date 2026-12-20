# GitLab CI/CD to Kubernetes with GitOps

A complete CI/CD pipeline that builds, tests, scans and deploys an application to Kubernetes with zero downtime and one-command rollback. This is the same pattern I used to cut deployment time by about 35 percent at a fintech company, replacing manual release steps with an automated, auditable pipeline.

Built by [Nigam Yadav](https://www.linkedin.com/in/nigam-yadav-a2b286146), Senior DevOps Engineer with 8+ years in fintech and insurance.

## The problem

Manual deployments are slow, inconsistent and risky. Releases depend on who is available, steps get skipped under pressure, and rollback means another manual scramble. In regulated industries every change also needs an audit trail.

## What this pipeline does

1. **Test:** unit tests run on every merge request
2. **Build:** Docker image built and tagged with the commit SHA, never a floating tag
3. **Scan:** image vulnerability scan, pipeline fails on critical findings
4. **Deploy to staging:** automatic on merge to main
5. **Deploy to production:** manual approval gate, then rolling update with zero downtime
6. **Verify:** health check after deploy, automatic rollback guidance if it fails

## Repository structure

```
.
├── .gitlab-ci.yml           # Full pipeline definition
├── app/                     # Sample Node.js application
├── k8s/
│   ├── base/                # Kustomize base manifests
│   └── overlays/
│       ├── staging/
│       └── production/
└── docs/
    ├── pipeline.png
    └── rollback.md
```

## Pipeline design decisions

- **Immutable images:** every deploy uses the exact image built from that commit. Rollback is redeploying the previous tag, not rebuilding.
- **Approval gate for production:** automation does the work, a human decides the moment. Important in fintech.
- **Zero-downtime rolling update:** `maxUnavailable: 0`, readiness probes gate traffic to new pods.
- **GitOps ready:** manifests live in Git with Kustomize overlays per environment, so Argo CD or Flux can sync the cluster from Git.
- **Secrets stay out of Git:** registry and cluster credentials come from CI variables, masked and protected.

## Architecture

![CI/CD pipeline](docs/pipeline.png)

## Rollback

See [docs/rollback.md](docs/rollback.md). Short version: `kubectl rollout undo deployment/sample-app -n production`, or redeploy the previous image tag from the pipeline.

## Need this for your team?

I set up CI/CD, Kubernetes and GitOps for companies moving to cloud, and I help teams release faster without losing control.

Message me on WhatsApp: https://wa.me/919136174013
LinkedIn: https://www.linkedin.com/in/nigam-yadav-a2b286146
