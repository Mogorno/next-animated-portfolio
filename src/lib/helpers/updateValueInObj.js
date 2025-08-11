function updateObject(original, updates) {
    // Перевірка, чи є обидва аргументи об'єктами
    if (typeof original !== 'object' || typeof updates !== 'object') {
        console.error('Both arguments must be objects');
        return null;
    }

    // Перевірка, чи в об'єкті є щось для оновлення
    let hasUpdates = false;
    for (let key in updates) {
        if (updates.hasOwnProperty(key) && original.hasOwnProperty(key)) {
            hasUpdates = true;
            break;
        }
    }

    // Якщо нема обновлень, повертаємо null
    if (!hasUpdates) {
        return null;
    }

    // Створення нового об'єкту з оновленнями
    let updatedObject = { ...original }; // Копіюємо властивості початкового об'єкту
    for (let key in updates) {
        if (updates.hasOwnProperty(key) && original.hasOwnProperty(key)) {
            if (original[key] !== updates[key]) {
                updatedObject[key] = updates[key]; // Оновлюємо значення
            }
        }
    }

    return updatedObject;
}

export default updateObject;
