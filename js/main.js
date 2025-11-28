// let location=""
// 
let todaycard=document.querySelector('.todaycard')
let tommorrowcard=document.querySelector('.tommorrowcard')
let aftertommorrowcard=document.querySelector('.aftertommorrowcard')
let SearchInput=document.querySelector('input')
SearchInput.addEventListener("input",()=>{
    getweather()
})
getweather()
async function getlocation(params) {
    try {
        let res= await fetch(`https://api.ipgeolocation.io/v2/ipgeo?apiKey=742392f2b06d4942983259e47a75ff26`)
        let data= await res.json()
        console.log(data)
        let location=data.location.city
        return location
    } catch (error) {
        console.log(error)
    }
}
async function getweather() {
    let location=await getlocation()
    if(SearchInput.value.trim() !== ''){
        location=SearchInput.value
    }
    try {
        let res=await fetch(`http://api.weatherapi.com/v1/forecast.json?key=098fe2a56b944fc2bf6192419252511&q=${location}&days=3&aqi=no&alerts=no`)
        let data=await res.json()
        console.log(data)
        displaytoday(data);
        otherday(data , 1);
        otherday(data , 2);
    } catch (error) {
        console.log(error)
    }
}
function displaytoday(data) {
    let dateApi=data.current.last_updated
    console.log(dateApi)
    let myDate=new Date(dateApi)
    console.log(myDate)

    let today=myDate.toLocaleString("en-us" ,{weekday:"long"})
    console.log(today)
    let month=myDate.toLocaleString("en-us" ,{month:"long"})
    console.log(month)
    let day=myDate.getDate()
    console.log(day)


    //body
    let city=data.location.name
    console.log(city)
    let temp=data.current.temp_c
    console.log(temp)
    let img=data.current.condition.icon
    console.log(img)
    let imgUrl=`https:${img}`
    console.log(imgUrl)
    let text=data.current.condition.text
    console.log(text)

    //info
    let humidity=data.current.humidity
    console.log(humidity)
    let wind_kph=data.current.wind_kph
    console.log(wind_kph)
    let wind_dir=data.current.wind_dir
    console.log(wind_dir)


    const content=` <div class="header p-2 fw-normal d-flex flex-wrap justify-content-between align-items-center">
    <span class="day">${ today}</span>
    <span class="date">${month} -${day}</span>
</div>
<div class="status p-3">
<span class="city">${city}</span>
<div class="details">
<div class="box d-flex flex-lg-column">
    <div class="degree fw-bold text-white">${temp}</div>
    <div class="imge d-flex align-items-center">
    <img src="${imgUrl}" alt="sun" class="w-100">
    </div>
</div>
<span class="general status">${text}</span>
</div>
<div class="otherdatail my-3 d-flex">
<div class="umberallla me-3">
    <span class="day">${humidity}</span>
</div>
<div class="windme-3">
    <span class="day">${wind_kph}</span>
</div>
<div class="compass me-3">
    <span class="day">${wind_dir}</span>
</div>
</div>
</div>`
todaycard.innerHTML=content
}

function otherday(data , num){
let forecast=data.forecast.forecastday[num]
let apiDate=forecast.date
console.log(apiDate)
let myDate=new Date(apiDate)
    let day=myDate.toLocaleString("en-us" ,{weekday:"long"})
    console.log(day)

    let img=forecast.day.condition.icon
    let imgUrl=`https:${img}`
    console.log(imgUrl)
    let max=forecast.day.maxtemp_c
    let min=forecast.day.mintemp_c
    console.log(max, min)
    let text=forecast.day.condition.text
    console.log(text)
    let content=` <div class="header p-2 ">
    <span class="day">${day}</span>
</div>
<div class="details pb-5 d-flex flex-column align-items-center">
<div class="imge">
    <img src="${imgUrl}" alt="sun" class="w-100">
    </div>
    <span class="degreeday fw-bold">${max}</span>
    <span class="degreenight fw-bold">${min}</span>
    <span class="general status">${text}</span>
</div>`
if (num ===1) {
    tommorrowcard.innerHTML=content
} else if(num ===2) {
    aftertommorrowcard.innerHTML=content
}else{
    console.log("invaild day")
}
}