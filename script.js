// ========== DADOS MOCKADOS ==========
let posts = [
    {
        id: 1,
        author: 'João Silva',
        handle: '@joaosilva',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=joao',
        content: 'Que dia incrível! Zynk é simplesmente perfeito para compartilhar momentos 🌟',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
        timestamp: '2 horas atrás',
        likes: 234,
        comments: 45,
        liked: false
    },
    {
        id: 2,
        author: 'Maria Santos',
        handle: '@mariasantos',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria',
        content: 'Explorando novos lugares com Zynk! A comunidade aqui é incrível 💙',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop',
        timestamp: '4 horas atrás',
        likes: 512,
        comments: 89,
        liked: true
    },
    {
        id: 3,
        author: 'Pedro Costa',
        handle: '@pedrocosta',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pedro',
        content: 'Tecnologia e criatividade se encontram em Zynk. Estou amando! 🚀',
        timestamp: '6 horas atrás',
        likes: 178,
        comments: 32,
        liked: false
    }
];

let notifications = [
    {
        id: 1,
        type: 'like',
        user: 'Maria Santos',
        message: 'curtiu seu post',
        timestamp: '2 minutos atrás',
        read: false,
        icon: '❤️'
    },
    {
        id: 2,
        type: 'follow',
        user: 'Ana Silva',
        message: 'começou a seguir você',
        timestamp: '1 hora atrás',
        read: false,
        icon: '👤'
    },
    {
        id: 3,
        type: 'comment',
        user: 'Pedro Costa',
        message: 'respondeu seu post',
        timestamp: '3 horas atrás',
        read: true,
        icon: '💬'
    }
];

// ========== FUNÇÕES DE RENDERIZAÇÃO ==========
function renderPosts() {
    const container = document.getElementById('postsContainer');
    container.innerHTML = '';

    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post-item';
        postElement.innerHTML = `
            <div class="post-card">
                <div class="post-header">
                    <img src="${post.avatar}" alt="${post.author}" class="post-avatar">
                    <div class="post-info">
                        <div class="post-author">
                            <span class="post-author-name">${post.author}</span>
                            <span class="post-author-handle">${post.handle}</span>
                            <span class="post-timestamp">· ${post.timestamp}</span>
                        </div>
                    </div>
                </div>
                <div class="post-content">${post.content}</div>
                ${post.image ? `<img src="${post.image}" alt="Post" class="post-image">` : ''}
                <div class="post-actions">
                    <button class="post-action" onclick="event.stopPropagation()">
                        💬 <span>${post.comments}</span>
                    </button>
                    <button class="post-action" onclick="event.stopPropagation()">
                        🔄 <span>${Math.floor(post.likes * 0.2)}</span>
                    </button>
                    <button class="post-action ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id}); event.stopPropagation();">
                        ${post.liked ? '❤️' : '🤍'} <span>${post.likes}</span>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(postElement);
    });

    // Renderizar posts do perfil também
    const profileContainer = document.getElementById('profilePostsContainer');
    if (profileContainer) {
        profileContainer.innerHTML = '';
        posts.slice(0, 2).forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'post-item';
            postElement.innerHTML = `
                <div class="post-card">
                    <div class="post-header">
                        <img src="${post.avatar}" alt="${post.author}" class="post-avatar">
                        <div class="post-info">
                            <div class="post-author">
                                <span class="post-author-name">${post.author}</span>
                                <span class="post-author-handle">${post.handle}</span>
                            </div>
                        </div>
                    </div>
                    <div class="post-content">${post.content}</div>
                    ${post.image ? `<img src="${post.image}" alt="Post" class="post-image">` : ''}
                </div>
            `;
            profileContainer.appendChild(postElement);
        });
    }
}

function renderExplore() {
    const container = document.getElementById('exploreContainer');
    container.innerHTML = '';

    const exploreItems = [
        { title: 'Paisagem Montanhosa', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop' },
        { title: 'Viagem Urbana', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300&h=300&fit=crop' },
        { title: 'Retrato Artístico', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
        { title: 'Tecnologia Futurista', image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=300&h=300&fit=crop' },
        { title: 'Natureza Selvagem', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop' },
        { title: 'Moda Contemporânea', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=300&h=300&fit=crop' }
    ];

    exploreItems.forEach(item => {
        const card = document.createElement('div');
        card.style.cssText = 'position: relative; border-radius: 8px; overflow: hidden; cursor: pointer; transition: transform 0.3s ease;';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.title}" style="width: 100%; height: 100%; object-fit: cover;">
            <div style="position: absolute; bottom: 0; left: 0; right: 0; background: linear-gradient(to top, rgba(0,0,0,0.8), transparent); padding: 16px; color: white;">
                <p style="font-weight: 700;">${item.title}</p>
            </div>
        `;
        card.onmouseover = () => card.style.transform = 'scale(1.05)';
        card.onmouseout = () => card.style.transform = 'scale(1)';
        container.appendChild(card);
    });
}

function renderNotifications() {
    const container = document.getElementById('notificationsContainer');
    container.innerHTML = '';

    const filtered = currentNotificationFilter === 'unread' 
        ? notifications.filter(n => !n.read)
        : notifications;

    if (filtered.length === 0) {
        container.innerHTML = '<p style="color: var(--muted); text-align: center;">Nenhuma notificação</p>';
        return;
    }

    filtered.forEach(notif => {
        const item = document.createElement('div');
        item.className = 'notification-item';
        item.innerHTML = `
            <div class="notification-icon">${notif.icon}</div>
            <div class="notification-content">
                <p><strong>${notif.user}</strong> ${notif.message}</p>
                <div class="notification-time">${notif.timestamp}</div>
            </div>
        `;
        container.appendChild(item);
    });
}

// ========== FUNÇÕES DE AÇÃO ==========
function createPost() {
    const textarea = document.getElementById('postContent');
    const content = textarea.value.trim();

    if (!content) {
        alert('Digite algo antes de postar!');
        return;
    }

    const newPost = {
        id: posts.length + 1,
        author: 'Você',
        handle: '@seuusuario',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
        content: content,
        timestamp: 'agora',
        likes: 0,
        comments: 0,
        liked: false
    };

    posts.unshift(newPost);
    textarea.value = '';
    renderPosts();
}

function createPostFromModal() {
    const textarea = document.getElementById('modalPostContent');
    const content = textarea.value.trim();

    if (!content) {
        alert('Digite algo antes de postar!');
        return;
    }

    const newPost = {
        id: posts.length + 1,
        author: 'Você',
        handle: '@seuusuario',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
        content: content,
        timestamp: 'agora',
        likes: 0,
        comments: 0,
        liked: false
    };

    posts.unshift(newPost);
    textarea.value = '';
    closeCreatePostModal();
    showPage('feed');
    renderPosts();
}

function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes = post.liked ? post.likes + 1 : post.likes - 1;
        renderPosts();
    }
}

// ========== NAVEGAÇÃO ==========
let currentPage = 'feed';
let currentNotificationFilter = 'all';

function showPage(page) {
    // Ocultar todas as páginas
    document.querySelectorAll('.page-content').forEach(p => p.style.display = 'none');
    
    // Mostrar página selecionada
    document.getElementById(page + '-page').style.display = 'block';
    
    // Atualizar nav ativa
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    event.target.closest('.nav-item').classList.add('active');
    
    currentPage = page;

    // Renderizar conteúdo específico
    if (page === 'explore') {
        renderExplore();
    } else if (page === 'notifications') {
        renderNotifications();
    }
}

function filterNotifications(filter) {
    currentNotificationFilter = filter;
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    renderNotifications();
}

// ========== MODAL ==========
function openCreatePostModal() {
    document.getElementById('createPostModal').classList.add('show');
}

function closeCreatePostModal() {
    document.getElementById('createPostModal').classList.remove('show');
    document.getElementById('modalPostContent').value = '';
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    const modal = document.getElementById('createPostModal');
    if (event.target === modal) {
        closeCreatePostModal();
    }
}

// ========== INICIALIZAÇÃO ==========
renderPosts();
