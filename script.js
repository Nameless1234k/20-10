document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.card');
    
    // Hàm xử lý việc mở/đóng thiệp
    function toggleCard() {
        card.classList.toggle('is-open');
    }

    // Lắng nghe sự kiện click trên toàn bộ màn hình (body)
    document.body.addEventListener('click', (e) => {
        // Ngăn chặn việc click chọn văn bản làm ảnh hưởng trải nghiệm
        e.preventDefault();
        toggleCard();
    });

    // Thêm hiệu ứng âm thanh lật giấy (tùy chọn, nếu muốn)
    // Bạn có thể thêm file audio nếu cần
});
