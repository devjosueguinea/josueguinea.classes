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
                display: grid; place-items: center; position: static; z-index: 1;
                width: 42px; height: 42px; color: white; background: #4f46e5;
                border: 0; border-radius: 10px; font-size: 1.25rem;
                flex: 0 0 42px; cursor: pointer;
                box-shadow: 0 4px 12px rgba(79,70,229,.2);
                transition: background-color .2s ease, transform .2s ease;
            }
            .menu-toggle:hover { background: #4338ca; transform: translateY(-1px); }
            .menu-toggle:focus-visible { outline: 3px solid rgba(108,92,231,.28); outline-offset: 3px; }
            .sidebar {
                box-sizing: border-box; position: fixed; top: 0; left: 0;
                width: 84px; height: 100vh; padding: 20px 12px;
                z-index: 1000; overflow-x: hidden;
                transition: width .22s ease, padding .22s ease;
                box-shadow: 2px 0 14px rgba(0,0,0,.1);
            }
            .sidebar.open { width: 280px; padding: 20px 18px; }
            .sidebar-header {
                display: flex; align-items: center; justify-content: center;
                gap: 10px; min-height: 44px; margin-bottom: 28px;
            }
            .sidebar.open .sidebar-header { justify-content: space-between; }
            .sidebar .sidebar-logo { margin: 0; justify-content: center; min-width: 42px; }
            .sidebar:not(.open) .sidebar-logo { display: none; }
            .sidebar:not(.open) .sidebar-link span,
            .sidebar:not(.open) .sidebar-user-copy { display: none; }
            .sidebar .sidebar-nav { width: 100%; }
            .sidebar .sidebar-link {
                justify-content: center; width: 100%; min-height: 48px; padding: 12px;
            }
            .sidebar.open .sidebar-link { justify-content: flex-start; padding: 12px 16px; }
            .sidebar .sidebar-link:hover { transform: none; }
            .sidebar .sidebar-link i {
                flex: 0 0 24px; font-size: 1.15rem; text-align: center;
            }
            .sidebar-footer {
                margin-top: auto; padding-top: 18px;
                border-top: 1px solid var(--border-color);
            }
            .sidebar-user-panel {
                display: flex; flex-direction: column; gap: 10px;
                align-items: center; padding: 8px 0;
                background: var(--hover-bg); border: 1px solid var(--border-color);
                border-radius: 16px;
            }
            .sidebar.open .sidebar-user-panel {
                display: grid; grid-template-columns: auto auto minmax(0, 1fr); padding: 10px;
            }
            .sidebar-user-panel .theme-toggle { flex: 0 0 44px; }
            .sidebar-user-copy {
                display: flex; min-width: 0; flex-direction: column; line-height: 1.25;
            }
            .sidebar-user-copy strong {
                overflow: hidden; color: var(--text-primary); font-size: .82rem;
                text-overflow: ellipsis; white-space: nowrap;
            }
            .sidebar-user-copy span { color: var(--text-secondary); font-size: .76rem; }
            .main-content { margin-left: 84px; transition: margin-left .22s ease; }
            .app-container.menu-open .main-content { margin-left: 280px; }
            .header-top:empty { display: none; }
            .sidebar-overlay {
                display: none; position: fixed; inset: 0; z-index: 999;
                background: rgba(0,0,0,.55);
            }
            @media (max-width: 768px) {
                .app-container { padding-top: 0; }
                .sidebar { width: 72px; padding: 16px 10px; }
                .sidebar.open { width: min(280px, 86vw); padding: 16px; }
                .main-content,
                .app-container.menu-open .main-content { margin-left: 72px; }
                .sidebar-overlay.active { display: block; }
            }
        `;
        document.head.appendChild(menuStyles);

        const links = [
            ['index.html', 'bi-house-door-fill', 'Inicio'],
            ['materias.html', 'bi-collection-fill', 'Biblioteca de clases'],
            ['https://ricardodepaz.dev/', 'bi-box-arrow-up-right', 'Sitio de apoyo', true]
        ];

        const navigation = links.map(([path, icon, label, external]) => `
            <li>
                <a href="${external ? path : portalUrl(path)}" class="sidebar-link" data-page="${path}"
                    title="${label}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                    <i class="bi ${icon}" aria-hidden="true"></i><span>${label}</span>
                </a>
            </li>`).join('');

        const existingHeaderActions = appContainer.querySelector('.header-top > .header-actions');
        if (existingHeaderActions) existingHeaderActions.remove();

        appContainer.insertAdjacentHTML('afterbegin', `
            <div class="sidebar-overlay" id="sidebarOverlay"></div>
            <aside class="sidebar" id="sidebar" aria-label="Navegación principal">
                <div class="sidebar-header">
                    <a href="${portalUrl('index.html')}" class="sidebar-logo" title="Portal Académico">
                        <i class="bi bi-mortarboard-fill" aria-hidden="true"></i><span>Portal Académico</span>
                    </a>
                    <button class="menu-toggle" id="menuToggle" type="button" aria-label="Mostrar menú completo"
                        aria-controls="sidebar" aria-expanded="false" title="Mostrar u ocultar menú">
                        <i class="bi bi-chevron-right" aria-hidden="true"></i>
                    </button>
                </div>
                <ul class="sidebar-nav">${navigation}</ul>
                <div class="sidebar-footer">
                    <div class="sidebar-user-panel">
                        <button class="theme-toggle" id="theme-toggle-btn" type="button" title="Cambiar tema"
                            aria-label="Cambiar entre tema claro y oscuro">
                            <i class="bi bi-moon-fill" id="theme-icon" aria-hidden="true"></i>
                        </button>
                        <div class="profile-avatar" aria-hidden="true" title="Mg. Josue Guinea">JG</div>
                        <div class="sidebar-user-copy">
                            <strong>Mg. Josue Guinea</strong>
                            <span>Docente</span>
                        </div>
                    </div>
                </div>
            </aside>`);

        const sidebar = document.getElementById('sidebar');
        const toggle = document.getElementById('menuToggle');
        const overlay = document.getElementById('sidebarOverlay');

        function setMenuState(isOpen) {
            sidebar.classList.toggle('open', isOpen);
            appContainer.classList.toggle('menu-open', isOpen);
            overlay.classList.toggle('active', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
            toggle.setAttribute('aria-label', isOpen ? 'Reducir menú a iconos' : 'Mostrar menú completo');
            toggle.querySelector('i').className = isOpen ? 'bi bi-chevron-left' : 'bi bi-chevron-right';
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
