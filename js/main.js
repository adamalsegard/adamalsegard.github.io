(() => {
  const archives = {
    portfolio: {
      file: "../lists/portfolio.json?v=2",
      dataFile: "../lists/portfolio-data.js",
      dataKey: "portfolioArchiveData",
      contentLabel: "Project details",
    },
    engagemang: {
      file: "../lists/engagemang.json?v=2",
      dataFile: "../lists/engagemang-data.js",
      dataKey: "engagemangArchiveData",
      contentLabel: "Engagement details",
    },
  };

  const archiveName = document.body.dataset.archive;
  const archive = archives[archiveName];
  const list = document.querySelector("#archive-list");
  const status = document.querySelector("#archive-status");

  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  if (!archive || !list || !status) {
    console.error("Archive page is missing its configuration or content container.");
    if (status) {
      status.textContent = "This archive could not be displayed.";
      status.setAttribute("role", "alert");
    }
    return;
  }

  function appendRichContent(parent, className, content) {
    const element = document.createElement("div");
    element.className = className;
    element.innerHTML = content || "";
    parent.append(element);
  }

  function createCard(record) {
    const card = document.createElement("article");
    card.className = "archive-card";

    const heading = document.createElement("div");
    heading.className = "archive-card-heading";

    const title = document.createElement("h2");
    title.textContent = record.title;
    heading.append(title);

    if (record.category) {
      const category = document.createElement("span");
      category.className = "archive-category";
      category.textContent = record.category;
      heading.append(category);
    }
    card.append(heading);

    const layout = document.createElement("div");
    layout.className = "archive-card-layout";
    appendRichContent(layout, "archive-description", record.description);

    const details = document.createElement("aside");
    details.className = "archive-details";
    details.setAttribute("aria-label", archive.contentLabel);

    if (record.duration) {
      const duration = document.createElement("p");
      duration.className = "archive-duration";
      duration.textContent = record.duration;
      details.append(duration);
    }

    if (record.volunteer) {
      const volunteer = document.createElement("p");
      volunteer.className = "archive-volunteer";
      volunteer.textContent = record.volunteer;
      details.append(volunteer);
    }

    if (record.skills) {
      const skillsLabel = document.createElement("h3");
      skillsLabel.textContent = "Developed skills in";
      details.append(skillsLabel);
      appendRichContent(details, "archive-skills", record.skills);
    }

    appendRichContent(details, "archive-links", record.links);
    layout.append(details);
    card.append(layout);

    if (record.video) appendRichContent(card, "archive-media", record.video);
    return card;
  }

  async function loadArchive() {
    let data;
    if (window.location.protocol === "file:" && window[archive.dataKey]) {
      data = window[archive.dataKey];
    } else {
      try {
        const response = await fetch(archive.file);
        if (!response.ok) {
          throw new Error(`Archive request failed with status ${response.status}`);
        }
        data = await response.json();
      } catch (error) {
        if (!window[archive.dataKey]) throw error;
        data = window[archive.dataKey];
      }
    }

    if (!Array.isArray(data.records)) {
      throw new TypeError("Archive data does not contain a records array.");
    }

    data.records.forEach((record) => list.append(createCard(record)));
    status.hidden = true;
  }

  loadArchive().catch((error) => {
    console.error("Could not load archive:", error);
    status.textContent = "Sorry, this archive could not be loaded. Please try again later.";
    status.setAttribute("role", "alert");
  });
})();
