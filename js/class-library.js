(function () {
    'use strict';

    const allClasses = Array.isArray(window.CLASS_LIBRARY) ? window.CLASS_LIBRARY : [];
    const publicClasses = allClasses
        .filter(item => item.published)
        .sort((a, b) => a.topic.localeCompare(b.topic, 'es') || a.order - b.order);
    const configuredSubjects = Array.isArray(window.SUBJECT_LIBRARY) ? window.SUBJECT_LIBRARY : [];
    const scriptUrl = document.currentScript && document.currentScript.src;
    const rootUrl = scriptUrl ? new URL('../', scriptUrl) : new URL('./', window.location.href);

    function pageUrl(path) {
        return new URL(path, rootUrl).href;
    }

    function normalize(value) {
        return String(value || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase();
    }

    function escapeHtml(value) {
        const node = document.createElement('div');
        node.textContent = String(value || '');
        return node.innerHTML;
    }

    function currentClass() {
        const current = decodeURIComponent(window.location.pathname).replace(/\\/g, '/').toLowerCase();
        return allClasses.find(item => current.endsWith(`/${item.url.toLowerCase()}`) || current.endsWith(item.url.toLowerCase()));
    }

    function readingMinutes(container) {
        const clone = container.cloneNode(true);
        clone.querySelectorAll('script, style, nav, button, .class-reading-header, .class-page-navigation').forEach(node => node.remove());
        const words = (clone.textContent || '').trim().split(/\s+/).filter(Boolean).length;
        return Math.max(5, Math.ceil((words / 180) / 5) * 5);
    }

    function durationLabel(item, container) {
        if (item.duration && item.duration !== 'auto') return item.duration;
        return `${readingMinutes(container)} min de lectura aprox.`;
    }

    function addSkipLink() {
        if (document.querySelector('.skip-link')) return;
        const main = document.querySelector('main');
        if (!main) return;
        if (!main.id) main.id = 'contenido-principal';
        const link = document.createElement('a');
        link.className = 'skip-link';
        link.href = `#${main.id}`;
        link.textContent = 'Saltar al contenido';
        document.body.insertAdjacentElement('afterbegin', link);
    }

    function renderCatalog() {
        const catalog = document.getElementById('class-library-catalog');
        if (!catalog) return;

        const subjectSelection = document.getElementById('subject-selection');
        const letterFilter = document.getElementById('subject-letter-filter');
        const subjectGrid = document.getElementById('subject-choice-grid');
        const classSelection = document.getElementById('class-selection');
        const selectedSubjectTitle = document.getElementById('selected-subject-title');
        const backButton = document.getElementById('back-to-subjects');
        const search = document.getElementById('class-library-search');
        const toolbar = search.closest('.library-toolbar');
        const count = document.getElementById('class-library-count');
        const empty = document.getElementById('class-library-empty');
        const subjects = (configuredSubjects.length
            ? configuredSubjects
            : [...new Set(publicClasses.map(item => item.topic))].map(name => ({ name, description: '' })))
            .slice()
            .sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }));
        let selectedTopic = '';
        let lastSubjectButton = null;
        let selectedLetter = '';

        const availableLetters = [...new Set(subjects.map(subject => normalize(subject.name).charAt(0).toUpperCase()))]
            .sort((a, b) => a.localeCompare(b, 'es'));

        letterFilter.innerHTML = `
            <button class="subject-letter-button active" type="button" data-letter="" aria-pressed="true">Todas</button>
            ${availableLetters.map(letter => `
                <button class="subject-letter-button" type="button" data-letter="${letter}" aria-pressed="false">
                    ${letter}
                </button>`).join('')}`;

        function renderSubjects() {
            const visibleSubjects = selectedLetter
                ? subjects.filter(subject => normalize(subject.name).charAt(0).toUpperCase() === selectedLetter)
                : subjects;

            subjectGrid.innerHTML = visibleSubjects.map(subject => {
                const total = publicClasses.filter(item => item.topic === subject.name).length;
                return `
                    <button class="subject-choice-card" type="button" data-topic="${escapeHtml(subject.name)}">
                        <span class="subject-choice-icon"><i class="bi bi-book-half" aria-hidden="true"></i></span>
                        <span class="subject-choice-content">
                            <strong>${escapeHtml(subject.name)}</strong>
                            <span class="subject-choice-description">${escapeHtml(subject.description)}</span>
                            <small>${total} ${total === 1 ? 'clase publicada' : 'clases publicadas'}</small>
                        </span>
                        <i class="bi bi-arrow-right subject-choice-arrow" aria-hidden="true"></i>
                    </button>`;
            }).join('');
        }

        renderSubjects();

        letterFilter.addEventListener('click', event => {
            const button = event.target.closest('.subject-letter-button');
            if (!button) return;
            selectedLetter = button.dataset.letter;
            letterFilter.querySelectorAll('.subject-letter-button').forEach(item => {
                const active = item === button;
                item.classList.toggle('active', active);
                item.setAttribute('aria-pressed', String(active));
            });
            renderSubjects();
        });

        function update() {
            const query = normalize(search.value.trim());
            const filtered = publicClasses.filter(item => {
                const haystack = normalize(`${item.title} ${item.description}`);
                return item.topic === selectedTopic && (!query || haystack.includes(query));
            });

            catalog.innerHTML = filtered.map(item => `
                <article class="library-card">
                    <div class="library-card-meta">
                        <span>${escapeHtml(item.topic)}</span>
                        <span>Clase ${item.order}</span>
                    </div>
                    <h2>${escapeHtml(item.title)}</h2>
                    <p>${escapeHtml(item.description)}</p>
                    <a class="library-card-link" href="${pageUrl(item.url)}">
                        Abrir clase <i class="bi bi-arrow-right" aria-hidden="true"></i>
                    </a>
                </article>
            `).join('');

            count.textContent = `${filtered.length} ${filtered.length === 1 ? 'clase' : 'clases'}`;
            const topicHasClasses = publicClasses.some(item => item.topic === selectedTopic);
            empty.textContent = topicHasClasses
                ? 'No hay clases que coincidan con la búsqueda. Prueba con otra palabra.'
                : 'Las clases de esta materia se publicarán próximamente.';
            empty.hidden = filtered.length !== 0;
        }

        function chooseSubject(topicName, button) {
            selectedTopic = topicName;
            lastSubjectButton = button;
            search.value = '';
            selectedSubjectTitle.textContent = topicName;
            toolbar.hidden = !publicClasses.some(item => item.topic === topicName);
            subjectSelection.hidden = true;
            classSelection.hidden = false;
            update();
            classSelection.scrollIntoView({ block: 'start' });
            backButton.focus({ preventScroll: true });
        }

        subjectGrid.addEventListener('click', event => {
            const button = event.target.closest('.subject-choice-card');
            if (button) chooseSubject(button.dataset.topic, button);
        });

        backButton.addEventListener('click', () => {
            selectedTopic = '';
            search.value = '';
            catalog.innerHTML = '';
            classSelection.hidden = true;
            subjectSelection.hidden = false;
            subjectSelection.scrollIntoView({ block: 'start' });
            if (lastSubjectButton) lastSubjectButton.focus({ preventScroll: true });
        });

        search.addEventListener('input', update);
    }

    function renderFloatingClassMenu(item) {
        if (document.getElementById('class-floating-sidebar')) return;
        const topicClasses = publicClasses.filter(entry => entry.topic === item.topic).sort((a, b) => a.order - b.order);
        const aside = document.createElement('aside');
        aside.className = 'class-floating-sidebar';
        aside.id = 'class-floating-sidebar';
        aside.setAttribute('aria-label', `Clases de ${item.topic}`);
        aside.innerHTML = `
            <div class="sidebar-floating-header">
                <strong>Clases del tema</strong>
                <button type="button" class="btn-close" id="close-floating-sidebar-btn" aria-label="Cerrar lista"></button>
            </div>
            <div class="class-floating-sidebar-content">
                <ul class="class-list">
                    ${topicClasses.map(entry => `
                        <li><a href="${pageUrl(entry.url)}" class="class-item text-decoration-none${entry.slug === item.slug ? ' active' : ''}"${entry.slug === item.slug ? ' aria-current="page"' : ''}>
                            <span class="class-order">${entry.order}</span>
                            <span class="class-item-text">${escapeHtml(entry.title)}</span>
                        </a></li>
                    `).join('')}
                </ul>
            </div>`;

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'class-fab-btn';
        button.id = 'class-fab-btn';
        button.setAttribute('aria-controls', aside.id);
        button.setAttribute('aria-expanded', 'false');
        button.innerHTML = '<i class="bi bi-journal-bookmark-fill" aria-hidden="true"></i><span>Ver clases</span>';

        function close() {
            aside.classList.remove('show');
            aside.classList.remove('active');
            button.setAttribute('aria-expanded', 'false');
        }

        button.addEventListener('click', event => {
            event.stopPropagation();
            const open = aside.classList.toggle('show');
            aside.classList.toggle('active', open);
            button.setAttribute('aria-expanded', String(open));
            if (open) aside.querySelector('a, button').focus();
        });
        aside.querySelector('#close-floating-sidebar-btn').addEventListener('click', close);
        document.addEventListener('click', event => {
            if (aside.classList.contains('show') && !aside.contains(event.target) && !button.contains(event.target)) close();
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && aside.classList.contains('show')) {
                close();
                button.focus();
            }
        });

        document.body.append(aside, button);
    }

    function enhanceClassPage(item) {
        const main = document.querySelector('main');
        if (!main || document.querySelector('.class-reading-header')) return;

        const header = document.createElement('section');
        header.className = 'class-reading-header';
        header.innerHTML = `
            <nav class="class-breadcrumb" aria-label="Migas de pan">
                <a href="${pageUrl('materias.html')}">Biblioteca</a>
                <i class="bi bi-chevron-right" aria-hidden="true"></i>
                <span>${escapeHtml(item.topic)}</span>
            </nav>
            <p class="class-eyebrow">${escapeHtml(item.topic)} · Clase ${item.order}</p>
            <h1>${escapeHtml(item.title)}</h1>
            <p class="class-lead">${escapeHtml(item.description)}</p>
            <div class="class-meta-list">
                <span><i class="bi bi-book" aria-hidden="true"></i>${escapeHtml(item.topic)}</span>
                <span><i class="bi bi-clock" aria-hidden="true"></i>${durationLabel(item, main)}</span>
            </div>
        `;

        const pageHeader = main.querySelector(':scope > .header-top');
        if (pageHeader) {
            const duplicateClassSummary = pageHeader.querySelector(':scope > .d-flex.align-items-center.gap-3');
            if (duplicateClassSummary) duplicateClassSummary.remove();
            pageHeader.insertAdjacentElement('afterend', header);
        } else {
            main.insertAdjacentElement('afterbegin', header);
        }

        document.title = `${item.title} - ${item.topic}`;
        let description = document.querySelector('meta[name="description"]');
        if (!description) {
            description = document.createElement('meta');
            description.name = 'description';
            document.head.appendChild(description);
        }
        description.content = item.description;

        if (!item.published) return;

        const topicClasses = publicClasses.filter(entry => entry.topic === item.topic).sort((a, b) => a.order - b.order);
        const position = topicClasses.findIndex(entry => entry.slug === item.slug);
        const previous = topicClasses[position - 1];
        const next = topicClasses[position + 1];
        const navigation = document.createElement('nav');
        navigation.className = 'class-page-navigation';
        navigation.setAttribute('aria-label', 'Navegación entre clases');
        navigation.innerHTML = `
            <div>${previous ? `<a href="${pageUrl(previous.url)}"><small>Anterior</small><strong><i class="bi bi-arrow-left" aria-hidden="true"></i>${escapeHtml(previous.title)}</strong></a>` : ''}</div>
            <a class="back-to-library" href="${pageUrl('materias.html')}"><i class="bi bi-grid" aria-hidden="true"></i> Biblioteca</a>
            <div>${next ? `<a href="${pageUrl(next.url)}"><small>Siguiente</small><strong>${escapeHtml(next.title)}<i class="bi bi-arrow-right" aria-hidden="true"></i></strong></a>` : ''}</div>
        `;
        main.appendChild(navigation);

        renderFloatingClassMenu(item);
    }

    document.addEventListener('DOMContentLoaded', function () {
        addSkipLink();
        renderCatalog();
        const item = currentClass();
        if (item) enhanceClassPage(item);
    });
})();
