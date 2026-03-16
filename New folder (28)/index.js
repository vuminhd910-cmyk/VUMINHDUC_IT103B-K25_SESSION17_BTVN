// 1. Lưu dữ liệu lên localStorage 
// dữ liệu được lưu trữ trên lôcal bắt buộc phải có dạng chuỗi 
// Nếu dữ liẹu được lưu lên local có dạng object, array thì "Bắt buộc phải chuyển đổi về kiểu JSON " 
localStorage.setItem("userName", "Nguyễn Văn A"); 
localStorage.setItem("address", "Hà Nội, VN"); 
localStorage.setItem("age", "20"); 


const users = [
    {
        id: 1, 
        name: "Nam", 
    }, 
]; 

// cách chuyển đổi từ js sang json 

console.log("users: ", JSON.stringify(users)); 

localStorage.setItem("user", JSON.stringify(users)); 

// Note: Nếu khi lưu dữ liệu mà bị trùng key nhưng bị khác value, thì JS sẽ lấy giá trị được khai báo sau 




// 2, Đọc dữ liệu từ local 
console.log("user", localStorage.getItem("userName")); 
// nếu lấy 1 key ko tồn tại kết quả sẽ trả về là null 

console.log("array", localStorage.getItem("users")); 

// chuyển đổi ngc lại tù json sang js 
console.log("users: ", JSON.parse(localStorage.getItem("users"))); 



// 3 xóa dữ liệu từ localStorage 

localStorage.removeItem("age"); 


// 4 Xóa tất cả dữ liệu khỏi LocalStorage 

localStorage.clear(); 

