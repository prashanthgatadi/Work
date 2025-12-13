let captchChecked = false;
function beforeSubmit(event) {
    if (captchChecked) {
        let outputdate = document.querySelector(".outputdate");
        let inputdate = document.querySelector(".inputdate");
        console.log('input date', inputdate.value);
        console.log(typeof inputdate);
        let formattedDate = new Date(inputdate.value).toLocaleDateString("en-US");
        outputdate.value = formattedDate;
        console.log('outputdate', outputdate.value);
    } else {
        alert('Please check the reCAPTCHA box to submit a lead');
        event.preventDefault();
    }
}
function timestamp() {
    var response = document.getElementById("g-recaptcha-response");
    if (response == null || response.value.trim() == "") {
        var elems = JSON.parse(document.getElementsByName("captcha_settings")[0].value);
        elems["ts"] = JSON.stringify(new Date().getTime());
        document.getElementsByName("captcha_settings")[0].value = JSON.stringify(elems);
    }
}
setInterval(timestamp, 500);
function captachSuccess() {
    captchChecked = true;
}

