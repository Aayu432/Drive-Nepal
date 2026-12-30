/**
 * Text-to-image helper for DriveNP marketing imagery.
 *
 * Vehicle photography must be consistent in aspect ratio and crop so cards align
 * cleanly across the grid. Prompts are encoded here so callers stay declarative.
 */
const IMAGE_ENDPOINT = "https://coresg-normal.trae.ai/api/ide/v1/text_to_image";

/** @typedef {"square_hd"|"square"|"portrait_4_3"|"portrait_16_9"|"landscape_4_3"|"landscape_16_9"} ImageSize */

/**
 * @param {string} prompt
 * @param {ImageSize} [imageSize]
 * @returns {string}
 */
export function buildImage(prompt, imageSize = "landscape_16_9") {
  return `${IMAGE_ENDPOINT}?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`;
}
