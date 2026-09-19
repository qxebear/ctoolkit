/** Packs one or more same-format PNG image buffers into a valid .ico container (PNG-in-ICO, supported by all modern OSes/browsers). */
export function encodeIco(images: { size: number; png: ArrayBuffer }[]): Blob {
  const count = images.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  const dirSize = dirEntrySize * count;

  let offset = headerSize + dirSize;
  const parts: BlobPart[] = [];

  const header = new ArrayBuffer(headerSize);
  const headerView = new DataView(header);
  headerView.setUint16(0, 0, true); // reserved
  headerView.setUint16(2, 1, true); // type: 1 = icon
  headerView.setUint16(4, count, true);
  parts.push(header);

  const dirBuffers: ArrayBuffer[] = [];
  for (const img of images) {
    const dir = new ArrayBuffer(dirEntrySize);
    const view = new DataView(dir);
    const dim = img.size >= 256 ? 0 : img.size; // 0 means 256 in ICO spec
    view.setUint8(0, dim); // width
    view.setUint8(1, dim); // height
    view.setUint8(2, 0); // color palette
    view.setUint8(3, 0); // reserved
    view.setUint16(4, 1, true); // color planes
    view.setUint16(6, 32, true); // bits per pixel
    view.setUint32(8, img.png.byteLength, true); // size of image data
    view.setUint32(12, offset, true); // offset of image data
    offset += img.png.byteLength;
    dirBuffers.push(dir);
  }
  parts.push(...dirBuffers);
  for (const img of images) parts.push(img.png);

  return new Blob(parts, { type: "image/x-icon" });
}
