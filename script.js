const btn = document.getElementById('fetch-btn');
const userList = document.getElementById('user-list');
const loader = document.getElementById('loader');

// Xử lý sự kiện click trên nút Load Users
btn.addEventListener('click', async () => {
    // Hiển thị trạng thái loading, xóa danh sách cũ
    loader.classList.remove('hidden');
    userList.innerHTML = '';
    
    try {
        // Fetch dữ liệu từ JSONPlaceholder
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // Kiểm tra xem phản hồi HTTP có lỗi không
        if (!response.ok) {
            throw new Error('Mạng bị lỗi hoặc không gọi được API');
        }
        
        // Chuyển đổi dữ liệu sang định dạng JSON
        const users = await response.json();
        
        // Duyệt từng user và in ra HTML (DOM)
        users.forEach(user => {
            const li = document.createElement('li');
            li.textContent = `${user.name} - Email: ${user.email}`;
            userList.appendChild(li);
        });
    } catch (error) {
        // Xử lý báo lỗi
        console.error('Đã xảy ra lỗi tải dữ liệu:', error);
        userList.innerHTML = '<li>Lỗi tải dữ liệu. Vui lòng thử lại.</li>';
    } finally {
        // Luôn luôn ẩn trạng thái loading ở cuối vòng lặp try/catch
        loader.classList.add('hidden');
    }
});