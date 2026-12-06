const STORAGE_KEY = "tokyo-sansaku-state-v1";
const ITINERARY_RESET_VERSION = 10;

export function loadState(fallback) {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(fallback);
  const parsed = JSON.parse(saved);
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.activities) ||
      !Array.isArray(parsed.expenses) || !Array.isArray(parsed.packing)) {
    throw new Error("儲存的旅程資料格式不正確。");
  }
  const state = { ...structuredClone(fallback), ...parsed };
  if (!Array.isArray(state.shopping)) state.shopping = structuredClone(fallback.shopping);
  const storedItineraryVersion = Number.isInteger(parsed.itineraryVersion) ? parsed.itineraryVersion : 0;
  if (storedItineraryVersion < fallback.itineraryVersion) {
    if (storedItineraryVersion < ITINERARY_RESET_VERSION) {
      const customActivities = state.activities.filter((activity) =>
        activity && typeof activity.id === "string" && activity.id.startsWith("custom-")
      );
      state.activities = [...structuredClone(fallback.activities), ...customActivities];
      state.shopping = structuredClone(fallback.shopping);
    }
    state.itineraryVersion = fallback.itineraryVersion;
  }
  const savedShopping = new Map(
    (Array.isArray(parsed.shopping) ? parsed.shopping : [])
      .filter((item) => item && typeof item.id === "string")
      .map((item) => [item.id, item])
  );
  state.shopping = state.shopping.map((item) => {
    const savedItem = savedShopping.get(item.id);
    return savedItem && savedItem.title === item.title && savedItem.checked === true
      ? { ...item, checked: true }
      : item;
  });
  const savedPacking = new Map(
    parsed.packing
      .filter((item) => item && typeof item.id === "string")
      .map((item) => [item.id, item])
  );
  const defaultPackingIds = new Set(fallback.packing.map((item) => item.id));
  state.packing = [
    ...fallback.packing.map((item) => {
      const savedItem = savedPacking.get(item.id);
      return savedItem && savedItem.title === item.title && savedItem.category === item.category
        ? { ...item, checked: savedItem.checked === true }
        : item;
    }),
    ...parsed.packing.filter((item) =>
      item && typeof item.id === "string" && !defaultPackingIds.has(item.id)
    )
  ];
  return state;
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
