const alarm = new Audio("alarm.mp3");

async function uploadImage(){

    let file =
        document.getElementById("imageInput")
        .files[0];

    let formData = new FormData();

    formData.append("image", file);

    let response = await fetch(
        "http://localhost:5000/detect",
        {
            method:"POST",
            body:formData
        }
    );

    let data = await response.json();

    let html = "";

    data.detections.forEach(item => {

        html += `
        <p class="${
            item.class=="expired"
            ? "expired"
            : "fresh"
        }">

        ${item.class}
        (${(item.confidence*100).toFixed(2)}%)

        </p>
        `;
    });

    document.getElementById(
        "results"
    ).innerHTML = html;

    if(data.alarm){
        alarm.play();
    }
}
