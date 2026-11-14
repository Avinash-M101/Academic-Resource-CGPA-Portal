// Local Storage helper for AcademicHub

const PortalStorage = {

    // Save data in Local Storage
    save: function (key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },

    // Get data from Local Storage
    get: function (key, defaultValue = null) {
        const savedValue = localStorage.getItem(key);

        if (savedValue === null) {
            return defaultValue;
        }

        try {
            return JSON.parse(savedValue);
        } catch (error) {
            return defaultValue;
        }
    },

    // Remove data from Local Storage
    remove: function (key) {
        localStorage.removeItem(key);
    }
};