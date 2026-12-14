//

//Attempts to extract and save incoming URL triggered from in-app to load the survey
console.log('==== ENTER Save History URLs ====');

$(function () {
    var rawHistory = sessionStorage.getItem('History.store');
//$('.Historystore input[type="text"]').val(rawHistory);

    if (!rawHistory) {
$survey.updateCustomVariable(255, "history.store object in session storage is null");

        console.warn('[HISTORY URLS] History.store was not found.');
        return;
    }

    try {
        var historyStore = JSON.parse(rawHistory);
        var urlToId = historyStore.urlToId || {};

        // The property names inside urlToId are the stored URLs
        var storedUrls = Object.keys(urlToId);

        if (!storedUrls.length) {
            console.warn('[HISTORY URLS] No URLs were found in urlToId.');
            return;
        }

        // Separate multiple URLs with ---------
        var urlsToSave = storedUrls.join(' ================== ');

        $survey.updateCustomVariable(255, urlsToSave);

        console.log('[HISTORY URLS] URLs found:', storedUrls.length);
        console.log('[HISTORY URLS] Value sent to custom variable 255:');
        console.log(urlsToSave);
        console.log('[HISTORY URLS] Total length:', urlsToSave.length);
        console.log('==== EXIT Save History URLs ====');
    } catch (error) {
        console.error(
            '[HISTORY URLS] Could not process History.store:',
            error
        );
$survey.updateCustomVariable(255, "URL unable to be parsed from history.store object in session storage");

    }
});