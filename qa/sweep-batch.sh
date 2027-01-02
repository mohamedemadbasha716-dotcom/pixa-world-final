#!/bin/sh
# Walk a batch of lessons one after another and print one line per lesson. Failures carry the
# walker's own reason; a clean lesson prints OK and nothing else.
# usage: sh qa/sweep-batch.sh <demo-key> <map> <logfile> <lesson>...
DEMO="$1"; MAP="$2"; LOG="$3"; shift 3
: > "$LOG"
for l in "$@"; do
  OUT=$(DEMO="$DEMO" PLAY_URL="http://127.0.0.1:3112/api/$DEMO/play?practice=1&map=$MAP&identity=1&lesson=$l" WALK_MS=${WALK_MS:-600000} node qa/leo-walk.mjs "$l" 1280x720 2>&1)
  if echo "$OUT" | grep -q "WALK FAIL"; then
    echo "$l FAIL $(echo "$OUT" | grep -m1 'WALK FAIL' | cut -c1-160)" >> "$LOG"
  else
    echo "$l OK" >> "$LOG"
  fi
  echo "$OUT" > "/tmp/walk-$l.log"
done
echo "BATCH DONE" >> "$LOG"
