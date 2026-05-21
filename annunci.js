fetch('./annunci.json')
  .then((response) => response.json())
  .then((data) => {
    data.sort((a, b) => a.price - b.price);
    let radioWrapper = document.querySelector('#radioWrapper');
    let cardWrapper = document.querySelector('#cardWrapper');

    if (!radioWrapper) {
      console.error('Elemento #radioWrapper non trovato nel DOM.');
      return;
    }

    function radioCreate() {
      let categories = data.map((annuncio) => annuncio.category);
      let uniqueCategories = Array.from(new Set(categories));

      let allDiv = document.createElement('div');
      allDiv.classList.add('form-check');
      allDiv.innerHTML = `
        <input class="form-check-input" type="radio" name="radioDefault" id="radioAll" value="all" checked>
        <label class="form-check-label" for="radioAll">
          Tutte le categorie
        </label>`;
      radioWrapper.appendChild(allDiv);

      uniqueCategories.forEach((category, index) => {
        let div = document.createElement('div');
        div.classList.add('form-check');
        let id = `radioCategory${index}`;
        div.innerHTML = `
          <input class="form-check-input" type="radio" name="radioDefault" id="${id}" value="${category}">
          <label class="form-check-label" for="${id}">
            ${category}
          </label>`;
        radioWrapper.appendChild(div);
      });
    }

    radioCreate();
    showCards(data);

    function truncateWord(string) {
      return string.length > 15 ? string.substring(0, 15) + '...' : string;
    }

    function showCards(array) {
      cardWrapper.innerHTML = '';
      array.forEach((annuncio, i) => {
        let div = document.createElement('div');
        div.classList.add('card-custom');
        div.innerHTML = `
          <img src="https://picsum.photos/${300 + i}" alt="immagine casuale" class="img-fluid">
          <p class="h2" title="${annuncio.name}">${truncateWord(annuncio.name)}</p>
          <p class="h4">${truncateWord(annuncio.category)}</p>
          <p class="lead">${truncateWord(annuncio.price)} €</p>
        `;
        cardWrapper.appendChild(div);
      });
    }

    


    let radioButtons = document.querySelectorAll('.form-check-input');
    function filterByCategory(array) {
      let categoria = Array.from(radioButtons).find((button) => button.checked)?.value;
      if (categoria !== 'all') {
        return array.filter((annuncio) => annuncio.category == categoria);
      } else {
        return array;
      }
    }

    let priceInput = document.querySelector('#priceInput');
    let priceValue = document.querySelector('#priceValue');

  function setPriceInput(array) {
  if (array.length === 0) {
    priceInput.max = 0;
    priceInput.value = 0;
    priceValue.innerHTML = 0;
    return;
  }
  let maxPrice = Math.ceil(Math.max(...array.map(a => +a.price)));
  priceInput.max = maxPrice;
  if (+priceInput.value > maxPrice) {
    priceInput.value = maxPrice;
  }
  priceValue.innerHTML = priceInput.value;
}

function filterByPrice(array) {
  return array.filter((annuncio) => +annuncio.price <= +priceInput.value);
}



    let wordInput = document.querySelector('#wordInput');
    function filterByWord(array, parola) {
      return array.filter((annuncio) =>
        annuncio.name.toLowerCase().includes(parola.toLowerCase())
      );
    }

  function globalFilter() {
  let filteredByCategory = filterByCategory(data);
  setPriceInput(filteredByCategory);
  let filteredByPrice = filterByPrice(filteredByCategory);
  let filteredByWord = filterByWord(filteredByPrice, wordInput.value);
  showCards(filteredByWord);
}





    radioButtons.forEach((button) => {
  button.addEventListener('click', globalFilter);
});

priceInput.addEventListener('input', () => {
  priceValue.innerHTML = priceInput.value;
  globalFilter();
});


wordInput.addEventListener('input', globalFilter);
  });
