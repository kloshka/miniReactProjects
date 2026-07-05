import React from 'react';
import { useEffect, useState } from 'react';

import './index.scss';
import { Success } from './components/Success';
import { Users } from './components/Users';

// Тут список пользователей: https://reqres.in/api/users

function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [invites, setInvites] = useState([]);

  const onClickToggleInvite = (id) => {
    if (invites.includes(id)) {
      setInvites((prev) => prev.filter((_id) => _id !== id));
    } else {
      setInvites((prev) => [...prev, id]);
    }
  }

  const [success, setSuccess] = useState(false);
  const onButtonClickSendInvites = () => {
    setSuccess(true);
  }
  const returnToUsers = () => {
    setSuccess(false);
    setInvites([]);
  }
  useEffect(() => {
    fetch("https://reqres.in/api/users",
          {
        headers: {
          "x-api-key": "free_user_3G5kNZ7tY8fXiUFyDrKOl2epsMY"
        }
      }
    )
      .then((res) => res.json())
      .then((json) => setUsers(json.data))
      .catch((err) => {
        console.warn(err);
        alert("Ошибка при получении пользователей");
      })
      .finally(() => setIsLoading(false))
  }, [])
  return (
    <div className="App">
      {
        success ? (
          <Success count={invites.length} onButtonClickReturn={returnToUsers} />
        ) : (
          <Users 
            items={users} 
            isLoading={isLoading} 
            invites={invites} 
            onClickToggleInvite={onClickToggleInvite} 
            onButtonClickSendInvites={onButtonClickSendInvites}
          />
        )
      }
    </div>
  );
}

export default App;
