// EP 2 OTHERS REDIRECTION SURVEY CUSTOM JS
window.dataLayer = window.dataLayer || [];

function gtag() {
    dataLayer.push(arguments);
}

// ==========================
// CONFIG
// ==========================
var QP_CONFIG = {
    GTM_ID: "GTM-MGSFRFN",
    GTAG_IDS: [
        "G-B1K92EDLP1",
        "G-4858EN53CN",
        "AW-17195609171",
        "AW-10781342796"
    ],

    // Direct pixels. "" = disabled (use "" if GTM already has these tags on All Pages)
    META_PIXEL_ID: "746300976399522",
    TIKTOK_PIXEL_ID: "D4AUVOBC77U2TCIL0H4G",

    META_ADVANCED_MATCHING: true,        // fbq('init', id, {em, ph}) as in the working template (causes duplicate-init warning)
    META_LEAD_EVENT: false,              // fbq('track','Lead'); keep false if GTM already fires Lead
    TIKTOK_IDENTIFY_AND_SUBMIT: false,   // ttq.identify + ttq.track('SubmitForm'); keep false if GTM already sends a TikTok conversion

    // Max time (ms) to wait for the GTM callback before moving on
    TAG_WAIT_MS: 2500,

    // Max time (ms) to wait for the tag scripts to load before moving on
    EARLY_WAIT_MS: 4000,

    // ==========================
    // AUTO NEXT (test switch)
    // true  = on the blank tracking page (Next button + nothing visible),
    //         click Next after everything has fired
    // false = never click Next (use this while testing the tracking)
    // ==========================
    AUTO_NEXT: true,
    NEXT_BUTTON_ID: "SurveySubmitButtonElement",
    NEXT_DELAY_MS: 1    // delay between "tracking done" and the click; raise to 300-500 if events are still lost
};

// ==========================
// BROWSER TYPE DETECTION
// ==========================
(function () {

    var ua = navigator.userAgent || "";

    var inAppSource = "NONE";

    if (/FBAN|FBAV/.test(ua)) {
        inAppSource = "FACEBOOK";
    } else if (/Instagram/.test(ua)) {
        inAppSource = "INSTAGRAM";
    } else if (/TikTok|musical_ly/.test(ua)) {
        inAppSource = "TIKTOK";
    } else if (/WhatsApp/.test(ua)) {
        inAppSource = "WHATSAPP";
    } else if (/MicroMessenger/.test(ua)) {
        inAppSource = "WECHAT";
    }

    var isWebView =
        inAppSource !== "NONE" ||
        /; ?wv\)/.test(ua) ||
        (
            /iPhone|iPad|iPod/.test(ua) &&
            /AppleWebKit/.test(ua) &&
            !/Safari\//.test(ua)
        );

    window.cvData = {
        browserType: isWebView ? "IN_APP_BROWSER" : "WEB_BROWSER"
    };

    console.log("[QP] Browser Type:", window.cvData.browserType);

    var cvField = document.querySelector(".console-log input[type='text']");
    if (cvField) {
        cvField.value = window.cvData.browserType;
    }

    if (
        typeof $survey !== "undefined" &&
        typeof $survey.updateCustomVariable === "function"
    ) {
        $survey.updateCustomVariable(200, window.cvData.browserType);
    }

})();

// ==========================
// HELPERS
// ==========================
function safe(str) {
    return (str || "").replace(/[<>]/g, "");
}

// Reads a value from: element by id -> text input inside a question wrapper class -> storage
function qpGetVal(elId, wrapperClass, storageKey, storage) {

    var v = document.getElementById(elId)?.textContent || "";

    if (!v && wrapperClass) {
        var inp = document.querySelector("." + wrapperClass + " input[type='text']");
        v = inp ? (inp.value || "") : "";
    }

    if (!v && storageKey) {
        try {
            v = (storage || sessionStorage).getItem(storageKey) || "";
        } catch (e) { }
    }

    return safe(v);
}

// ==========================
// TAG SCRIPTS READY (GTM / gtag / Meta / TikTok scripts loaded)
// ==========================
window.qpEarlyPending = 0;
window.qpEarlyInitDone = false;
window.qpEarlyReady = false;
window.qpEarlyCallbacks = [];

function qpWatchScript(el) {

    var finished = false;

    window.qpEarlyPending++;

    function done() {

        if (finished) {
            return;
        }

        finished = true;
        window.qpEarlyPending--;
        qpCheckEarlyReady();
    }

    el.addEventListener("load", done);
    el.addEventListener("error", done);
}

function qpMarkEarlyReady(reason) {

    if (window.qpEarlyReady) {
        return;
    }

    window.qpEarlyReady = true;

    console.log("[QP] Tag scripts ready (" + reason + ")");

    window.qpEarlyCallbacks.splice(0).forEach(function (fn) {
        try {
            fn();
        } catch (e) {
            console.error("[QP] qpWhenEarlyTagsReady callback error:", e);
        }
    });
}

function qpCheckEarlyReady() {

    if (window.qpEarlyInitDone && window.qpEarlyPending <= 0) {
        qpMarkEarlyReady("all tag scripts loaded");
    }
}

window.qpWhenEarlyTagsReady = function (fn) {

    if (window.qpEarlyReady) {
        fn();
    } else {
        window.qpEarlyCallbacks.push(fn);
    }
};

// ==========================
// GTAG LOADER
// ==========================
window.loadGTAG = function () {

    if (window.gtagLoaded) {
        console.log("[QP] GTAG already loaded");
        return;
    }

    console.log("[QP] Loading GTAG");

    QP_CONFIG.GTAG_IDS.forEach(function (id) {

        var s = document.createElement("script");

        s.async = true;
        s.src = "https://www.googletagmanager.com/gtag/js?id=" + id;

        qpWatchScript(s);

        document.head.appendChild(s);

        console.log("[QP] GTAG script added:", id);

    });

    gtag("js", new Date());

    QP_CONFIG.GTAG_IDS.forEach(function (id) {
        gtag("config", id);
    });

    window.gtagLoaded = true;

    console.log("[QP] GTAG loaded");
};

// ==========================
// GTM LOADER
// ==========================
window.loadGTM = function () {

    if (window.gtmLoaded) {
        console.log("[QP] GTM already loaded");
        return;
    }

    console.log("[QP] Loading GTM");

    (function (w, d, s, l, i) {

        w[l] = w[l] || [];

        w[l].push({
            "gtm.start": new Date().getTime(),
            event: "gtm.js"
        });

        var f = d.getElementsByTagName(s)[0],
            j = d.createElement(s),
            dl = l !== "dataLayer" ? "&l=" + l : "";

        j.async = true;

        j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;

        qpWatchScript(j);

        f.parentNode.insertBefore(j, f);

    })(window, document, "script", "dataLayer", QP_CONFIG.GTM_ID);

    window.gtmLoaded = true;

    console.log("[QP] GTM loaded");
};

// ==========================
// META PIXEL
// ==========================
function qpLoadMeta() {

    var id = QP_CONFIG.META_PIXEL_ID;

    if (!id) {
        console.log("[QP] Meta pixel disabled");
        return;
    }

    if (window.fbq) {
        console.log("[QP] fbq already present, skipping Meta pixel");
        return;
    }

    console.log("[QP] Loading Meta Pixel:", id);

    !(function (f, b, e, v, n, t, s) {
        n = f.fbq = function () {
            n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        qpWatchScript(t);
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    fbq("init", id, {});
    fbq("track", "PageView");
}

// ==========================
// TIKTOK PIXEL
// ==========================
function qpLoadTikTok() {

    var id = QP_CONFIG.TIKTOK_PIXEL_ID;

    if (!id) {
        console.log("[QP] TikTok pixel disabled");
        return;
    }

    if (window.ttq) {
        console.log("[QP] ttq already present, skipping TikTok pixel");
        return;
    }

    console.log("[QP] Loading TikTok Pixel:", id);

    !function (w, d, t) {
        w.TiktokAnalyticsObject = t;
        var ttq = w[t] = w[t] || [];
        ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
        ttq.setAndDefer = function (t, e) {
            t[e] = function () {
                t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
            };
        };
        for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
        ttq.instance = function (t) {
            for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
            return e;
        };
        ttq.load = function (e, n) {
            var r = "https://analytics.tiktok.com/i18n/pixel/events.js", o = n && n.partner;
            ttq._i = ttq._i || {};
            ttq._i[e] = [];
            ttq._i[e]._u = r;
            ttq._t = ttq._t || {};
            ttq._t[e] = +new Date;
            ttq._o = ttq._o || {};
            ttq._o[e] = n || {};
            var s = d.createElement("script");
            s.type = "text/javascript";
            s.async = !0;
            s.src = r + "?sdkid=" + e + "&lib=" + t;
            qpWatchScript(s);
            var a = d.getElementsByTagName("script")[0];
            a.parentNode.insertBefore(s, a);
        };
        ttq.load(id);
        ttq.page();
    }(window, document, "ttq");
}

// ==========================
// INIT ALL TAGS (every page, as soon as the script runs)
// ==========================
window.qpInitEarlyTags = function () {

    if (window.qpEarlyInit) {
        return;
    }

    window.qpEarlyInit = true;

    console.log("[QP] Initializing all tags");

    qpLoadMeta();
    qpLoadTikTok();
    loadGTAG();
    loadGTM();

    window.qpEarlyInitDone = true;

    qpCheckEarlyReady();

    // Fallback in case a tag script never loads or errors
    setTimeout(function () {
        qpMarkEarlyReady("fallback timeout");
    }, QP_CONFIG.EARLY_WAIT_MS);
};

// ==========================
// ENRICHMENT (Meta advanced matching / TikTok identify)
// ==========================
function qpEnrich(emailQ1, phDigits) {

    try {

        var email = (emailQ1 || "").trim().toLowerCase();

        if (typeof fbq === "function") {

            if (QP_CONFIG.META_ADVANCED_MATCHING && QP_CONFIG.META_PIXEL_ID) {

                var fbData = {};

                if (email) fbData.em = email;
                if (phDigits) fbData.ph = phDigits;

                if (Object.keys(fbData).length > 0) {
                    console.log("[QP] Meta Advanced Matching being sent");
                    fbq("init", QP_CONFIG.META_PIXEL_ID, fbData);
                }
            }

            if (QP_CONFIG.META_LEAD_EVENT) {
                fbq("track", "Lead");
            }
        }

        if (QP_CONFIG.TIKTOK_IDENTIFY_AND_SUBMIT && window.ttq) {

            var ttqPayload = {};

            if (email) ttqPayload.email = email;
            if (phDigits) ttqPayload.phone_number = phDigits;

            if (Object.keys(ttqPayload).length > 0) {
                console.log("[QP] TikTok identify");
                ttq.identify(ttqPayload);
            }

            ttq.track("SubmitForm");
        }

    } catch (e) {

        console.warn("[QP] Enrichment skipped:", e);

    }
}

// ==========================
// TRACKING DONE HELPER
// Use qpWhenTrackingDone(fn) to run something after the GTM tags have fired
// ==========================
window.qpTrackingDone = false;
window.qpDoneCallbacks = [];

function qpMarkTrackingDone(reason) {

    if (window.qpTrackingDone) {
        return;
    }

    window.qpTrackingDone = true;

    console.log(
        "[QP] Tracking done (" + reason + ") after " +
        (Date.now() - (window.qpPushTime || Date.now())) + " ms"
    );

    window.qpDoneCallbacks.splice(0).forEach(function (fn) {
        try {
            fn();
        } catch (e) {
            console.error("[QP] qpWhenTrackingDone callback error:", e);
        }
    });
}

window.qpWhenTrackingDone = function (fn) {

    if (window.qpTrackingDone) {
        fn();
    } else {
        window.qpDoneCallbacks.push(fn);
    }
};

window.addEventListener("pagehide", function () {

    if (window.qpSubmissionFired && !window.qpTrackingDone) {
        console.warn("[QP] Page left BEFORE tags finished");
    }
});

// ==========================
// AUTO NEXT (runs once)
// ==========================
function qpClickNext() {

    if (window.qpNextClicked) {
        return;
    }

    window.qpNextClicked = true;

    var tries = 0;

    (function attempt() {

        setTimeout(function () {

            var btn = document.getElementById(QP_CONFIG.NEXT_BUTTON_ID);

            if (btn) {
                console.log("[QP] Clicking Next");
                btn.click();
            } else if (++tries < 20) {
                attempt();
            } else {
                console.warn("[QP] Next button not found:", QP_CONFIG.NEXT_BUTTON_ID);
            }

        }, tries === 0 ? QP_CONFIG.NEXT_DELAY_MS : 250);

    })();
}

// ==========================
// URL UPDATE
// ==========================
window.updateURLStatus = function (status) {

    try {

        console.log("[QP] URL before:", window.location.href);

        var url = new URL(window.location.href);

        url.searchParams.set("status", status);

        if (window.cvData && window.cvData.browserType) {
            url.searchParams.set("browserType", window.cvData.browserType);
        }

        if (status === "submitted") {

            var CS = qpGetVal("cs", "CS", "CS", sessionStorage);
            var emailQ1 = qpGetVal("emailQ1", "EmailQ1", "emailQ1", localStorage);
            var mobileQ1 = qpGetVal("mobileQ1", "mobileQ1", "mobileQ1", localStorage);

            console.log("[QP] CS:", CS);
            console.log("[QP] Email:", emailQ1);
            console.log("[QP] Mobile:", mobileQ1);

            if (CS) {
                url.searchParams.set("cs", CS);
            }

            if (emailQ1) {
                url.searchParams.set("emailQ1", emailQ1);
            }

            if (mobileQ1) {
                url.searchParams.set("mobileQ1", mobileQ1);
            }
        }

        console.log("[QP] URL after:", url.toString());

        window.history.replaceState({}, "", url.toString());

        console.log("[QP] URL updated successfully");
        console.log("[QP] Current URL:", window.location.href);

    } catch (e) {

        console.error("[QP] URL update failed:", e);

    }
};

// ==========================
// SUBMISSION EVENT (dataLayer push with the survey data)
// ==========================
function qpFireSubmission() {

    if (window.qpSubmissionFired) {
        return;
    }

    window.qpSubmissionFired = true;

    console.log("[QP] Firing submission event");

    try {

        var CS = qpGetVal("cs", "CS", "CS", sessionStorage);
        var emailQ1 = qpGetVal("emailQ1", "EmailQ1", "emailQ1", localStorage);
        var mobileQ1 = qpGetVal("mobileQ1", "mobileQ1", "mobileQ1", localStorage);

        var phDigits = mobileQ1.replace(/\D+/g, "");

        // Meta advanced matching / TikTok identify BEFORE the GTM event
        qpEnrich(emailQ1, phDigits);

        // URL is updated BEFORE the push so URL-based GTM triggers
        // (status=submitted) match, since GTM is already loaded
        updateURLStatus("submitted");

        var payload = {
            event: "qp_submission",
            qp_status: "submitted",
            qp_browser_type: window.cvData.browserType,
            qp_cs: CS,
            qp_email: emailQ1,
            qp_phone: mobileQ1,
            qp_email_clean: emailQ1 ? emailQ1.trim().toLowerCase() : "",
            qp_phone_digits: phDigits,
            qp_has_email: !!emailQ1,
            qp_has_phone: !!phDigits,
            qp_is_ep3: !!(CS && CS.indexOf("EP3") > -1),
            qp_is_google: !!(CS && CS.indexOf("Google") > -1),

            // GTM calls this once every tag triggered by this event has fired
            eventCallback: function () {
                qpMarkTrackingDone("GTM eventCallback");
            },
            eventTimeout: QP_CONFIG.TAG_WAIT_MS
        };

        console.log("[QP] Pushing submission payload");

        console.log(payload);

        window.qpPushTime = Date.now();

        window.dataLayer.push(payload);

        console.log("[QP] dataLayer push complete");

        // Fallback in case GTM never loads (blocked) and never calls back
        setTimeout(function () {
            qpMarkTrackingDone("fallback timeout, GTM did not respond");
        }, QP_CONFIG.TAG_WAIT_MS + 500);

    } catch (e) {

        console.error("[QP] Submission error:", e);

        // Never leave the respondent stuck on the page
        qpMarkTrackingDone("error");

    }
}

// ==========================
// BLANK TRACKING PAGE (Next button + nothing visible to the respondent)
// ==========================
function qpIsBlankTrackingPage() {

    if (!document.getElementById(QP_CONFIG.NEXT_BUTTON_ID)) {
        return false;
    }

    var wrappers = document.querySelectorAll(".survey-question-wrapper");

    if (!wrappers.length) {
        return false;
    }

    for (var i = 0; i < wrappers.length; i++) {

        var w = wrappers[i];

        if (w.classList.contains("hidden") || w.classList.contains("d-none")) {
            continue;
        }

        if (w.querySelector("input:not([type='hidden']), select, textarea, img, video, iframe")) {
            return false;
        }

        if ((w.textContent || "").trim()) {
            return false;
        }
    }

    return true;
}

function qpCheckTrackingPage() {

    if (window.qpSubmissionScheduled) {
        return;
    }

    if (!qpIsBlankTrackingPage()) {
        return;
    }

    window.qpSubmissionScheduled = true;

    console.log("[QP] Blank tracking page detected");

    // Wait for the tag scripts, fire the event, then (optionally) click Next
    qpWhenEarlyTagsReady(function () {

        qpFireSubmission();

        if (QP_CONFIG.AUTO_NEXT) {
            console.log("[QP] AUTO_NEXT enabled, waiting for tracking to finish");
            qpWhenTrackingDone(qpClickNext);
        } else {
            console.log("[QP] AUTO_NEXT disabled, Next will not be clicked");
        }
    });
}

// ==========================
// INIT
// ==========================
console.log("[QP] Script initialized");

// Everything starts immediately, on every survey page
qpInitEarlyTags();

qpCheckTrackingPage();

// The page may not be fully parsed yet
document.addEventListener("DOMContentLoaded", qpCheckTrackingPage);
window.addEventListener("load", qpCheckTrackingPage);

// Catch pages rendered dynamically after load
function qpStartObserver() {

    var observer = new MutationObserver(function () {

        qpCheckTrackingPage();

        if (window.qpSubmissionScheduled) {
            observer.disconnect();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    console.log("[QP] MutationObserver attached");
}

if (document.body) {
    qpStartObserver();
} else {
    document.addEventListener("DOMContentLoaded", qpStartObserver);
}