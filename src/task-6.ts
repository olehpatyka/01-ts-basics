function loadFromStorage<T>(key: string, defaultValue: T): T {
    const saved = localStorage.getItem(key);
    return saved === null ? defaultValue : JSON.parse(saved);
}

const theme = loadFromStorage<string>("theme", "light");
const volume = loadFromStorage<number>("volume", 50);
const favorites = loadFromStorage<string[]>("favorites", []);

favorites.push("Phone");

console.log(theme, volume, favorites);
