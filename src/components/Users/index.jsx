import React from 'react';
import { useState } from 'react';
import { Skeleton } from './Skeleton';
import { User } from './User';

export const Users = ({ items, isLoading, invites, onClickToggleInvite, onButtonClickSendInvites }) => {
  const [value, setValue] = useState('');

  const onChange = (event) => {
    setValue(event.target.value.trim());
  };

  const filteredUsers = []
  for (let i = 0; i < items.length; i++) {
    const fullName = (items[i].first_name + " " + items[i].last_name).toLowerCase();
    const intersectionIndex = fullName.indexOf(value.toLowerCase());
    if (intersectionIndex !== -1) {
      filteredUsers.push([items[i], intersectionIndex]);
    }
  }
  
  return (
    <>
      <div className="search">
        <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.9 14.32a8 8 0 1 1 1.41-1.41l5.35 5.33-1.42 1.42-5.33-5.34zM8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12z" />
        </svg>
        <input value={value} onChange={onChange} type="text" placeholder="Найти пользователя..." />
      </div>
      {isLoading ? (
        <div className="skeleton-list">
          <Skeleton />
          <Skeleton />
          <Skeleton />
        </div>
      ) : (
        <ul className="users-list">
          {filteredUsers.map((obj) => (
            <User onClickInvite={() => onClickToggleInvite(obj[0].id)} isInvited={invites.includes(obj[0].id)} key={obj[0].id} intersectionLength={value.length} interestIndex={obj[1]} {...obj[0]} />
          ))}
        </ul>
      )}
      {invites.length > 0 && (
        <button onClick={onButtonClickSendInvites} className="send-invite-btn">Отправить приглашение</button>
      )}
    </>
  );
};
