function loadChallenge() {
  let url = getUrlForVulnerabilityLevel();
  doGetAjaxCall(displayChallenge, url, true);
}

function displayChallenge(data) {
  let challengeDiv = document.getElementById("challenge");
  // Safely set content by creating a <strong> element and assigning textContent to avoid XSS
  while (challengeDiv.firstChild) { challengeDiv.removeChild(challengeDiv.firstChild); }
  let strongElem = document.createElement('strong');
  strongElem.textContent = data.content;
  challengeDiv.appendChild(strongElem);
  if (data.isValid) {
    challengeDiv.className = "challenge-secure";
  } else {
    challengeDiv.className = "challenge-vulnerable";
  }
}

function addingEventListenerToSubmitButton() {
  document
    .getElementById("submitButton")
    .addEventListener("click", function () {
      let url = getUrlForVulnerabilityLevel();
      let password = document.getElementById("password").value;

      if (!password) {
        let resultDiv = document.getElementById("result");
        // Safely set content using textContent inside a <strong> element
        while (resultDiv.firstChild) { resultDiv.removeChild(resultDiv.firstChild); }
        let strongElem = document.createElement('strong');
        strongElem.textContent = 'Please enter a password guess.';
        resultDiv.appendChild(strongElem);
        resultDiv.style.color = "red";
        return;
      }

      let params = new URLSearchParams();
      params.append("password", password);

      doGetAjaxCall(
        appendResponseCallback,
        url + "?" + params.toString(),
        true
      );
    });
}

function appendResponseCallback(data) {
  let resultDiv = document.getElementById("result");
  if (data.isValid) {
    // Safely construct the result with a bold label and escaped content
    while (resultDiv.firstChild) { resultDiv.removeChild(resultDiv.firstChild); }
    let strongElem = document.createElement('strong');
    strongElem.textContent = 'Result:';
    resultDiv.appendChild(strongElem);
    resultDiv.appendChild(document.createTextNode(' ' + data.content));
    resultDiv.className = "result-success";
  } else {
    while (resultDiv.firstChild) { resultDiv.removeChild(resultDiv.firstChild); }
    let strongElem = document.createElement('strong');
    strongElem.textContent = 'Result:';
    resultDiv.appendChild(strongElem);
    resultDiv.appendChild(document.createTextNode(' ' + data.content));
    resultDiv.className = "result-failure";
  }
}

addingEventListenerToSubmitButton();
loadChallenge();
