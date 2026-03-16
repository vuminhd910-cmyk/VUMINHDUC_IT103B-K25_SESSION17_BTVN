// 1 thêm công việc 
// 2 hiển thị danh sách 
// 3 sửa tên công việc 
// 4 xóa công việc 
// 5 đánh dấu hoàn thành công việc 
// 6 thống kê số lượng công việc hoàn thành 


const jobs = [
    {
        id: 1, 
        name: "quét nhà", 
        status: false, 
    }, 
    {
        id:2, 
        name: "Giặt quần áo", 
        status: true, 
    },
]; 

//localStorage.setItem("jobs", JSON.stringify(jobs)); 

const jobListElement = document.querySelector("#job-list"); 
// lấy danh sách công việc từ Local 
  JSON.parse(localStorage.getItem("jobs"))  ; 

 const renderData = () => {
if(jobs.lenght > 0){ let jobHTml = ""; 
    jobs.forEach((job) => {
       jobHtml += `  
      <li> 
            <input ${job.status ? "checked" : ""} type="checkbox"/>  
            ${
                job.status ? `<s>${job.name}</s>` : `<span>${job.name}</span>` 
            }
            <span>${job.name}</span> 
            <button>Sửa</button>
            <button>Xóa</button>
        </li>
      `; 

    });

    // gắn chuỗi HTML vào giao diện 
    jobListElement.innerHTML = jobHtml; 
} else {
    // hiển thị thông báo "chưa có công việc"
    jobListElement.innerHTML = "chưa có công việc nào"; 
}

 }; 
 renderData(); 

 // thêm công việc 

 const addData = () => {
     // lấy dữ liệu từ input 
     // validate dữ liệu 
     // tạo đối tượng công việc mới 
     // thêm dữ liệu vào trong mảng 
     // đẩy mảng mới lên local 
     // render lại dữ liệu trên gioa diện mới nhất 
     // reset dữ liệu trong input 

    
 }
