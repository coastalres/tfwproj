data1 = Array(
  ["Welcome","./"],
  ["Overview","overview.htm"],
  ["Work Packages","wps.htm"],
  ["Field Monitoring","field_work.htm"],
  ["Weather Modelling","weather_modelling.htm"],
  ["Hydraulic Modelling","hydro_modelling.htm"],
  ["Flood Risk Analysis","flood_risk.htm"],
  ["--------------",""],
  ["Live Date","live_data_WSL.htm"],
  ["Publications","publications.htm"],
  ["Data (Restricted)","data.htm"],
    );

link1 = Array(
    ["Cardiff University","http://www.cardiff.ac.uk"],
    ["--------------",""],
    ["Coastal Research@CU","https://sites.cardiff.ac.uk/coastal"],
    );

function loadTable_1(data, n) {
    const tbody = document.querySelector(`#${n} tbody`);
    // Clear existing rows
    tbody.innerHTML = "";
    data.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td align="right" class="underlined" width="400"> <a href="${item[1]}"> ${item[0]}</a></td>
        `;
        tbody.appendChild(row);
    });
}

const employees = [
            { id: 1, name: "John Smith", department: "Engineering" },
            { id: 2, name: "Jane Doe", department: "Finance" },
            { id: 3, name: "Mike Brown", department: "HR" }
        ];

function loadTable(data) {
    const tbody = document.querySelector("#employeeTable tbody");

    // Clear existing rows
    tbody.innerHTML = "";

    data.forEach(item => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.department}</td>
        `;

        tbody.appendChild(row);
    });
}

function add_footer() {
    let text = new Date(document.lastModified).toISOString().split('T')[0];
    document.getElementById("footer").innerHTML = "This page was last modified on: " + text + " | Allrights reserved (2026)";

}


// Load data when page loads
