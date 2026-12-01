
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const posts = [
    {
        id: 1,
        name: "Ahmed",
        content: "Hello, this is my first post!"
    },
    {
        id: 2,
        name: "Mina",
        content: "Learning Express is fun!"
    },
    {
        id: 3,
        name: "Omar",
        content: "Welcome to Mini Twitter!"
    }
];

const comments = [
    {
        id: 1,
        postId: 1,
        comment: "Nice post!"
    },
    {
        id: 2,
        postId: 1,
        comment: "Welcome Ahmed!"
    },
    {
        id: 3,
        postId: 2,
        comment: "I agree!"
    }
];

let nextPostId = 4;
let nextCommentId = 4;

// Get all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// Get a specific post
app.get("/posts/:id", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
});

// Get comments of a specific post
app.get("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    const postComments = comments.filter(c => c.postId === id);

    res.json(postComments);
});

// Create a new post
app.post("/posts", (req, res) => {
    const post = {
        id: nextPostId++,
        name: req.body.name,
        content: req.body.content
    };

    posts.push(post);

    res.status(201).json(post);
});

// Create a new comment
app.post("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    const comment = {
        id: nextCommentId++,
        postId: id,
        comment: req.body.comment
    };

    comments.push(comment);

    res.status(201).json(comment);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
