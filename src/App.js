import React from 'react';
import './index.scss';
import Collection from './Collection';
import { useState, useEffect } from 'react';


function App() {
  const [collections, setCollections] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [categoryId, setCategoryId] = useState(1);//0-все катероии
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(0);
  const categories = [
    { "name": "Все" },
    { "name": "Море" },
    { "name": "Горы" },
    { "name": "Архитектура" },
    { "name": "Города" }
  ];
  
  const getData = () => {
    fetch(`https://6a4bb57cf5eab0bb6b6352f1.mockapi.io/photos?page=${page}&limit=3&${categoryId !== 0 ? `category=${categoryId}` : ''}`)
      .then((res) => res.json())
      .then((json) => {
        setCollections(json);
      })
      .catch((err) => {
        console.warn(err);
        alert("Ошибка при получении данных");
      })
      .finally(() => {
        setIsLoading(false)
      })
  }

  useEffect(() => {
    getData();
  }, [categoryId, page]);

  const onChangeCategory = (index) => {
    setCategoryId(index);
    setIsLoading(true);
    setPage(1)
  }
  return (
    <div className="App">
      <h1>Моя коллекция фотографий</h1>
      <div className="top">
        <ul className="tags">
          {
            categories.map((category, index) => {
              console.log(category, index)
              return (
                  <li 
                    key={category.name}
                    className={index === categoryId ? "active" : ""}
                    onClick={() => onChangeCategory(index)}
                  >
                    {category.name}
                  </li>
                )
            })
          }
        </ul>
        <input 
          className="search-input" 
          placeholder="Поиск по названию" 
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>
      <div className="content">
        {
          isLoading ? ( 
          <h2>Идёт загрузка...</h2> 
          ) : (
            collections.filter((obj) => obj.name.toLowerCase().includes(searchValue.toLowerCase())).map((obj, index) => (
              <Collection key={index} name={obj.name} images={obj.photos} />
            ))
          )
        }
      </div>
      <ul className="pagination">
        {[ ...Array(5)].map((_, i) => (
          <li key={i} onClick={()=>setPage(i + 1)}className={page === i + 1 ? "active" : ""}>{i + 1}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
