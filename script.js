const WeatherModule = (() => {

    async function getWeather(location, unit) {
        const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=${unit}&key=BFQ4VX4EPVT64U5HKE7Z5LDNT`;

        try {
            const response = await fetch(url);
            if (!response.ok)
                throw new Error("Network response was not ok " + response.statusText);

            const data = await response.json();
            return data;

        } catch (error) {
            console.error("Fetch error:", error);
            return null;
        }
    }

    async function processJSON(location, unit) {
        const weather = await getWeather(location, unit);
        if (!weather) return;

        const dateTempPairs = weather.days.map(day => ({
            date: day.datetime,
            temp: day.temp
        }));

        console.log(dateTempPairs);
        return dateTempPairs;
    }

    return {
        processJSON
    };

})();

const HtmlModule = (() => {
    async function fillTable(location, unit){
        const tbody = document.querySelector("#weatherTable tbody");

        tbody.innerHTML='';

        const weatherData = await WeatherModule.processJSON(location, unit);

        weatherData.forEach(day => {
            const row = document.createElement('tr');
            
            const dateCell = document.createElement('td');
            dateCell.textContent = day.date;
            row.appendChild(dateCell);

            const tempCell = document.createElement('td');
            tempCell.textContent = day.temp;
            row.appendChild(tempCell);

            tbody.appendChild(row);
        });
    }

    const input = document.getElementById("locationInput");
    const tempUnit = document.getElementById("tempUnit");

    function updateTable() {
        const location = input.value.trim();
        if (!location) return;

        const unit = tempUnit.value === "C" ? "metric" : "us";
        HtmlModule.fillTable(location, unit);
    }

    input.addEventListener("input", updateTable);
    tempUnit.addEventListener("change", updateTable);

    return {
        fillTable
    };
})();

HtmlModule.fillTable();