// Dummy Data for Posts
const posts = [
    {
        id: 1,
        user: {
            name: 'Lana Rose',
            image: 'https://i.pravatar.cc/150?img=1',
            handle: '@lanarose',
            location: 'Dubai, UAE'
        },
        content: {
            text: 'Enjoying the sunset! 🌅',
            image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
        },
        stats: {
            likes: 120,
            comments: 45,
            shares: 12,
            liked: false,
            bookmarked: false
        },
        time: '15 MINUTES AGO'
    },
    {
        id: 2,
        user: {
            name: 'John Doe',
            image: 'https://i.pravatar.cc/150?img=11',
            handle: '@johndoe',
            location: 'New York, USA'
        },
        content: {
            text: 'Just finished a great workout session! 💪 #fitness #gym',
            image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
        },
        stats: {
            likes: 340,
            comments: 78,
            shares: 34,
            liked: true,
            bookmarked: true
        },
        time: '2 HOURS AGO'
    },
    {
        id: 3,
        user: {
            name: 'Sarah Smith',
            image: 'https://i.pravatar.cc/150?img=5',
            handle: '@sarahsmith',
            location: 'London, UK'
        },
        content: {
            text: 'Coffee time ☕',
            image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
        },
        stats: {
            likes: 89,
            comments: 12,
            shares: 5,
            liked: false,
            bookmarked: false
        },
        time: '5 HOURS AGO'
    }
];

// DOM Elements
const feedsContainer = document.getElementById('feeds-container');
const createPostForm = document.querySelector('.create-post');
const createPostInput = document.getElementById('create-post-input');

// Render Posts
function renderPosts() {
    feedsContainer.innerHTML = '';
    posts.forEach(post => {
        const feed = document.createElement('div');
        feed.classList.add('feed');
        feed.innerHTML = `
            <div class="head">
                <div class="user">
                    <div class="profile-pic">
                        <img src="${post.user.image}" alt="">
                    </div>
                    <div class="info">
                        <h3>${post.user.name}</h3>
                        <small>${post.user.location}, ${post.time}</small>
                    </div>
                </div>
                <span class="edit">
                    <i class="fa-solid fa-ellipsis"></i>
                </span>
            </div>

            <div class="photo">
                <img src="${post.content.image}" alt="">
            </div>

            <div class="action-buttons">
                <div class="interaction-buttons">
                    <span class="${post.stats.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})">
                        <i class="${post.stats.liked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </span>
                    <span><i class="fa-regular fa-comment-dots"></i></span>
                    <span><i class="fa-solid fa-share-nodes"></i></span>
                </div>
                <div class="bookmark">
                    <span><i class="${post.stats.bookmarked ? 'fa-solid' : 'fa-regular'} fa-bookmark"></i></span>
                </div>
            </div>

            <div class="liked-by">
                <span><img src="https://i.pravatar.cc/150?img=12"></span>
                <span><img src="https://i.pravatar.cc/150?img=13"></span>
                <span><img src="https://i.pravatar.cc/150?img=14"></span>
                <p>Liked by <b>Ernest Achiever</b> and <b>${post.stats.likes} others</b></p>
            </div>

            <div class="caption">
                <p><b>${post.user.name}</b> ${post.content.text} <span class="harsh-tag">#lifestyle</span></p>
            </div>
            <div class="comments text-muted">View all ${post.stats.comments} comments</div>
        `;
        feedsContainer.appendChild(feed);
    });
}

// Toggle Like
window.toggleLike = (id) => {
    const post = posts.find(p => p.id === id);
    if (post) {
        post.stats.liked = !post.stats.liked;
        if (post.stats.liked) {
            post.stats.likes++;
        } else {
            post.stats.likes--;
        }
        renderPosts();
    }
};

// Create Post
createPostForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = createPostInput.value;
    if (text.trim()) {
        const newPost = {
            id: posts.length + 1,
            user: {
                name: 'Jane Doe',
                image: 'https://i.pravatar.cc/150?img=11',
                handle: '@janedoe',
                location: 'Localhost'
            },
            content: {
                text: text,
                image: `https://picsum.photos/seed/${Date.now()}/1000/600` // Random image
            },
            stats: {
                likes: 0,
                comments: 0,
                shares: 0,
                liked: false,
                bookmarked: false
            },
            time: 'JUST NOW'
        };
        posts.unshift(newPost);
        createPostInput.value = '';
        renderPosts();
    }
});

// Initial Render
renderPosts();

// Sidebar Interaction (Optional: Active class toggle)
const menuItems = document.querySelectorAll('.menu-item');
const changeActiveItem = () => {
    menuItems.forEach(item => {
        item.classList.remove('active');
    });
};

menuItems.forEach(item => {
    item.addEventListener('click', () => {
        changeActiveItem();
        item.classList.add('active');

        if (item.querySelector('.notification-count')) {
            document.querySelector('.notification-count').style.display = 'none';
        }
    });
});
