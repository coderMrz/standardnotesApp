/**
 * Private self-hosted Windows build switch.
 *
 * Standard Notes gates several client-side features (Super editor, Files,
 * Folders, Smart Views, etc.) behind client subscription checks. For this
 * private deployment build we treat the local client as fully entitled.
 */
export const PRIVATE_DEPLOYMENT_UNLOCK_ALL = true
