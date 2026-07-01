const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.map-all')
const buttonSumAll = document.querySelector('.sum-all')
const buttonFilterVegan = document.querySelector('.filter-vegan')

function showAll(productsArray) {
    let myLi = ''
    productsArray.forEach(product => {
        myLi += `
        <li>
        <img src= ${product.img}>
        <p>${product.name}</p>
        <p class="item-price">R$ ${product.price.toFixed(2)}</p>
    </li>    
    `
    })
    list.innerHTML = myLi
}

function mapAllItems() {
    const newPrices = menuOptions.map((product) => ({
        ...product,   //Spread Operator
        price: product.price * 0.9, //10% off

    }))

    showAll(newPrices)
}

function sumAllItems() {
    const totalPrice = menuOptions.reduce((acc, product) => acc + product.price, 0)
    list.innerHTML = `<p style="text-align: center; margin-top: 20px; color: #ffffff; border: 3px solid #1eff78; border-radius: 10px; padding: 10px; font-weight: bold; font-size: 20px; width: 300px; margin: 30px auto;">O valor total é: R$ ${totalPrice.toFixed(2)}</p>`
}

function filterVeganItems() {
    const veganItems = menuOptions.filter((product) => product.vegan)
    showAll(veganItems)
}

buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonMapAll.addEventListener('click', mapAllItems)
buttonSumAll.addEventListener('click', sumAllItems)
buttonFilterVegan.addEventListener('click', filterVeganItems)