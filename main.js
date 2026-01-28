const API = "http://localhost:3000/posts";

function loadPosts() {
  fetch(API)
    .then(res => res.json())
    .then(posts => {
      const ul = document.getElementById("postList");
      ul.innerHTML = "";

      posts.forEach(p => {
        const li = document.createElement("li");
        li.className = p.isDeleted ? "deleted" : "";

        li.innerHTML = `
          <span>${p.title} (${p.views})</span>
          <div class="actions">
            <button onclick="softDelete('${p.id}')">Xoá</button>
          </div>
        `;

        ul.appendChild(li);
      });
    });
}

function createPost() {
  const title = document.getElementById("title").value;
  const views = document.getElementById("views").value || 0;

  fetch(API)
    .then(res => res.json())
    .then(posts => {
      let maxId = 0;
      posts.forEach(p => {
        if (+p.id > maxId) maxId = +p.id;
      });

      fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: String(maxId + 1),
          title,
          views,
          isDeleted: false
        })
      }).then(() => {
        loadPosts();
        document.getElementById("title").value = "";
        document.getElementById("views").value = "";
      });
    });
}

function softDelete(id) {
  fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isDeleted: true })
  }).then(loadPosts);
}

loadPosts();
