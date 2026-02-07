
document.addEventListener('DOMContentLoaded', function () {
    var burgers = document.querySelectorAll('.navbar-burger');
  
    if (burgers.length > 0) {
      burgers.forEach(function (el) {
        el.addEventListener('click', function () {
          var target = document.getElementById(el.dataset.target);
          el.classList.toggle('is-active');
          target.classList.toggle('is-active');
        });
      });
    }
});

const { createApp } = Vue;

createApp({
    data() {
        return { 
            
            
            productos: [
                { id: 1, nombre: "Nike Air Max 270", precio: 150, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
                { id: 2, nombre: "Jordan Retro High", precio: 185, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400" },
                { id: 3, nombre: "Adidas Ultraboost", precio: 140, img: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=400" },
                { id: 4, nombre: "Yeezy Boost 350", precio: 220, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQkTgHdet57_XmyiIcg3lEMPLADAtQEMO09A&s" },
                { id: 5, nombre: "Puma RS-X", precio: 110, img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400" },
                { id: 6, nombre: "New Balance 550", precio: 120, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400" },
                { id: 7, nombre: "Nike Dunk Low", precio: 110, img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400" },
                { id: 8, nombre: "Reebok Classic", precio: 85, img: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=400" },
                { id: 9, nombre: "Vans Old Skool", precio: 65, img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400" },
                { id: 10, nombre: "Converse Chuck 70", precio: 75, img: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=400" },
                { id: 11, nombre: "Asics Gel-Kayano", precio: 160, img: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=400" },
                { id: 12, nombre: "Nike Pegasus 40", precio: 130, img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400" },
                { id: 13, nombre: "Under Armour Hovr", precio: 125, img: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400" },
                { id: 14, nombre: "Adidas Forum Low", precio: 100, img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400" },
                { id: 15, nombre: "Jordan 1 Low", precio: 115, img: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=400" }
            ], 

            especiales: [
                { id: 201, nombre: "Louis Vuitton x Nike AF1", precio: 4500, img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400" },
                { id: 202, nombre: "Air Yeezy 2 Red October", precio: 12000, img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400" },
                { id: 203, nombre: "Jordan 4 Retro Union", precio: 850, img: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=400" },
                { id: 204, nombre: "Nike Kobe 6 Protro Grinch", precio: 750, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDGk4APokanFZx6Y15jT8QOoWJLxhxn8sz7g&s" },
                { id: 205, nombre: "Adidas Bad Bunny Forum", precio: 550, img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400" },
                { id: 206, nombre: "New Balance 550 Aimé Leon", precio: 380, img: "https://images.stockx.com/images/New-Balance-550-Aime-Leon-Dore-White-Green-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1738193358" },
                { id: 207, nombre: "Nike Dunk Low StrangeLove", precio: 1100, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400" },
                { id: 208, nombre: "Jordan 11 Retro Concord", precio: 450, img: "https://images.stockx.com/images/Air-Jordan-11-Retro-Concord-2018-Product.png?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1738193358" },
                { id: 209, nombre: "Rick Owens Geobasket", precio: 950, img: "https://images.unsplash.com/photo-1605408499391-6368c628ef42?w=400" },
                { id: 210, nombre: "MSCHF Big Red Boot", precio: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVC6QNbxLX2LLMzWLyvAm6jCpMmz42wzF5kw&s" },
                { id: 211, nombre: "Tiffany & Co. x Nike AF1", precio: 1400, img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400" },
                { id: 212, nombre: "Jordan 1 Lost & Found", precio: 400, img: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=400" },
                { id: 213, nombre: "Yeezy Foam Runner", precio: 250, img: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400" },
                { id: 214, nombre: "Nike Mars Yard 2.0", precio: 6000, img: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=400" },
                { id: 215, nombre: "Fragment x Travis Low", precio: 1500, img: "https://images.stockx.com/images/Air-Jordan-1-Retro-Low-OG-SP-Fragment-x-Travis-Scott-Sail-Military-Blue-Product-v2.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1764344728" }
            ],
            ninos: [

                { id: 316, nombre: "Reebok Rush Runner Kids",  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx2A416lNTETMEMsXQpGS45SSboG68lK252w&s" },

{ id: 317, nombre: "Nike Revolution 6 Kids", tipo: "Correr",  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3-qiudsx-wLeVOnYWaMV58mc7DJ0mXjIuVw&s" },

{ id: 318, nombre: "Adidas Tensaur Run",   img: "https://www.sportline.com.hn/media/catalog/product/h/p/hp6154-frontf1-001.png?optimize=medium&bg-color=255,255,255&fit=bounds&height=&width=&canvas=:&format=jpeg" },

{ id: 319, nombre: "Puma R78 Kids",  img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/373617/39/sv01/fnd/PNA/fmt/png/Tenis-Ni%C3%B1os-R78" },

{ id: 320, nombre: "Skechers Microspec Max",  img: "https://m.media-amazon.com/images/I/71ogoUdD2fL._AC_UY900_.jpg" },

{ id: 321, nombre: "New Balance Arishi Kids",  img: "https://212global.com/wp-content/uploads/2024/06/6352aa04b280867e04ac4acf_thumbnail.png" },

{ id: 322, nombre: "Nike Pico 5",  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXMSOKki_fM2YU4tovHoIm_I_G8_l5orFMTQ&s" },

{ id: 323, nombre: "Adidas Grand Court Kids",  img: "https://www.bfgcdn.com/1500_1500_90/702-3928/adidas-kids-grand-court-20-sneakers.jpg" },

{ id: 324, nombre: "Vans Ward V Kids", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYC01757GTLRB5saxXB7uD8sobbjmCUvsDCA&s" },

{ id: 325, nombre: "Under Armour Surge 3",   img: "https://shoecity.com/cdn/shop/products/0643103_01_1000x.jpg?v=1678730543" },

{ id: 326, nombre: "Jordan Jumpman Kids", img: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?w=400" },

{ id: 327, nombre: "Puma Fun Racer AC",  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR535I1X-joQDK45xhfTpsQjJa11CUsA2xqsg&s" },

{ id: 328, nombre: "Nike Downshifter 12 Kids", img: "https://static.nike.com/a/images/t_prod/w_1920,c_limit,f_auto,q_auto/bfd318d3-5699-43f7-a7be-a64e02578878/pdp-dm4193.jpg" },

{ id: 329, nombre: "Reebok XT Sprinter 2", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRjKXqMDjTLiJVF5pWVWEOr-L4tFzy_RMV0w&s" },

{ id: 330, nombre: "Adidas Lite Racer Adapt",  img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3vwRwQfj0cDzLa7ms0-Ey1ODvR8F5Vx3tbw&s" },
        ]
        } 
    } 
}).mount('#app');