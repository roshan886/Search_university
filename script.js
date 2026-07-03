let Url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button")
let p = document.querySelector("p")
let list = document.querySelector("#list");


btn.addEventListener("click", async () => {
    console.log("button was cliked")
    let country = document.querySelector("input").value;
    console.log(country)
    let collARR = await getCollege(country);
    showcollege(collARR);
    console.log(collARR)


})
function showcollege(collARR) {
    let li = document.createElement("li");
    list.innerHTML = ""
    for (let i = 0; i < collARR.length; i++) {
        let li = document.createElement("li");
        li.innerText = (collARR[i].name);
        list.appendChild(li);
    }


}

async function getCollege(country) {
    try {

        let res = await axios.get(Url + country)
        return res.data;
        console.log(res)

    }
    catch (err) {
        console.log(err);

    }



}