window.addEventListener("load", () => {
  // 비주얼 스와이퍼
  const visualSwiper = new Swiper(".visual-swiper", {
    navigation: {
      nextEl: ".custom-next",
      prevEl: ".custom-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    // autoplay: {
    //   delay: 2500,
    //   disableOnInteraction: false,
    // },
  });
  // 상품리스트 스와이퍼
  const productSwiper = new Swiper(".itemSwiper", {
    loop: true,
    // 초기값 설정 모바일이 먼저 !!!
    slidesPerView: 1.5,
    spaceBetween: 10,
    // 스와이퍼 반응형 적용
    breakpoints: {
      // 브라우저가 1024보다 클 때
      1024: {
        slidesPerView: 4.5,
        spaceBetween: 10,
      },
      768: {
        slidesPerView: 3.5,
        spaceBetween: 10,
      },
      480: {
        slidesPerView: 2.5,
        spaceBetween: 10,
      },
    },
  });
  // product_list-2
  const product2Swiper = new Swiper(".itemSwiper-2", {
    loop: true,
    slidesPerView: 1.5,
    spaceBetween: 20,
    breakpoints: {
      1024: {
        slidesPerView: 3.5,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2.5,
        spaceBetween: 20,
      },
      480: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
    },
  });
});
