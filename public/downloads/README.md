# APK drop folder

Put the signed release APK here with the exact name referenced in `site.config.ts`
(default: `kaody-1.0.0.apk`), then bump `version`, `fileSize` and `sha256` there.

The checksum printed on the site is generated from `site.config.ts`, so it always
matches whatever you publish — no second place to edit.

> GitHub Pages serves files up to 100 MB; Android APKs of this size type (~9 MB) are fine.
> If you host the APK on GitHub Releases instead, set `downloadPath` in
> `site.config.ts` to the absolute release URL.
