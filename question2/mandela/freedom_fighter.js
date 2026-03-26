const picsContainer = document.getElementById("pics");
let pics = picsContainer.querySelectorAll("img");
const ul = document.getElementById("actions");
const fav = document.getElementById("favorites");
let count = 0;

//img length
console.log(pics.length)

//image resizing
document.querySelectorAll("img").forEach(img => {
    img.style.width = "200px";
    img.style.height = "300px";

    img.title = img.alt
});

function movePicture(picture){
    const li = document.createElement("li")
    li.innerHTML = picture;
    ul.appendChild(li)
}

document.addEventListener("click" , (events)=>{
    //error validation
    if(events.target.tagName !== "IMG"){
        return;
    }

    const target = events.target;

    //if clicked element is eqeavalent to picture
    if(target.parentElement.id === "pics" ){
        count++;
        let pictureBySrcName = ` ${target.src} selected as favorite ${count}`;
        
        //stop if all images have been moved to favorite
        if(count === 6){
            alert("All images have been selected!");
        }

       //move picture to favorites
       movePicture(pictureBySrcName)
       fav.appendChild(target);
       target.style.border = "4px solid green";
    }  
    //if user clicks img in favorites
    else if(target.parentElement.id === "favorites"){
        target.style.border = "none";

        let pictureBySrcName = `Reverted ${target.src} back to the main list`;

        movePicture(pictureBySrcName)

       let inserted = false;
       const existingPics = picsContainer.querySelectorAll("img");

        for(let pic of existingPics){
            if(imageSorted(target, pic) < 0){

                picsContainer.insertBefore(target, pic);
                inserted = true;
                break;
            }
        }
        
        if(!inserted){
            picsContainer.appendChild(target);
        }
    }else{
        alert("All images have been selected!");
        count = 0;
        return;
    }
})

function imageSorted(newAdded, oldPic){
    let pic1 = newAdded.src;
    let pic2 = oldPic.src;

    if(pic1 < pic2) return -1;
    if(pic1 > pic2) return 1;
    return 0;
}
