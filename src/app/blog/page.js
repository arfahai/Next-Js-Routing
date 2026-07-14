import Link from "next/link";

function BlogPage() {
  const posts = [
    {
      id: 1,
      title: "post ",
    },
    {
      id: 2,
      title: "JavaScript",
    },
  ];

  return (
    <div>
      <h1>Blog Posts</h1>

      <div>
        {posts.map((post) => {
          return (
            <div key={post.id}>
              <h2>{post.id}</h2>

              <Link href={`/blog/${post.id}`}>
                {post.title}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BlogPage;