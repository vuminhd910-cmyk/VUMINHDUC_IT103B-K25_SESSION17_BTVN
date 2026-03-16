const todos = [
    { id: 1, task: "Mua bánh chưng", done: false },
    { id: 2, task: "Dọn nhà đón Tết", done: false },
    { id: 3, task: "Gói bánh chưng", done: false },
    { id: 4, task: "Trang trí nhà cửa", done: false },
];

function renderTodos(data) {
    const todoListContainer = document.getElementById('todo-list');
    
    // Tạo chuỗi HTML từ mảng
    const htmlContent = data.map(item => `
        <div class="todo-item">
            <span class="icon">🌸</span>
            <span class="task-text">${item.task}</span>
            <span class="status">${item.done ? 'Đã làm' : 'Chưa làm'}</span>
        </div>
    `).join('');

    todoListContainer.innerHTML = htmlContent;
}

// Xử lý khi trang web được tải
window.onload = function() {
    // 1. Hiển thị danh sách ra màn hình
    renderTodos(todos);

    // 2. Kiểm tra xem đã có dữ liệu trong localStorage chưa (để chỉ lưu một lần duy nhất)
    if (!localStorage.getItem("myTodos")) {
        // Lưu mảng todos vào localStorage dưới dạng chuỗi JSON
        localStorage.setItem("myTodos", JSON.stringify(todos));
        console.log("Đã lưu dữ liệu vào localStorage lần đầu tiên.");
    } else {
        console.log("Dữ liệu đã tồn tại trong localStorage.");
    }
};   