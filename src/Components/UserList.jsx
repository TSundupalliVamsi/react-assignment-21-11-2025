import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";
import UserItem from "./UserItem";

function UserList({ selectedUser, onSelectUser }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");

  const searchDelayRef = useRef(null);

  const fetchUsers = useCallback(async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    let data = await res.json();
    data.sort((a, b) => a[sortBy].localeCompare(b[sortBy]));
    setUsers(data);
  }, [sortBy]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = useMemo(() => {
    clearTimeout(searchDelayRef.current);
    searchDelayRef.current = setTimeout(() => {}, 300);

    return users.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, users]);

  return (
    <div className="user-list">
      <h2>Users</h2>
      <SearchBar value={search} onChange={setSearch} />
      <SortDropdown value={sortBy} onChange={setSortBy} />

      <ul className="user-list-items">
        {filteredUsers.map((user) => (
          <UserItem key={user.id} user={user} selected={selectedUser?.id === user.id} onClick={() => onSelectUser(user)}/>
        ))}
      </ul>
      
    </div>
  );
}

export default UserList;
