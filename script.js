document.addEventListener("DOMContentLoaded", function () {

    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");

    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");

    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");

    const cardStatsContainer = document.querySelector(".stats-cards");

    function validateUsername(username) {

        if (username.trim() === "") {
            alert("Username should not be empty");
            return false;
        }

        const regex = /^[a-zA-Z0-9_-]{1,15}$/;

        if (!regex.test(username)) {
            alert("Invalid Username");
            return false;
        }

        return true;
    }

    async function fetchUserDetails(username) {

        try {

            searchButton.textContent = "Searching...";
            searchButton.disabled = true;

            const url =
                `https://alfa-leetcode-api.onrender.com/userProfile/${username}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to fetch user details");
            }

            const data = await response.json();

            console.log(data);

            displayUserData(data);

        }
        catch (error) {

            cardStatsContainer.innerHTML =
                `<p>${error.message}</p>`;

        }
        finally {

            searchButton.textContent = "Search";
            searchButton.disabled = false;

        }
    }

    function updateProgress(solved, total, label, circle) {

        const progressDegree = (solved / total) * 100;

        circle.style.setProperty(
            "--progress-degree",
            `${progressDegree}%`
        );

        label.textContent = `${solved}/${total}`;
    }

    function displayUserData(data) {

        const solvedTotalEasyQues = data.easySolved || 0;
        const solvedTotalMediumQues = data.mediumSolved || 0;
        const solvedTotalHardQues = data.hardSolved || 0;

        const totalEasyQues = data.totalEasy || 880;
        const totalMediumQues = data.totalMedium || 1840;
        const totalHardQues = data.totalHard || 800;

        updateProgress(
            solvedTotalEasyQues,
            totalEasyQues,
            easyLabel,
            easyProgressCircle
        );

        updateProgress(
            solvedTotalMediumQues,
            totalMediumQues,
            mediumLabel,
            mediumProgressCircle
        );

        updateProgress(
            solvedTotalHardQues,
            totalHardQues,
            hardLabel,
            hardProgressCircle
        );

        const cardsData = [

            {
                label: "Total Solved",
                value: data.totalSolved || 0
            },

            {
                label: "Ranking",
                value: data.ranking || "N/A"
            },

            {
                label: "Easy Solved",
                value: solvedTotalEasyQues
            },

            {
                label: "Hard Solved",
                value: solvedTotalHardQues
            }

        ];

        cardStatsContainer.innerHTML = cardsData.map(
            item => `
                <div class="card">
                    <h4>${item.label}</h4>
                    <p>${item.value}</p>
                </div>
            `
        ).join("");
    }

    searchButton.addEventListener("click", function () {

        const username = usernameInput.value;

        if (validateUsername(username)) {
            fetchUserDetails(username);
        }

    });

});