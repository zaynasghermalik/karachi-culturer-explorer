import type { Bookmark } from '@shared/schema';

const BOOKMARKS_KEY = 'kce_bookmarks';

export function getBookmarks(): Bookmark[] {
  try {
    const stored = localStorage.getItem(BOOKMARKS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function isBookmarked(placeId: string): boolean {
  const bookmarks = getBookmarks();
  return bookmarks.some(b => b.placeId === placeId);
}

export function toggleBookmark(placeId: string): boolean {
  const bookmarks = getBookmarks();
  const index = bookmarks.findIndex(b => b.placeId === placeId);
  
  if (index >= 0) {
    bookmarks.splice(index, 1);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    // Dispatch event to notify other components
    window.dispatchEvent(new Event('bookmarkChanged'));
    return false;
  } else {
    bookmarks.push({ placeId, timestamp: Date.now() });
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    // Dispatch event to notify other components
    window.dispatchEvent(new Event('bookmarkChanged'));
    return true;
  }
}

export function getBookmarkedPlaceIds(): string[] {
  return getBookmarks().map(b => b.placeId);
}

export function clearAllBookmarks(): void {
  localStorage.removeItem(BOOKMARKS_KEY);
}
