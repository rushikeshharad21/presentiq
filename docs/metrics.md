# Metrics, formula version 1

| Metric | Formula | Source |
|--------|---------|--------|
| Silence | Run of frames at least 0.5 s long below the threshold | Audio signal |
| Threshold | 10th percentile frame level plus 9 dB, clamped to between -60 and -35 dBFS | Audio signal |
| Pause | A silence that is not at the start or end of the recording | Audio signal |
| Talk time | Non-silent seconds divided by total seconds | Audio signal |
| Pauses per minute | Pause count divided by minutes | Audio signal |
| Words per minute, overall | Words divided by total minutes | Transcript, Phase 3 |
| Words per minute, speaking | Words divided by non-silent minutes | Transcript, Phase 3 |
| Pace series | Words starting in each 10 s window, scaled to a minute | Transcript, Phase 3 |
| Candidate fillers | Matches from the editable lexicon | Transcript, Phase 3 |

Fillers are candidates only: words like "actually" and "like" are not always fillers.
Any change to a formula or constant must bump `METRICS_FORMULA_VERSION`.