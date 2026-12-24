#!/usr/bin/env node
/**
 * Apply SOTI MobiControl kiosk / tablet settings to the generated Capacitor
 * Android project. `android/` is gitignored, so this script is the source of
 * truth after `npx cap add android` / `npx cap sync android`.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ANDROID = path.join(ROOT, "android");
const APP = path.join(ANDROID, "app");
const MAIN_ACTIVITY_SRC = path.join(ROOT, "scripts/android-kiosk/MainActivity.java");
const MAIN_ACTIVITY_DEST = path.join(
  APP,
  "src/main/java/com/wellspect/healthbuddy/MainActivity.java",
);
const MANIFEST = path.join(APP, "src/main/AndroidManifest.xml");
const STYLES = path.join(APP, "src/main/res/values/styles.xml");
const STRINGS = path.join(APP, "src/main/res/values/strings.xml");
const COLORS = path.join(APP, "src/main/res/values/colors.xml");
const GRADLE_PROPS = path.join(ANDROID, "gradle.properties");
const LOCAL_PROPS = path.join(ANDROID, "local.properties");

function fail(message) {
  console.error(message);
  process.exit(1);
}

function requireFile(file) {
  if (!fs.existsSync(file)) fail(`Missing ${file}. Run npx cap add android first.`);
}

function writeIfChanged(file, contents) {
  const prev = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  if (prev === contents) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
}

function patchManifest(xml) {
  let next = xml;
  if (!next.includes('android:name=".MainActivity"')) {
    fail("AndroidManifest.xml is missing MainActivity");
  }
  if (!next.includes("android.intent.action.MAIN") || !next.includes("android.intent.category.LAUNCHER")) {
    fail("MainActivity must keep MAIN/LAUNCHER so SOTI Lockdown can start the app");
  }

  next = next.replace(
    /<activity\b([^>]*android:name="\.MainActivity"[^>]*)>/s,
    (_match, attrs) => {
      let nextAttrs = attrs;
      const setAttr = (name, value) => {
        const re = new RegExp(`\\s${name}="[^"]*"`);
        if (re.test(nextAttrs)) nextAttrs = nextAttrs.replace(re, ` ${name}="${value}"`);
        else nextAttrs += ` ${name}="${value}"`;
      };
      setAttr("android:exported", "true");
      setAttr("android:launchMode", "singleTask");
      setAttr("android:screenOrientation", "fullSensor");
      setAttr("android:hardwareAccelerated", "true");
      setAttr("android:resizeableActivity", "true");
      setAttr(
        "android:configChanges",
        "orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation|density|layoutDirection",
      );
      const ordered = nextAttrs
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((part) => `            ${part}`)
        .join("\n");
      return `<activity\n${ordered}>`;
    },
  );

  if (!next.includes("android:usesCleartextTraffic=")) {
    next = next.replace(
      "<application",
      '<application\n        android:usesCleartextTraffic="false"',
    );
  }
  return next;
}

function patchStyles(xml) {
  if (xml.includes("android:windowFullscreen")) return xml;
  return xml.replace(
    '<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">',
    `<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="android:windowFullscreen">true</item>
        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>`,
  );
}

function patchStrings(xml) {
  return xml
    .replace(
      /<string name="app_name">[^<]*<\/string>/,
      '<string name="app_name">Wellspect Care Companion</string>',
    )
    .replace(
      /<string name="title_activity_main">[^<]*<\/string>/,
      '<string name="title_activity_main">Wellspect Care Companion</string>',
    )
    .replace(
      /<string name="package_name">[^<]*<\/string>/,
      '<string name="package_name">com.wellspect.healthbuddy</string>',
    );
}

function patchGradleProps(text) {
  if (text.includes("org.gradle.jvmargs=")) {
    return text.replace(/org\.gradle\.jvmargs=.*/g, "org.gradle.jvmargs=-Xmx4g");
  }
  return `${text.trimEnd()}\norg.gradle.jvmargs=-Xmx4g\n`;
}

function writeLocalProperties() {
  const sdk =
    process.env.ANDROID_HOME ||
    process.env.ANDROID_SDK_ROOT ||
    "/opt/android-sdk";
  writeIfChanged(LOCAL_PROPS, `sdk.dir=${sdk}\n`);
}

function generateIcons() {
  const result = spawnSync(
    "python3",
    [path.join(ROOT, "scripts/generate-android-icons.py"), path.join(APP, "src/main/res")],
    { stdio: "inherit" },
  );
  if (result.status !== 0) fail("Failed to generate Android launcher icons");
}

function main() {
  requireFile(ANDROID);
  requireFile(MAIN_ACTIVITY_SRC);
  requireFile(MANIFEST);
  requireFile(STYLES);
  requireFile(STRINGS);

  writeIfChanged(
    COLORS,
    `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#182642</color>
    <color name="colorPrimaryDark">#182642</color>
    <color name="colorAccent">#FFFFFF</color>
</resources>
`,
  );
  writeIfChanged(MAIN_ACTIVITY_DEST, fs.readFileSync(MAIN_ACTIVITY_SRC, "utf8"));
  writeIfChanged(MANIFEST, patchManifest(fs.readFileSync(MANIFEST, "utf8")));
  writeIfChanged(STYLES, patchStyles(fs.readFileSync(STYLES, "utf8")));
  writeIfChanged(STRINGS, patchStrings(fs.readFileSync(STRINGS, "utf8")));
  writeIfChanged(GRADLE_PROPS, patchGradleProps(fs.readFileSync(GRADLE_PROPS, "utf8")));
  writeLocalProperties();
  generateIcons();

  const manifest = fs.readFileSync(MANIFEST, "utf8");
  if (!manifest.includes("android.intent.category.LAUNCHER")) {
    fail("LAUNCHER intent filter missing after kiosk configuration");
  }
  console.log("Configured Android project for SOTI MobiControl kiosk testing");
}

main();
