const showScreen = (id) => {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
};

document.addEventListener('DOMContentLoaded', () => {
    const TRUTHS = [
        "الدوبامين يريك الإعلان ويخفي الندم.",
        "الـ ping الذي تنتظره وهمي، حياتك هي الحقيقية.",
        "فتح الموقع يعني كتابة الهزيمة في يومياتك.",
        "الرغبة ستهدأ في دقائق، لا تكن عبداً لها.",
        "ما تشعر به الآن مجرد موجة، ستنكسر وتختفي.",
        "أنت أقوى من هذا الاندفاع اللحظي.",
        "كل ثانية تقاوم فيها هي انتصار حقيقي.",
        "لا تستبدل راحتك الأبدية بمتعة زائفة."
    ];

    let victoryCount = 0;
    try { victoryCount = parseInt(localStorage.getItem('vicCount') || '0'); } catch(e){}

    const completeTool = () => {
        victoryCount++;
        localStorage.setItem('vicCount', victoryCount);
        document.getElementById('victory-stats').textContent = 'عدد الانتصارات: ' + victoryCount;
        showScreen('screen-3');
    };

    // --- Screen 1 ---
    document.getElementById('truth-message').textContent = TRUTHS[Math.floor(Math.random() * TRUTHS.length)];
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
    document.getElementById('slider-thumb').addEventListener('touchstart', (e) => {
        showScreen('screen-2');
        if (navigator.vibrate) navigator.vibrate(200);
    });

    // --- Tool Initializations ---
    // 1-9 Grid
    const initGrid = () => {
        const container = document.getElementById('grid-container');
        container.innerHTML = '';
        let next = 1;
        const nums = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
        nums.forEach(n => {
            const btn = document.createElement('button');
            btn.className = 'btn-secondary';
            btn.textContent = n;
            btn.style.padding = '20px';
            btn.addEventListener('click', () => {
                if (n === next) {
                    btn.style.backgroundColor = 'var(--emerald)';
                    next++;
                    if (next === 10) completeTool();
                } else {
                    btn.style.backgroundColor = 'red';
                    setTimeout(() => btn.style.backgroundColor = '', 200);
                }
            });
            container.appendChild(btn);
        });
    };
    document.getElementById('tool-grid').addEventListener('click', () => { initGrid(); showScreen('screen-tool-grid'); });

    // Math
    let mathQ = 0;
    const initMath = () => {
        mathQ = 0;
        nextMath();
    };
    const nextMath = () => {
        if (mathQ === 5) return completeTool();
        mathQ++;
        document.getElementById('math-progress').textContent = `${mathQ} / 5`;
        const a = Math.floor(Math.random()*10);
        const b = Math.floor(Math.random()*10);
        const ans = a + b;
        document.getElementById('math-question').textContent = `${a} + ${b} = ?`;
        const answers = document.getElementById('math-answers');
        answers.innerHTML = '';
        [ans, ans+1, ans-1].sort(() => Math.random() - 0.5).forEach(v => {
            const btn = document.createElement('button');
            btn.className = 'btn-secondary';
            btn.textContent = v;
            btn.style.padding = '15px';
            btn.addEventListener('click', () => {
                if (v === ans) nextMath();
                else btn.style.backgroundColor = 'red';
            });
            answers.appendChild(btn);
        });
    };
    document.getElementById('tool-math').addEventListener('click', () => { initMath(); showScreen('screen-tool-math'); });

    // Dhikr
    let dhikrCount = 0;
    const dhikrPhrases = ["سبحان الله", "الحمد لله", "أستغفر الله"];
    const initDhikr = () => {
        dhikrCount = 0;
        updateDhikr();
    };
    const updateDhikr = () => {
        const btn = document.getElementById('dhikr-btn');
        btn.textContent = `${dhikrCount} / 33`;
        document.getElementById('dhikr-phrase').textContent = dhikrPhrases[Math.floor(dhikrCount / 11)];
        if (navigator.vibrate) navigator.vibrate(25);
        if (dhikrCount === 33) completeTool();
    };
    document.getElementById('dhikr-btn').addEventListener('click', () => {
        dhikrCount++;
        updateDhikr();
    });
    document.getElementById('tool-dhikr').addEventListener('click', () => { initDhikr(); showScreen('screen-tool-dhikr'); });

    // Mirror
    let mirrorIdx = 0;
    const initMirror = () => {
        mirrorIdx = 0;
        updateMirror();
    };
    const updateMirror = () => {
        const contents = [
            {f: "سأطلب هذه الوجبة", b: "بعد 3 دقائق: ندم وانتفاخ"},
            {f: "سأفتح الموقع", b: "بعد 3 دقائق: ضياع وقت وطاقة"},
            {f: "سأؤجل العمل", b: "بعد 3 دقائق: ضغط وتوتر"},
            {f: "سأغضب", b: "بعد 3 دقائق: إرهاق عصبي"}
        ];
        const card = document.getElementById('mirror-content');
        let flipped = false;
        card.textContent = contents[mirrorIdx].f;
        card.onclick = () => {
            flipped = !flipped;
            card.textContent = flipped ? contents[mirrorIdx].b : contents[mirrorIdx].f;
        };
        document.getElementById('mirror-next').onclick = () => {
            mirrorIdx++;
            if (mirrorIdx === 4) completeTool();
            else updateMirror();
        };
    };
    document.getElementById('tool-mirror').addEventListener('click', () => { initMirror(); showScreen('screen-tool-mirror'); });

    // Shower
    let showerInterval;
    let showerTime = 300;
    const initShower = () => {
        showerTime = 300;
        updateShower();
        if (showerInterval) clearInterval(showerInterval);
    };
    const updateShower = () => {
        const m = Math.floor(showerTime / 60);
        const s = showerTime % 60;
        document.getElementById('shower-timer').textContent = `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
    };
    document.getElementById('shower-start').onclick = () => {
        if (showerInterval) clearInterval(showerInterval);
        showerInterval = setInterval(() => {
            showerTime--;
            updateShower();
            if (showerTime <= 0) {
                clearInterval(showerInterval);
                completeTool();
            }
        }, 1000);
    };
    document.getElementById('shower-reset').onclick = initShower;
    document.getElementById('shower-done').onclick = () => {
        clearInterval(showerInterval);
        completeTool();
    };
    document.getElementById('tool-shower').addEventListener('click', () => { initShower(); showScreen('screen-tool-shower'); });

    // --- Screen 3 & Modal ---
    document.getElementById('restart-btn').addEventListener('click', () => showScreen('screen-1'));
    const modal = document.getElementById('stats-modal');
    document.getElementById('stats-btn').addEventListener('click', () => {
        document.getElementById('modal-stats-body').innerHTML = `<p>مجموع الانتصارات: ${victoryCount}</p>`;
        modal.classList.add('active');
    });
    document.getElementById('close-modal').addEventListener('click', () => modal.classList.remove('active'));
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
