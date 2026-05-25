document.addEventListener('DOMContentLoaded', () => {
    const cursorGlow = document.getElementById('cursor-glow');
    const bgElements = document.getElementById('bg-elements');

    // 1. Custom Cursor & Parallax Logic
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Cursor Glow Follow
        cursorGlow.style.left = mouseX + 'px';
        cursorGlow.style.top = mouseY + 'px';

        // Hero Parallax Effect
        const heroImg = document.getElementById('hero-img');
        if (heroImg) {
            const moveX = (window.innerWidth / 2 - mouseX) * 0.01;
            const moveY = (window.innerHeight / 2 - mouseY) * 0.01;
            heroImg.style.transform = `translate(${moveX}px, ${moveY}px) rotateY(${moveX * 0.5}deg) rotateX(${-moveY * 0.5}deg)`;
        }
    });

    // 2. Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.btn-glow, .btn-outline, .btn-primary');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0, 0)`;
        });
    });

    // 3. Dynamic Background Shards
    const createShard = () => {
        const shard = document.createElement('div');
        shard.className = 'shard';
        
        const size = Math.random() * 100 + 50;
        shard.style.width = `${size}px`;
        shard.style.height = `${size / 2}px`;
        shard.style.left = `${Math.random() * 100}%`;
        shard.style.top = `${Math.random() * 100}%`;
        shard.style.animationDelay = `${Math.random() * 10}s`;
        shard.style.opacity = Math.random() * 0.3;
        
        bgElements.appendChild(shard);
    };

    for (let i = 0; i < 15; i++) {
        createShard();
    }

    // 4. Staggered Reveal Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay based on visibility
                setTimeout(() => {
                    entry.target.classList.add('reveal');
                }, index * 100);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-text, .fade-in, .feature-card, .pro-card, .tag').forEach(el => {
        observer.observe(el);
    });

    // 5. Subject Tags Loop (Enhanced)
    const subjects = [
        "Administrative Law", "Advertising Principles", "Agricultural Economics", "Agroforestry", 
        "Agronomy", "Analytical Techniques", "Animal Husbandry", "Animation Fundamentals", 
        "Art History", "Biochemistry", "Biology", "Biotechnology", "Business Communication", 
        "Business Economics", "Business Ethics", "Business Law", "Business Statistics", 
        "Cell Biology", "Chemistry", "Cinematography", "Civil Procedure Code", "Color Theory", 
        "Company Law", "Computer Networks", "Constitutional Law", "Consumer Behaviour", 
        "Contract Law", "Control Systems", "Corporate Finance", "Cost Accounting", 
        "Criminal Law", "Cyber Security", "Data Analysis", "Data Structures", 
        "Database Management", "Design Thinking", "Digital Logic", "E-Commerce", 
        "Ecology", "Educational Tech", "Electrical Engineering", "Electronics", 
        "Engineering Physics", "Entrepreneurship", "Environmental Law", "Financial Management", 
        "Fluid Mechanics", "Graphic Design", "Human Anatomy", "Human Rights", 
        "Journalism", "Machine Learning", "Marketing", "Object Oriented Programming", 
        "Operating Systems", "Organic Chemistry", "Philosophy", "Photography", 
        "Psychology", "Software Engineering", "Taxation", "Thermodynamics"
    ];

    const tagsRow1 = document.getElementById('tags-row-1');
    const tagsRow2 = document.getElementById('tags-row-2');

    const populateRow = (row, subList) => {
        const fullList = [...subList, ...subList]; 
        fullList.forEach(subject => {
            const tag = document.createElement('div');
            tag.className = 'tag';
            tag.textContent = subject;
            row.appendChild(tag);
        });
    };

    if (tagsRow1 && tagsRow2) {
        populateRow(tagsRow1, subjects.slice(0, Math.floor(subjects.length / 2)));
        populateRow(tagsRow2, subjects.slice(Math.floor(subjects.length / 2)));
    }

    // 6. Header Blur & Scroll Progress
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        
        if (window.scrollY > 50) {
            header.style.background = 'rgba(3, 3, 3, 0.8)';
            header.style.padding = '1rem 10%';
        } else {
            header.style.background = 'rgba(3, 3, 3, 0.5)';
            header.style.padding = '1.5rem 10%';
        }
    });
});
