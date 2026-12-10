const generate = document.querySelector('#generate');
const box = document.querySelector('#reviewBox');
const review = document.querySelector('#review');
const reviewLang = document.querySelector('#reviewLang');
const reviewTopic = document.querySelector('#reviewTopic');
const reviewProgress = document.querySelector('#reviewProgress');
const copy = document.querySelector('#copy');
const copyLabel = copy.querySelector('.copyLabel');
const toast = document.querySelector('#toast');

const headerIcon = document.querySelector('#headerIcon');
const subtitle = document.querySelector('#appSubtitle');
const trigger = document.querySelector('#appTrigger');
const menu = document.querySelector('#appMenu');
const appSearch = document.querySelector('#appSearch');
const appOptions = document.querySelector('#appOptions');
const pickerRoot = document.querySelector('#appPicker');
const selectedName = document.querySelector('#selectedName');
const selectedIcon = document.querySelector('#selectedIcon');
const bottomActions = document.querySelector('#bottomActions');
const downloadLink = document.querySelector('#downloadLink');
const directReview = document.querySelector('#directReview');
const langFilter = document.querySelector('#langFilter');
const langButtons = [...langFilter.querySelectorAll('.segBtn')];

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const appMeta = {
    "com.unscroll.focus": {
        label: "CleanScroll",
        icon: "https://play-lh.googleusercontent.com/pcsb/AEecphals7ioJnR1tX1-0dmEk_DEVaeXU3HKPHrlXKDwk11vjqM7eIwlh0v1KXZFbXVPFQ6mXEZZm6we0KSVqME-YT_33ijRvQ=w240-h480"
    },
    "com.kidslearning.funandlearngame.childgame": {
        label: "MathRush 3D",
        icon: "https://play-lh.googleusercontent.com/pcsb/AEecphaeTdEdyxMpPTWi40xrSPaVQhVUvPLO9LIVCeNIo6Xxp17gtpF6zW6R08NZ0YlQaDm-GMUKNdCdGPK2D5wFk0T6U_BakZg=w240-h480"
    },
    "com.agriwing.farmdrone": {
        label: "AgriWing",
        icon: "https://play-lh.googleusercontent.com/jcbh3ixvNVZ27hlvX7-ARwCM22HqS25674w7arwX2esfNMkzV1BEro_zO-GZMLWEbIqs1cK5xvXS7z5g7z7h=w240-h480"
    },
    "com.coloring.drawing.kids.games": {
        label: "Little Color",
        icon: "https://play-lh.googleusercontent.com/vXlDqVdLaFZG1wVzAegiKh2_I90zCyu_ExTEqMi6TbSLuM5GGirBXKB3nwOLuc0YcI9qWal1mvhasjjGbTjG5yc=w240-h480"
    },
    "com.fungames.ninjahero": {
        label: "Ninja Hero",
        icon: "https://play-lh.googleusercontent.com/e6mpza1fpaZrEEeO8KuvLh9Cn2-bwFlgyohnhOvs9tGq31hqN2IAEzUmjpS5QwDz7kpAhzjAXgO7s9UTMGw9HQ=w240-h480"
    },
    "com.gpsmapcamera.geotagginglocationonphoto.gpsphotolocation": {
        label: "GeoTag Camera",
        icon: "https://play-lh.googleusercontent.com/5Dh0lafvweTWHt_v_B_PaWbiQvjsQEWnNO2iolKD-8MlWWY6vqk0INCdquAZSsBie6YBWMDxxkhtprZWTdTS-Q=w240-h480"
    },
    "com.krishapps.flipclock.clock.stopwatch.stopclock.timer": {
        label: "FLIP Clock Pro",
        icon: "https://play-lh.googleusercontent.com/XW1Ne62wkcViN1_OdfMI8kO7WhIKcnJ5a26KB5C1B457wKWiuaXQK_1Vz3HDpTrQbTTWFIQVFQyXkf171j8koA=w240-h480"
    },
    "com.apps.todo.list.notes.reminders": {
        label: "Notask",
        icon: "https://play-lh.googleusercontent.com/2j5kCxN2a0mohWW7QZK2WnrdvFhLVTSxvilcqe9cb23RABhGgCNB0kOYofUbZUZ52D_YiP2AzgNwExe8jEMX=w240-h480"
    },
    "com.randomgames.rockpaperscissor.diceroll.coin_tosser": {
        label: "Coin Tosser",
        icon: "https://play-lh.googleusercontent.com/MzVhzLuB_TlboWj5dcEwdt1kTIfQwxHKDEkgduqODf-sEG2ECxLI8IzeXedOwY1HyYWqKn5oEugZdlvaRrzotw=w240-h480"
    },
    "com.krishhapps.weathertoday.environmental.tracker.radar.rain.uv.aqi.widget.forcast": {
        label: "Weather Today",
        icon: "https://play-lh.googleusercontent.com/tXM0uawILOKU5PjzlPWlbzd0hitSSwJ89ETYCV4qgfCh8dZ8D9OAdaWcsTqS3eQ1UY5L2B8UoHzaw-9-IA04sw=w240-h480"
    },
    "com.ageonplanets.age_calculator": {
        label: "Age Calculator",
        icon: "https://play-lh.googleusercontent.com/2E0YlQRhX6M6Z3Gwel9dLnAx2ahM4QUH8X1nWjqjH1ekxOhyAJ1fHHwRCZ1FG0m4epDgtbvbcdwzgIn81I1NhA=w240-h480"
    },
    "com.krishhapps.speaker_cleaner": {
        label: "Speaker Cleaner",
        icon: "https://play-lh.googleusercontent.com/vxo8YVBZO6psA8GQm86tqx7oARlJtpnxrwGVInw8iFsZBstQ6e670_kJKZ3cbAf5jDtZQ2Kn2KffQulUoqEPog=w240-h480"
    },
    "com.smarttoolshub.qrscanner": {
        label: "Smart QR Scanner",
        icon: "https://play-lh.googleusercontent.com/tbMYlykaxBbcObIO8ybFaOEJD1SV_pzbCwiwMW-ts46sOGrhvDd2fK0yumNhcSE_26by0eM7MaQxjrz5K13ARg=w240-h480"
    },
    "com.messagedirect.whatsappdirectmessageapp": {
        label: "WhatsDirectPro",
        icon: "https://play-lh.googleusercontent.com/uKJTiHhTL2oUEEjv7aN4EJF2nWO2rqbAENLBO_-jh-CoyTaAqCwGn-6TSFIvNvYp-pgoBSSw7fyayElT_8UBNg=w240-h480"
    }
};

const appIndex = new Map();
const states = new Map();
let optionEntries = [];
let emptyEl = null;
let totalApps = 0;
let activeId = '';
let activeLang = 'all';
let data = [];
let current = null;
let isCopied = false;
let toastTimer;
let iconTimer;

function hideBrokenImg() {
    this.hidden = true;
}

function createIcon(entry, size, lazy = false) {
    const span = document.createElement('span');
    span.className = 'appIcon';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = entry.initials;

    if (entry.icon) {
        const img = document.createElement('img');
        img.alt = '';
        img.width = size;
        img.height = size;
        img.decoding = 'async';
        if (lazy) img.loading = 'lazy';
        img.addEventListener('error', hideBrokenImg, { once: true });
        img.src = entry.icon;
        span.append(img);
    }

    return span;
}

function getFilteredReviews(entry) {
    if (activeLang === 'all') return entry.app.reviews;
    let list = entry.byLang.get(activeLang);
    if (!list) {
        list = entry.app.reviews.filter(r => r.language === activeLang);
        entry.byLang.set(activeLang, list);
    }
    return list;
}

function resetIcon() {
    clearTimeout(iconTimer);
    if (!isCopied) return;
    isCopied = false;
    copy.classList.remove('done');
    copyLabel.textContent = 'Copy';
    copy.setAttribute('aria-label', 'Copy sample review');
}

function renderCurrentReview(animate = true) {
    if (!current) {
        box.hidden = true;
        review.textContent = '';
        return;
    }

    review.textContent = current.review;
    reviewLang.textContent = current.language || 'English';
    reviewTopic.textContent = current.topic || '';
    reviewProgress.textContent = 'Random pick';
    box.hidden = false;

    if (animate && !reducedMotion.matches && typeof box.animate === 'function') {
        box.animate(
            [
                { opacity: 0, transform: 'translateY(6px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ],
            { duration: 250, easing: 'ease-out' }
        );
    }
    resetIcon();
}

function showNextReview(animate = true) {
    const len = data.length;
    if (!len) {
        current = null;
        renderCurrentReview(false);
        return;
    }
    let idx = Math.floor(Math.random() * len);
    if (len > 1 && data[idx] === current) {
        idx = (idx + 1 + Math.floor(Math.random() * (len - 1))) % len;
    }
    current = data[idx];
    states.set(`${activeId}::${activeLang}`, current);
    renderCurrentReview(animate);
}

function updateReviews() {
    const entry = appIndex.get(activeId);
    if (!entry) return;

    data = getFilteredReviews(entry);
    subtitle.textContent = `${data.length} ${activeLang === 'all' ? '' : activeLang + ' '}reviews ready · ${totalApps} apps`;

    const key = `${activeId}::${activeLang}`;
    current = states.get(key) ?? null;

    if (!current && data.length) {
        showNextReview(false);
    } else {
        renderCurrentReview(false);
    }
}

function selectApp(appId) {
    if (!totalApps) return;
    const entry = appIndex.get(appId);

    if (!entry) {
        activeId = '';
        headerIcon.replaceChildren();
        selectedName.textContent = 'Select App';
        selectedIcon.replaceChildren();
        trigger.setAttribute('aria-label', 'Select app');
        subtitle.textContent = `Choose an app to see reviews · ${totalApps} apps`;
        bottomActions.hidden = true;
        generate.disabled = true;
        data = [];
        current = null;
        renderCurrentReview(false);
        return;
    }

    activeId = entry.id;
    headerIcon.replaceChildren(createIcon(entry, 52));
    selectedName.textContent = entry.label;
    selectedIcon.replaceChildren(createIcon(entry, 30));
    trigger.setAttribute('aria-label', `Select app: ${entry.label}`);

    for (const item of optionEntries) {
        item.el.setAttribute('aria-selected', String(item.id === activeId));
    }

    if (entry.storeUrl) {
        downloadLink.href = entry.storeUrl;
        directReview.href = entry.reviewUrl;
        bottomActions.hidden = false;
    } else {
        bottomActions.hidden = true;
    }
    generate.disabled = false;

    updateReviews();
}

function buildOptions(apps) {
    const frag = document.createDocumentFragment();
    optionEntries = apps.map((app, index) => {
        const meta = appMeta[app.id];
        const label = meta?.label || app.name;
        const icon = meta?.icon || '';
        const initials = label.split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase();
        const storeUrl = app.play_store_url || '';
        let reviewUrl = '';
        if (storeUrl) {
            const url = new URL(storeUrl);
            url.searchParams.set('showAllReviews', 'true');
            reviewUrl = url.toString();
        }

        const entry = {
            id: app.id,
            app,
            label,
            initials,
            icon,
            storeUrl,
            reviewUrl,
            byLang: new Map()
        };
        appIndex.set(app.id, entry);

        const opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'appOption';
        opt.setAttribute('role', 'option');
        opt.dataset.id = app.id;
        opt.title = app.name;
        opt.setAttribute('aria-label', app.name);
        opt.setAttribute('aria-selected', 'false');

        const name = document.createElement('span');
        name.className = 'optionName';
        name.textContent = label;

        const number = document.createElement('span');
        number.className = 'optionNumber';
        number.textContent = String(index + 1);

        const check = document.createElement('span');
        check.className = 'optionCheck';
        check.textContent = '✓';
        check.setAttribute('aria-hidden', 'true');

        opt.append(createIcon(entry, 28, true), name, number, check);
        frag.append(opt);

        return {
            id: app.id,
            searchText: `${label.toLowerCase()} ${app.name.toLowerCase()}`,
            el: opt
        };
    });

    emptyEl = document.createElement('div');
    emptyEl.className = 'menuEmpty';
    emptyEl.textContent = 'No matching apps found';
    emptyEl.hidden = true;
    frag.append(emptyEl);

    appOptions.replaceChildren(frag);
}

function filterOptions(filter = '') {
    if (!emptyEl) return;
    const query = filter.trim().toLowerCase();
    let anyVisible = false;

    for (const item of optionEntries) {
        const match = !query || item.searchText.includes(query);
        item.el.hidden = !match;
        if (match) anyVisible = true;
    }
    emptyEl.hidden = anyVisible;
}

function closeMenu(focus = false) {
    if (menu.hidden) return;
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (focus) trigger.focus();
}

function positionMenu() {
    const rect = trigger.getBoundingClientRect();
    const below = window.innerHeight - rect.bottom - 14;
    const above = rect.top - 14;
    const up = below < 280 && above > below;

    menu.classList.toggle('above', up);
    menu.style.maxHeight = `${Math.min(280, Math.max(120, up ? above : below))}px`;
}

function openMenu() {
    appSearch.value = '';
    filterOptions('');
    positionMenu();
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    if (activeId) {
        const selected = optionEntries.find(item => item.id === activeId)?.el;
        if (selected) {
            appOptions.scrollTop = Math.max(0, selected.offsetTop - appOptions.clientHeight / 2 + selected.offsetHeight / 2);
        }
    }
    appSearch.focus({ preventScroll: true });
}

appOptions.addEventListener('click', e => {
    const opt = e.target.closest('.appOption');
    if (!opt) return;
    const nextId = opt.dataset.id;
    if (nextId !== activeId) selectApp(nextId);
    closeMenu(true);
});

appSearch.addEventListener('input', () => {
    filterOptions(appSearch.value);
});

appSearch.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        optionEntries.find(item => !item.el.hidden)?.el.focus();
    } else if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
    }
});

trigger.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));

trigger.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu();
    }
});

document.addEventListener('pointerdown', e => {
    if (!menu.hidden && !pickerRoot.contains(e.target)) closeMenu();
}, { passive: true });

pickerRoot.addEventListener('focusout', e => {
    if (!pickerRoot.contains(e.relatedTarget)) closeMenu();
});

appOptions.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
    }
    if (e.key === 'Tab') {
        closeMenu();
        return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        const visible = optionEntries.filter(item => !item.el.hidden).map(item => item.el);
        if (!visible.length) return;
        let i = visible.indexOf(document.activeElement);
        if (e.key === 'ArrowUp' && i <= 0) {
            appSearch.focus();
            return;
        }
        i = e.key === 'Home'
            ? 0
            : e.key === 'End'
                ? visible.length - 1
                : e.key === 'ArrowDown'
                    ? Math.min(i + 1, visible.length - 1)
                    : Math.max(i - 1, 0);
        visible[i]?.focus();
    }
});

window.addEventListener('resize', () => {
    if (!menu.hidden) positionMenu();
}, { passive: true });

langFilter.addEventListener('click', e => {
    const btn = e.target.closest('.segBtn');
    if (!btn) return;
    const lang = btn.dataset.lang;
    if (lang === activeLang) return;
    activeLang = lang;
    for (const b of langButtons) b.classList.toggle('active', b === btn);
    updateReviews();
});

function notify(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

async function clipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return;
        } catch { }
    }
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.append(el);
    el.select();
    el.setSelectionRange(0, el.value.length);
    let ok = false;
    try {
        ok = document.execCommand('copy');
    } finally {
        el.remove();
    }
    if (!ok) throw Error('Copy failed');
}

async function copyCurrentReview(toastMsg = 'Review copied') {
    if (!current) return false;
    try {
        await clipboard(current.review);
        clearTimeout(iconTimer);
        isCopied = true;
        copy.classList.add('done');
        copyLabel.textContent = 'Copied';
        copy.setAttribute('aria-label', 'Copied');
        notify(toastMsg);
        iconTimer = setTimeout(resetIcon, 1600);
        return true;
    } catch {
        notify('Could not copy. Select the review text.');
        return false;
    }
}

generate.addEventListener('click', () => {
    showNextReview(true);
});

copy.addEventListener('click', () => {
    copyCurrentReview('Review copied');
});

directReview.addEventListener('click', () => {
    if (current) {
        copyCurrentReview('Copied! Opening Play Store…');
    }
});

document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'A') return;
    if (!menu.hidden) return;

    if (e.code === 'Space') {
        e.preventDefault();
        showNextReview(true);
    } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        copyCurrentReview('Review copied');
    }
});

fetch('./reviews.json')
    .then(r => {
        if (!r.ok) throw Error('JSON unavailable');
        return r.json();
    })
    .then(d => {
        if (!Array.isArray(d.apps) || !d.apps.length) {
            throw Error('No apps found in reviews.json');
        }
        totalApps = d.apps.length;
        appIndex.clear();
        states.clear();
        buildOptions(d.apps);
        selectApp('');
        subtitle.classList.remove('loading');
    })
    .catch(error => {
        subtitle.classList.remove('loading');
        subtitle.textContent = 'Could not load reviews';
        notify(error instanceof Error ? error.message : 'Could not load reviews.json');
    });
