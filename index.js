const btnEl=document.getElementById('btn-el')
const inputEl=document.getElementById('color-input')
const schemeEl=document.getElementById('scheme-input')


btnEl.addEventListener('click',function(){
    const color=inputEl.value.slice(1)
    const scheme=schemeEl.value
    console.log('myname')
  fetch(`https://www.thecolorapi.com/scheme/?hex=${color}&mode=${scheme}&count=5`)
.then(response=>response.json())
.then(data=>{
    let html=''
     const colors = data.colors.map(function(colors){
    html+=`
                <div class="column">
                    <div class="swatch" id='swatchs' data-color="${colors.hex.value}" style="background-color:${colors.hex.value};"></div>
                     <hr/><p>${colors.hex.value}</p><hr/>
                </div>`
     });

   document.getElementById('color-container').innerHTML=html
})
})
   
