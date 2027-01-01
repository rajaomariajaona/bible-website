# Privacy Policy

**App:** Bible (Android, package `mg.toutestaccompli.bible`, and the web app installed from the website, section 7), published by Tout est accompli.
**Last updated:** 2027-01-01

This policy explains what the Bible app does with your data. In short: the app has no account, no ads, no analytics and no tracking. Your data stays on your phone, unless you turn on Google Drive sync, which stores a copy in your own Google Drive. The website is different: it measures its visits (section 8).

## 1. Data stored on your device

The app keeps these on your phone, in its private storage:

- **Your study data:** bookmarks, highlights, notes, open tabs and app preferences.
- **The last image you scanned** for a Bible reference (section 5).
- **Display settings:** theme, font, text size, the look of the daily verse pictures you share, whether you have seen the reader tour, and similar choices.
- **Downloaded Bibles** and their search index.
- **Your Bible repositories:** the list of repositories you added, with their order and on/off state.
- **Sync settings**, if you use Google Drive sync: which categories sync, the interval, the last sync time and error, a random device identifier, and the email address of the connected Google account, to show it in Settings. Disconnecting deletes the address. The phone keeps a fingerprint of it, from which the address can't be read, only to recognise whether you connect the same account next time.

The developer never receives this data. Uninstalling the app or clearing its data deletes it.

## 2. Network requests

The app connects to the internet only for these:

| What | Where | Data sent |
|------|-------|-----------|
| Bible catalog and Bible downloads | GitHub (`raw.githubusercontent.com`), and any other repository you add yourself | Standard HTTP request (your IP address, the file asked for) |
| Checking for and downloading app updates (version from GitHub) | Cloudflare, to check GitHub releases for a new version, and GitHub to download it | Standard HTTP request, including the app's name as user agent |
| Checking for and installing app updates (version from Google Play) | Google Play, through the Play Store app on your phone | What the Play Store sends for any app it updates |
| Google Drive sync (optional, off by default) | Google (`www.googleapis.com`; `accounts.google.com` to sign in from the web app) | See section 3 |
| Links you tap (for example in About) | The site you open, in your browser | Whatever your browser sends |

These services see your IP address like any website does, and handle it under their own privacy policies: [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Cloudflare](https://www.cloudflare.com/privacypolicy/), [Google](https://policies.google.com/privacy). The app sends no identifier, account or study data in these requests.

When you tap **Share** on selected verses or on the daily verse, your device's share sheet gives their text, or a picture of the daily verse, to the app you pick, which handles it under its own privacy policy. **Download image** saves that picture where you choose. The app itself sends them nowhere.

## 3. Google Drive sync (optional)

If you connect a Google account in **Settings › Data and backup › Google Drive sync**:

- **Permissions asked:** `drive.appdata` and `email`. The first gives the app access to a hidden folder in your Google Drive that only this app can see. The app cannot see, read or change any of your other Drive files. The second gives your email address, only to show in Settings which account is connected, to recognise it when you connect again, and to suggest it when you sign in again from the web app. It is never sent to the developer.
- **What is stored there:** a file `sync.json` with the categories you chose to sync (bookmarks, highlights, notes, tabs and app preferences, and the addresses of your Bible repositories), the deletions needed to sync them, and the random device identifiers of your devices. While a sync runs, a short-lived lock file `lock-<device>.json` is also stored there.
- **Why:** only to keep your study data the same on your devices. It is not used for anything else, not shown to anyone, and not sent to the developer. It is not encrypted by the app beyond Google's own storage protection.
- **Sign-in:** on Android, Google Play Services handles the sign-in. The app gets a short-lived access token for each sync and doesn't save it.
- **In the web app:** the page goes to Google's sign-in (`accounts.google.com`) and comes back with a short-lived access token for `drive.appdata`, plus your email address (`email`, shown in Settings). The token stays in the page's memory only, is never saved, and is gone when you close the app; your browser only keeps, for 10 minutes, a random code that checks the answer comes from your own sign-in. There is no background sync: when you open the app and a sync is due, it offers to sync in one tap. Disconnecting forgets the token at once.
- **Restoring on a new device:** on the first screen, **Restore from Google Drive** reads `sync.json` once to restore your data on this phone. The app then forgets its access on this device right away. The permission stays in your Google account, so your other devices keep syncing; you can remove it there (see **Deleting the Drive copy** below). To keep syncing on this device, turn the sync on in Settings.
- **Background sync:** if you choose an interval, Android runs the sync in the background, also when the app is closed. If **Sync now** finds no internet connection, the app syncs once in the background when the connection is back.
- **Stopping:** turn off a category, or disconnect, in the same settings page. Disconnecting stops all syncing on this device, which forgets its access. The permission stays in your Google account, so your other devices keep syncing, and the file already in Drive stays until you delete it. You can remove both as described below.
- **Deleting the Drive copy:** in Google Drive on the web, open **Settings › Manage apps**, find Bible, and choose **Delete hidden app data**. You can also remove the app's access at [myaccount.google.com/permissions](https://myaccount.google.com/permissions).

The app's use of information received from Google APIs follows the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## 4. Backup files

**Export** writes a file with your study data to the place you choose. **Import** reads a file you pick. The app sends neither anywhere. While an import downloads its Bibles, the app keeps a copy of the file, or of the data restored from Google Drive, in its private storage, to continue if it is closed. The copy is deleted when the import ends or you discard it. Keep exported files safe: they contain your notes in plain text.

## 5. Android permissions

- **Internet:** for the requests in section 2.
- **Install packages** (only in the version downloaded from GitHub): to install an app update you accepted.
- **Notifications:** for the daily verse, sync messages (for example "notes to resolve" or Bibles to download) and the progress of Bible downloads.
- **Foreground service** (type "data sync"): to finish a Bible download or a rebuild of the search index after you leave the app, with a notification while it runs. It makes the same requests as with the app open (section 2).
- **Prevent the phone from sleeping:** so that this work goes on with the screen off. It is used only while a download or a rebuild runs.
- **Camera:** to scan a printed Bible reference, only while the scanner is open. The photo you take, or a picture you choose or share to the app from another one, is read on your phone and never sent. The app keeps only the last one, in its private storage, so you can open it again: until you scan another, delete it in the scanner, or Android clears the app's cache.
- **Run at startup:** to schedule the daily verse again after the phone restarts.

## 6. The web demo

The website also offers a demo of the app in your browser. It stores in your browser's private storage, on your device only: a copy of the King James Version with its search index (so the next visit needs no download), your bookmarks, highlights, notes, open tabs and reading position, and the display settings. They are kept apart from the installed app's (section 7) and do not carry over to it. On its first start the demo deletes what an older version of the demo stored (its tabs, theme and language choice). The demo loads everything from the website itself (no third-party request) and sends nothing about what you do in it. The page around it is measured like the rest of the website (section 8). Clearing the site's data in your browser deletes all of it.

## 7. The web app

The website also offers the app itself, installed from your browser (Chrome, Edge, Samsung Internet, Firefox on Android, or Safari on iPhone and iPad). Installed, it works like the Android app without updates, and with Google Drive sync as section 3 describes: the Bibles you download, their search index, your bookmarks, highlights, notes, tabs and settings are stored in your browser's private storage, on your device only (and in your own Google Drive if you turn on sync). It downloads Bibles from the same repositories as the Android app (section 2) and loads the app itself from the website; apart from Google Drive sync if you use it, it sends nothing about you anywhere else. If you scan a printed Bible reference, your browser asks before the app uses the camera. The photo you take, or a picture you choose, is read in your browser and never sent; the app keeps only the last one, in memory, until you scan another, delete it in the scanner or close the app. This storage belongs to the website's address, shared with the demo above. Clearing the site's data in your browser deletes all of it. Uninstalling the app may not: on iPhone and iPad removing it from the Home Screen deletes its data, but Chrome and Edge (on Android and on computers) may keep it until you clear the site's data. Use **Export** to keep a backup.

## 8. The website

The website measures how it is used with [PostHog](https://posthog.com/privacy), which stores the data in the European Union: the pages you see, your clicks and your type of device. This never covers what you do inside the demo (section 6) or the web app (section 7), nor your study data.

- **Until you accept cookies**, this works without any. Your IP address is used only to compute a code that changes every day, and is not kept.
- **If you accept them**, PostHog also keeps an identifier in your browser, your IP address and a recording of how you move through the screen, where what you type is hidden.

You can change your mind at any time with the **Cookies** button on the website.

## 9. Children

The app sends the developer no personal data, from children or anyone else. The website does not ask who you are or how old you are (section 8). The only study data that leaves the device is what you choose to sync to your own Google Drive (section 3).

## 10. Changes to this policy

When the app's or the website's handling of data changes, this policy is updated and its date changes. The current version is always at this address.

## 11. Contact

Questions about this policy: open an issue at [github.com/rajaomariajaona/bible-db/issues](https://github.com/rajaomariajaona/bible-db/issues), or use the links at [tout-est-accompli.site](https://tout-est-accompli.site).
