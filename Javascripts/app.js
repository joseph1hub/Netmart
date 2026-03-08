let navbar = document.querySelector('.navbar')

document.querySelector('#menu-bar').onclick = () =>{
    navbar.classList.toggle('active');
}

document.querySelector('#close').onclick = () =>{
    navbar.classList.remove('active');
}


window.onscroll = () =>{

    navbar.classList.remove('active');

    
    // if(window.scrollY > 100){
    //     document.querySelector('header').classList.add('active');
    // }else{ 
    //     document.querySelector('header').classList.remove('active');
    // }
}


// Search bar javascript code
  const searchButton = document.getElementById('search-icon');
  const srchButton = document.getElementById('search-point');
  const searchBar = document.getElementById('header-two');
  const closeSearch = document.getElementById('search-icon-close');


  searchButton.addEventListener('click', () => {
    if (searchBar.style.display === 'flex') {
      searchBar.style.display = 'none';

    } else {
      searchBar.style.display = 'flex';
      closeSearch.style.display = '';
      searchButton.style.display = 'none';
    }
  });
  searchButton.addEventListener('click', () => {
    if (searchBar.style.display === 'flex') {
      searchBar.style.display = 'flex';

    } else {
      searchBar.style.display = 'flex';
    }
  });


  window.addEventListener('scroll', () => {
    if(window.scrollY > 300){
      closeSearch.style.display = 'none';
      searchBar.style.display = 'none';
      searchButton.style.display = '';
    };
  });
  


  closeSearch.addEventListener('click', () => {
    searchBar.style.display = 'none';
    searchButton.style.display = '';
    closeSearch.style.display = 'none';
  });

  

// //SEARCH RESULT CODE STARTS
// const searchPost = () => {
//   const searchpost = document.getElementById('search-bar').value.toUpperCase();
//   const post = document.querySelectorAll('.box');
//   const postfile = document.getElementsByTagName('h3');

//   for(let p = 0; p < postfile.length; p++){
//     let get = post[p].getElementsByTagName('h3')[0];

//     if(get){
//       let text = get.textContent || get.innerHTML;

//       if(text.toLocaleUpperCase().indexOf(searchpost) > -1){
//         post[p].style.display = "";
//       }else{
//         post[p].style.display = "none";
//       }
//     }
//   }
// }


    const products = [
    { name: "iPhone 15 Pro", url: "product-pages/iphone-15-pro.html" },
    { name: "Samsung Galaxy S24", url: "product-pages/galaxy-s24.html" },
    { name: "Sony Headphones", url: "product-pages/sony-headphones.html" },
    { name: "Nike Running Shoes", url: "product-pages/nike-running-shoes.html" },
    { name: "Apple Watch Series 9", url: "product-pages/apple-watch-9.html" }
];

const searchIn = document.getElementById("searchInput");
const resultsPut = document.getElementById("resultsPut");
const noResult = document.getElementById("noResult");

searchIn.addEventListener("keyup", function () {
    let query = searchIn.value.toLowerCase();
    resultsBox.innerHTML = "";

    if (query.length === 0) {
        resultsPut.style.display = "none";
        noResult.style.display = "none";
        return;
    }

    let filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query)
    );

    if (filteredProducts.length > 0) {
        resultsPut.style.display = "block";
        filteredProducts.forEach(product => {
            let div = document.createElement("div");
            div.classList.add("result-item");
            div.innerHTML = `<a href="${product.url}" style="text-decoration:none; color:var(--black-color);">${product.name}
</a>`;
            noResult.style.display = "none";
            resultsPut.appendChild(div);
        });
    } else {
        resultsPut.style.display = "none";
        noResult.style.display = "block";
    }
});

  window.addEventListener('scroll', () => {
    if(window.scrollY > 300){
      resultsPut.style.display = 'none';
      resultsBox.style.display = 'none';
    };
  });
















// let search = document.querySelector('.search-content')

// document.querySelector('#search-icon').onclick = () =>{
//     search.classList.toggle('active');
// }

// document.querySelector('#search-icon').onclick = () =>{
//     search.classList.remove('active');
// }












 let themeToggler = document.querySelector('#theme-toggler');

 themeToggler.onclick = () =>{
     themeToggler.classList.toggle('fa-sun');
     if(themeToggler.classList.contains('fa-sun')){
         document.querySelector('body').classList.add('active');
     }else{
         document.querySelector('body').classList.remove('active');
     }
 }




        // let darkmode = localStorage.getItem('body.active')
        // const themeSwitch = document.getElementById('#theme-toggler')

        // const enableDarkmode = () => {
        //     document.body.classList.add('body.active')
        //     localStorage.setItem('body.active', 'active')
        // }

        // const disableDarkmode = () => {
        //     document.body.classList.remove('body.active')
        //     localStorage.setItem('body.active', null)
        // }

        // if(darkmode === "active") enableDarkmode()

        // themeSwitch.addEventListener("click", () => {
        //     darkmode = localStorage.getItem('body.active')
        //     darkmode !== "active" ? enableDarkmode() : disableDarkmode()
        // })



















document.querySelectorAll('.small-image-1').forEach(images =>{
    images.onclick = () =>{
        document.querySelector('.big-image-1').src = images.getAttribute('src');
    }
});

document.querySelectorAll('.small-image-2').forEach(images =>{
    images.onclick = () =>{
        document.querySelector('.big-image-2').src = images.getAttribute('src');
    }
});

document.querySelectorAll('.small-image-3').forEach(images =>{
    images.onclick = () =>{
        document.querySelector('.big-image-3').src = images.getAttribute('src');
    }
});



    var swiper = new Swiper(".product-slider", {
      slidesPerView: 3,
      loop: true,
      spaceBetween: 10,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        0: {
            slidesPerView: 1,
        },
        550: {
            slidesPerView: 2,
        },
        800: {
            slidesPerView: 3,
        },
        1000: {
            slidesPerView: 3,
        },
      },
    });













    // // JAVASCRIPT INSTRUCTION TO DATA STRUCTURE OF WEBSITE
    // // JAVASCRIPT INSTRUCTION TO DATA STRUCTURE OF WEBSITE

    // const products = [{
    //   image: '/images/crrju_scroll.jpg',
    //   rating: {
    //     stars: 4.5,
    //     count: 100
    //   },
    //   name: 'Black and White CRRJU',
    //   price: 4500000
    // }, {
    //   image: '/images/cartier_stone.jpg',
    //   rating: {
    //     stars: 4.5,
    //     count: 80
    //   },
    //   name: 'Leather cartier stone',
    //   price: 2850000
    // },{
    //   image: '/images/home_icon.jpg',
    //   rating: {
    //     stars: 4.5,
    //     count: 169
    //   },
    //   name: 'New cartier stone(Gold)',
    //   price: 2850000
    // }];


    // let productsHTML = '';

    // products.forEach((product) => {
    //   productsHTML += `
    //     <div class="slide">
    //       <div class="icons" id="icons-motion">
    //         <span class="fas fa-link"></span>
    //       </div>
    //       <div class="image">
    //         <img src="${product.image}">
    //       </div>
    //       <div class="content">
    //         <div class="stars">
    //           <i class="fas fa-star"></i>
    //           <i class="fas fa-star"></i>
    //           <i class="fas fa-star"></i>
    //           <i class="fas fa-star"></i>
    //           <i class="far fa-star ${product.rating.stars}"></i>
    //           <span>( ${product.rating.count} reviews )</span>
    //         </div>
    //         <h3>New cartier stone(Gold)</h3>
    //         <div class="price">₦${product.price / 100} <span>₦40,000</span></div>
    //         <a href="#" class="btn">add to cart</a>
    //         <a class="btn" href="/page_src/de_time_watches/time.html">More..</a>
    //       </div>
    //     </div>
    //   `;

    // });


    // console.log(productsHTML);

    // document.querySelector('.js-products-grid').
    // innerHTML = productsHTML;