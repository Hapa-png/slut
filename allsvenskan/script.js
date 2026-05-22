async function loadData() {

    const tbody =
        document.querySelector("#allsvenskan-table tbody");

    const matchList =
        document.querySelector("#matches");

    try {

        // HÄMTA TABELL
        const response = await fetch(
            "https://www.thesportsdb.com/api/v1/json/3/lookuptable.php?l=4347&s=2026"
        );

        const data = await response.json();

        console.log(data);

        tbody.innerHTML = "";

        // VISA ALLA 16 LAG
        data.table.slice(0, 16).forEach(team => {

            const row =
                document.createElement("tr");

            row.innerHTML = `
                <td>${team.intRank}</td>
                <td>${team.strTeam}</td>
                <td>${team.intPoints}</td>
            `;

            tbody.appendChild(row);

        });

        // HÄMTA KOMMANDE MATCHER
        const matchesResponse = await fetch(
            "https://www.thesportsdb.com/api/v1/json/3/eventsnextleague.php?id=4347"
        );

        const matchesData =
            await matchesResponse.json();

        console.log(matchesData);

        matchList.innerHTML = "";

        // VISA FLERA MATCHER
        if(matchesData.events) {

            matchesData.events.slice(0, 10).forEach(match => {

                const li =
                    document.createElement("li");

                li.textContent =
                    `${match.strHomeTeam} vs ${match.strAwayTeam}
                    (${match.dateEvent})`;

                matchList.appendChild(li);

            });

        }

    }

    catch(error) {

        console.log(error);

        tbody.innerHTML =
            "<tr><td colspan='3'>Kunde inte ladda API</td></tr>";
    }
}

loadData();