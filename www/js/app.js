(function () {
  const dataElement = document.getElementById('profile-data');
  const profileData = JSON.parse(dataElement.textContent.trim());

  document.addEventListener('DOMContentLoaded', () => {
    renderHero(profileData);
    renderContacts(profileData.contact);
    renderAbout(profileData.about, profileData.settings.showDownloadButton);
    renderExperience('experienceList', profileData.experience, false);
    renderExperience('entrepreneurshipList', profileData.entrepreneurship, true);
    renderAchievements(profileData.achievements);
    renderBadges('expertiseBadges', profileData.expertise);
    renderBadges('sectorBadges', profileData.sectors);
    renderEducation(profileData.education);
    renderSimpleBadges('softSkillBadges', profileData.softSkills);
    renderSimpleBadges('technicalSkillBadges', profileData.technicalSkills);
    renderBadges('toolsBadges', profileData.tools);
    renderCourses(profileData.courses);
    renderMemberships(profileData.memberships);
    renderClients(profileData.clients);
    renderStrengths(profileData.strengths);
    renderLanguages(profileData.languages);
    renderFooter(profileData);
    document.body.classList.add('fade-up');
  });

  function createLogo(name, url) {
    const logo = document.createElement('div');
    logo.className = 'logo';

    if (url) {
      const img = document.createElement('img');
      img.src = url;
      img.alt = `${name} logo`;
      logo.appendChild(img);
    } else {
      logo.textContent = initials(name);
    }

    return logo;
  }

  function initials(text) {
    return text
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('');
  }

  function renderHero(data) {
    document.getElementById('availability').textContent = data.profile.availability;
    document.getElementById('fullName').textContent = data.profile.name;
    document.getElementById('title').textContent = data.profile.title;
    document.getElementById('tagline').textContent = data.profile.tagline;
    document.getElementById('brandName').textContent = data.profile.name.split(' ')[0] || 'Portfolio';
    document.getElementById('footerTitle').textContent = data.profile.name;
    document.getElementById('footerSubtitle').textContent = data.profile.availability;

    const heroActions = document.getElementById('heroActions');
    heroActions.innerHTML = '';

    const contactButton = createButton('Contact', 'bi-send-fill', '#contact');
    heroActions.appendChild(contactButton);

    if (data.settings.showDownloadButton && data.about.cvLink) {
      const downloadBtn = createButton(data.about.cvLabel || 'Download CV', 'bi-cloud-arrow-down', data.about.cvLink, true);
      heroActions.appendChild(downloadBtn);
    }

    const heroMeta = document.getElementById('heroMeta');
    heroMeta.innerHTML = '';
    const locationChip = document.createElement('span');
    locationChip.className = 'chip';
    locationChip.innerHTML = `<i class="bi bi-geo-alt"></i> ${data.profile.location}`;
    heroMeta.appendChild(locationChip);

    if (data.settings.showProfileImage && data.profile.image) {
      const heroVisual = document.getElementById('heroVisual');
      const img = document.createElement('img');
      img.src = data.profile.image;
      img.alt = `${data.profile.name} portrait`;
      heroVisual.appendChild(img);
    } else {
      const placeholder = document.createElement('div');
      placeholder.className = 'placeholder';
      placeholder.textContent = initials(data.profile.name);
      document.getElementById('heroVisual').appendChild(placeholder);
    }
  }

  function createButton(label, icon, href, primary) {
    const button = document.createElement('a');
    button.className = primary ? 'button primary' : 'button';
    button.href = href || '#';
    button.innerHTML = `<i class="bi ${icon}"></i>${label}`;
    return button;
  }

  function renderContacts(list, target) {
    const container = target || document.getElementById('contactList');
    container.innerHTML = '';
    const useBadges = container.classList.contains('badge-collection');

    list.forEach((item) => {
      if (useBadges) {
        const badge = document.createElement('a');
        badge.className = 'badge';
        badge.href = item.href || '#';
        badge.target = item.href?.startsWith('http') ? '_blank' : '_self';
        badge.rel = 'noreferrer noopener';
        badge.innerHTML = `<i class="bi ${item.icon}"></i>${item.value}`;
        container.appendChild(badge);
      } else {
        const card = document.createElement('a');
        card.className = 'info-card';
        card.href = item.href || '#';
        card.target = item.href?.startsWith('http') ? '_blank' : '_self';
        card.rel = 'noreferrer noopener';

        card.innerHTML = `
          <div class="icon-wrap"><i class="bi ${item.icon}"></i></div>
          <div class="info-text">
            <strong>${item.label}</strong>
            <span>${item.value}</span>
          </div>
        `;

        container.appendChild(card);
      }
    });
  }

  function renderAbout(about, showDownload) {
    document.getElementById('aboutText').textContent = about.summary;
    const action = document.getElementById('aboutAction');
    action.innerHTML = '';

    if (showDownload && about.cvLink) {
      const btn = createButton(about.cvLabel || 'Download CV', 'bi-download', about.cvLink, true);
      action.appendChild(btn);
    }
  }

  function renderExperience(containerId, items, highlight) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    items.forEach((role) => {
      const card = document.createElement('article');
      card.className = highlight ? 'card highlight' : 'card';

      const header = document.createElement('div');
      header.className = 'header';
      header.appendChild(createLogo(role.company, role.logo));

      const meta = document.createElement('div');
      meta.innerHTML = `<h3>${role.title}</h3>
        <p class="subtitle">${role.company} • ${role.industry}</p>`;
      header.appendChild(meta);

      const badges = document.createElement('div');
      badges.className = 'badge-row';
      badges.innerHTML = `
        <span><i class="bi bi-geo"></i>${role.location}</span>
        <span><i class="bi bi-briefcase"></i>${role.contract}</span>
        <span><i class="bi bi-calendar2"></i>${role.period}</span>
      `;

      const list = document.createElement('ul');
      list.className = 'list';
      (role.achievements || []).forEach((item) => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="bullet">•</span><span>${item}</span>`;
        list.appendChild(li);
      });

      card.appendChild(header);
      card.appendChild(badges);
      card.appendChild(list);
      container.appendChild(card);
    });
  }

  function renderAchievements(items) {
    const list = document.getElementById('achievementList');
    list.innerHTML = '';

    items.forEach((item) => {
      const li = document.createElement('li');
      li.innerHTML = `<span class="icon"><i class="bi bi-trophy"></i></span><span>${item}</span>`;
      list.appendChild(li);
    });
  }

  function renderBadges(containerId, items) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    items.forEach((item) => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.innerHTML = `<i class="bi ${item.icon || 'bi-dot'}"></i>${item.label}`;
      container.appendChild(badge);
    });
  }

  function renderSimpleBadges(containerId, items) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    items.forEach((label) => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = label;
      container.appendChild(badge);
    });
  }

  function renderEducation(items) {
    const timeline = document.getElementById('educationList');
    timeline.innerHTML = '';

    items.forEach((entry) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'timeline-card';

      const card = document.createElement('div');
      card.className = 'card';
      const header = document.createElement('div');
      header.className = 'header';
      header.appendChild(createLogo(entry.institution, entry.logo));

      const meta = document.createElement('div');
      meta.innerHTML = `<h3>${entry.degree}</h3><p class="subtitle">${entry.institution}</p>`;
      header.appendChild(meta);

      const period = document.createElement('div');
      period.className = 'badge-row';
      period.innerHTML = `<span><i class="bi bi-calendar3"></i>${entry.period}</span>`;

      card.appendChild(header);
      card.appendChild(period);
      wrapper.appendChild(card);
      timeline.appendChild(wrapper);
    });
  }

  function renderCourses(items) {
    const container = document.getElementById('coursesList');
    container.innerHTML = '';

    items.forEach((course) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="header">
          <div class="logo">${initials(course.provider)}</div>
          <div>
            <h3>${course.title}</h3>
            <p class="subtitle">${course.provider}</p>
          </div>
        </div>
        <div class="badge-row">
          <span><i class="bi bi-calendar-event"></i>${course.year}</span>
          ${course.duration ? `<span><i class="bi bi-clock-history"></i>${course.duration}</span>` : ''}
        </div>
      `;
      container.appendChild(card);
    });
  }

  function renderMemberships(items) {
    const container = document.getElementById('membershipList');
    container.innerHTML = '';

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <div class="header">
          <div class="logo">${initials(item.organization)}</div>
          <div>
            <h3>${item.title}</h3>
            <p class="subtitle">${item.organization}</p>
          </div>
        </div>
        <div class="badge-row">
          <span><i class="bi bi-geo"></i>${item.location}</span>
          <span><i class="bi bi-calendar3"></i>${item.year}</span>
        </div>
      `;
      container.appendChild(card);
    });
  }

  function renderClients(items) {
    const container = document.getElementById('clientLogos');
    container.innerHTML = '';

    items.forEach((client) => {
      const card = document.createElement('div');
      card.className = 'client-card';
      if (client.logo) {
        const img = document.createElement('img');
        img.src = client.logo;
        img.alt = `${client.name} logo`;
        card.appendChild(img);
      } else {
        card.textContent = client.name;
      }
      container.appendChild(card);
    });
  }

  function renderStrengths(data) {
    document.getElementById('strengthDomain').textContent = `Domain: ${data.domain}`;
    renderSimpleBadges('strengthThemes', data.themes);
  }

  function renderLanguages(items) {
    const container = document.getElementById('languageList');
    container.innerHTML = '';

    items.forEach((lang) => {
      const row = document.createElement('div');
      row.className = 'language-item';
      row.innerHTML = `
        <span class="flag">${lang.icon || '🌐'}</span>
        <div>
          <strong>${lang.label}</strong>
          <p class="subtitle">${lang.proficiency}</p>
        </div>
      `;
      container.appendChild(row);
    });
  }

  function renderFooter(data) {
    const container = document.getElementById('footerContacts');
    container.innerHTML = '';
    renderContacts(data.contact, container);
  }
})();
