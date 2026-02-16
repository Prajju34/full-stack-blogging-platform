import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const token = localStorage.getItem("token");

  const fetchBlogs = async () => {
    const res = await axios.get("http://localhost:5000/api/blogs");
    setBlogs(res.data);
  };

  const createBlog = async () => {
    await axios.post(
      "http://localhost:5000/api/blogs",
      { title, content },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchBlogs();
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Content" onChange={(e) => setContent(e.target.value)} />
      <button onClick={createBlog}>Create Blog</button>

      <h3>All Blogs</h3>
      {blogs.map((blog) => (
        <div key={blog.id}>
          <h4>{blog.title}</h4>
          <p>{blog.content}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
