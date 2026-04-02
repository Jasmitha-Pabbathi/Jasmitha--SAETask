console.log("jasmitha");
let cartitem=document.querySelector("#cartitems");
let count=0;
let cartopt=document.querySelectorAll(".cartopt");
 cartopt.forEach((opt)=>{
    opt.addEventListener("click",()=>{
        console.log("clicked");
          if( opt.innerText=="Add to cart"){
             opt.innerText="Added to cart";
             count++;
             cartitem.innerText=count;
             console.log(cartitem.innerText);
          }
          else{
             console.log("already added to cart");
               if(count<=0){
                cartitem.innerText=0;
               }
               else{
                count--;
                opt.innerText="Add to cart";
                cartitem.innerText=count;
               }
             
          }
    });
 });