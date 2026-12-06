// Listing comparison: photo viewer for the two sample galleries

(function () {

    const BASE = "../images/listing-example/";

    const pad = (n) => String(n).padStart(2, "0");
    const list = (prefix, nums) => nums.map((n) => ({ src: BASE + prefix + "-" + pad(n) + ".jpg", aerial: prefix === "aerial" }));

    // Ground-level listing: 11 photos
    const ground = list("ground", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);

    // Listing with aerials added: 24 photos (aerials first, ground photos mixed in)
    const aerial = [
        ...list("aerial", [1, 2, 3, 4]),
        ...list("ground", [1]),
        ...list("aerial", [5, 6, 7, 8, 9, 10, 11, 12, 13]),
        ...list("ground", [2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
    ];

    const galleries = { ground, aerial };

    const box = document.getElementById("lightbox");
    if (!box) return;

    const img = document.getElementById("lb-img");
    const count = document.getElementById("lb-count");
    const tag = document.getElementById("lb-tag");
    const closeBtn = box.querySelector(".lb-close");

    let current = "ground";
    let index = 0;
    let lastFocus = null;

    function show(i) {
        const items = galleries[current];
        index = (i + items.length) % items.length;

        const item = items[index];
        img.src = item.src;
        img.alt = item.aerial ? "Aerial photo " + (index + 1) + " of " + items.length
                              : "Ground-level photo " + (index + 1) + " of " + items.length;
        count.textContent = (index + 1) + " / " + items.length;
        tag.hidden = !item.aerial;

        // preload neighbors so paging feels instant
        [index + 1, index - 1].forEach((n) => {
            const nxt = items[(n + items.length) % items.length];
            new Image().src = nxt.src;
        });
    }

    function open(gallery, i) {
        current = gallery;
        lastFocus = document.activeElement;
        box.hidden = false;
        document.body.style.overflow = "hidden";
        show(i);
        closeBtn.focus();
    }

    function close() {
        box.hidden = true;
        document.body.style.overflow = "";
        img.src = "";
        if (lastFocus) lastFocus.focus();
    }

    document.querySelectorAll("[data-gallery]").forEach((el) => {
        el.addEventListener("click", () => open(el.dataset.gallery, Number(el.dataset.index) || 0));
    });

    box.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
    box.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
    closeBtn.addEventListener("click", close);

    // click on the dark backdrop closes
    box.addEventListener("click", (e) => { if (e.target === box) close(); });

    document.addEventListener("keydown", (e) => {
        if (box.hidden) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowRight") show(index + 1);
        if (e.key === "ArrowLeft") show(index - 1);
    });

    // swipe on touch screens
    let startX = null;
    box.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
        startX = null;
    });

})();
