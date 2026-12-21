let posts = document.getElementById("post");

async function usersfetching() {
    let userfetch = await fetch("https://jsonplaceholder.typicode.com/posts");
    let Data = await userfetch.json();

    console.log(Data)


    Data.map((userinfo) => {
        let singlpost = document.createElement("div")
        
        singlpost.innerHTML = `<p> User ID :${userinfo.userId} </p>
                               <p> ID :${userinfo.id} </p>
                               <p> User Title :${userinfo.title} </p>
                               <p> User Body :${userinfo.body} </p>`
        posts.append(singlpost)
        
    })
}
usersfetching()
