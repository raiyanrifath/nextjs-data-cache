import React from 'react';
export const instant = false;

const postsPromise = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return res.json();
};
const PostPage = async() => {
    const posts = await postsPromise();
    console.log(posts);
    return (
        <div>
            <h2> welcome to Post page{posts.length}</h2>
        </div>
    );
};

export default PostPage;