

// 一番上のスライダーの設定
$('.slider').slick({
    autoplay: true,//自動的に動き出すか。初期値はfalse。
    infinite: true,//スライドをループさせるかどうか。初期値はtrue。
    autoplaySpeed: 1000,
    autoplayDelay:0,
    slidesToShow: 3,//スライドを画面に3枚見せる
    slidesToScroll: 1,//1回のスクロールで3枚の写真を移動して見せる
    prevArrow: '<div class="slick-none"></div>',//矢印部分PreviewのHTMLを変更
    nextArrow: '<div class="slick-none"></div>',//矢印部分NextのHTMLを変更
   
   
    responsive: [
  
      {
        breakpoint: 2000,//モニターの横幅が769px以下の見せ方
        settings: {
            slidesToShow: 4,//スライドを画面に2枚見せる
            slidesToScroll: 1,//1回のスクロールで2枚の写真を移動して見せる
            prevArrow: '<div class="slick-prev"></div>',//矢印部分PreviewのHTMLを変更
            nextArrow: '<div class="slick-next"></div>',//矢印部分NextのHTMLを変更
        }
    },
  
      {
        breakpoint: 1440,//モニターの横幅が769px以下の見せ方
        settings: {
            slidesToShow: 3,//スライドを画面に2枚見せる
            slidesToScroll: 1,//1回のスクロールで2枚の写真を移動して見せる
            prevArrow: '<div class="slick-prev"></div>',//矢印部分PreviewのHTMLを変更
            nextArrow: '<div class="slick-next"></div>',//矢印部分NextのHTMLを変更
        }
    },
  
      {
        breakpoint: 972,//モニターの横幅が769px以下の見せ方
        settings: {
            slidesToShow: 2,//スライドを画面に2枚見せる
            slidesToScroll: 1,//1回のスクロールで2枚の写真を移動して見せる
            prevArrow: '<div class="slick-prev"></div>',//矢印部分PreviewのHTMLを変更
            nextArrow: '<div class="slick-next"></div>',//矢印部分NextのHTMLを変更
        }
    },
        {
        breakpoint: 769,//モニターの横幅が769px以下の見せ方
        settings: {
            slidesToShow: 1,//スライドを画面に2枚見せる
            slidesToScroll: 1,//1回のスクロールで2枚の写真を移動して見せる
            prevArrow: '<div class="slick-prev"></div>',//矢印部分PreviewのHTMLを変更
            nextArrow: '<div class="slick-next"></div>',//矢印部分NextのHTMLを変更
        }
    },
  
  ]
  });
  
  
  // 二番目のスライダーの設定
  
  $('.al_slider').slick({
  
  
  slidesToShow: 2,//スライドを画面に3枚見せる
  slidesToScroll: 1,//1回のスクロールで3枚の写真を移動して見せる
  centerMode: false,
  variableWidth: true,
  
  prevArrow: '<div class="slick-prev"></div>',//矢印部分PreviewのHTMLを変更
  nextArrow: '<div class="slick-next"></div>',//矢印部分NextのHTMLを変更
  
  
  
  responsive: [
      {
      breakpoint: 992,//モニターの横幅が769px以下の見せ方
      settings: {
          slidesToShow: 1,//スライドを画面に2枚見せる
          slidesToScroll: 1,//1回のスクロールで2枚の写真を移動して見せる
          centerMode: true,
        centerPadding: '40px',
          prevArrow: '<div class="slick-prev"></div>',//矢印部分PreviewのHTMLを変更
          nextArrow: '<div class="slick-next"></div>',//矢印部分NextのHTMLを変更
      }
  },
  
  ]
  });
  
  
  // swiperの設定

  function initSwiper() {
  
  const swiper = document.querySelector('.mySwiper');
  if (swiper) {
  
  new Swiper(swiper, {
    loop: true,
    slidesPerGroup: 2, //2枚ずつスライド
    slidesPerView: 2,
    spaceBetween: 70,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      1200: {
        slidesPerView: 2,
        spaceBetween: 70,
      },
      990: {
        slidesPerView: 2,
        spaceBetween: 70,
      },
      750: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      500: {
        slidesPerGroup: 1, //2枚ずつスライド
        slidesPerView: 1,
        spaceBetween: 50,
      },
      0: {
        slidesPerGroup: 1, //2枚ずつスライド
        slidesPerView: 1,
        spaceBetween: 50,
      },
    }
  });
};
  };

  document.addEventListener('DOMContentLoaded', initSwiper);
  