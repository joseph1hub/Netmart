
let navbar = document.querySelector('.navbar')

document.querySelector('#menu-bar').onclick = () =>{
    navbar.classList.toggle('active');
}

document.querySelector('#close').onclick = () =>{
    navbar.classList.remove('active');
}

// allow nav menu disappear with scroll
window.onscroll = () =>{

    navbar.classList.remove('active');
    search.classList.remove('active');
}

// Theme toggler section
 let themeToggler = document.querySelector('#theme-toggler');

 themeToggler.onclick = () =>{
     themeToggler.classList.toggle('fa-sun');
     if(themeToggler.classList.contains('fa-sun')){
         document.querySelector('body').classList.add('active');
     }else{
         document.querySelector('body').classList.remove('active');
     }
 }



// Search bar javascript code
  const searchButton = document.getElementById('searcher');
  const searchBar = document.getElementById('header-bar');
  const closeSearch = document.getElementById('search-icon-close');
  // const searchInput = document.getElementById('header-bar');

  searchButton.addEventListener('click', () => {
    if (searchBar.style.display === 'flex') {
      searchBar.style.display = 'none';

    } else {
      searchBar.style.display = 'flex';
      closeSearch.style.display = '';
      searchButton.style.display = 'none';
    }
  });


  window.addEventListener('scroll', () => {
    if(window.scrollY > 300){
      closeSearch.style.display = 'none';
      searchBar.style.display = 'none';
      searchButton.style.display = '';
      searchResult.style.display = '';
    };
  });
  
  closeSearch.addEventListener('click', () => {
    searchBar.style.display = 'none';
    resultsBox.style.display = 'none';
    searchButton.style.display = '';
    closeSearch.style.display = 'none';
    noResult.style.display = 'none';
  });



//  number selector section
const quantityContainers = document.querySelectorAll('.qty-pill');

quantityContainers.forEach((container) => {
    let quantity = parseInt(container.querySelector('.value').textContent);
    const decreaseBtn = document.querySelector('.decrease');
    const increaseBtn = document.querySelector('.increase');
    const quantityDisplay = document.querySelector('.value');


    decreaseBtn.addEventListener('click', () =>{
        if (quantity > 1) {
            quantity--;
            quantityDisplay.textContent = quantity;
        }
    });

    increaseBtn.addEventListener('click', () => {
        quantity++;
        quantityDisplay.textContent = quantity;
    });
});




    const products = [
    { name: "iPhone 15 Pro", url: "product-pages/iphone-15-pro.html" },
    { name: "Samsung Galaxy S24", url: "product-pages/galaxy-s24.html" },
    { name: "Sony Headphones", url: "product-pages/sony-headphones.html" },
    { name: "Nike Running Shoes", url: "product-pages/nike-running-shoes.html" },
    { name: "Apple Watch Series 9", url: "product-pages/apple-watch-9.html" }
];

const searchInput = document.getElementById("searchInput");
const resultsBox = document.getElementById("resultsBox");
const noResult = document.getElementById("noResult");

searchInput.addEventListener("keyup", function () {
    let query = searchInput.value.toLowerCase();
    resultsBox.innerHTML = "";

    if (query.length === 0) {
        resultsBox.style.display = "none";
        noResult.style.display = "none";
        return;
    }

    let filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query)
    );

    if (filteredProducts.length > 0) {
        resultsBox.style.display = "block";
        filteredProducts.forEach(product => {
            let div = document.createElement("div");
            div.classList.add("result-item");
            div.innerHTML = `<a href="${product.url}" style="text-decoration:none; color:var(--black-color);">${product.name}
</a>`;
            noResult.style.display = "none";
            resultsBox.appendChild(div);
        });
    } else {
        resultsBox.style.display = "none";
        noResult.style.display = "block";
    }
});

  window.addEventListener('scroll', () => {
    if(window.scrollY > 300){
      noResult.style.display = 'none';
      resultsBox.style.display = 'none';
    };
  });
