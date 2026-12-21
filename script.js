let img = document.getElementById("img")
let btn = document.getElementById("btn")

async function fetchimg() {
    let fetchdata = await fetch('https://dog.ceo/api/breeds/image/random');
    let respond = await fetchdata.json();
    let image = respond.message;
    img.src = image;
    // console.log(respond);
    // console.log(image);
}
btn.addEventListener("click", fetchimg)
