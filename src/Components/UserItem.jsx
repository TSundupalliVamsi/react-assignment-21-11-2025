function UserItem({ user, selected, onClick }) {
  return (
    <li className={`user-item ${selected ? "selected-user" : ""}`}
      onClick={onClick}
    >
      <div>{user.name}</div>
      <small>{user.email}</small>
    </li>
  );
}

export default UserItem;
