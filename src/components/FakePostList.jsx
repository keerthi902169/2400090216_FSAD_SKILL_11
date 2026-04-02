import { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [userId, setUserId] = useState(""); // ✅ Step 1

  // Fetch data
  const fetchData = () => {
    axios.get("https://dummyjson.com/posts")
      .then(res => setPosts(res.data.posts));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Step 2: Filter logic
  const filteredPosts = userId
    ? posts.filter(p => p.userId == userId)
    : posts;

  return (
    <div>
      <h2>Fake API Posts</h2>

      {/* ✅ Step 3: Dropdown */}
      <select onChange={(e) => setUserId(e.target.value)}>
        <option value="">All</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      <button onClick={fetchData}>Refresh</button>

      {/* ✅ Step 4: Use filteredPosts instead of posts */}
      {filteredPosts.map(post => (
        <div key={post.id}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
          <p>User ID: {post.userId}</p>
        </div>
      ))}
    </div>
  );
}

export default FakePostList;