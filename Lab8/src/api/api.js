
const MOCK_SERVER_URL = "http://localhost:3000";

// Get all posts
export const getAllPosts = async () => {
    try {
        const response = await fetch(`${MOCK_SERVER_URL}/posts`);

        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }

        return await response.json();

    } catch (error) {
        console.error(error);
        return [];
    }
};

// Get post details and comments
export const getPostDetails = async (postId) => {
    try {
        const postResponse = await fetch(
            `${MOCK_SERVER_URL}/posts/${postId}`
        );

        const commentsResponse = await fetch(
            `${MOCK_SERVER_URL}/posts/${postId}/comments`
        );

        if (!postResponse.ok) {
            throw new Error("Failed to fetch post");
        }

        if (!commentsResponse.ok) {
            throw new Error("Failed to fetch comments");
        }

        const postData = await postResponse.json();
        const commentsData = await commentsResponse.json();

        return {
            post: postData,
            comments: commentsData
        };

    } catch (error) {
        console.error(error);
        return { post: null, comments: [] };
    }
};

// Create a new post
export const createNewPost = async (newPostData) => {
    try {
        const response = await fetch(`${MOCK_SERVER_URL}/posts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPostData)
        });

        if (!response.ok) {
            throw new Error("Failed to create post");
        }

        return await response.json();

    } catch (error) {
        console.error(error);
        throw error;
    }
};

// Create a new comment
export const createNewComment = async (postId, newCommentData) => {
    try {
        const response = await fetch(
            `${MOCK_SERVER_URL}/posts/${postId}/comments`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newCommentData)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to create comment");
        }

        return await response.json();

    } catch (error) {
        console.error(error);
        throw error;
    }
};
