// function maggielana(cb){
//     console.log("Maggai lena gaye .... !");
//     setTimeout(()=>{
//         console.log("maggai le kar aagaye...");
//         cb(maggiekhana);
//     },2000);
// } ;
// function maggiebana(ch){
//     console.log("maggai bana start kiya...");
//     setTimeout(()=>{
//         console.log("maggai bangai....");
//         ch();
//     },8000)
// } ;

//  function maggiekhana(){
//     console.log("maggai kaha startkiya..");
//     setTimeout(()=>{
//         console.log("maggai kaha kar katam...");
//     },10000)
//  }


 
//  maggielana(maggiebana);
 
 


function download(url ,cb){

    console.log("Dowload starts at url :",url);
 
setTimeout(()=>{
    let  profileImage = url.split("/")[4];
    console.log(profileImage);
    
    cb(profileImage,upload);
},2000);



}

function compress(profileImage,cb){

    console.log("compress is starting ")

    setTimeout(()=>{
         let compressedImage = profileImage.split(".")[0] + ".webp";
    console.log(compressedImage);
    cb(compressedImage);
    },2000)

   
    

 
}

function upload(compressedImage){
    setTimeout(()=>{
         let newurl = "https://nayawebsite.com/"+compressedImage ;
    console.log(newurl);
    },2000);

}

let url = "https://ankittkiwebsite.com/image/profile.jpg";

download(url,compress);










