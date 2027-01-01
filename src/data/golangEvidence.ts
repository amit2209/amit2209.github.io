/**
 * Short "Measured, not described" notes for Golang posts that report lab results.
 * Facts must already appear in the post body. Posts without measurements are omitted.
 */
export const golangEvidenceNotes: Record<string, string> = {
  'go-pubsub-ordering':
    'Lab reconstruction under the race detector: with two concurrent publishers, 46/300 stress rounds delivered events out of Seq order (50 inversions; all 30,000 events arrived). Holding a per-topic lock across offers: 0/300 out of order. Snapshot copy cost 896 B/op (1 alloc); ranging the set under that lock: 0 B/op.',
  'go-southbound-policy-dispatcher':
    'Lab reconstruction with a fake driver under the race detector: with 3 workers / 5 switches, every switch stayed in submission order and concurrent PushRule peaked at exactly 3. Doorbell stress: 3,000 runs with four producers left no rule waiting. Shutdown caveat: with 4 workers, Shutdown timed out in 40/40 rounds after work finished.',
};
