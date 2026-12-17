(() => {
    const list = document.querySelector("[data-post-list]");
    const detail = document.querySelector("[data-post-detail]");
    const status = document.querySelector("[data-post-status]");

    async function loadPosts(source, requireHeader) {
        const response = await fetch(new URL(source, document.baseURI), { cache: "no-store" });
        if (!response.ok) {
            throw new Error(`Unable to load posts: ${response.status}`);
        }

        const posts = await response.json();
        if (!Array.isArray(posts)) {
            throw new Error("The posts JSON must contain an array.");
        }

        const numbers = new Set();
        posts.forEach((post, index) => {
            if (
                post === null ||
                typeof post !== "object" ||
                !Number.isSafeInteger(post.number) ||
                post.number < 1 ||
                (requireHeader && typeof post.header !== "string") ||
                (post.header !== undefined && typeof post.header !== "string") ||
                typeof post.title !== "string" ||
                typeof post.sender !== "string" ||
                typeof post.content !== "string"
            ) {
                throw new Error(
                    requireHeader
                        ? `Post ${index + 1} must have number, header, title, sender, and content fields.`
                        : `Post ${index + 1} must have number, title, sender, and content fields.`,
                );
            }
            if (numbers.has(post.number)) {
                throw new Error(`Post number ${post.number} is duplicated.`);
            }
            numbers.add(post.number);
        });

        return posts;
    }

    function showStatus(message) {
        if (status) {
            status.textContent = message;
            status.hidden = false;
        }
    }

    function renderList(posts) {
        const detailUrl = list.dataset.postDetailUrl;
        if (!detailUrl) {
            throw new Error("The post list is missing its detail page URL.");
        }

        list.replaceChildren();
        if (posts.length === 0) {
            showStatus("등록된 게시글이 없습니다.");
            return;
        }

        const rows = document.createDocumentFragment();
        posts.forEach((post) => {
            const row = document.createElement("tr");
            const numberCell = document.createElement("td");
            const headerCell = list.hasAttribute("data-post-header-column")
                ? document.createElement("td")
                : null;
            const titleCell = document.createElement("td");
            const senderCell = document.createElement("td");
            const titleLink = document.createElement("a");
            const detailPage = new URL(detailUrl, document.baseURI);

            numberCell.textContent = String(post.number);
            if (headerCell) {
                headerCell.textContent = post.header;
            }
            detailPage.searchParams.set("number", String(post.number));
            titleLink.href = detailPage.href;
            titleLink.textContent = post.title;
            senderCell.textContent = post.sender;
            titleCell.append(titleLink);
            if (headerCell) {
                row.append(numberCell, headerCell, titleCell, senderCell);
            } else {
                row.append(numberCell, titleCell, senderCell);
            }
            rows.append(row);
        });
        list.append(rows);
    }

    function renderDetail(posts) {
        const number = Number(new URLSearchParams(window.location.search).get("number"));
        if (!Number.isSafeInteger(number) || number < 1) {
            showStatus("게시글 번호가 올바르지 않습니다.");
            return;
        }

        const post = posts.find((entry) => entry.number === number);
        if (!post) {
            showStatus("요청한 게시글을 찾을 수 없습니다.");
            return;
        }

        const title = document.querySelector("[data-post-title]");
        if (title) {
            title.textContent = post.title;
        }
        document.querySelector("[data-post-number]").textContent = String(post.number);
        const header = document.querySelector("[data-post-header]");
        if (header) {
            header.textContent = post.header || "";
        }
        const titleField = document.querySelector("[data-post-title-field]");
        if (titleField) {
            titleField.textContent = post.title;
        }
        document.querySelector("[data-post-sender]").textContent = post.sender;
        document.querySelector("[data-post-content]").textContent = post.content;
        document.querySelector("[data-post-empty-content]").hidden = Boolean(post.content.trim());
    }

    async function initialize() {
        if (!list && !detail) {
            return;
        }

        try {
            const source = list ? list.dataset.postList : detail.dataset.posts;
            if (!source) {
                throw new Error("The post page is missing its posts JSON URL.");
            }
            const requireHeader = Boolean(
                (list && list.hasAttribute("data-post-require-header")) ||
                (detail && detail.hasAttribute("data-post-require-header")),
            );
            const posts = await loadPosts(source, requireHeader);
            if (list) {
                renderList(posts);
            }
            if (detail) {
                renderDetail(posts);
            }
        } catch (error) {
            console.error("Unable to display posts.", error);
            showStatus("게시글을 불러오지 못했습니다.");
        }
    }

    void initialize();
})();
