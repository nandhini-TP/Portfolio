document.addEventListener('DOMContentLoaded',()=>{

    const themeButtons=document.querySelectorAll('[data-theme-choice]');
    const htmlElement=document.documentElement;

    const savedTheme=localStorage.getItem('theme')||'light';

    htmlElement.setAttribute('data-theme',savedTheme);

    themeButtons.forEach(button=>{

        button.classList.toggle(
            'active',
            button.dataset.themeChoice===savedTheme
        );

        button.addEventListener('click',()=>{

            const selectedTheme=button.dataset.themeChoice;

            htmlElement.setAttribute('data-theme',selectedTheme);
            localStorage.setItem('theme',selectedTheme);

            themeButtons.forEach(btn=>{
                btn.classList.toggle(
                    'active',
                    btn.dataset.themeChoice===selectedTheme
                );
            });

        });

    });


    // MOBILE NAVIGATION

    const mobileMenuBtn=document.getElementById('mobile-menu-btn');
    const navLinks=document.getElementById('nav-links');

    if(mobileMenuBtn&&navLinks){

        mobileMenuBtn.addEventListener('click',()=>{
            navLinks.classList.toggle('open');

            const isOpen=navLinks.classList.contains('open');

            mobileMenuBtn.setAttribute('aria-expanded',isOpen);
        });

        navLinks.querySelectorAll('a').forEach(link=>{

            link.addEventListener('click',()=>{
                navLinks.classList.remove('open');
                mobileMenuBtn.setAttribute('aria-expanded','false');
            });

        });

    }


    // ACTIVE NAVIGATION ON SCROLL

    const sections=document.querySelectorAll('section[id]');
    const navItems=document.querySelectorAll('.nav-link');

    window.addEventListener('scroll',()=>{

        let currentSection='home';

        sections.forEach(section=>{

            const sectionTop=section.offsetTop-150;

            if(window.scrollY>=sectionTop){
                currentSection=section.getAttribute('id');
            }

        });

        navItems.forEach(link=>{

            link.classList.remove('active');

            if(link.getAttribute('href')==='#'+currentSection){
                link.classList.add('active');
            }

        });

    });

});