#!/usr/bin/env bash
# Builds and signs the Android app of Horizons (assets = the finished page that `npm run build` writes). No Gradle needed.
# Usage: KEY=key.jks KEY_PASS=password.txt ANDROID_JAR=android-all.jar android/build.sh [version name] [version code]
# Tools: Ubuntu's packages aapt zipalign apksigner dalvik-exchange. ANDROID_JAR: org.robolectric:android-all (Google's mirror of Maven Central:
# https://maven-central.storage-download.googleapis.com/maven2/org/robolectric/android-all/13-robolectric-9030017/android-all-13-robolectric-9030017.jar)
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); www=${WWW:-$here/../dist/www}; work=${WORK:-$here/../dist/apk}; out=${OUT:-$here/../dist/Horizons.apk}
name=${1:-1.0}; code=${2:-$(( $(date +%s) / 60 ))}; min=24; target=36; jar=${ANDROID_JAR:?where is the framework file}
[ -f "$www/index.html" ] || { echo "run npm run build first" >&2; exit 1; }
rm -rf "$work/build"; mkdir -p "$work/build/classes" "$work/build/assets"; cp -r "$www" "$work/build/assets/www"
aapt2 compile --dir "$here/res" -o "$work/build/res.zip"
aapt2 link -I "$jar" --manifest "$here/AndroidManifest.xml" --min-sdk-version $min --target-sdk-version $target --version-code "$code" --version-name "$name" -0 webp -0 woff2 -A "$work/build/assets" -o "$work/build/base.apk" "$work/build/res.zip"
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -classpath "$jar" -d "$work/build/classes" $(find "$here/java" -name '*.java')
dalvik-exchange --dex --min-sdk-version=$min --output="$work/build/classes.dex" "$work/build/classes"
(cd "$work/build" && zip -q -X base.apk classes.dex)
zipalign -p -f 4 "$work/build/base.apk" "$work/build/aligned.apk"
apksigner sign --ks "${KEY:?where is the signing key}" --ks-pass "file:${KEY_PASS:?where is its password}" --out "$out" "$work/build/aligned.apk"
rm -f "$out.idsig"; apksigner verify --min-sdk-version $min --print-certs "$out" | head -3; ls -l "$out" | awk '{print $5, $9}'
