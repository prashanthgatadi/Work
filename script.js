function beforeSubmit() {
    debugger;
    let outputdate = document.querySelector(".outputdate");
    let inputdate = document.querySelector(".inputdate");
    console.log('input date', inputdate.value);
    console.log(typeof inputdate);
    let formattedDate = new Date(inputdate.value).toLocaleDateString("en-US");
    outputdate.value = formattedDate;
    console.log('outputdate', outputdate.value);
}