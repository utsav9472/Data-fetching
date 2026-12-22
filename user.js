let posts = document.getElementById("post");
let searchbar = document.getElementById("searchbar");
let prvbtn = document.getElementById("prvbtn");
let nextbtn = document.getElementById("nextbtn");
let pages = document.getElementById("pages");

async function usersfetching() {
    let userfetch = await fetch("https://jsonplaceholder.typicode.com/posts");
    let Data = await userfetch.json();

    // console.log(Data)

    let currentpage = 1;
    let Itemsperpage = 8;
    let userdata = Data;

    console.log(userdata)


    function Display() {
        posts.innerHTML = "";
        let Start_index = (currentpage - 1) * Itemsperpage;
        let end_index = Start_index + Itemsperpage;
        let paginatedData = userdata.slice(Start_index, end_index)

        paginatedData.map((userinfo) => {

            posts.innerHTML += `<div>
                                <p> User ID :${userinfo.userId} </p>
                               <p> ID :${userinfo.id} </p>
                               <p> User Title :${userinfo.title} </p>
                               <p> User Body :${userinfo.body} </p>
                               </div>`

        })

        let Totalpage = Math.ceil(userdata.length / Itemsperpage)
        pages.innerHTML = `${currentpage} / ${Totalpage}`
        prvbtn.disabled = currentpage === 1;
        nextbtn.disabled = currentpage === Totalpage || Totalpage === 1;
    }


    nextbtn.addEventListener("click", () => {
        let Totalpage = Math.ceil(userdata.length / Itemsperpage)
        if (currentpage < Totalpage) {
            currentpage++;
            Display()
        }
    })


    prvbtn.addEventListener("click", () => {
        if (currentpage > 1) {
            currentpage--;
            Display()
        }
    })

    searchbar.addEventListener("input", () => {
        let searchvalue = searchbar.value.toLowerCase()
        userdata = Data.filter((users) => {
            return users.title.toLowerCase().includes(searchvalue) ||
                users.body.toLowerCase().includes(searchvalue) ||
                users.id.toString().includes(searchvalue);
        })
        currentpage = 1;
        Display()
    })
    
    Display();
   
}
usersfetching()
