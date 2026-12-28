//BROWSER SESSION STORAGE HANDLING

sessionStorage.setItem("Q42_selected", JSON.stringify(selectedQ42)); // saves data in sessionStorage


const membersArray = [
    $survey.surveyResponseJson.custom1,
    $survey.surveyResponseJson.custom2,
    $survey.surveyResponseJson.custom3,
    $survey.surveyResponseJson.custom4,
    $survey.surveyResponseJson.custom5,
    $survey.surveyResponseJson.custom6,
    $survey.surveyResponseJson.custom7,
    $survey.surveyResponseJson.custom8,
    $survey.surveyResponseJson.custom9,
    $survey.surveyResponseJson.custom10,
    "No one shown"
]



// Get a value by key
let value = sessionStorage.getItem("keyName");



// If stored as JSON, parse it back to an object
let data = JSON.parse(sessionStorage.getItem("dataKey"));

