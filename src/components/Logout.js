import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout, selectUser } from '../features/userSlice';
import './Logout.css';

const Logout = () => {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();

  const handleLogout = (e) => {
    e.preventDefault();
    dispatch(logout());
  };

  return (
    <div className="logout">
      <div className="logout__container">
        <h1>
          Welcome, <span className="user__name">{user.name}</span>! 👋
        </h1>
        <p className="user__email">Email: {user.email}</p>
        <p className="user__status">
          Status: <span className="status__active">Logged In</span>
        </p>
        
        <button className="logout__button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Logout;