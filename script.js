
const categoryContainer = document.getElementById('categoryContainer');

const newsContainer = document.getElementById('newsContainer');

const bookmarkContainer = document.getElementById('bookmarkContainer');

let bookmarks = [];

const loadCategory = (t) => {
  fetch('https://news-api-fs.vercel.app/api/categories')
    .then(res => res.json())
    .then(data => {

      // console.log(data.categories); 
      const categories = data.categories
      categories.forEach(cat => {
        categoryContainer.innerHTML += `
       <li id="${cat.id}" class="hover:border-b-4 hover:border-[#B80000] border-[#B80000] cursor-pointer">${cat.title}</li>
       `;


      });

    });

  categoryContainer.addEventListener('click', (e) => {

    const allLi = document.querySelectorAll('li')
    //  console.log(allLi);
    allLi.forEach(li => {
      li.classList.remove('border-b-4')
    })



    if (e.target.localName === 'li') {
      // console.log(e.target.id);
      e.target.classList.add('border-b-4')
      loadNewsByCategory(e.target.id)

    }

  });
};


const loadNewsByCategory = (categoryId) => {
  // console.log(categoryId);

  fetch(`https://news-api-fs.vercel.app/api/categories/${categoryId}`)
    .then(res => res.json())
    .then(data => {
      showNewsByCategory(data.articles)
    })

}


const showNewsByCategory = (articles) => {
  // console.log(articles)
  newsContainer.innerHTML = '';

  articles.forEach(article => {
    newsContainer.innerHTML += `
    <div class="border border-gray-300 rounded-lg">
      <div>
         <img src="${article.image.srcset[5].url}" />
      </div>
      <div id="${article.id}" class="p-2">
        <h1 class="font-bold">${article.title}</h1>
        <p class="text-sm">${article.time}</p>
        <button class="btn">Bookmark</button>
      </div>
    
    `
  })

};


newsContainer.addEventListener('click', (e) => {
  if (e.target.innerText === 'Bookmark') {
    // console.log('bookmark button click');
    handBookmards(e)

  }

});



const handBookmards = (e) => {
  const title = e.target.parentNode.children[0].innerText
  const id = e.target.parentNode.id
  bookmarks.push({
    title: title,
    id: id
  })
  // console.log(bookmarks);
  showBookmarks(bookmarks)
};

const showBookmarks = (bookmarks) => {
   bookmarkContainer.innerHTML = '';
  bookmarks.forEach(bookmark => {
    bookmarkContainer.innerHTML += `
     <div class="border my-2 p-1">
       <h1>${bookmark.title}</h1>
       <button class="btn text-sm">Delete</button>
     </div>
     
    `
  })
  


}

loadCategory();
loadNewsByCategory('main')



