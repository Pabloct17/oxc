import { rawTransferSupported as rawTransferSupportedBinding } from "../bindings.js";

let rawTransferIsSupported = null;

/**
 * Returns `true` if `experimentalRawTransfer` is option is supported.
 *
 * Raw transfer is only supported on 64-bit little-endian systems.
 * It also requires the JS runtime to support external `ArrayBuffer`s (e.g. Electron does not),
 * and the system to be able to allocate the memory for a raw transfer buffer (Linux systems which
 * do not overcommit memory may not be able to).
 *
 * No easy way to determine pointer width in JS, or if system/runtime requirements are met,
 * so call a function on Rust side to find out.
 *
 * @returns {boolean} - `true` if raw transfer is supported on this platform
 */
export function rawTransferSupported() {
  if (rawTransferIsSupported === null) rawTransferIsSupported = rawTransferSupportedBinding();
  return rawTransferIsSupported;
}
