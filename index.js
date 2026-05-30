function calculateAge(){

    let dob = document.getElementById("dob").value;

    if(dob === ""){
        document.getElementById("result").innerHTML =
        "Please select your date of birth";
        return;
    }

    let birthDate = new Date(dob);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if(days < 0){
        months--;
        let lastMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );
        days += lastMonth.getDate();
    }

    if(months < 0){
        years--;
        months += 12;
    }

    document.getElementById("result").innerHTML =
    `You are <br>
    ${years} Years,
    ${months} Months,
    ${days} Days old`;
}