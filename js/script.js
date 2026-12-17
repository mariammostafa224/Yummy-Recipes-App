let search = document.getElementById('search')
let MealRow = document.getElementById('MealRow')



let nameInputTouched=false;
let phoneInputTouched=false;
let emailInputTouched=false;
let ageInputTouched=false;
let passInputTouched=false;
let confPassInputTouched=false;

//=================== nav ===================

function openNavSide() {
    $('.navSlider').animate({ left: '0' }, 500);
    $('.nav-white .navIcon').addClass('fa-xmark').removeClass('fa-bars');
}

function closeNavSide() {
    let navDarkWidth = $('.nav-dark').outerWidth();
    $('.navSlider').animate({ left: `-${navDarkWidth}px` }, 500);
    $('.nav-white .navIcon').removeClass('fa-xmark').addClass('fa-bars');
}

function toggleNavSide() {
    let position = $('.navSlider').offset().left;
    if (position === 0) {
        closeNavSide();
    } else {
        openNavSide();
    }
}

//==================== Loding Screen ==================


$(window).on('load', function () {
    searchByName("").then(() => {
      $('.loading-screen').fadeOut(1000);
      $('body').css('overflow', 'auto'); // Enable scrolling after loading
      $('.inner-Loading-screen').fadeOut(500);
    });
});

  
//=================== Navbar click event ===================
$('.nav-white .navIcon').click(function () {
    toggleNavSide();
});

//=================== Hide nav on load ===================
$(document).ready(function () {
    closeNavSide();
});


//======================getMeals======================

async function getMeals(term){
       closeNavSide();

      let respone =await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`)
      respone = await respone.json()
        // console.log(respone.meals)
        displayMeals(respone.meals)
}



function displayMeals(arr){
     cols=``
     for(let i=0 ;i<arr?.length; i++){
            cols +=  `
             <div class="col-md-3">
                        <div onclick="getDetails('${arr[i].idMeal}')" class="mealImage position-relative overflow-hidden  rounded pointer">
                        <img src="${arr[i].strMealThumb}" class="w-100" alt="">
                        <div class="mealLayer position-absolute d-flex flex-column justify-content-center ps-2">
                            <h2>${arr[i].strMeal}</h2>
                        </div>
                        </div>
                    </div>
             `
     }
     document.getElementById('MealRow').innerHTML=cols
}

getMeals("")

displayMeals()
//=========================getCategories=====================

async function getCategories() {
    search.innerHTML=""
    closeNavSide();
    $('.inner-Loading-screen').fadeIn(500);

      let respone =await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`)
      respone = await respone.json()
      displaycategories(respone.categories)


    $('.inner-Loading-screen').fadeOut(500);
}



function displaycategories(arr){
     cols=``
     for(let i=0 ;i<arr.length; i++){
            cols +=  `
             <div class="col-md-3">
                        <div onclick="getMealCategories('${arr[i].strCategory}')" class="mealImage position-relative overflow-hidden  rounded pointer">
                        <img src="${arr[i].strCategoryThumb}" class="w-100" alt="">
                        <div class="mealLayer position-absolute text-center p-2">
                            <h2>${arr[i].strCategory}</h2>
                            <p>${arr[i].strCategoryDescription.split(' ').slice(0,10).join(' ')}</p>
                        </div>
                        </div>
            </div>
             `
     }
     document.getElementById('MealRow').innerHTML=cols
}

getCategories(" ")

async function getMealCategories(category) {
       closeNavSide();
       $('.inner-Loading-screen').fadeIn(500);

      let respone =await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      respone = await respone.json()
      //console.log(respone.meals)
      displayMeals(respone.meals)     // بدل ما اعمل فور لوب تاني تعرض وهتبقي هي هي زي بتاع الدسبلاي ميل ف اعمل كول للديسبلاي ميل هنا علطول 

$('.inner-Loading-screen').fadeOut(500);
}

getMealCategories(" ")


//===================getArea==================

async function getArea() {
    search.innerHTML=""
     closeNavSide();
     $('.inner-Loading-screen').fadeIn(500);

      let respone =await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`)
      respone = await respone.json()
       //  console.log(respone.meals)
        displayArea(respone.meals)

      $('.inner-Loading-screen').fadeOut(500);
}


function displayArea(arr){
     cols=``
     for(let i=0 ;i<arr.length; i++){
            cols +=  `
             <div class="col-md-3">
                        <div onclick="getMealsArea('${arr[i].strArea}')" class=" text-center text-white p-2 pointer">
                            <i class="fa-solid fa-house-laptop fs-1 pb-1"></i>
                            <h3>${arr[i].strArea}</h3>
                        </div>
             </div>
             `
     }
     document.getElementById('MealRow').innerHTML=cols
}

getArea(" ")


async function getMealsArea(city) {
      closeNavSide();
      $('.inner-Loading-screen').fadeIn(500);

      let respone =await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${city}`)
      respone = await respone.json()
      //console.log(respone.meals)
      displayMeals(respone.meals) 

      $('.inner-Loading-screen').fadeOut(500);
}

getMealsArea(" ")


//===================getinGredient==================

async function getinGredient() {
    search.innerHTML=""
     closeNavSide();
     $('.inner-Loading-screen').fadeIn(500);

      let respone =await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`)
      respone = await respone.json()
        // console.log(respone.meals)
        displayGredient(respone.meals.slice(0,20))

        $('.inner-Loading-screen').fadeOut(500);
}


function displayGredient(arr){
     cols=``
     for(let i=0 ;i<arr.length; i++){
            cols +=  `
             <div class="col-md-3">
                        <div onclick="getinMealsGredient('${arr[i].strIngredient}')" class=" text-center text-white p-2 pointer">
                            <i class="fa-solid fa-drumstick-bite fs-1"></i>
                            <h3>${arr[i].strIngredient}</h3>
                            <p>${arr[i].strDescription.split(' ').slice(0,10).join(' ')}</p>
                        </div>
             </div>
             `
     }
     document.getElementById('MealRow').innerHTML=cols
}

getinGredient(" ")

async function getinMealsGredient(Gredient) {
       closeNavSide();
      $('.inner-Loading-screen').fadeIn(500);

      let respone =await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${Gredient}`)
      respone = await respone.json()
      //console.log(respone.meals)
      displayMeals(respone.meals)
      
      $('.inner-Loading-screen').fadeOut(500);
}

getinMealsGredient(" ")


//=======================Details==================

async function getDetails(mealId){
    search.innerHTML=""
     closeNavSide();
     $('.inner-Loading-screen').fadeIn(500);

    let respone= await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
        respone= await respone.json()
        //console.log(respone.meals[0])
        displayDetails(respone.meals[0])

        $('.inner-Loading-screen').fadeOut(500);
}

function displayDetails(arr){
    
    let ingredients= ``
    for(i=1 ; i<=20 ;i++){
        if(arr[`strIngredient${i}`]){
              ingredients+= `<li class="alert alert-info">${arr[`strMeasure${i}`]} ${arr[`strIngredient${i}`]} </li>`
        }
    }

    let tags=arr.strTags?.split(",")
    if(!tags) tags = []  

    let tagStr=``

    for(i=0 ; i<tags.length; i++){
       tagStr+= `<li class="alert alert-info">${tags[i]}</li>`
    }

        cols=`
                    <div class="col-md-4 text-white">
                        <div>
                         <img src="${arr.strMealThumb}" alt="" class=" w-100 rounded-2">
                         <h3>${arr.strMeal}</h3>
                        </div>
                    </div>
                    <div class="col-md-8 text-white">
                      <div>
                       <h3 class="mb-2 fw-bold">Instructions</h3>
                       <p>${arr.strInstructions}</p>
                       <h3 class="fw-bold">Area : <span>${arr.strArea}</span></h3>
                       <h3 class="fw-bold">Category : ${arr.strCategory}</h3>

                       <h4>Recipes :</h4>
                       <ul class="recipes list-unstyled d-flex flex-wrap ">
                        ${ingredients}
                       </ul>

                       <h4 class="fw-bold mb-3">Tags :</h4>
                       <ul class="tags list-unstyled d-flex flex-wrap ">
                        ${tagStr}
                       </ul>


                       <a class="btn btn-success" href="${arr.strSource}" role="button">Source</a>
                       <a class="btn btn-danger" href="${arr.strYoutube}" role="button">Youtube</a>
                      
                      </div>
                    </div>
        `

    document.getElementById('MealRow').innerHTML=cols
}


//====================Search======================
async function searchByName(item){
  $('.inner-Loading-screen').fadeIn(500);

    let respone= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${item}`)
    respone=await respone.json()
   // console.log(respone.meals)
  respone.meals ? displayMeals(respone.meals) : displayMeals([])

  $('.inner-Loading-screen').fadeOut(500);
}

async function searchByFirstLetter(letter){
  $('.inner-Loading-screen').fadeIn(500);
    
    letter =="" ? letter="a" : "";
    let respone= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
    respone=await respone.json()
    console.log(respone.meals)
    respone.meals ? displayMeals(respone.meals) : displayMeals([])

    $('.inner-Loading-screen').fadeOut(500);
}


function displaySearchInputs(){
     closeNavSide();

    search.innerHTML=`
                         <div class="row p-5">
                   <div class="col">
                              <input onkeyup="searchByName(this.value)" type="text" placeholder="Search by Name" class="form-control bg-transparent border border-1 border-light text-white" id="inputName">
                        </div>
                        <div class="col">
                             <input onkeyup="searchByFirstLetter(this.value)" maxlength="1" type="text" placeholder="Search by First Letter" class="form-control bg-transparent border border-1 border-light text-white" id="firstLetter">
                        </div>
                </div>
                    `
    MealRow.innerHTML= " "
}

//================Contact Us=====================

function contactUs(){
     closeNavSide();
    MealRow.innerHTML= `
     <div class="contactUs vh-100 d-flex justify-content-center align-items-center">
            <div class="container w-75 text-center">
              <div class="row  g-4">
               <div class="col-md-6">
                     <input type="text"  class=" form-control bg-transparent text-white" placeholder="Enter Your Name" id="userName" onkeyup="validationInputs()">
                     <div class="alert alert-danger p-2 m-auto mt-2 mb-4 d-none" role="alert" id="nameAlert">
                       Special characters and numbers not allowed
                     </div>
               </div>
            
               <div class="col-md-6">
                     <input type="tel"  class=" form-control bg-transparent text-white" placeholder="Enter Your Phone" id="userPhone" onkeyup="validationInputs()">
                     <div class="alert alert-danger p-2 m-auto mt-2 mb-4 d-none" role="alert" id="phoneAlert">
                       Enter valid Phone Number
                     </div>
               </div>
               
               <div class="col-md-6">
                     <input type="email" class=" form-control bg-transparent text-white" placeholder="Enter Your Email" id="userEmail" onkeyup="validationInputs()">
                     <div class="alert alert-danger p-2 m-auto mt-2 mb-4 d-none" role="alert" id="emailAlert">
                       Email not valid *exemple@yyy.zzz
                     </div>
               </div>
              
               <div class="col-md-6">
                     <input type="number"  class=" form-control bg-transparent text-white" placeholder="Enter Your Age" id="userAge" onkeyup="validationInputs()">
                     <div class="alert alert-danger p-2 m-auto mt-2 mb-4 d-none" role="alert" id="ageAlert">
                       Enter valid age
                     </div>
               </div>
               
               <div class="col-md-6">
                     <input type="password"  class=" form-control bg-transparent text-white" placeholder="Enter Your Password" id="userPass" onkeyup="validationInputs()">
                     <div class="alert alert-danger p-2 m-auto mt-2 mb-4 d-none" role="alert" id="passAlert">
                       Enter valid password *Minimum eight characters, at least one letter and one number:*
                     </div>
               </div>
               
               <div class="col-md-6">
                     <input type="password"  class=" form-control bg-transparent text-white" placeholder="Confirm Your Password" id="confirmPass" onkeyup="validationInputs()">
                     <div class="alert alert-danger p-2 m-auto mt-2 mb-4 d-none" role="alert" id="confirmpassAlert">
                      Enter valid repassword 
                     </div>
               </div>
              
             </div>
               <button type="submit" class="disabled mt-3 btn btn-danger mx-auto " id="submitBtn">Submit</button>
             </div>
        </div>
    `


  document.getElementById('userName').addEventListener('focus',()=>{
  nameInputTouched=true;
})

document.getElementById('userPhone').addEventListener('focus',()=>{
  phoneInputTouched=true;
})

document.getElementById('userEmail').addEventListener('focus',()=>{
  emailInputTouched=true;
}) 

document.getElementById('userAge').addEventListener('focus',()=>{
  ageInputTouched=true;
})

document.getElementById('userPass').addEventListener('focus',()=>{
  passInputTouched=true;
})

document.getElementById('confirmPass').addEventListener('focus',()=>{
  confPassInputTouched=true;
})
}




function validationInputs(){          //علي كل انبوت keyUp  هيتعملها كول مع كل 

if(nameInputTouched){
      if(nameValidation()){
        document.getElementById('nameAlert').classList.replace('d-block', 'd-none')
      }else{
        document.getElementById('nameAlert').classList.replace('d-none', 'd-block')
      }
}

if(phoneInputTouched){
      if(phoneValidation()){
       document.getElementById('phoneAlert').classList.replace('d-block', 'd-none')
      }else{
        document.getElementById('phoneAlert').classList.replace('d-none', 'd-block')
      }
}

if(emailInputTouched){
      if(emailValidation()){
        document.getElementById('emailAlert').classList.replace('d-block', 'd-none')
      }else{
        document.getElementById('emailAlert').classList.replace('d-none', 'd-block')
      }
}

if(ageInputTouched){
       if(ageValidation()){
        document.getElementById('ageAlert').classList.replace('d-block', 'd-none')
      }else{
        document.getElementById('ageAlert').classList.replace('d-none', 'd-block')
      }
}

if(passInputTouched){
      if(passValidation()){
        document.getElementById('passAlert').classList.replace('d-block', 'd-none')
      }else{
        document.getElementById('passAlert').classList.replace('d-none', 'd-block')
      }
}

if(confPassInputTouched){
      if(confirmpassValidation()){
         document.getElementById('confirmpassAlert').classList.replace('d-block', 'd-none')
      }else{
        document.getElementById('confirmpassAlert').classList.replace('d-none', 'd-block')
      }
}



  if(nameValidation() && phoneValidation() && emailValidation() && ageValidation() && passValidation() && confirmpassValidation()){
    document.getElementById('submitBtn').classList.replace('disabled', 'enabled');
   }
   else{
   document.getElementById('submitBtn').classList.replace('enabled', 'disabled');
   }


}    



function nameValidation(){
   var regex=/^[A-Za-z]{3,30}$/
   let userName = document.getElementById('userName'); 
   return regex.test(userName.value)
}
function phoneValidation(){
   var regex=/^[\+]?[0-9]{0,3}\W?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/
   let userPhone = document.getElementById('userPhone');
   return regex.test(userPhone.value)
    
}
function emailValidation(){
   var regex=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
   let userEmail = document.getElementById('userEmail'); 
   return regex.test(userEmail.value)
}
function ageValidation(){
    var regex=/^\S[0-9]{0,3}$/
    let userAge = document.getElementById('userAge');
    return regex.test(userAge.value)
}
function passValidation(){
   var regex=/^[a-zA-Z0-9!@#$%^&*]{6,16}$/;
    let userPass = document.getElementById('userPass');
    return regex.test(userPass.value)
}
function confirmpassValidation(){
   let userPass = document.getElementById('userPass'); 
   let confirmPass = document.getElementById('confirmPass'); 
   return userPass.value == confirmPass.value
}