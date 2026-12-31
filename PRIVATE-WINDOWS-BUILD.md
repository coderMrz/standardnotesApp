# Standard Notes Private — Windows Build

This branch contains a private Windows-oriented build of the Standard Notes desktop client based on the AGPL-3.0 source in `standardnotes/app`.

## Changes

- `packages/web/src/javascripts/Controllers/Subscription/SubscriptionController.ts`
  - Treats the private client as subscribed so the Plugin Gallery overlay is removed and plugin install buttons are enabled.
- `packages/snjs/lib/Services/Features/PrivateDeployment.ts`
  - Adds `PRIVATE_DEPLOYMENT_UNLOCK_ALL = true` for this private build.
- `FeaturesService` / `GetFeatureStatusUseCase`
  - Treats native client features as entitled in this private build (Super editor, Files, Folders, Smart Views, etc.).
- `packages/desktop/app/javascripts/Main/Strings/index.ts`, `packages/desktop/app/package.json`, `packages/desktop/package.json`
  - Uses the separate product name `Standard Notes Private` and app id `org.standardnotes.standardnotes.private`.
- `packages/desktop/app/javascripts/Main/Store/createSanitizedStoreData.ts`
  - Disables auto-update by default for the private build.
- `packages/desktop/app/javascripts/Main/HomeServer/HomeServerManager.ts`
  - Lazily loads the bundled Home Server implementation and disables it by default in the private build.
- `packages/desktop/package.json`
  - Removes Windows signing configuration for the local unsigned build.
  - Configures the NSIS installer target.
- `packages/services/src/Domain/Device/MobileDeviceInterface.ts`
  - Removes the build-time dependency on mobile-only type declarations so the desktop workspace can build independently.

## Windows Build Notes

- Use Node.js `22.14.0` (see `.nvmrc`).
- Electron native module `keytar.node` must be present at:
  - `packages/desktop/app/node_modules/keytar/build/Release/keytar.node`
  - It is copied into `packages/desktop/app/dist/...` during the desktop webpack build.
- Build commands:

```bash
yarn install
yarn build:desktop
cd packages/desktop
./node_modules/.bin/electron-builder --win --x64 --publish=never \
  --config.npmRebuild=false \
  --config.win.signAndEditExecutable=false \
  --c.extraMetadata.version=3.203.7
```

Output:

- `packages/desktop/dist/standard-notes-private-3.203.7-win-x64.exe`
- `packages/desktop/dist/win-unpacked/`

## Verification

- Packaged app starts successfully.
- `getFeatureStatus('com.standardnotes.super-editor')` returns `Entitled`.
- Files, Folders and Smart Views entitlement checks return `Entitled`.
- Super editor is `contenteditable=true` and edits update note content.
- Sync server address is configured locally in the build environment and is not committed to this repository.
