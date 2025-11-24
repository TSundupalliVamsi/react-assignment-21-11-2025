import { useState } from "react";
import UserList from "./Components/UserList";
import UserPosts from "./Components/UserPosts";
import "./App.css";

function App() {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="container">
      <UserList selectedUser={selectedUser} onSelectUser={setSelectedUser} />
      {selectedUser && <UserPosts user={selectedUser} />}
    </div>
  );
}

export default App;
