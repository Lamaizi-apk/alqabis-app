document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    const getStorage = (key, defaultValue) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Error reading from localStorage', e);
            return defaultValue;
        }
    };

    const setStorage = (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error writing to localStorage', e);
        }
    };

    // --- Tab Switching ---
    const navTabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');

    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            navTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(tab.getAttribute('data-target')).classList.add('active');
        });
    });

    // --- Tab 1 Logic ---
    const unplugBtn = document.getElementById('unplug-btn');
    unplugBtn?.addEventListener('click', () => {
        let count = getStorage('unplugCount', 0);
        count++;
        setStorage('unplugCount', count);
        document.getElementById('unplug-count').textContent = count;
        alert('تم سحب القابس! ' + new Date().toLocaleTimeString());
    });

    // --- Initialization ---
    document.getElementById('unplug-count').textContent = getStorage('unplugCount', 0);
});
