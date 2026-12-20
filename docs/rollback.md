# Rollback Guide

Every deployment uses an immutable image tag from the commit SHA, so rollback is fast and predictable.

## Option 1: Kubernetes rollout undo (fastest)

```bash
kubectl rollout undo deployment/sample-app -n production
kubectl rollout status deployment/sample-app -n production
```

## Option 2: Redeploy the previous image

Find the previous successful pipeline, note its image tag, then:

```bash
kubectl set image deployment/sample-app app=<registry>/sample-app:<previous-sha> -n production
kubectl rollout status deployment/sample-app -n production
```

## Option 3: Git revert (GitOps)

Revert the commit that changed the image tag or manifests. Argo CD or Flux syncs the cluster back to the previous state automatically. This keeps Git as the single source of truth and leaves a clean audit trail.

## After any rollback

1. Verify health endpoint and error rate.
2. Announce status to stakeholders.
3. Open an incident note: what changed, impact, root cause, fix.
4. Fix forward in a new merge request. Do not patch production by hand.
