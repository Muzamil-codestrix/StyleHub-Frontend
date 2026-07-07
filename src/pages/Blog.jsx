import "../styles/Blog.css";

export default function Blog() {
  const blogs = [
    {
      id: 1,
      title: "React Tips",
      desc: "Learn faster React tricks and best practices.",
      image: "/blog.jpg",
    },
    {
      id: 2,
      title: "JavaScript ES6",
      desc: "Modern JavaScript features every developer should know.",
      image: "/js.jpg",
    },
    {
      id: 3,
      title: "Firebase Guide",
      desc: "Authentication and database integration made easy.",
      image: "/firebase.jpg",
    },
  ];

  return (
    <div className="blog">
      <h1>Latest Blogs</h1>

      <div className="blog-grid">
        {blogs.map((blog) => (
          <div className="blog-card" key={blog.id}>
            <img src={blog.image} alt={blog.title} />
            <h3>{blog.title}</h3>
            <p>{blog.desc}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}
