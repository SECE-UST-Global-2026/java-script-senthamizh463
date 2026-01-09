document.getElementById("projectForm").addEventListener("submit", function(event) {
    event.preventDefault(); 

    let name = document.getElementById("name").value;
    let regNo = document.getElementById("regNo").value;
    let dept = document.getElementById("dept").value;
    let project = document.getElementById("project").value;
    let title = document.getElementById("title").value;

    if (name === "" || regNo === "" || dept === "" || project === "") {
        alert("Please fill all required fields");
        return;
    }

    document.getElementById("output").innerHTML = `
        <h3>Project Allocation Details</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Register No:</b> ${regNo}</p>
        <p><b>Department:</b> ${dept}</p>
        <p><b>Project Domain:</b> ${project}</p>
        <p><b>Project Title:</b> ${title}</p>
    `;
});
