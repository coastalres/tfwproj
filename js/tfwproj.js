data1 = Array(
  ["Welcome","index.htm"],
  ["Overview","overview.htm"],
  ["Research Framework","research_framework.htm"],
  ["Field Monitoring","field_work.htm"],
  ["Weather Modelling","weather_modelling.htm"],
  ["Hydraulic Modelling","hydro_modelling.htm"],
  ["Flood Risk Analysis","flood_risk.htm"],
  ["---------------",""],
  ["Data","data.htm"],
 
  ["Live Data","live_data_WSL.htm"],
  ["Publications","publications.htm"],
  ["Acknowledgements","acknowledgements.htm"],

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

function loadTable_2(data, n) {
    const container = document.getElementById(n);

    if (!container) {
        console.error(`Container with ID "${n}" not found.`);
        return;
    }

    // Clear existing rows
    container.innerHTML = "";

    // Create rows
    data.forEach(item => {
        if (!Array.isArray(item) || item.length < 2) {
            console.warn("Invalid item format:", item);
            return;
        }

        const row = document.createElement("div");
        row.className = "table-row";
        row.id="nav"

        const cell = document.createElement("div");
        cell.className = "underlined";

        const link = document.createElement("a");
        link.href = item[1];
        link.textContent = item[0];

        cell.appendChild(link);
        row.appendChild(cell);
        container.appendChild(row);
    });
}

function loadTable_0(data, n) {
    const container = document.getElementById(n);

    if (!container) {
        console.error(`Container with ID "${n}" not found.`);
        return;
    }

    // Clear existing rows
    container.innerHTML = ""
	container.innerHTML += `
	          <div class="menu-t"> Contents </div>
			  `;
    //container.appendChild("<div class="label1"> Contents </div>");
	data.forEach(item => {
		container.innerHTML += `
			  <div class="menu-i"><a href="${item[1]}"> ${item[0]}</a></div>	
			  `;		
	})
}

function loadTable_3(data, n) {
    const container = document.getElementById(n);
    
    if (!container) {
        console.error(`Container with ID "${n}" not found.`);
        return;
    }

    // Clear existing rows
    container.innerHTML = "";
    //const tbody = document.querySelector(`#${n} tbody`);
    // Clear existing rows
    //tbody.innerHTML = "";

    data.forEach(item => {
         if (!Array.isArray(item) || item.length < 2) {
            console.warn("Invalid item format:", item);
            return;
        }
       
        const row = document.createElement("div");
        row.className = "table-row";
        row.id = "nav";

        row.innerHTML = `
            <li> <strong> <a href="${item[1]}"> ${item[0]}</a></li>
        `;
        container.appendChild(row);
    });
}

function loadTable_4(data) {
    document.writeln('<div id="nav">')
    document.writeln('<ul>')
    iLink=data.length;
    docName=document.location.href;
    dirN=docName.substring(0,docName.indexOf(dirN))+dirN
    if(docName.indexOf(".htm")<0) docName=docName+"default.htm";
    for (i=0;i<iLink;i++) { 
        if (docName.indexOf(dirN+data[i][1])<0) {
            document.writeln('<li><a href="'+dirN+data[i][1]+'">' + data[i][0] + '</a></li>')
        }
        else {
            document.writeln('<li> <strong>'+tLink[i][0]+'</strong></li>')
        }
    };
    document.writeln('</ul>')
    document.writeln('</div>')
}
