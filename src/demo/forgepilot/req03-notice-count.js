// Demo fixture: read action updates the list but leaves the unread badge stale.
export function markRead(notices, id) {
  return notices.map((notice) => notice.id === id ? { ...notice, read: true } : notice);
}
