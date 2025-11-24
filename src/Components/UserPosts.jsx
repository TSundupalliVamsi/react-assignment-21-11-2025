import { useEffect, useReducer } from "react";

function postsReducer(state, action) {

  if (action.type === "SET_POSTS") {
    return { ...state, [action.id]: action.posts };
  }
  return state;
}

function UserPosts({ user }) {
  const [store, dispatch] = useReducer(postsReducer, {});

  useEffect(() => {
    if (!store[user.id]) {
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${user.id}`)
        .then((res) => res.json())
        .then((data) =>
          dispatch({ type: "SET_POSTS", id: user.id, posts: data })
        );
    }
  }, [user, store]);

  const posts = store[user.id] || [];

  return (
    <div className="posts">
      <h2>Posts by {user.name}</h2>

      <div className="posts-list">
        {posts.map((p) => (
          <div key={p.id} className="post-card">
            <h4>{p.title}</h4>
            <p>{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserPosts;
