//PREJS_REDIRECT_CHAINSURVEY


//=======================================Q1 REDIRECT PREJS=========================================
//Try to read browser info from globalized object in QPro DOM
var ep = window.cvData.browserType;

//Try to read browser information
//var userAgent=navigator.userAgent;

console.log("ep = " + ep);
//console.log("userAgent = "+userAgent);

var optionSelect = (ep == "IN_APP_BROWSER") ? "2" : "1";

console.log("optionSelect = " + optionSelect);

var $answer = $('input[type=radio][aria-posinset="' + optionSelect + '"]');


$answer.prop('checked', true).trigger('change');




//Original version ==========================================================================================================
var ep = window.cvData.browserType;
// for testing -> var ep = "IN_APP_BROWSER"
console.log("ep = " + ep);

var pos = (ep == "IN_APP_BROWSER") ? "2" : "1";
console.log("pos = " + pos);

var $radio = $('input[type=radio][aria-posinset="' + pos + '"]');
$radio.prop('checked', true).trigger('change');




//Q1 REDIRECT PREJS VERSION 2 ===============================================================================================

console.log("======ENTER EP d-none =======");

//Try to read browser information
var userAgent=navigator.userAgent;
console.log("userAgent = "+userAgent);

//Try to read browser info from globalized object in QPro DOM
var ep = window.cvData.browserType;
console.log("ep = " + ep);


var optionSelect = (ep == "IN_APP_BROWSER") ? "2" : "1";

console.log("optionSelect = " + optionSelect);

var $answer = $('input[type=radio][aria-posinset="' + optionSelect + '"]');
$answer.prop('checked', true).trigger('change');


var index= (ep == "IN_APP_BROWSER") ? 1 : 0;
console.log(" index: "+index);

var $options = $('.EP input[type="radio"]');

    $options.eq(index)
        .prop('checked', true)
        .trigger('click')
        .trigger('change');

var selectedValueREDIRECT=$survey.getSelectedOption("EP");
console.log("==================== selectedValueREDIRECT:  =========================> " + selectedValueREDIRECT);










//=======================================Q2 REDIRECT PREJS=========================================

var ep = window.cvData.browserType;
// for testing -> var ep = "IN_APP_BROWSER"
console.log("ep = " + ep);

var pos = (ep == "IN_APP_BROWSER") ? "1" : "2";
console.log("pos = " + pos);

var $radio = $('input[type=radio].EP[aria-posinset="' + pos + '"]');

$radio.prop('checked', true).trigger('change');




// Q2 REDIRECT PREJS VERSION 2 ==================================================================================

console.log("========== ENTER EP REDIRECT ================");

var ep = window.cvData.browserType;
// for testing -> var ep = "IN_APP_BROWSER"
console.log("ep = " + ep);

var pos = (ep == "IN_APP_BROWSER") ? "1" : "2";
console.log("pos = " + pos);

var index = (ep == "IN_APP_BROWSER") ? 0 : 1;
console.log("index = " + index );

var $radio = $('input[type=radio].EP[aria-posinset="' + pos + '"]');

$radio.prop('checked', true).trigger('change');

var $options = $('.EP input[type="radio"]');

    $options.eq(index)
        .prop('checked', true)
        .trigger('click')
        .trigger('change');

var selectedValueREDIRECT=$survey.getSelectedOption("EP");
console.log("==================== selectedValueREDIRECT:  =========================> " + selectedValueREDIRECT);



//Q2 Q3 Q4 REDIRECTION LOGIC WITH FALLBACK =======================================================================
//Q3 france
(function () {
console.log("enters redirection page Q3");
  var ep  = (window.cvData && window.cvData.browserType) || "";
  var pos = (ep === "IN_APP_BROWSER") ? "1" : "2";

  function setRadio() {
   var $radio = $('.EP input[type=radio][aria-posinset="' + pos + '"]');
   if ($radio.length && !$radio.prop('checked')) {
     $radio.prop('checked', true).trigger('change');
   }
   return $radio.length > 0;
  }

  $(function () {
   if (setRadio()) return;
   var tries = 0, t = setInterval(function () {
     if (setRadio() || ++tries > 20) clearInterval(t);
   }, 250);
  });

  window.addEventListener('pageshow', function (e) { if (e.persisted) setRadio(); });
})();




//Q4 france
(function () {
  var ep  = (window.cvData && window.cvData.browserType) || "";
  var pos = (ep === "IN_APP_BROWSER") ? "1" : "2";

  function setRadio() {
   var $radio = $('.EP input[type=radio][aria-posinset="' + pos + '"]');
   if ($radio.length && !$radio.prop('checked')) {
     $radio.prop('checked', true).trigger('change');
   }
   return $radio.length > 0;
  }

  $(function () {
   if (setRadio()) return;
   var tries = 0, t = setInterval(function () {
     if (setRadio() || ++tries > 20) clearInterval(t);
   }, 250);
  });

  window.addEventListener('pageshow', function (e) { if (e.persisted) setRadio(); });
})();













// Q2 Q1 REDIRECT AUTOSELECT WITH FAILSAFE LOGIC ADDED ==========================================================================================================================================================
// Welcome Challenge SGP UAT

(function () {
  var ep  = (window.cvData && window.cvData.browserType) || "";
  var pos = (ep === "IN_APP_BROWSER") ? "1" : "2";
 
  function setRadio() {
    var $radio = $('.EP input[type=radio][aria-posinset="' + pos + '"]');

    if ($radio.length && !$radio.prop('checked')) {
      $radio.prop('checked', true).trigger('change');
    }
    return $radio.length > 0;
  }
 
  var advanced = false;
  function goNext() {
    if (advanced) return;
    advanced = true;
    // adjust this selector to your platform's Next button
    $('#SurveySubmitButtonElement').first().click();
  }
 
  $(function () {
    if (setRadio()) { goNext(); return; }
    var tries = 0, t = setInterval(function () {
      if (setRadio()) { clearInterval(t); goNext(); }
      else if (++tries > 20) { clearInterval(t); goNext(); } // give up, still move on
    }, 250);
  });
})();







