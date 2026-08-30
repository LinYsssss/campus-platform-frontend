// Demo fixture: accepts any file and provides no retry path.
export function upload(file, send) {
  return send(file);
}
