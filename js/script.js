const tabs = document.querySelectorAll('.tab');
const infos = document.querySelectorAll('.info');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {

        tabs.forEach((item) => {
            item.classList.remove('active');
        });

        infos.forEach((info) => {
            info.classList.remove('active');
        });

        tab.classList.add('active');

        if (tab.id === 'aboutTab') {
            document.querySelector('#About').classList.add('active');
        }

        if (tab.id === 'skillsTab') {
            document.querySelector('#Skills').classList.add('active');
        }
    });
});

const menuButtons = document.querySelectorAll('.menu-button');
const menu = document.querySelector('.menu');
const menuToggle = document.querySelector('#menuToggle');

const modal = document.querySelector('#Modal');
const modalContent = document.querySelector('.modal-content');
const close = document.querySelector('.close');

menuToggle.addEventListener('click', () => {
    menu.classList.toggle('active');
});

menuButtons.forEach((button) => {
    button.addEventListener('click', () => {

        menu.classList.remove('active');

        let section;

        modalContent.classList.remove('home');
        modalContent.classList.remove('about');
        modalContent.classList.remove('skills');
        modalContent.classList.remove('projects');
        modalContent.classList.remove('contact');
        modalContent.classList.remove('project-detail');

        if (button.id === 'homeButton') {
            section = document.querySelector('#Home');
            modalContent.classList.add('home');
        }

        if (button.id === 'aboutButton') {
            section = document.querySelector('#About');
            modalContent.classList.add('about');
        }

        if (button.id === 'skillsButton') {
            section = document.querySelector('#Skills');
            modalContent.classList.add('skills');
        }

        if (button.id === 'projectsButton') {
            section = document.querySelector('#Projects');
            modalContent.classList.add('projects');
        }

        if (button.id === 'contactButton') {
            section = document.querySelector('#Contact');
            modalContent.classList.add('contact');
        }

        modalContent.innerHTML = section.innerHTML;

        if (button.id === 'projectsButton') {

            const modalWorks = modalContent.querySelectorAll('.work');

            modalWorks.forEach((work) => {
                work.addEventListener('click', () => {

                    modalContent.innerHTML = work.innerHTML;

                    modalContent.classList.remove('home');
                    modalContent.classList.remove('about');
                    modalContent.classList.remove('skills');
                    modalContent.classList.remove('projects');
                    modalContent.classList.remove('contact');

                    modalContent.classList.add('project-detail');
                });
            });
        }

        modal.classList.add('active');
    });
});

close.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.classList.remove('active');
    }
});

const works = document.querySelectorAll('.work');

works.forEach((work) => {
    work.addEventListener('click', () => {

        modalContent.innerHTML = work.innerHTML;

        modalContent.classList.remove('home');
        modalContent.classList.remove('about');
        modalContent.classList.remove('skills');
        modalContent.classList.remove('projects');
        modalContent.classList.remove('contact');

        modalContent.classList.add('project-detail');

        modal.classList.add('active');
    });
});

AOS.init();