//POSTJS_TRANSLATEDE_ERRORSPANS

//OVER WRITE PAGE SUBMISSION PLATFORM VALIDATIONS OF QUESTION FIELDS BASED ON LANGUAGE TRANSLATIONS

//JQUERY APPROACH
$(function(){

 var introText=$.trim(
  $(".INTROM2 .question-text-span").first().text()
 ).toLowerCase();

 var errorMessage=
  introText.indexOf("à propos")!==-1
  ? "Veuillez répondre à la question avant de cliquer sur « Suivant »."
  : introText.indexOf("persona")!==-1
  ? "Rispondere alla domanda prima di continuare."
  : "Bitte beantworten Sie die Frage, bevor Sie auf ‘Weiter’ klicken.";

 $(".NAME_2, .LASTNAME_2, .GENDER_2").each(function(){

  $(this)
   .find(".error[role='alert']")
   .first()
   .text(errorMessage);

 });

});











//PURE JAVASCRIPT APPROACH


(function(){

  function translateErrors(){

    var introElement=document.querySelector(
      ".INTROM2 .question-text-span"
    );

    if(!introElement){
      setTimeout(translateErrors,100);
      return;
    }

    var introText=(
      introElement.textContent ||
      introElement.innerText ||
      ""
    ).trim().toLowerCase();

    var errorMessage=
      introText.indexOf("à propos")!==-1
      ? "Veuillez répondre à la question avant de cliquer sur « Suivant »."
      : introText.indexOf("persona")!==-1
      ? "Rispondere alla domanda prima di continuare."
      : "Bitte beantworten Sie die Frage, bevor Sie auf ‘Weiter’ klicken.";

    var questions=document.querySelectorAll(
      ".NAME_2, .LASTNAME_2, .GENDER_2"
    );

    var i;
    var error;

    for(i=0;i<questions.length;i++){

      error=questions[i].querySelector(
        ".error[role='alert']"
      );

      if(error){
        error.textContent=errorMessage;
      }

    }

    console.log("Native error translation applied:",{
      IntroText:introText,
      Message:errorMessage,
      QuestionsFound:questions.length
    });

  }

  setTimeout(translateErrors,100);

})();

