#!/bin/bash
# the report so far and a small picture go to the branch live-NAME every few seconds: so it can be read while the phone plays, and it stays when the Mac hangs
N=$1; L=/tmp/live; rm -rf $L; mkdir -p $L; cd $L || exit 1
git init -q -b live; git config user.name test; git config user.email test@example.invalid
git remote add origin "https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY.git"
git commit -q --allow-empty -m live
while true; do
  LC_ALL=C cut -c1-700 /tmp/phone/server.log > server.log
  xcrun simctl io booted screenshot --type=jpeg /tmp/now.jpg > /dev/null 2>&1 && sips -Z 760 -s formatOptions 50 /tmp/now.jpg --out now.jpg > /dev/null 2>&1
  date -u +%T > time.txt; git add -A; git commit -q --amend -m live; git push -q -f origin "live:refs/heads/live-$N"
  sleep 8
done
