---
title: "When the logs lie: abducting a control-plane outage"
description: "Working from incomplete signals toward the most promising explanation in a distributed access network."
pubDate: 2026-01-22
category: abductions
tags: [mental-models, incident-response, sdn]
draft: true
---

<!--
  UNPUBLISHED DRAFT / TEMPLATE for the Abductions track.
  Copy into src/content/blog/ and set draft: false to publish.
-->

## The observation

Alarms fire on provisioning latency, but the data plane looks healthy. What *could* explain both?

## Candidate explanations

1. Control-plane queue backlog with healthy forwarding paths
2. Mis-scoped metrics that exclude the failing shard
3. Clock skew between policy writers and readers

## Image with caption

```markdown
![Hypothesis board](/images/blog/example-abductions-post/board.png)

*Figure: ranking explanations by how much surprising evidence they dissolve.*
```
