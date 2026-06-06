function analyzeURLs() {

    const input =
        document.getElementById("urlInput")
        .value
        .split("\n");

    const tbody =
        document.getElementById("results");

    tbody.innerHTML = "";

    input.forEach(url => {

        if(!url.trim()) return;

        const result =
            classifyURL(url);

        const row =
        `
        <tr>
            <td>${url}</td>
            <td>${result.category}</td>
            <td>${result.reason}</td>
        </tr>
        `;

        tbody.innerHTML += row;
    });
}