const generate = document.querySelector('#generate');
const box = document.querySelector('#reviewBox');
const review = document.querySelector('#review');
const reviewLang = document.querySelector('#reviewLang');
const reviewTopic = document.querySelector('#reviewTopic');
const reviewProgress = document.querySelector('#reviewProgress');
const copy = document.querySelector('#copy');
const copyLabel = copy.querySelector('.copyLabel');
const toast = document.querySelector('#toast');

const copySVG = copy.querySelector('svg').outerHTML;
const checkSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';

let catalog = { apps: [] };
let data = [];
let deck = [];
let current = null;
let activeLang = 'all';
let toastTimer;
let iconTimer;

const appMeta = {
    "com.unscroll.focus": {
        "label": "CleanScroll",
        "icon": "https://play-lh.googleusercontent.com/pcsb/AEecphals7ioJnR1tX1-0dmEk_DEVaeXU3HKPHrlXKDwk11vjqM7eIwlh0v1KXZFbXVPFQ6mXEZZm6we0KSVqME-YT_33ijRvQ=w240-h480"
    },
    "com.kidslearning.funandlearngame.childgame": {
        "label": "MathRush 3D",
        "icon": "https://play-lh.googleusercontent.com/pcsb/AEecphaeTdEdyxMpPTWi40xrSPaVQhVUvPLO9LIVCeNIo6Xxp17gtpF6zW6R08NZ0YlQaDm-GMUKNdCdGPK2D5wFk0T6U_BakZg=w240-h480"
    },
    "com.agriwing.farmdrone": {
        "label": "AgriWing",
        "icon": "https://play-lh.googleusercontent.com/jcbh3ixvNVZ27hlvX7-ARwCM22HqS25674w7arwX2esfNMkzV1BEro_zO-GZMLWEbIqs1cK5xvXS7z5g7z7h=w240-h480"
    },
    "com.coloring.drawing.kids.games": {
        "label": "Little Color",
        "icon": "https://play-lh.googleusercontent.com/vXlDqVdLaFZG1wVzAegiKh2_I90zCyu_ExTEqMi6TbSLuM5GGirBXKB3nwOLuc0YcI9qWal1mvhasjjGbTjG5yc=w240-h480"
    },
    "com.fungames.ninjahero": {
        "label": "Ninja Hero",
        "icon": "https://play-lh.googleusercontent.com/e6mpza1fpaZrEEeO8KuvLh9Cn2-bwFlgyohnhOvs9tGq31hqN2IAEzUmjpS5QwDz7kpAhzjAXgO7s9UTMGw9HQ=w240-h480"
    },
    "com.gpsmapcamera.geotagginglocationonphoto.gpsphotolocation": {
        "label": "GeoTag Camera",
        "icon": "https://play-lh.googleusercontent.com/5Dh0lafvweTWHt_v_B_PaWbiQvjsQEWnNO2iolKD-8MlWWY6vqk0INCdquAZSsBie6YBWMDxxkhtprZWTdTS-Q=w240-h480"
    },
    "com.krishapps.flipclock.clock.stopwatch.stopclock.timer": {
        "label": "FLIP Clock Pro",
        "icon": "https://play-lh.googleusercontent.com/XW1Ne62wkcViN1_OdfMI8kO7WhIKcnJ5a26KB5C1B457wKWiuaXQK_1Vz3HDpTrQbTTWFIQVFQyXkf171j8koA=w240-h480"
    },
    "com.apps.todo.list.notes.reminders": {
        "label": "Notask",
        "icon": "https://play-lh.googleusercontent.com/2j5kCxN2a0mohWW7QZK2WnrdvFhLVTSxvilcqe9cb23RABhGgCNB0kOYofUbZUZ52D_YiP2AzgNwExe8jEMX=w240-h480"
    },
    "com.randomgames.rockpaperscissor.diceroll.coin_tosser": {
        "label": "Coin Tosser",
        "icon": "https://play-lh.googleusercontent.com/MzVhzLuB_TlboWj5dcEwdt1kTIfQwxHKDEkgduqODf-sEG2ECxLI8IzeXedOwY1HyYWqKn5oEugZdlvaRrzotw=w240-h480"
    },
    "com.krishhapps.weathertoday.environmental.tracker.radar.rain.uv.aqi.widget.forcast": {
        "label": "Weather Today",
        "icon": "https://play-lh.googleusercontent.com/tXM0uawILOKU5PjzlPWlbzd0hitSSwJ89ETYCV4qgfCh8dZ8D9OAdaWcsTqS3eQ1UY5L2B8UoHzaw-9-IA04sw=w240-h480"
    },
    "com.ageonplanets.age_calculator": {
        "label": "Age Calculator",
        "icon": "https://play-lh.googleusercontent.com/2E0YlQRhX6M6Z3Gwel9dLnAx2ahM4QUH8X1nWjqjH1ekxOhyAJ1fHHwRCZ1FG0m4epDgtbvbcdwzgIn81I1NhA=w240-h480"
    },
    "com.krishhapps.speaker_cleaner": {
        "label": "Speaker Cleaner",
        "icon": "https://play-lh.googleusercontent.com/vxo8YVBZO6psA8GQm86tqx7oARlJtpnxrwGVInw8iFsZBstQ6e670_kJKZ3cbAf5jDtZQ2Kn2KffQulUoqEPog=w240-h480"
    },
    "com.smarttoolshub.qrscanner": {
        "label": "Smart QR Scanner",
        "icon": "https://play-lh.googleusercontent.com/tbMYlykaxBbcObIO8ybFaOEJD1SV_pzbCwiwMW-ts46sOGrhvDd2fK0yumNhcSE_26by0eM7MaQxjrz5K13ARg=w240-h480"
    },
    "com.messagedirect.whatsappdirectmessageapp": {
        "label": "WhatsDirectPro",
        "icon": "https://play-lh.googleusercontent.com/uKJTiHhTL2oUEEjv7aN4EJF2nWO2rqbAENLBO_-jh-CoyTaAqCwGn-6TSFIvNvYp-pgoBSSw7fyayElT_8UBNg=w240-h480"
    }
};

const picker = { value: '' };
const headerIcon = document.querySelector('#headerIcon');
const title = document.querySelector('#appTitle');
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
const langButtons = [...document.querySelectorAll('#langFilter .segBtn')];
const states = new Map();

function details(app) {
    return appMeta[app.id] || { label: app.name, icon: '' };
}

function iconFor(app) {
    const info = details(app);
    const span = document.createElement('span');
    span.className = 'appIcon';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = info.label.split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase();

    if (info.icon) {
        const img = document.createElement('img');
        img.alt = '';
        img.decoding = 'async';
        img.addEventListener('error', () => {
            img.hidden = true;
        });
        img.src = info.icon;
        span.append(img);
    }

    return span;
}

function stateKey(appId) {
    return `${appId}::${activeLang}`;
}

function filteredReviews(app) {
    if (activeLang === 'all') return app.reviews;
    return app.reviews.filter(r => r.language === activeLang);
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

    const used = data.length - deck.length;
    reviewProgress.textContent = `Review ${used} of ${data.length}`;

    box.hidden = false;
    if (animate) {
        box.classList.remove('reveal');
        void box.offsetWidth;
        box.classList.add('reveal');
    }
    resetIcon();
}

function showNextReview(animate = true) {
    if (!data.length) {
        current = null;
        renderCurrentReview(false);
        return;
    }
    if (!deck.length) refill();
    current = deck.pop();
    states.set(stateKey(picker.value), { deck, current });
    renderCurrentReview(animate);
}

function activate() {
    if (!catalog.apps.length) return;
    const app = catalog.apps.find(a => a.id === picker.value);
    if (!app) {
        picker.value = '';
        headerIcon.replaceChildren();
        selectedName.textContent = 'Select App';
        selectedIcon.replaceChildren();
        trigger.setAttribute('aria-label', 'Select app');
        subtitle.textContent = `Choose an app to see reviews · ${catalog.apps.length} apps`;
        bottomActions.hidden = true;
        generate.disabled = true;
        data = [];
        deck = [];
        current = null;
        renderCurrentReview(false);
        return;
    }

    picker.value = app.id;

    const info = details(app);
    title.textContent = info.label;
    headerIcon.replaceChildren(iconFor(app));
    selectedName.textContent = info.label;
    selectedIcon.replaceChildren(iconFor(app));
    trigger.setAttribute('aria-label', 'Select app: ' + info.label);

    for (const opt of appOptions.children) {
        if (opt.dataset.id) {
            opt.setAttribute('aria-selected', String(opt.dataset.id === app.id));
        }
    }

    const storeUrl = app.play_store_url || '';
    if (storeUrl) {
        const reviewUrl = new URL(storeUrl);
        reviewUrl.searchParams.set('showAllReviews', 'true');

        downloadLink.href = storeUrl;
        directReview.href = reviewUrl.toString();

        bottomActions.hidden = false;
    } else {
        bottomActions.hidden = true;
    }
    generate.disabled = false;

    data = filteredReviews(app);
    subtitle.textContent = `${data.length} ${activeLang === 'all' ? '' : activeLang + ' '}reviews ready · ${catalog.apps.length} apps`;

    const key = stateKey(app.id);
    if (!states.has(key)) {
        states.set(key, { deck: [], current: null });
    }
    const state = states.get(key);
    deck = state.deck;
    current = state.current;

    if (!current && data.length) {
        showNextReview(false);
    } else {
        renderCurrentReview(false);
    }
}

function closeMenu(focus = false) {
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
    menu.style.maxHeight = Math.min(280, Math.max(120, up ? above : below)) + 'px';
}

function renderOptions(filter = '') {
    const query = filter.trim().toLowerCase();
    const matched = catalog.apps.filter(app => {
        if (!query) return true;
        const info = details(app);
        return info.label.toLowerCase().includes(query) || app.name.toLowerCase().includes(query);
    });

    if (!matched.length) {
        const empty = document.createElement('div');
        empty.className = 'menuEmpty';
        empty.textContent = 'No matching apps found';
        appOptions.replaceChildren(empty);
        return;
    }

    appOptions.replaceChildren(...matched.map(app => {
        const opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'appOption';
        opt.setAttribute('role', 'option');
        opt.dataset.id = app.id;
        opt.title = app.name;
        opt.setAttribute('aria-label', app.name);
        opt.setAttribute('aria-selected', String(app.id === picker.value));

        const name = document.createElement('span');
        name.className = 'optionName';
        name.textContent = details(app).label;

        const number = document.createElement('span');
        number.className = 'optionNumber';
        number.textContent = `${catalog.apps.indexOf(app) + 1}`;

        const check = document.createElement('span');
        check.className = 'optionCheck';
        check.textContent = '✓';
        check.setAttribute('aria-hidden', 'true');

        opt.append(iconFor(app), name, number, check);
        opt.addEventListener('click', () => {
            const changed = picker.value !== app.id;
            picker.value = app.id;
            if (changed) activate();
            closeMenu(true);
        });
        return opt;
    }));
}

function openMenu() {
    appSearch.value = '';
    renderOptions('');
    positionMenu();
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const selected = appOptions.querySelector('[aria-selected="true"]');
    if (selected) {
        appOptions.scrollTop = Math.max(0, selected.offsetTop - appOptions.clientHeight / 2 + selected.offsetHeight / 2);
    }
    appSearch.focus({ preventScroll: true });
}

function populate() {
    if (!catalog.apps.length) return;
    picker.value = '';
    renderOptions('');
    activate();
}

appSearch.addEventListener('input', () => {
    renderOptions(appSearch.value);
});

appSearch.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        const first = appOptions.querySelector('.appOption');
        first?.focus();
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
    if (!pickerRoot.contains(e.target)) closeMenu();
});

pickerRoot.addEventListener('focusout', e => {
    if (!pickerRoot.contains(e.relatedTarget)) closeMenu();
});

appOptions.addEventListener('keydown', e => {
    const options = [...appOptions.querySelectorAll('.appOption')];
    let i = options.indexOf(document.activeElement);

    if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu(true);
        return;
    }
    if (e.key === 'Tab') {
        closeMenu();
        return;
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'ArrowUp' && i <= 0) {
            appSearch.focus();
            return;
        }
        i = e.key === 'Home'
            ? 0
            : e.key === 'End'
                ? options.length - 1
                : e.key === 'ArrowDown'
                    ? Math.min(i + 1, options.length - 1)
                    : Math.max(i - 1, 0);
        options[i]?.focus();
    }
});

window.addEventListener('resize', () => {
    if (!menu.hidden) positionMenu();
});

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (lang === activeLang) return;
        activeLang = lang;
        langButtons.forEach(b => b.classList.toggle('active', b === btn));
        activate();
    });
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
        catalog = d;
        states.clear();
        populate();
        subtitle.classList.remove('loading');
    })
    .catch(error => {
        subtitle.classList.remove('loading');
        subtitle.textContent = 'Could not load reviews';
        notify(error instanceof Error ? error.message : 'Could not load reviews.json');
    });

function refill() {
    deck = [...data];
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    if (deck.length > 1 && current && deck[deck.length - 1].id === current.id) {
        [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
    }
}

function resetIcon() {
    clearTimeout(iconTimer);
    copy.classList.remove('done');
    copy.querySelector('svg').outerHTML = copySVG;
    copyLabel.textContent = 'Copy';
    copy.setAttribute('aria-label', 'Copy sample review');
}

generate.addEventListener('click', () => {
    showNextReview(true);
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
        } catch (e) { }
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
        resetIcon();
        copy.querySelector('svg').outerHTML = checkSVG;
        copy.classList.add('done');
        copyLabel.textContent = 'Copied';
        copy.setAttribute('aria-label', 'Copied');
        notify(toastMsg);
        iconTimer = setTimeout(resetIcon, 1600);
        return true;
    } catch (e) {
        notify('Could not copy. Select the review text.');
        return false;
    }
}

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
