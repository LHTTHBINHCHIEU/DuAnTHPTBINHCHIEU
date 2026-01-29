// Dữ liệu giả lập các Slide khác nhau
const slides = [
  {
    subTitle: "Order Cakes Online",
    mainTitle: "Upto 80% Off",
    image:
      "https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", // Ảnh bánh socola
  },
  {
    subTitle: "Fresh & Delicious",
    mainTitle: "Upto 50% Off",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", // Ảnh bánh dâu
  },
  {
    subTitle: "Special Birthday",
    mainTitle: "Flat 30% Off",
    image:
      "https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", // Ảnh bánh kem
  },
];

let currentIndex = 0;

// Lấy các phần tử cần thay đổi
const subTitleEl = document.querySelector(".sub-title");
const mainTitleEl = document.querySelector(".main-title");
const imageEl = document.getElementById("slide-img");

// Hàm hiển thị Slide dựa trên index
function showSlide(index) {
  const slide = slides[index];
  subTitleEl.textContent = slide.subTitle;
  mainTitleEl.textContent = slide.mainTitle;
  imageEl.src = slide.image;
}

// Hàm chuyển Slide tiếp theo
function nextSlide() {
  currentIndex++;
  if (currentIndex >= slides.length) {
    currentIndex = 0; // Quay về đầu nếu hết
  }
  showSlide(currentIndex);
}

// Hàm quay lại Slide trước
function prevSlide() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = slides.length - 1; // Quay về cuối
  }
  showSlide(currentIndex);
}
