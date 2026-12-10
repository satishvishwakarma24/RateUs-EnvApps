const generate = document.querySelector('#generate');
const box = document.querySelector('#reviewBox');
const review = document.querySelector('#review');
const copy = document.querySelector('#copy');
const toast = document.querySelector('#toast');

const copySVG = copy.innerHTML;
const checkSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';

let catalog = { apps: [] };
let data = [];
let deck = [];
let current = null;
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
const title = document.querySelector('#appTitle');
const trigger = document.querySelector('#appTrigger');
const menu = document.querySelector('#appMenu');
const pickerRoot = document.querySelector('#appPicker');
const selectedName = document.querySelector('#selectedName');
const selectedIcon = document.querySelector('#selectedIcon');
const appLinkBar = document.querySelector('#appLinkBar');
const playStoreLink = document.querySelector('#playStoreLink');
const bottomActions = document.querySelector('#bottomActions');
const downloadLink = document.querySelector('#downloadLink');
const directReview = document.querySelector('#directReview');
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

function activate() {
    if (!catalog.apps.length) return;
    const app = catalog.apps.find(a => a.id === picker.value) || catalog.apps[0];
    picker.value = app.id;
    title.textContent = details(app).label;
    selectedName.textContent = details(app).label;
    selectedIcon.replaceChildren(iconFor(app));
    trigger.setAttribute('aria-label', 'Select app: ' + details(app).label);

    for (const opt of menu.children) {
        opt.setAttribute('aria-selected', String(opt.dataset.id === app.id));
    }

    const storeUrl = app.play_store_url || '';
    if (storeUrl) {
        const reviewUrl = new URL(storeUrl);
        reviewUrl.searchParams.set('showAllReviews', 'true');

        playStoreLink.href = storeUrl;
        playStoreLink.textContent = storeUrl.replace(/^https?:\/\//, '');
        playStoreLink.title = storeUrl;
        downloadLink.href = storeUrl;
        directReview.href = reviewUrl.toString();

        appLinkBar.hidden = false;
        bottomActions.hidden = false;
    } else {
        appLinkBar.hidden = true;
        bottomActions.hidden = true;
    }

    data = app.reviews;
    if (!states.has(app.id)) {
        states.set(app.id, { deck: [], current: null });
    }
    const state = states.get(app.id);
    deck = state.deck;
    current = state.current;
    box.hidden = true;
    review.textContent = '';
    resetIcon();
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
    const up = below < 244 && above > below;

    menu.classList.toggle('above', up);
    menu.style.maxHeight = Math.min(244, Math.max(88, up ? above : below)) + 'px';
}

function openMenu() {
    positionMenu();
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const selected = menu.querySelector('[aria-selected="true"]');
    if (selected) {
        menu.scrollTop = Math.max(0, selected.offsetTop - menu.clientHeight / 2 + selected.offsetHeight / 2);
        selected.focus({ preventScroll: true });
    }
}

function populate() {
    if (!catalog.apps.length) return;
    if (!catalog.apps.some(a => a.id === picker.value)) {
        picker.value = catalog.apps[0].id;
    }

    menu.replaceChildren(...catalog.apps.map(app => {
        const opt = document.createElement('button');
        opt.type = 'button';
        opt.className = 'appOption';
        opt.setAttribute('role', 'option');
        opt.dataset.id = app.id;
        opt.title = app.name;
        opt.setAttribute('aria-label', app.name);

        const name = document.createElement('span');
        name.className = 'optionName';
        name.textContent = details(app).label;

        const check = document.createElement('span');
        check.className = 'optionCheck';
        check.textContent = '✓';
        check.setAttribute('aria-hidden', 'true');

        opt.append(iconFor(app), name, check);
        opt.addEventListener('click', () => {
            const changed = picker.value !== app.id;
            picker.value = app.id;
            if (changed) activate();
            closeMenu(true);
        });
        return opt;
    }));

    activate();
}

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

menu.addEventListener('keydown', e => {
    const options = [...menu.children];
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

fetch('./reviews.json')
    .then(r => {
        if (!r.ok) throw Error('JSON unavailable');
        return r.json();
    })
    .then(d => {
        if (Array.isArray(d.apps) && d.apps.length) {
            catalog = d;
            states.clear();
            populate();
        }
    })
    .catch(() => {
        notify('Could not load reviews.json');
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
    copy.innerHTML = copySVG;
    copy.setAttribute('aria-label', 'Copy sample review');
}

generate.addEventListener('click', () => {
    if (!data.length) return;
    if (!deck.length) refill();
    current = deck.pop();
    states.set(picker.value, { deck, current });
    review.textContent = current.review;
    box.hidden = false;
    box.classList.remove('reveal');
    void box.offsetWidth;
    box.classList.add('reveal');
    resetIcon();
});

function notify(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('show');
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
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

copy.addEventListener('click', async () => {
    if (!current) return;
    try {
        await clipboard('[Simulated review — testing only] ' + current.review);
        resetIcon();
        copy.innerHTML = checkSVG;
        copy.classList.add('done');
        copy.setAttribute('aria-label', 'Copied');
        notify('Review copied');
        iconTimer = setTimeout(resetIcon, 1600);
    } catch (e) {
        notify('Could not copy. Select the review text.');
    }
});
