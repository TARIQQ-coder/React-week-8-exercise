import React from "react";

const UsersList = () => {
  const users = [
    { id: 1, name: "John Doe", age: 28 },
    { id: 2, name: "Jane Smith", age: 24 },
    { id: 3, name: "Michael Johnson", age: 31 }
  ];

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h2>Users</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>{user.name}</strong> - Age: {user.age}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsersList;
