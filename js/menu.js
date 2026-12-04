(function () {
    'use strict';

    const menuScriptUrl = document.currentScript && document.currentScript.src;
    const portalRootUrl = menuScriptUrl ? new URL('../', menuScriptUrl) : new URL('./', window.location.href);

    function portalUrl(path) {
        return new URL(path, portalRootUrl).href;
    }

    document.addEventListener('DOMContentLoaded', function () {
        const appContainer = document.querySelector('.app-container');
        if (!appContainer || document.getElementById('sidebar')) return;

        const menuStyles = document.createElement('style');
        menuStyles.textContent = `
            .menu-toggle {
                display: grid; place-items: center; position: static; z-index: 1101;
                width: 48px; height: 48px; color: white; background: #4f46e5;
                border: 0; border-radius: 10px; font-size: 1.5rem;
                flex: 0 0 48px; align-self: flex-start; cursor: pointer;
                box-shadow: 0 4px 12px rgba(0,0,0,.16);
                transition: background-color .2s ease, transform .2s ease;
            }
            .menu-toggle.is-floating { position: fixed; top: 15px; left: 15px; }
            .menu-toggle:hover { background: #4338ca; transform: translateY(-1px); }
            .sidebar {
                position: fixed; top: 0; left: -290px; width: 280px; height: 100vh;
                z-index: 1000; transition: left .2s ease; box-shadow: 2px 0 14px rgba(0,0,0,.16);
            }
            .sidebar.open { left: 0; }
            .main-content { transition: margin-left .2s ease; }
            @media (min-width: 769px) {
                .app-container.menu-open .main-content { margin-left: 280px; }
            }
            .sidebar-overlay {
                display: none; position: fixed; inset: 0; z-index: 999;
                background: rgba(0,0,0,.55);
            }
            @media (max-width: 768px) {
                .sidebar-overlay.active { display: block; }
                .app-container.menu-open .menu-toggle {
                    position: fixed; top: 15px; left: 210px;
                }
                .app-container.menu-open .sidebar-logo { padding-right: 48px; }
            }
        `;
        document.head.appendChild(menuStyles);

        const links = [
            ['index.html', 'bi-house-door-fill', 'Inicio'],
            ['materias.html', 'bi-collection-fill', 'Biblioteca de clases'],
            ['cursos.html', 'bi-award-fill', 'Cursos y talleres'],
            ['https://ricardodepaz.dev/', 'bi-box-arrow-up-right', 'Sitio de apoyo', true]
        ];

        const navigation = links.map(([path, icon, label, external]) => `
            <li>
                <a href="${external ? path : portalUrl(path)}" class="sidebar-link" data-page="${path}"
                    ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                    <i class="bi ${icon}" aria-hidden="true"></i><span>${label}</span>
                </a>
            </li>`).join('');

        appContainer.insertAdjacentHTML('afterbegin', `
            <button class="menu-toggle" id="menuToggle" type="button" aria-label="Abrir menú"
                aria-controls="sidebar" aria-expanded="false"><i class="bi bi-list" aria-hidden="true"></i></button>
            <div class="sidebar-overlay" id="sidebarOverlay"></div>
            <aside class="sidebar" id="sidebar" aria-label="Navegación principal">
                <a href="${portalUrl('index.html')}" class="sidebar-logo">
                    <i class="bi bi-mortarboard-fill" aria-hidden="true"></i><span>Portal Académico</span>
                </a>
                <ul class="sidebar-nav">${navigation}</ul>
            </aside>`);

        const sidebar = document.getElementById('sidebar');
        const toggle = document.getElementById('menuToggle');
        const overlay = document.getElementById('sidebarOverlay');
        const pageHeader = appContainer.querySelector('.header-top');

        if (pageHeader) {
            pageHeader.insertAdjacentElement('afterbegin', toggle);
        } else {
            toggle.classList.add('is-floating');
        }

        function setMenuState(isOpen) {
            sidebar.classList.toggle('open', isOpen);
            appContainer.classList.toggle('menu-open', isOpen);
            overlay.classList.toggle('active', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
            toggle.querySelector('i').className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
        }

        toggle.addEventListener('click', function () {
            setMenuState(!sidebar.classList.contains('open'));
        });
        overlay.addEventListener('click', () => setMenuState(false));
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') setMenuState(false);
        });

        setMenuState(window.matchMedia('(min-width: 769px)').matches);

        const currentPath = decodeURIComponent(window.location.pathname).replace(/\\/g, '/').toLowerCase();
        document.querySelectorAll('.sidebar-link').forEach(link => {
            const target = link.dataset.page.toLowerCase();
            const active = currentPath.endsWith(`/${target}`) || currentPath.endsWith(target);
            link.classList.toggle('active', active);
            if (active) link.setAttribute('aria-current', 'page');
        });
    });
})();
