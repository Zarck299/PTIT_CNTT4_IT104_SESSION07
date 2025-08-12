class Comments {
    public id: number;
    public userId: number;
    public content: string;
    public replies: Comments[];

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.replies = [];
    }

    public addReply(reply: Comments): void {
        this.replies.push(reply);
        console.log(`Reply added to comment ${this.id} by user ${reply.userId}`);
    }
}

class Post {
    public id: number;
    public likes: number[];
    public comments: Comments[];
    public userId: number;
    public content: string;

    constructor(id: number, userId: number, content: string) {
        this.id = id;
        this.userId = userId;
        this.content = content;
        this.likes = [];
        this.comments = [];
    }

    public addLike(userId: number): void {
        if (!this.likes.includes(userId)) {
            this.likes.push(userId);
            console.log(`User ${userId} liked post ${this.id}`);
        } else {
            console.log(`User ${userId} already liked this post`);
        }
    }

    public addComment(comment: Comments): void {
        this.comments.push(comment);
        console.log(`Comment added to post ${this.id} by user ${comment.userId}`);
    }
}

class User {
    public id: number;
    public posts: Post[];
    public followers: User[];

    constructor(id: number) {
        this.id = id;
        this.posts = [];
        this.followers = [];
    }

    public createPost(content: string): void {
        const post = new Post(this.posts.length + 1, this.id, content);
        this.posts.push(post);
        console.log(`User ${this.id} created post ${post.id}`);
    }

    public comment(postId: number, commentContent: string): void {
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

    public follow(user: User): void {
        if (!this.followers.includes(user)) {
            this.followers.push(user);
            console.log(`User ${this.id} followed user ${user.id}`);
        } else {
            console.log(`User ${this.id} already follows user ${user.id}`);
        }
    }

    public likePost(postId: number): void {
        for (const user of this.followers) {
            const post = user.posts.find(p => p.id === postId);
            if (post) {
                post.addLike(this.id);
                return;
            }
        }
        console.log(`Post ${postId} not found in followed users`);
    }

    public viewFeed(): void {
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
