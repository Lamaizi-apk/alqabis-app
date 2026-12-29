document.addEventListener('DOMContentLoaded', () => {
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

    // Unplug logic
    document.getElementById('unplug-btn')?.addEventListener('click', () => {
        alert('تم سحب القابس!');
    });

    // Export/Import placeholder
    document.getElementById('export-btn')?.addEventListener('click', () => {
        alert('جاري التصدير...');
    });
});
