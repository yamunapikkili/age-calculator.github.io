// Prevent future dates
document.getElementById("dob").max = new Date().toISOString().split("T")[0];

function calculateAge() {
    const dob = document.getElementById("dob").value;
    const result = document.getElementById("result");
    const loader = document.getElementById("loader");
    const btn = document.getElementById("calcBtn");

    if (!dob) {
        result.classList.add("show");
        result.innerHTML = "⚠️ Please select your date of birth.";
        return;
    }

    // Show loader
    loader.style.display = "block";
    result.classList.remove("show");
    btn.disabled = true;

    // Fake loading delay (real-app feel)
    setTimeout(() => {
        const birthDate = new Date(dob);
        const today = new Date();

        let years = today.getFullYear() - birthDate.getFullYear();
        let months = today.getMonth() - birthDate.getMonth();
        let days = today.getDate() - birthDate.getDate();

        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        const totalDays = Math.floor(
            (today - birthDate) / (1000 * 60 * 60 * 24)
        );

        let nextBirthday = new Date(
            today.getFullYear(),
            birthDate.getMonth(),
            birthDate.getDate()
        );

        if (nextBirthday < today) {
            nextBirthday.setFullYear(today.getFullYear() + 1);
        }

        const daysLeft = Math.ceil(
            (nextBirthday - today) / (1000 * 60 * 60 * 24)
        );

        // Hide loader
        loader.style.display = "none";
        btn.disabled = false;

        // Show result
        result.innerHTML = `
            🎉 <strong>Age:</strong> ${years} years, ${months} months, ${days} days <br>
            📅 <strong>Total days lived:</strong> ${totalDays} days <br>
            🎂 <strong>Next birthday in:</strong> ${daysLeft} days
        `;

        result.classList.add("show");
    }, 1200); // ⏳ loading time
}

function resetApp() {
    document.getElementById("dob").value = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("result").classList.remove("show");
    document.getElementById("loader").style.display = "none";
    document.getElementById("calcBtn").disabled = false;
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
