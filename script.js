// 模拟数据
const destinations = [
    {
        id: 1,
        name: '巴厘岛',
        country: '印度尼西亚',
        image: 'images/bali.jpg',
        description: '巴厘岛是印度尼西亚最著名的旅游胜地，以其美丽的海滩、壮观的火山和丰富的文化遗产而闻名。',
        rating: 4.8,
        reviews: 2345,
        price: 5999,
        category: 'beach',
        tags: ['海滩', '浪漫', '度假'],
        lat: -8.3405,
        lng: 115.0920,
        visitors: 120000,
        bestTime: '4月-10月',
        duration: '5-7天'
    },
    {
        id: 2,
        name: '东京',
        country: '日本',
        image: 'images/tokyo.jpg',
        description: '东京是日本的首都，融合了传统与现代，拥有世界一流的美食、购物和文化体验。',
        rating: 4.9,
        reviews: 3567,
        price: 6999,
        category: 'city',
        tags: ['都市', '美食', '文化'],
        lat: 35.6762,
        lng: 139.6503,
        visitors: 250000,
        bestTime: '3月-5月, 10月-11月',
        duration: '4-6天'
    },
    {
        id: 3,
        name: '瑞士阿尔卑斯',
        country: '瑞士',
        image: 'images/swiss.jpg',
        description: '瑞士阿尔卑斯山脉是世界著名的滑雪胜地，夏季则是徒步和登山的天堂。',
        rating: 4.7,
        reviews: 1890,
        price: 8999,
        category: 'nature',
        tags: ['雪山', '滑雪', '徒步'],
        lat: 46.8182,
        lng: 8.2275,
        visitors: 80000,
        bestTime: '12月-3月(滑雪), 6月-9月(徒步)',
        duration: '7-10天'
    },
    {
        id: 4,
        name: '马尔代夫',
        country: '马尔代夫',
        image: 'images/maldives.jpg',
        description: '马尔代夫由1200多个珊瑚岛组成，拥有世界上最美丽的海滩和水上别墅。',
        rating: 4.9,
        reviews: 4123,
        price: 12999,
        category: 'beach',
        tags: ['海岛', '蜜月', '潜水'],
        lat: 3.2028,
        lng: 73.2207,
        visitors: 60000,
        bestTime: '11月-4月',
        duration: '5-7天'
    },
    {
        id: 5,
        name: '巴黎',
        country: '法国',
        image: 'images/paris.jpg',
        description: '巴黎是浪漫之都，拥有埃菲尔铁塔、卢浮宫等世界著名景点，是艺术和时尚的中心。',
        rating: 4.8,
        reviews: 5678,
        price: 9999,
        category: 'city',
        tags: ['浪漫', '艺术', '美食'],
        lat: 48.8566,
        lng: 2.3522,
        visitors: 300000,
        bestTime: '4月-6月, 9月-11月',
        duration: '5-7天'
    },
    {
        id: 6,
        name: '张家界',
        country: '中国',
        image: 'images/zhangjiajie.jpg',
        description: '张家界以其独特的石英砂岩峰林地貌而闻名，是电影《阿凡达》的取景地。',
        rating: 4.7,
        reviews: 2890,
        price: 2999,
        category: 'nature',
        tags: ['山水', '徒步', '摄影'],
        lat: 29.1128,
        lng: 110.4716,
        visitors: 180000,
        bestTime: '4月-6月, 9月-11月',
        duration: '3-5天'
    },
    {
        id: 7,
        name: '普吉岛',
        country: '泰国',
        image: 'images/phuket.jpg',
        description: '普吉岛是泰国最大的岛屿，拥有美丽的海滩、清澈的海水和丰富的夜生活。',
        rating: 4.6,
        reviews: 3456,
        price: 4999,
        category: 'beach',
        tags: ['海滩', '美食', '潜水'],
        lat: 7.8731,
        lng: 98.3923,
        visitors: 150000,
        bestTime: '11月-4月',
        duration: '5-7天'
    },
    {
        id: 8,
        name: '罗马',
        country: '意大利',
        image: 'images/rome.jpg',
        description: '罗马是古罗马文明的发源地，拥有斗兽场、梵蒂冈等世界文化遗产。',
        rating: 4.8,
        reviews: 4567,
        price: 8999,
        category: 'city',
        tags: ['历史', '艺术', '美食'],
        lat: 41.9028,
        lng: 12.4964,
        visitors: 280000,
        bestTime: '4月-6月, 9月-11月',
        duration: '5-7天'
    },
    {
        id: 9,
        name: '九寨沟',
        country: '中国',
        image: 'images/jiuzhaigou.jpg',
        description: '九寨沟以其多彩的湖泊和瀑布而闻名，是中国最美丽的自然保护区之一。',
        rating: 4.8,
        reviews: 2134,
        price: 3999,
        category: 'nature',
        tags: ['山水', '湖泊', '摄影'],
        lat: 33.1425,
        lng: 103.9653,
        visitors: 120000,
        bestTime: '9月-10月',
        duration: '3-4天'
    },
    {
        id: 10,
        name: '悉尼',
        country: '澳大利亚',
        image: 'images/sydney.jpg',
        description: '悉尼是澳大利亚最大的城市，拥有悉尼歌剧院、邦迪海滩等著名景点。',
        rating: 4.7,
        reviews: 3789,
        price: 11999,
        category: 'city',
        tags: ['都市', '海滩', '自然'],
        lat: -33.8688,
        lng: 151.2093,
        visitors: 200000,
        bestTime: '9月-11月, 3月-5月',
        duration: '6-8天'
    },
    {
        id: 11,
        name: '三亚',
        country: '中国',
        image: 'images/sanya.jpg',
        description: '三亚是中国最南端的热带海滨城市，拥有美丽的海滩和温暖的气候。',
        rating: 4.5,
        reviews: 4234,
        price: 3599,
        category: 'beach',
        tags: ['海滩', '度假', '亲子'],
        lat: 18.2208,
        lng: 109.5089,
        visitors: 350000,
        bestTime: '10月-3月',
        duration: '4-6天'
    },
    {
        id: 12,
        name: '挪威峡湾',
        country: '挪威',
        image: 'images/norway.jpg',
        description: '挪威峡湾以其壮观的自然景观而闻名，是世界自然遗产。',
        rating: 4.9,
        reviews: 1234,
        price: 13999,
        category: 'nature',
        tags: ['自然', '峡湾', '摄影'],
        lat: 60.4720,
        lng: 5.4022,
        visitors: 50000,
        bestTime: '5月-9月',
        duration: '7-10天'
    }
];

const categories = [
    { id: 'all', name: '全部', icon: 'fas fa-globe' },
    { id: 'beach', name: '海滩', icon: 'fas fa-umbrella-beach' },
    { id: 'city', name: '都市', icon: 'fas fa-building' },
    { id: 'nature', name: '自然', icon: 'fas fa-mountain' }
];

const hotDestinations = [
    {
        id: 1,
        name: '马尔代夫',
        subtitle: '梦幻海岛之旅',
        image: 'images/hot-maldives.jpg',
        price: 12999
    },
    {
        id: 2,
        name: '瑞士',
        subtitle: '阿尔卑斯雪山之旅',
        image: 'images/hot-swiss.jpg',
        price: 8999
    },
    {
        id: 3,
        name: '东京',
        subtitle: '樱花季限定',
        image: 'images/hot-tokyo.jpg',
        price: 6999
    },
    {
        id: 4,
        name: '巴厘岛',
        subtitle: '浪漫蜜月首选',
        image: 'images/hot-bali.jpg',
        price: 5999
    }
];

// 生成随机日期
function randomDate(start, end) {
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return date.toISOString().split('T')[0];
}

// 用户名模板
const userNames = ['旅行者小王', '旅游达人', '摄影爱好者', '家庭出游', '背包客小李', '美食探险家', '风景摄影师', '旅行作家', '户外爱好者', '文化探索者', '自驾游玩家', '亲子游专家', '蜜月旅行者', '商务出差族', '周末短途游', '深度游爱好者', '自由行达人', '跟团游体验者', '海岛控', '雪山迷'];

// 评价内容模板
const reviewContents = [
    '非常棒的旅行体验！风景如画，服务周到，下次还会再来。',
    '整体不错，就是旺季人有点多，建议错峰出行。',
    '拍照圣地！每个角度都是大片，强烈推荐给喜欢摄影的朋友。',
    '适合带孩子来，有很多亲子活动，孩子玩得很开心。',
    '住宿条件很好，交通便利，周边美食很多。',
    '导游很专业，讲解详细，行程安排合理。',
    '超出预期！值得一去的好地方，推荐给大家。',
    '性价比很高，花小钱办大事，玩得很开心。',
    '自然风光很美，空气清新，放松身心的好地方。',
    '人文历史丰富，学到了很多知识，收获满满。',
    '美食太多了，每顿都吃得很满足，减肥计划又失败了。',
    '购物体验很好，买了很多当地特产，价格实惠。',
    '天气很好，拍照效果绝佳，发朋友圈获赞无数。',
    '和家人一起出游，留下了美好的回忆，期待下次再来。',
    '行程安排紧凑但不累，每个景点都很精彩。',
    '酒店位置很好，出门就是景点，非常方便。',
    '服务态度很好，有问必答，解决问题很及时。',
    '风景太美了，简直像画一样，舍不得离开。',
    '当地人民很热情，感受到了浓浓的人情味。',
    '交通很方便，公共交通发达，自由行毫无压力。'
];

// 为每个目的地生成20条评价
function generateReviews(destinationId) {
    const reviews = [];
    for (let i = 1; i <= 20; i++) {
        reviews.push({
            id: `${destinationId}-${i}`,
            userName: userNames[Math.floor(Math.random() * userNames.length)],
            rating: Math.floor(Math.random() * 5) + 1,
            content: reviewContents[Math.floor(Math.random() * reviewContents.length)],
            date: randomDate(new Date(2023, 0, 1), new Date())
        });
    }
    return reviews;
}

// 收藏列表
let favorites = [];

// DOM元素
const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const categoryGrid = document.getElementById('categoryGrid');
const carouselTrack = document.getElementById('carouselTrack');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const carouselIndicators = document.getElementById('carouselIndicators');
const destinationsGrid = document.getElementById('destinationsGrid');
const gridView = document.getElementById('gridView');
const listView = document.getElementById('listView');
const loadMore = document.getElementById('loadMore');
const modalOverlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');

// 当前状态
let currentCategory = 'all';
let currentPage = 1;
const itemsPerPage = 8;
let currentCarouselIndex = 0;
let currentView = 'grid';

// 防抖函数
function debounce(func, delay = 300) {
    let timer = null;
    return function(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(this, args), delay);
    };
}

// 搜索执行函数
const executeSearch = debounce(() => {
    currentPage = 1;
    renderDestinations();
    // 搜索后跳转到目的地区域
    setTimeout(() => {
        document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
    }, 150);
});

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderCarousel();
    renderDestinations();
});

// 渲染分类
function renderCategories() {
    categoryGrid.innerHTML = categories.map(cat => `
        <div class="category-item ${currentCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
            <i class="${cat.icon}"></i>
            <span>${cat.name}</span>
        </div>
    `).join('');

    // 添加点击事件
    document.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            currentCategory = item.dataset.category;
            currentPage = 1;
            document.querySelectorAll('.category-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');
            renderDestinations();
            // 跳转到目的地区域
            document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// 渲染轮播图
function renderCarousel() {
    carouselTrack.innerHTML = hotDestinations.map(item => `
        <div class="carousel-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="carousel-caption">
                <h3>${item.name}</h3>
                <p>${item.subtitle}</p>
                <button onclick="openDestinationDetail(${item.id})">立即预订</button>
            </div>
        </div>
    `).join('');

    // 渲染指示器
    carouselIndicators.innerHTML = hotDestinations.map((_, index) => `
        <button class="carousel-indicator ${index === currentCarouselIndex ? 'active' : ''}" data-index="${index}"></button>
    `).join('');

    // 添加指示器点击事件
    document.querySelectorAll('.carousel-indicator').forEach(indicator => {
        indicator.addEventListener('click', () => {
            currentCarouselIndex = parseInt(indicator.dataset.index);
            updateCarousel();
        });
    });
}

// 更新轮播图
function updateCarousel() {
    const trackWidth = carouselTrack.offsetWidth;
    carouselTrack.style.transform = `translateX(-${currentCarouselIndex * trackWidth}px)`;
    
    // 更新指示器
    document.querySelectorAll('.carousel-indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentCarouselIndex);
    });
}

// 轮播图导航
carouselPrev.addEventListener('click', () => {
    currentCarouselIndex = currentCarouselIndex === 0 ? hotDestinations.length - 1 : currentCarouselIndex - 1;
    updateCarousel();
});

carouselNext.addEventListener('click', () => {
    currentCarouselIndex = currentCarouselIndex === hotDestinations.length - 1 ? 0 : currentCarouselIndex + 1;
    updateCarousel();
});

// 自动轮播
setInterval(() => {
    currentCarouselIndex = currentCarouselIndex === hotDestinations.length - 1 ? 0 : currentCarouselIndex + 1;
    updateCarousel();
}, 5000);

// 渲染目的地卡片
function renderDestinations() {
    let filteredDestinations = destinations;
    
    if (currentCategory !== 'all') {
        filteredDestinations = destinations.filter(d => d.category === currentCategory);
    }
    
    // 搜索过滤
    const searchQuery = searchInput.value.toLowerCase();
    if (searchQuery) {
        filteredDestinations = filteredDestinations.filter(d => 
            d.name.toLowerCase().includes(searchQuery) ||
            d.country.toLowerCase().includes(searchQuery)
        );
    }
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const displayDestinations = filteredDestinations.slice(startIndex, endIndex);
    
    destinationsGrid.innerHTML = displayDestinations.map(dest => `
        <div class="destination-card" data-id="${dest.id}" style="position: relative;">
            <img src="${dest.image}" alt="${dest.name}">
            <button class="favorite-btn ${favorites.includes(dest.id) ? 'favorited' : ''}" 
                    onclick="toggleFavorite(event, ${dest.id})">
                <i class="fas fa-heart"></i>
            </button>
            <div class="destination-info">
                <h3>${dest.name}</h3>
                <p>${dest.description}</p>
                <div class="destination-meta">
                    <span class="location"><i class="fas fa-map-marker-alt"></i>${dest.country}</span>
                    <span class="rating"><i class="fas fa-star"></i>${dest.rating}</span>
                </div>
                <div class="destination-meta">
                    <span class="price">¥${dest.price}/人起</span>
                    <span class="review-count" style="color: #999; font-size: 0.85rem; cursor: pointer; text-decoration: underline;" onclick="openDestinationDetailWithReview(${dest.id}, event)">${dest.reviews}条评价</span>
                </div>
            </div>
        </div>
    `).join('');

    // 添加卡片点击事件
    document.querySelectorAll('.destination-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-btn')) {
                const id = parseInt(card.dataset.id);
                openDestinationDetail(id);
            }
        });
    });

    // 显示/隐藏加载更多按钮
    loadMore.style.display = endIndex >= filteredDestinations.length ? 'none' : 'block';
}

// 加载更多
loadMore.addEventListener('click', () => {
    currentPage++;
    renderDestinations();
});

// 视图切换
gridView.addEventListener('click', () => {
    currentView = 'grid';
    gridView.classList.add('active');
    listView.classList.remove('active');
    destinationsGrid.classList.remove('list-view');
});

listView.addEventListener('click', () => {
    currentView = 'list';
    listView.classList.add('active');
    gridView.classList.remove('active');
    destinationsGrid.classList.add('list-view');
});

// 生成评价内容
function generateReviews(destinationId) {
    const adjectives = ['美丽', '壮观', '迷人', '令人难忘', '精彩', '舒适', '愉快', '完美', '惊喜', '惊艳'];
    const nouns = ['风景', '体验', '服务', '美食', '住宿', '景点', '行程', '导游', '天气', '环境'];
    const users = ['旅行者', '游客', '背包客', '摄影师', '美食家', '家庭出游', '情侣', '独自旅行'];
    const reviews = [];
    
    for (let i = 1; i <= 20; i++) {
        const userName = users[Math.floor(Math.random() * users.length)] + Math.floor(Math.random() * 1000);
        const rating = Math.floor(Math.random() * 2) + 4; // 4 or 5 stars
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        const noun = nouns[Math.floor(Math.random() * nouns.length)];
        const content = `${adj}的${noun}，非常推荐！${rating === 5 ? '绝对值得再来一次！' : '整体体验不错，有些小细节可以改进。'}`;
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 30));
        
        reviews.push({
            id: i,
            userName: userName,
            rating: rating,
            content: content,
            date: date.toISOString().split('T')[0]
        });
    }
    
    return reviews;
}

// 打开详情弹窗
function openDestinationDetail(id, scrollToReviews = false) {
    const destination = destinations.find(d => d.id === id);
    if (!destination) return;

    // 为该目的地生成20条评价
    const destinationReviews = generateReviews(id);

    modalContent.innerHTML = `
        <div class="modal-header">
            <img src="${destination.image}" alt="${destination.name}">
            <div class="modal-header-overlay">
                <h2>${destination.name}</h2>
                <div class="location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${destination.country}</span>
                </div>
                <div class="tags">
                    ${destination.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
        <div class="modal-body">
            <div class="modal-stats">
                <div class="stat-item">
                    <div class="stat-value">${destination.rating}</div>
                    <div class="stat-label">评分</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${destinationReviews.length}</div>
                    <div class="stat-label">评价数</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value">${(destination.visitors / 1000).toFixed(0)}K</div>
                    <div class="stat-label">游客数</div>
                </div>
            </div>
            <div class="modal-section">
                <h3><i class="fas fa-info-circle"></i>目的地介绍</h3>
                <p>${destination.description}</p>
            </div>
            <div class="modal-section">
                <h3><i class="fas fa-calendar"></i>最佳旅行时间</h3>
                <p>${destination.bestTime}</p>
            </div>
            <div class="modal-section">
                <h3><i class="fas fa-clock"></i>建议游玩时长</h3>
                <p>${destination.duration}</p>
            </div>
            <div class="modal-section" id="reviewsSection">
                <h3><i class="fas fa-comments"></i>用户评价 (${destinationReviews.length})</h3>
                <div class="reviews-container">
                    ${destinationReviews.map(review => `
                        <div class="review-item">
                            <div class="review-header">
                                <div class="review-avatar">${review.userName.charAt(0)}</div>
                                <div class="review-info">
                                    <h4>${review.userName}</h4>
                                    <div class="review-rating">
                                        ${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}
                                    </div>
                                </div>
                            </div>
                            <div class="review-content">${review.content}</div>
                            <div class="review-date">${review.date}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn-secondary" onclick="toggleFavoriteFromModal(${destination.id})">
                    <i class="fas fa-heart ${favorites.includes(destination.id) ? '' : ''}"></i>
                    ${favorites.includes(destination.id) ? '已收藏' : '收藏'}
                </button>
                <button class="btn-primary">立即预订</button>
            </div>
        </div>
    `;

    modalOverlay.classList.add('active');

    // 如果需要滚动到评论区域
    if (scrollToReviews) {
        setTimeout(() => {
            const reviewsSection = document.getElementById('reviewsSection');
            if (reviewsSection) {
                reviewsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 300);
    }
}

// 打开详情弹窗并跳转到评论区域
function openDestinationDetailWithReview(id, e) {
    e.stopPropagation();
    openDestinationDetail(id, true);
}

// 关闭弹窗
modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

// 收藏功能
function toggleFavorite(e, id) {
    e.stopPropagation();
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
    } else {
        favorites.splice(index, 1);
    }
    e.target.closest('.favorite-btn').classList.toggle('favorited');
}

function toggleFavoriteFromModal(id) {
    const index = favorites.indexOf(id);
    if (index === -1) {
        favorites.push(id);
        alert('已添加到收藏');
    } else {
        favorites.splice(index, 1);
        alert('已从收藏移除');
    }
    // 重新渲染目的地列表以更新收藏状态
    renderDestinations();
}

// 搜索功能
searchBtn.addEventListener('click', () => {
    searchOverlay.style.display = 'block';
    searchInput.focus();
});

searchClose.addEventListener('click', () => {
    searchOverlay.style.display = 'none';
    searchInput.value = '';
    renderDestinations();
});

searchInput.addEventListener('input', () => {
    executeSearch();
});

// 添加回车键触发搜索
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        executeSearch();
    }
});

// 导航菜单切换
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 滚动到目的地区域
function scrollToDestinations() {
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
}

// 关闭搜索覆盖层（点击外部）
document.addEventListener('click', (e) => {
    if (searchOverlay.style.display === 'block' && 
        !e.target.closest('.search-container') && 
        e.target !== searchBtn) {
        searchOverlay.style.display = 'none';
        searchInput.value = '';
        renderDestinations();
    }
});