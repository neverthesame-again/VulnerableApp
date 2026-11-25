function addingEventListenerToUploadImage() {
  document.getElementById("upload").addEventListener("click", function () {
    var form = document.getElementById("file");
    var file = form.files[0];
    var formData = new FormData();
    formData.append("file", file);
    let url = getUrlForVulnerabilityLevel();
    doPostAjaxCall(uploadImage, url, true, formData);
  });
}
addingEventListenerToUploadImage();

function uploadImage(data) {
  var el = document.getElementById("uploaded_file_info");
  if (data.isValid) {
    el.textContent = "File uploaded at location:" + data.content;
  } else {
    el.textContent = data.content;
  }
}
