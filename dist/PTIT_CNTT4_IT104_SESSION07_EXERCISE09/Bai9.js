"use strict";
class Comments {
    constructor(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }
    addReply(reply) {
        this.replies.push(reply);
        console.log(`Reply added to comment ${this.id} by user ${reply.userId}`);
    }
}
class Post {
    constructor(id, userId, content) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }
    addLike(userId) {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
            console.log(`User ${userId} liked post ${this.id}`);
        }
        else {
            console.log(`User ${userId} already liked this post`);
        }
    }
    addComment(comment) {
        this.comments.push(comment);
        console.log(`Comment added to post ${this.id} by user ${comment.userId}`);
    }
}
class User {
    constructor(id) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }
    createPost(content) {
        const post = new Post(this.posts.length + 1, this.id, content);
        this.posts.push(post);
        console.log(`User ${this.id} created post ${post.id}`);
    }
    comment(postId, commentContent) {
        for (const user of this.followers) {
            const post = user.posts.find(p => p.id === postId);
            if (post) {
                const comment = new Comments(post.comments.length + 1, this.id, commentContent);
                post.addComment(comment);
                return;
            }
        }
        console.log(`Post ${postId} not found in followed users`);
    }
    follow(user) {
        if (!this.followers.includes(user)) {
            this.followers.push(user);
            console.log(`User ${this.id} followed user ${user.id}`);
        }
        else {
            console.log(`User ${this.id} already follows user ${user.id}`);
        }
    }
    likePost(postId) {
        for (const user of this.followers) {
            const post = user.posts.find(p => p.id === postId);
            if (post) {
                post.addLike(this.id);
                return;
            }
        }
        console.log(`Post ${postId} not found in followed users`);
    }
    viewFeed() {
        console.log(`Feed for user ${this.id}:`);
        for (const user of this.followers) {
            for (const post of user.posts) {
                console.log(`User ${user.id} - Post ${post.id}: ${post.content} | Likes: ${post.likes.length} | Comments: ${post.comments.length}`);
            }
        }
    }
}
const users01 = new User(1);
const users02 = new User(2);
const users03 = new User(3);
users01.follow(users02);
users01.follow(users03);
users02.createPost("Hello from user2!");
users03.createPost("This is user3's first post");
users01.viewFeed();
users01.likePost(1);
users01.comment(1, "Nice post!");
users01.viewFeed();
