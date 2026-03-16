const initialTodos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
    { id: 5, task: "Mua phong bao lì xì", done: false },
    { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

let myTodos = [];

// Hàm lưu dữ liệu vào localStorage
function saveToStorage(data) {
    localStorage.setItem("myTodos", JSON.stringify(data));
}

// Hàm render giao diện
function renderTodos() {
    const container = document.getElementById('todo-list');
    container.innerHTML = ""; // Xóa danh sách cũ trước khi vẽ lại

    myTodos.forEach(item => {
        const div = document.createElement('div');
        div.className = `todo-item ${item.done ? 'completed' : ''}`;
        
        // Tạo nội dung (Icon và Text)
        div.innerHTML = `
            <span class="status-icon">${item.done ? '✅' : '⚪'}</span>
            <span class="task-text">${item.task}</span>
        `;

        // Sự kiện Click: Đổi trạng thái
        div.onclick = () => {
            toggleTodo(item.id);
        };

        container.appendChild(div);
    });
}

// Hàm xử lý khi click vào một item
function toggleTodo(id) {
    // Tìm và đổi trạng thái done
    myTodos = myTodos.map(item => {
        if (item.id === id) {
            return { ...item, done: !item.done };
        }
        return item;
    });

    // Cập nhật Storage và Render lại UI
    saveToStorage(myTodos);
    renderTodos();
}

// Khởi tạo khi load trang
window.onload = function() {
    const storedData = localStorage.getItem("myTodos");

    if (storedData) {
        // Nếu có dữ liệu cũ -> Chuyển từ chuỗi JSON sang mảng
        myTodos = JSON.parse(storedData);
    } else {
        // Nếu chưa có -> Dùng mảng mặc định và lưu lần đầu
        myTodos = initialTodos;
        saveToStorage(myTodos);
    }

    renderTodos();
}; 