//EP REDIRECT Q2 REFERENCE

//in-app  chain survey END PAGE Q2-Q4 2026..

//browser


//PREJS Q2 CHAIN SURVEY

var ep = window.cvData.browserType;
// for testing -> var ep = "IN_APP_BROWSER"
console.log("ep = " + ep);

var pos = (ep == "IN_APP_BROWSER") ? "1" : "2";
console.log("pos = " + pos);

var $radio = $('input[type=radio][aria-posinset="' + pos + '"]');
$radio.prop('checked', true).trigger('change');




    window.cvData = {
        browserType: isWebView
            ? "IN_APP_BROWSER"
            : "WEB_BROWSER"
    };
