function checkAge() {
    let  year = document.getElementById("years").value;
    if (Number(year) >= 18) {
        document.getElementById("reply").innerHTML="Status: You're eligible to vote";
    }
    else {
        document.getElementById("reply").innerHTML="Status: You're still a minor";
    }
}