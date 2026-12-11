/**
 * Verified place photos from Wikidata + Wikimedia Commons (free, no API key).
 *
 * Some Geoapify places include a Wikidata id (e.g. Masmak Palace = Q751987).
 * Wikidata's "image" property (P18) is a photo of THAT exact place, so we only
 * show a photo when it is linked to the place itself - never a random image.
 * Places without one get a generic category illustration instead.
 */
import { fetchJson } from './apiClient';

const WIKIDATA_API = 'https://www.wikidata.org/w/api.php';
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';
const THUMB_WIDTH = 640;

/** Removes HTML tags from Commons metadata (author names are often links). */
const stripHtml = (text = '') =>
  text
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^(.+?)\1$/, '$1'); // Commons sometimes repeats the text, e.g. "Unknown authorUnknown author"

/**
 * @param {string[]} wikidataIds e.g. ["Q751987", ...]
 * @returns {Promise<Record<string, {url, author, license, sourceUrl}>>} keyed by Wikidata id
 */
export async function getPlacePhotos(wikidataIds) {
  const ids = [...new Set(wikidataIds.filter(Boolean))].slice(0, 50);
  if (ids.length === 0) return {};

  // 1. Wikidata: which Commons file is the official image of each place?
  const entityParams = new URLSearchParams({
    action: 'wbgetentities',
    ids: ids.join('|'),
    props: 'claims',
    format: 'json',
    origin: '*', // allows the request from the browser (CORS)
  });
  const entities = (await fetchJson(`${WIKIDATA_API}?${entityParams}`)).entities || {};

  const fileByEntity = {};
  for (const [id, entity] of Object.entries(entities)) {
    const fileName = entity.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
    if (fileName) fileByEntity[id] = fileName;
  }
  const fileNames = Object.values(fileByEntity);
  if (fileNames.length === 0) return {};

  // 2. Commons: thumbnail URL, author and licence for those files.
  const imageParams = new URLSearchParams({
    action: 'query',
    titles: fileNames.map((name) => `File:${name}`).join('|'),
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: String(THUMB_WIDTH),
    format: 'json',
    origin: '*',
  });
  const pages = (await fetchJson(`${COMMONS_API}?${imageParams}`)).query?.pages || {};

  const infoByFile = {};
  for (const page of Object.values(pages)) {
    const image = page.imageinfo?.[0];
    if (!image?.thumburl) continue;
    infoByFile[page.title.replace(/^File:/, '').replace(/_/g, ' ')] = {
      url: image.thumburl,
      author: stripHtml(image.extmetadata?.Artist?.value) || 'Unknown author',
      license: image.extmetadata?.LicenseShortName?.value || 'See source',
      sourceUrl: image.descriptionurl,
    };
  }

  const photos = {};
  for (const [id, fileName] of Object.entries(fileByEntity)) {
    const info = infoByFile[fileName.replace(/_/g, ' ')];
    if (info) photos[id] = info;
  }
  return photos;
}
