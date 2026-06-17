// ===== TÌM KIẾM =====

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    let keyword = this.value.toLowerCase();

    let rows = document.querySelectorAll("#studentTable tr");

    rows.forEach(row => {
        row.style.display =
            row.textContent.toLowerCase().includes(keyword)
            ? ""
            : "none";
    });

});

// ===== MODAL =====

const modal = document.getElementById("studentModal");
const openBtn = document.getElementById("openModal");
const closeBtn = document.querySelector(".close");

openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// ===== THÊM SINH VIÊN =====

const form = document.getElementById("studentForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const mssv = document.getElementById("mssv").value;
    const hoten = document.getElementById("hoten").value;
    const lop = document.getElementById("lop").value;
    const email = document.getElementById("email").value;
    const diem = document.getElementById("diem").value;
    const chuyencan = document.getElementById("chuyencan").value;

    const tbody = document.getElementById("studentTable");

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>${mssv}</td>
        <td>${hoten}</td>
        <td>${lop}</td>
        <td>${email}</td>
        <td>${diem}</td>
        <td class="green-text">${chuyencan}%</td>
    `;

    tbody.appendChild(newRow);

    alert("Thêm sinh viên thành công!");

    form.reset();
    modal.style.display = "none";
});