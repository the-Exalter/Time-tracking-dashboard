

let dataJson;
let totalTime = []
let lastTotal = []

fetch('./data.json').then((response) => {
    if (!response.ok) return console.log('Oops! Something went wrong.');

    return response.json();
}).then((data) => {
    dataJson = data
    for (let i = 0; i < dataJson.length; i++) {

        totalTime.push(document.querySelectorAll(`#${dataJson[i].title.toLowerCase().replaceAll(" ", "-")} .total-time`)[0])
        lastTotal.push(document.querySelectorAll(`#${dataJson[i].title.toLowerCase().replaceAll(" ", "-")} .last-total`)[0])
}
});

const last = Array.from(document.getElementsByClassName("last"))

function eventListener(button) {
    
    button.addEventListener("click", () => {
        button.disabled = false;
        console.log(button.disabled)
        let e;
        switch (button.id) {
                case "daily":
                    e = "Yesterday"
                    break;
                case "weekly":
                    e = "Last Week"
                    break;
                case "monthly":
                    e = "Last Month"
                    break;
                default:
                    break;
            }
        last.forEach((element) => {
            element.innerHTML = e
        })
        for (let i = 0; i < dataJson.length; i++) {
            totalTime[i].innerHTML = dataJson[i].timeframes[button.id].current + "hrs"
            lastTotal[i].innerHTML = dataJson[i].timeframes[button.id].previous + "hrs"
        }
        
    })
}

eventListener(document.getElementById("daily"))
eventListener(document.getElementById("weekly"))
eventListener(document.getElementById("monthly"))
