---
title: "sync.Pool reuse patterns under GC pressure"
description: "Notes on pooling buffers in high-throughput Go services without surprising allocation spikes."
pubDate: 2026-01-15
category: golang
tags: [concurrency, runtime, performance]
draft: true
heroImage: /images/blog/example-golang-niche-finding/hero.png
heroImageAlt: "Diagram of buffer checkout and return through sync.Pool"
---

<!--
  UNPUBLISHED DRAFT / TEMPLATE
  ----------------------------
  This file lives outside the published blog collection (src/content/blog/).
  To publish:
  1. Copy this file into src/content/blog/ (e.g. sync-pool-gc-pressure.md)
  2. Set draft: false (or remove the draft field)
  3. Add images under public/images/blog/<slug>/ and reference them as /images/blog/<slug>/...
  4. Push to main — GitHub Actions builds and deploys
-->

## Why this matters

In control-plane services that rewrite millions of policy objects per day, buffer churn shows up as GC pauses long before CPU saturates.

## Embedding images

Place files in `public/images/blog/<post-slug>/`, then either set `heroImage` in frontmatter or use Markdown:

```markdown
![Pool lifecycle](/images/blog/example-golang-niche-finding/hero.png)

*Figure: checkout → use → put — keep retained size bounded.*
```

## Syntax-highlighted Go

```go
package qos

import (
	"bytes"
	"sync"
)

var bufPool = sync.Pool{
	New: func() any { return new(bytes.Buffer) },
}

func encodePolicy(id string, payload []byte) []byte {
	buf := bufPool.Get().(*bytes.Buffer)
	buf.Reset()
	defer bufPool.Put(buf)

	buf.WriteString(id)
	buf.WriteByte('|')
	buf.Write(payload)
	out := make([]byte, buf.Len())
	copy(out, buf.Bytes())
	return out
}
```

## Checklist before publish

- [ ] Frontmatter `category` is `golang` or `abductions`
- [ ] `draft: false`
- [ ] Images load from `/images/...` (public folder)
- [ ] Code fences use a language tag (`go`, `bash`, …)
