var menuicon = document.getElementById('menuicon')
var sideNav = document.getElementById('sideNav')
var mainlogo = document.getElementById('mainlogo')

menuicon.addEventListener('click',()=>{
   sideNav.classList.toggle('hide')
   sideNav.classList.add('animate__animated','animate__slideInLeft')


  setTimeout(()=>{
     sideNav.classList.remove('animate__animated','animate__slideInLeft')
},900)
  })
