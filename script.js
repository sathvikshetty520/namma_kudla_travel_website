document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Mobile Navigation Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }

    // --- 2. Placeholder Data (Highly detailed with specific image links) ---
    // NOTE: You MUST replace these 'example.com' links with your own working images.
    const blogData = [
        { id: 1, title: "The Ultimate Kudla Food Guide: Ghee Roast & Kori Rotti", category: "Food", tags: ["local", "cuisine", "mangalore"], author: "Ravi K.", date: "2025-10-01", 
            image: 'https://example.com/kori-rotti-vibrant.jpg', 
            snippet: 'A deep dive into the legendary spicy and flavorful delicacies that define Mangalorean cuisine. Perfect for every food lover.' },
        
        { id: 2, title: "Tannirbhavi Beach: Escape the Crowd for the Perfect Sunset", category: "Destinations", tags: ["beach", "sunset", "serene"], author: "Priya S.", date: "2025-09-25", 
            image: 'https://example.com/tannirbhavi-beach-serene.jpg', 
            snippet: 'How to get to this beautiful, less crowded beach and the best time to visit for a truly magical coastal experience.' },
        
        { id: 3, title: "Kadri Manjunath Temple: A Thousand Years of History", category: "Culture", tags: ["temple", "history", "architecture"], author: "Deepak H.", date: "2025-09-18", 
            image: 'https://example.com/kadri-temple-detail.jpg', 
            snippet: 'Uncover the ancient history, unique architecture, and spiritual significance of the Kadri Manjunath Temple in Mangalore.' },
            
        { id: 4, title: "Day Trip to Udupi: A Spiritual and Coastal Journey", category: "Destinations", tags: ["daytrip", "udupi", "spiritual"], author: "Ravi K.", date: "2025-09-10", 
            image: 'https://example.com/udupi-krishna-matha-vibrant.jpg', 
            snippet: 'Everything you need to plan a perfect day trip from Kudla to Udupi, covering beaches and the famous Sri Krishna Matha.' },
        
        { id: 5, title: "Panambur Beach Festival: Boat Races and Culture", category: "Events", tags: ["beach", "festival", "culture", "sport"], author: "Aisha M.", date: "2025-08-05", 
            image: 'https://example.com/panambur-festival-action.jpg', 
            snippet: 'Witness the energy and excitement of the annual beach festival, a spectacular display of local tradition and thrilling water sports.' },

        { id: 6, title: "Sultan Battery: The Legacy of Tipu Sultan", category: "Destinations", tags: ["history", "fort", "river", "viewpoint"], author: "Arjun P.", date: "2025-07-10", 
            image: 'https://example.com/sultan-battery-overlooking.jpg', 
            snippet: 'Explore the historical watchtower built by Tipu Sultan and enjoy panoramic views of the Gurupura River meeting the Arabian Sea.' },
    ];

    const blogContainer = document.getElementById('blog-posts-container');
    const filterSelect = document.getElementById('category-filter');
    const sidebarRecentPostsContainer = document.getElementById('sidebar-recent-posts');
    const featuredContainer = document.getElementById('featured-posts-container');


    // Function to render main blog posts (for blog.html)
    const renderMainPosts = (posts) => {
        if (!blogContainer) return; 
        
        blogContainer.innerHTML = ''; 
        if (posts.length === 0) { blogContainer.innerHTML = '<p>No posts found in this category.</p>'; return; }

        posts.forEach(post => {
            const article = document.createElement('article');
            article.className = 'blog-post-card card-background'; 
            article.innerHTML = `
                <a href="post.html?id=${post.id}" class="image-link">
                    <img src="${post.image}" alt="${post.title}" loading="lazy">
                </a>
                <h3><a href="post.html?id=${post.id}">${post.title}</a></h3>
                <p class="post-meta">By ${post.author} on ${post.date} | Category: <strong>${post.category}</strong></p>
                <p>${post.snippet}</p>
                <p>Tags: ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ')}</p>
                <p><a href="post.html?id=${post.id}" class="btn btn-primary">Read Full Story</a></p>
            `;
            blogContainer.appendChild(article);
        });
    };

    // Function to render sidebar recent posts (for blog.html)
    const renderSidebarRecentPosts = (posts) => {
        if (!sidebarRecentPostsContainer) return;

        sidebarRecentPostsContainer.innerHTML = '';
        const recentPosts = posts.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 4); // Top 4 recent

        recentPosts.forEach(post => {
            const div = document.createElement('div');
            div.className = 'sidebar-recent-post';
            div.innerHTML = `
                <a href="post.html?id=${post.id}">
                    <img src="${post.image}" alt="${post.title} thumbnail" loading="lazy">
                </a>
                <div>
                    <a href="post.html?id=${post.id}">${post.title}</a>
                    <small>${post.category}</small>
                </div>
            `;
            sidebarRecentPostsContainer.appendChild(div);
        });
    };


    // --- 3. Dynamic Content Loading ---
    if (blogContainer) { // Run only on blog.html
        renderMainPosts(blogData);
        renderSidebarRecentPosts(blogData);
        
        filterSelect.addEventListener('change', (e) => {
            const selectedCategory = e.target.value;
            const filteredPosts = (selectedCategory === 'all') 
                ? blogData 
                : blogData.filter(post => post.category === selectedCategory);
            renderMainPosts(filteredPosts);
        });
    }

    // --- 4. Home Page Featured Posts Update (for index.html) ---
    if (featuredContainer) {
        const featuredPosts = blogData.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 2);
        const featureCards = featuredContainer.querySelectorAll('.post-card');

        featureCards.forEach((card, index) => {
            if (featuredPosts[index]) {
                card.querySelector('.post-image').src = featuredPosts[index].image;
                card.querySelector('.post-image').alt = featuredPosts[index].title;
                card.querySelector('h4').textContent = featuredPosts[index].title;
                card.querySelector('p').textContent = featuredPosts[index].snippet.substring(0, 70) + '...'; // Truncated snippet
                card.querySelector('a:last-child').href = `post.html?id=${featuredPosts[index].id}`;
            }
        });
    }
    
    // --- 5. Form Submission Handling ---
    const handleFormSubmit = (formId, successMessage) => {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert(successMessage);
                form.reset();
            });
        }
    };

    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thanks! Your Kudla updates are on the way!");
            newsletterForm.reset();
        });
    }

    handleFormSubmit('contact-form', "Thank you! Your message has been sent to the admin team.");
});