
document.querySelector("#starter").addEventListener("click", function(e) {
    const form = document.querySelector("#bmiForm");

    if (!form.reportValidity()) {
        return;
    }

    let feet = parseInt(document.querySelector("#feet").value);
    let inches = parseFloat(document.querySelector("#inches").value);
    let weight = parseFloat(document.querySelector("#weight").value);

    let totalHeight = (feet * 12) + inches;

    let bmi = ((weight / totalHeight / totalHeight) * 703).toFixed(1);


    if (bmi < 18.5) {
        document.querySelector("#finalresults").innerHTML = "Your BMI is "+bmi+", indicating your weight is in Under Weight for adults of your height";
        document.querySelector("#image").src="Images/underWeight.jpg";
    }
    else if (bmi >= 18.5 && bmi < 24.9) {
        document.querySelector("#finalresults").innerHTML = "Your BMI is "+bmi+", indicating your weight is in Healthy Weight for adults of your height";
        document.querySelector("#image").src="Images/healthyWeight.jpg";
    }
    else if (bmi >= 24.9 && bmi < 29.9) {
        document.querySelector("#finalresults").innerHTML = "Your BMI is "+bmi+", indicating your weight is in Over Weight for adults of your height";
        document.querySelector("#image").src="Images/overWeight.jpg";
    }
    else if (bmi >= 29.9 && bmi < 35) {
        document.querySelector("#finalresults").innerHTML = "Your BMI is "+bmi+", indicating your weight is in Obese Weight for adults of your height";
        document.querySelector("#image").src="Images/obeseWeight.jpg";
    }
    else if (bmi >= 35) {
        document.querySelector("#finalresults").innerHTML = "Your BMI is "+bmi+", indicating your weight is in Extreme Obese Weight for adults of your height";
        document.querySelector("#image").src="Images/extremeObese.jpg";
    }
    else {
        alert("There is an error. Please try again.");
    }


    let image = document.querySelector("#image");

    image.style.visibility = "visible";
});