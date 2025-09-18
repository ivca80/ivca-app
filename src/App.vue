<template>
  <header>
    <nav>
      <ul class="nav-bar">
        <li class="logo"><router-link to="/"><img src="./assets/vue.svg" alt="logo"></router-link></li>
         <input type="checkbox" id="check">
         <div class="menu">
           <li><router-link to="/" class="link">Home</router-link></li>
           <li><router-link to="/about" class="link">About</router-link></li>
           <li><router-link to="/contact" class="link">Contact</router-link></li>
           <li><router-link to="/novosti" class="link">Novosti</router-link></li>
           <li><router-link to="/raspored" class="link">Raspored</router-link></li>
           <label for="check" class="close-menu"><i class="fas fa-times"></i></label>
         </div>
          <label for="check" class="open-menu"><i class="fas fa-bars"></i></label>
      </ul>
    </nav>
  </header>
  <hr>
  <router-view></router-view>
</template>

<style>
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.nav-bar {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  list-style: none;
  background-color: aqua;
  position: relative;
  padding: 0px 20px;
}



.logo img {
  width: 40px;
}

.menu {
  display: flex;
}

.menu li {
  display: flex;
  justify-content: center;
  width: 100px;
  cursor: pointer;
  
}

.menu li .link {
  height: max-content;
  font-size: 15px;
  text-decoration: none;
  color: rgb(7, 7, 43); 
  text-transform: uppercase;
  padding:20px;
}

.menu li:hover {
  height:fit-content;
  background-color: rgb(187, 125, 245);
  
  
}

.open-menu, .close-menu {
  position: absolute;
  color:blueviolet;
  cursor: pointer;
  font-size: 30px;
  display: none;
}

.open-menu {
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
}

.close-menu {
  top: 20px;
  right: 20px;
}

#check {
  display: none;
}

@media(max-width:610px) {
  .nav-bar {
    padding: 10px;
  }
  
  .menu {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 80%;
    height: 100vh;
    position: fixed;
    z-index: 100;
    top: 0;
    right: -100%;
    background-color: rgb(115, 179, 179);
    transition: all 0.2s ease-in-out;
    margin: 0px;
  }

    
   .menu li {
    width: 100%;
   }

  .menu li .link {
    text-align: center;
    width: 100%;
    padding: 20px 20px;
  }

   .menu li .link:hover {
    background-color: rgb(96, 165, 142);
   }

  .open-menu, .close-menu {
    display: block;
  }

  #check:checked ~ .menu { right: 0; }
}
</style>
