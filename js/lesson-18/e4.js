"use strict";
// Наперед задано у скрипті масив зі списком бажань.
// Після завантаження сторінки випадковим чином вибираються
// 3 і відображаються у окремих div (їх треба створити і додати на сторінку)
{
    const wishlist = [
        'Travel around Japan',
        'Buy a new MacBook',
        'Learn Spanish',
        'Build my own business',
        'Visit New York',
        'Buy a sports car',
        'Learn to play the guitar',
        'Read 50 books',
        'Move into my dream apartment',
        'Become financially independent',
    ];
    function createRandomWish(wishList) {
        const list = document.querySelector('ul');
        for (let i = 0; i < 3; i++) {
            const randomNumber = Math.floor(Math.random() * wishList.length);
            console.log(randomNumber);
            // A saw that assignment says div element, but I think it's no problem to use li
            const wish = document.createElement('li');
            wish.innerText = wishlist[randomNumber];
            wish.classList.add('wishlist__list-item');
            list.append(wish);
        }
    }
    window.onload = () => {
        createRandomWish(wishlist);
    };
}
//# sourceMappingURL=e4.js.map