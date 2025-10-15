// 响应式导航菜单
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    // 切换导航菜单显示/隐藏
    navLinks.classList.toggle('active');
    
    // 汉堡按钮动画效果
    hamburger.classList.toggle('toggle');
});

// 导航链接点击后关闭菜单
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
    });
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // 减去导航栏高度
                behavior: 'smooth'
            });
        }
    });
});

// 表单提交处理
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    // 首先检查是否存在提交按钮
    const submitButton = contactForm.querySelector('button[type="submit"]');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // 简单的表单验证
        if (name && email && message) {
            // 显示加载状态
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = '发送中...';
            }
            
            // 提交表单数据到后端服务器
            fetch('http://localhost:3001/submit-form', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, message }),
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('网络响应错误');
                }
                return response.json();
            })
            .then(data => {
                if (data.success) {
                    alert(data.message);
                    this.reset();
                } else {
                    alert(data.message || '提交失败，请稍后重试。');
                }
            })
            .catch(error => {
                console.error('提交表单时出错:', error);
                alert('提交失败，请确保后端服务器已启动并且运行正常。\n如果您暂时不需要后端功能，请刷新页面后重试。');
            })
            .finally(() => {
                // 恢复按钮状态
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = '发送';
                }
            });
        } else {
            alert('请填写完整的信息。');
        }
    });
}

// 滚动时添加导航栏阴影效果
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    }
});

// 内容卡片悬停效果增强
const contentCards = document.querySelectorAll('.content-card');

contentCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(-5px)';
    });
});

// 页面加载动画
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// 为内容卡片添加点击事件
contentCards.forEach(card => {
    card.addEventListener('click', function(e) {
        // 只有点击阅读更多链接时才触发跳转
        if (e.target.classList.contains('read-more')) {
            e.stopPropagation();
            // 可以在这里添加跳转到详情页的逻辑
            console.log('跳转到内容详情页');
        } else {
            // 点击卡片其他部分也可以触发跳转
            const readMoreLink = this.querySelector('.read-more');
            if (readMoreLink && readMoreLink.href) {
                window.location.href = readMoreLink.href;
            }
        }
    });
});

// 添加回到顶部按钮
function addBackToTopButton() {
    const backToTopButton = document.createElement('button');
    backToTopButton.innerText = '↑';
    backToTopButton.classList.add('back-to-top');
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: #3498db;
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s, visibility 0.3s;
        z-index: 999;
    `;
    
    document.body.appendChild(backToTopButton);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.visibility = 'visible';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.visibility = 'hidden';
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 初始化回到顶部按钮
addBackToTopButton();

// 添加页面标题动态效果
function animatePageTitle() {
    const originalTitle = document.title;
    let isTabActive = true;
    
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            isTabActive = false;
            document.title = '我们想念您！快来看看吧';
        } else {
            isTabActive = true;
            document.title = originalTitle;
        }
    });
}

// 初始化页面标题动画
animatePageTitle();