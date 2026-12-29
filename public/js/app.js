document.addEventListener('DOMContentLoaded', () => {
    const TRUTHS = [
        "الدوبامين يريك الإعلان ويخفي الندم.",
        "الـ ping الذي تنتظره وهمي، حياتك هي الحقيقية.",
        "فتح الموقع يعني كتابة الهزيمة في يومياتك.",
        "الرغبة ستخبو في دقائق، لا تكن عبداً لها.",
        "ما تشعر به الآن مجرد موجة، ستنكسر وتختفي.",
        "أنت أقوى من هذا الاندفاع اللحظي.",
        "كل ثانية تقاوم فيها هي انتصار حقيقي.",
        "لا تستبدل راحتك الأبدية بمتعة زائفة."
    ];

    let victoryCount = 0;
    try { victoryCount = parseInt(localStorage.getItem('vicCount') || '0'); } catch(e){}

    // --- Screens ---
    const showScreen = (id) => {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(id).classList.add('active');
    };

    // --- Screen 1 ---
    document.getElementById('truth-message').textContent = TRUTHS[Math.floor(Math.random() * TRUTHS.length)];

    // Breathing
    const breathCircle = document.getElementById('breath-circle');
    const breathText = document.getElementById('breath-text');
    let inhaling = true;
    const breathe = () => {
        breathCircle.style.transform = inhaling ? 'scale(1.2)' : 'scale(1)';
        breathText.textContent = inhaling ? 'شهيق (4)' : 'زفير (6)';
        inhaling = !inhaling;
        setTimeout(breathe, inhaling ? 6000 : 4000);
    };
    breathe();

    // Slider
    const thumb = document.getElementById('slider-thumb');
    thumb.addEventListener('touchstart', (e) => {
        showScreen('screen-2');
        if (navigator.vibrate) navigator.vibrate(200);
    });

    // --- Screen 2 & Tools ---
    document.querySelectorAll('.tool-card').forEach(card => {
        card.addEventListener('click', () => {
            victoryCount++;
            localStorage.setItem('vicCount', victoryCount);
            document.getElementById('victory-stats').textContent = 'عدد الانتصارات: ' + victoryCount;
            showScreen('screen-3');
        });
    });

    // --- Screen 3 & Modal ---
    document.getElementById('restart-btn').addEventListener('click', () => showScreen('screen-1'));

    const modal = document.getElementById('stats-modal');
    document.getElementById('stats-btn').addEventListener('click', () => {
        document.getElementById('modal-stats-body').innerHTML = `
            <p>مجموع الانتصارات: ${victoryCount}</p>
        `;
        modal.classList.add('active');
    });

    document.getElementById('close-modal').addEventListener('click', () => modal.classList.remove('active'));

    // Export/Import
    document.getElementById('export-btn').addEventListener('click', () => {
        const data = JSON.stringify({ victoryCount });
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'alqabis_backup.json';
        a.click();
    });
});
