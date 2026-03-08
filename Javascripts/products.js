export function getProduct(productId){
  let matchingProduct;

  products.forEach((product) => {
    if (product.id === productId) {
      matchingProduct = product;
    }
  });

  return matchingProduct;
}

export const products = [{
      id: "20260101",
      image: '/images/de_time_watches/d_time_crrju.jpg',
      name: 'WHITE CRRJU WATCH',
      price: 45000
    }, {
      id: "20260102",
      image: '/images/home_icon.jpg',
      name: 'CARTIER STONE',
      price: 28500
    },{
      id: "20260103",
      image: '/images/crrju_scroll.jpg',
      name: 'SIMPLE CRRJU',
      price: 45000
    },{
      id: "20260104",
      image: '/images/cartier_stone.jpg',
      name: 'CARTIER STONE',
      price: 28500
    },{
      id: "20260105",
      image: '/images/flipper/black_gshock.jpg',
      name: 'BLACK G-SHOCK',
      price: 35000
    },{
      id: "20260106",
      image: '/images/flipper/crrju_pin.jpg',
      name: 'BLACK LEATHER CRRJU WRIST WATCH',
      price: 45000
    }];


    