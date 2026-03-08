let navbar = document.querySelector('.navbar')

document.querySelector('#menu-bar').onclick = () =>{
    navbar.classList.toggle('active');
}

document.querySelector('#close').onclick = () =>{
    navbar.classList.remove('active');
}


window.onscroll = () =>{

    navbar.classList.remove('active');
}




 let themeToggler = document.querySelector('#theme-toggler');

 themeToggler.onclick = () =>{
     themeToggler.classList.toggle('fa-sun');
     if(themeToggler.classList.contains('fa-sun')){
         document.querySelector('body').classList.add('active');
     }else{
         document.querySelector('body').classList.remove('active');
     }
 }



//  copy section
const copyButton = document.getElementById('copy');
const textToCopy = '1234567890';

copyButton.addEventListener('click', () => {
    navigator.clipboard.writeText(textToCopy);
});


// input section

const input = document.getElementById('number-sec');

input.addEventListener('input', () => {
    if (input.value.length > 11) {
        input.value = input.value.slice(0, 11);
    }
});


// proof of Payment
document.querySelector('.file-input-button').addEventListener('click', () => {
    document.querySelector('#image-input').click();
});

document.querySelector('#image-input').addEventListener('change', (e) => {
    const fileName = e.target[0].name;
    document.querySelector('#image-input').textContent = fileName;
});



// input image
  const imageInput = document.getElementById('image-input');
  const imageContainer = document.getElementById('image-container');

  imageInput.addEventListener('change', (e) => {
    const file = imageInput.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      const image = document.createElement('img');
      image.src = reader.result;
      imageContainer.innerHTML = '';
      imageContainer.appendChild(image);
    };

    reader.readAsDataURL(file);
  });



