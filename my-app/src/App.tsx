
import { useEffect, useMemo, useState } from "react";
import "./index.css";
import BlogForm, { type BlogPost } from "./BlogForm";

type Blog = {
  id: number;
  title: string;
  category: string;
  author: string;
  date: string;
  image: string;
  description: string;
  fullDescription: string;
  authorBio?: string;
  extraBios?: string[];
};

const blogs: Blog[] = [
  {
    id: 4,
    title: "Test Blog-4",
    category: "Arts, Culture & Heritage",
    author: "Neeti Singh",
    date: "Oct 16, 2026",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=85",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride P...",
    fullDescription:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  },
  {
    id: 3,
    title: "Test Blog-3",
    category: "Health & Wellness",
    author: "Neeti Singh",
    date: "Oct 16, 2026",
    image:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=800&q=85",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride P...",
    fullDescription:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  },
  {
    id: 8,
    title: "Test Blog-8",
    category: "Youth Leadership",
    author: "Neeti Singh",
    date: "Oct 16, 2026",
    image:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=85",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride P...",
    fullDescription:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  },
  {
    id: 2,
    title: "Test Blog-2",
    category: "Environment & Sustainability",
    author: "Neeti Singh",
    date: "Oct 16, 2026",
    image:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=85",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride P...",
    fullDescription:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  },
  {
    id: 1,
    title: "Test Blog-1",
    category: "Volunteering",
    author: "Neeti Singh",
    date: "Oct 16, 2026",
    image:
      "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=800&q=85",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride P...",
    fullDescription:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  },
  {
    id: 7,
    title: "Test Blog-7",
    category: "Community Development",
    author: "Neeti Singh",
    date: "Oct 16, 2026",
    image:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=85",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride P...",
    fullDescription:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  },
];

function CalendarIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="1" />
      <path d="M16 3v4M8 3v4M3 10h18M7 14h2M12 14h2M7 17h2M12 17h2" />
    </svg>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [expandedBlog, setExpandedBlog] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Load blogs from localStorage
  const [blogsList, setBlogsList] = useState<Blog[]>(() => {
    if (typeof window === "undefined") {
      return blogs;
    }

    try {
      const savedBlogs = localStorage.getItem("my-bharat-blogs");

      return savedBlogs ? JSON.parse(savedBlogs) as Blog[] : blogs;
    } catch {
      return blogs;
    }
  });

  // Save blogs in localStorage whenever the list changes
  useEffect(() => {
    try {
      localStorage.setItem(
        "my-bharat-blogs",
        JSON.stringify(blogsList)
      );
    } catch (error) {
      console.error("Unable to save blogs:", error);
    }
  }, [blogsList]);

  // Add newly posted blog
  function handleAddBlog(newBlog: BlogPost) {
    const blogWithId: Blog = {
      id: Date.now(),
      ...newBlog,
    };

    setBlogsList((previousBlogs) => [
      blogWithId,
      ...previousBlogs,
    ]);

    // Reset search and listing
    setSearch("");
    setVisibleCount(6);
    setExpandedBlog(null);

    // Close blog form and return to initial page
    setShowForm(false);
  }

  // Search blogs
  const filteredBlogs = useMemo(() => {
    const query = search.toLowerCase().trim();

    return blogsList.filter(
      (blog) =>
        blog.title.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query) ||
        blog.description.toLowerCase().includes(query)
    );
  }, [search, blogsList]);

  const visibleBlogs = filteredBlogs.slice(0, visibleCount);

  return (
    <main>
      {showForm ? (
        <BlogForm
          onClose={() => setShowForm(false)}
          onPost={handleAddBlog}
        />
      ) : (
        <>
          <header className="page-heading">
            <h1>Explore MY Bharat</h1>
          </header>

          <section className="blogs-section">
            <h2 className="section-title">Trending Blogs</h2>

            <div className="search-box">
              <svg
                width="27"
                height="27"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="10.8" cy="10.8" r="7.2" />
                <path d="m16.2 16.2 5 5" />
              </svg>

              <input
                type="search"
                placeholder="Search Blog"
                aria-label="Search blogs"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setVisibleCount(6);
                }}
              />
            </div>

            <div className="blog-list">
              {visibleBlogs.map((blog) => (
                <article className="blog-row" key={blog.id}>
                  <img
                    className="blog-image"
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                  />

                  <div className="blog-content">
                    <h3>{blog.title}</h3>

                    <p className="blog-description">
                      {expandedBlog === blog.id
                        ? blog.fullDescription
                        : blog.description}{" "}

                      <button
                        className="read-more"
                        onClick={() =>
                          setExpandedBlog(
                            expandedBlog === blog.id
                              ? null
                              : blog.id
                          )
                        }
                      >
                        {expandedBlog === blog.id
                          ? "Read Less"
                          : "Read More"}
                      </button>
                    </p>

                    <div className="blog-meta">
                      <strong>{blog.category}</strong>
                      <span className="meta-divider" />
                      <span>By {blog.author}</span>
                    </div>

                    <div className="blog-date">
                      <CalendarIcon />
                      <span>{blog.date}</span>
                    </div>
                  </div>
                </article>
              ))}

              {visibleBlogs.length === 0 && (
                <p className="no-results">
                  No blogs found. Try another search.
                </p>
              )}
            </div>

            {visibleCount < filteredBlogs.length && (
              <div className="load-more-container">
                <button
                  className="load-more-button"
                  onClick={() =>
                    setVisibleCount((count) => count + 3)
                  }
                >
                  Load More
                </button>
              </div>
            )}
          </section>

          <section className="voice-section">
            <div className="voice-content">
              <h2>
                <span>Your Voice, Your Story</span>{" "}
                <span className="voice-dark">
                  On MY Bharat Voice
                </span>
              </h2>

              <p>
                Share your thoughts, experiences, and ideas with the nation.
                Write your blog on MY Bharat Voice and let your words inspire,
                inform, and connect with readers across India!
              </p>

              <button
                className="write-blog-button"
                onClick={() => setShowForm(true)}
              >
                Write a Blog
              </button>
            </div>

            <div
              className="voice-illustration"
              aria-hidden="true"
            >
              <div className="voice-wave wave-one" />
              <div className="voice-wave wave-two" />
              <div className="voice-wave wave-three" />
            </div>
          </section>
        </>
      )}
    </main>
  );
}

export default App;
