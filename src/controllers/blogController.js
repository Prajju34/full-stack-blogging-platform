let blogs = [];

// Create Blog
exports.createBlog = (req, res) => {
  const { title, content } = req.body;

  const newBlog = {
    id: blogs.length + 1,
    user: req.user.id,
    title,
    content,
  };

  blogs.push(newBlog);
  res.status(201).json(newBlog);
};

// Get All Blogs
exports.getBlogs = (req, res) => {
  res.json(blogs);
};

// Update Blog
exports.updateBlog = (req, res) => {
  const blog = blogs.find(b => b.id == req.params.id);

  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }

  blog.title = req.body.title || blog.title;
  blog.content = req.body.content || blog.content;

  res.json(blog);
};

// Delete Blog
exports.deleteBlog = (req, res) => {
  blogs = blogs.filter(b => b.id != req.params.id);
  res.json({ message: "Blog deleted" });
};
