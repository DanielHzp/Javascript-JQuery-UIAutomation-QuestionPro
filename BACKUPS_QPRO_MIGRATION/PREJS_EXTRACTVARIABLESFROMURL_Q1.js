//PREJS_EXTRACTVARIABLESFROMURL_Q1
//TAKEN FROM ITALY Q1 QPRO


console.log("==== ENTER Initial Parameters ====");

$(function () {

    function mainParam(name) {
        var params = new URLSearchParams(window.location.search);
        var result = '';

        params.forEach(function (value, key) {
            if (key.toLowerCase() === name.toLowerCase()) {
                result = value;
            }
        });

        return result;
    }

    function stored(key) {
        var value = sessionStorage.getItem(key);

        return value &&
            value !== 'null' &&
            value !== 'undefined'
                ? value
                : '';
    }

    function nestedParam(name, appUrl) {
        if (!appUrl) return '';

        var value = String(appUrl);

        try {
            if (/%3F|%26|%3D/i.test(value)) {
                value = decodeURIComponent(value);
            }
        } catch (error) {
            console.warn('[PARAMS] AppUrl decode failed:', error);
        }

        var query = value.indexOf('?') >= 0
            ? value.split('?').slice(1).join('?')
            : value.replace(/^[?&]/, '');

        query = query.split('#')[0];

        var params = new URLSearchParams(query);
        var result = '';

        params.forEach(function (paramValue, key) {
            if (key.toLowerCase() === name.toLowerCase()) {
                result = paramValue;
            }
        });

        return result;
    }

    function getValue(storageKey, urlName) {
        return stored(storageKey) || mainParam(urlName) || '';
    }

    function save(key, value) {
        if (value && !stored(key)) {
            sessionStorage.setItem(key, value);
        }
    }

    function setText(code, value) {
        var $input = $('.' + code + ' input[type="text"]').first();

        if (!$input.length) {
            console.warn('[PARAMS] Field not found:', code);
            return;
        }

        $input
            .val(value || '')
            .trigger('input')
            .trigger('change');

        console.log('[PARAMS] ' + code + ':', $input.val());
    }

    var CS = getValue('CS', 'CS');
    var ADID = getValue('ADID', 'ADID');
    var HHID = getValue('HHID', 'HHID');
    var AppUrl = getValue('AppUrl', 'AppUrl');
    var webUUID = getValue('web_uuid', 'web_uuid');

    var CS2 = stored('CS2') || nestedParam('cs', AppUrl);
    var ep = stored('ep') || nestedParam('ep', AppUrl);
    var gclid = stored('gclid') || nestedParam('gclid', AppUrl);
    var ttclid = stored('ttclid') || nestedParam('ttclid', AppUrl);
    var fbclid = stored('fbclid') || nestedParam('fbclid', AppUrl);

    console.log('[PARAMS] Current URL:', window.location.href);
    console.log('[PARAMS] AppUrl:', AppUrl);
    console.log('[PARAMS] CS:', CS);
    console.log('[PARAMS] CS2:', CS2);
    console.log('[PARAMS] ADID:', ADID);
    console.log('[PARAMS] HHID:', HHID);
    console.log('[PARAMS] web_uuid:', webUUID);
    console.log('[PARAMS] ep:', ep);
    console.log('[PARAMS] gclid:', gclid);
    console.log('[PARAMS] ttclid:', ttclid);
    console.log('[PARAMS] fbclid:', fbclid);

    save('CS', CS);
    save('ADID', ADID);
    save('HHID', HHID);
    save('AppUrl', AppUrl);
    save('web_uuid', webUUID);
    save('CS2', CS2);
    save('ep', ep);
    save('gclid', gclid);
    save('ttclid', ttclid);
    save('fbclid', fbclid);

    var hasImpact =
        /IMPACT/i.test(CS) ||
        /IMPACT/i.test(CS2) ||
        /IMPACT/i.test(AppUrl);

    if (AppUrl && !hasImpact) {
        AppUrl = AppUrl
            .replace(/([?&])irclickid=[^&#]*&?/i, '$1')
            .replace('?&', '?')
            .replace(/&&+/g, '&')
            .replace(/[?&]$/, '');

        sessionStorage.setItem('AppUrl', AppUrl);

        console.log('[PARAMS] Cleaned AppUrl:', AppUrl);
    }

    setText('CS', CS || CS2);
    setText('ADID', ADID);
    setText('HHID', HHID);
    setText('APPURL', AppUrl);
    setText('WEB_UUID', webUUID);
    setText('ep', ep);
    setText('gclid', gclid);
    setText('ttclid', ttclid);
    setText('fbclid', fbclid);

    var allParameters = stored('referrerAndSearchValue');

    if (!allParameters) {
        allParameters =
            (document.referrer || '') +
            ' and ' +
            (window.location.search || '');

        sessionStorage.setItem(
            'referrerAndSearchValue',
            allParameters
        );
    }

    setText('allparameters', allParameters);

    console.log("==== EXIT Initial Parameters ====");
});