type Post = {
    id: number;
    title: string;
    body: string;
};

async function fetchPosts(): Promise<Post[]> {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!res.ok) {
        throw new Error(`Failed to load posts: ${res.status}`);
    }

    const posts: Post[] = await res.json();
    return posts;
}

fetchPosts().then(posts => {
    console.log(posts[0].title);
});
