const get = (key) => {
  try {
    const saved = localStorage.getItem(key);
    return saved == null ? null : JSON.parse(saved);
  } catch (e) {
    console.error("Проблема: ", e);
    return null;
  }
};

const set = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Не удалось сохранить данные:", e);
  }
};

export const localStorageService = { get, set };
