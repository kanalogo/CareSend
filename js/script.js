


// アコーディオンの設定


  $('.circle_btn').on('click',function(){
    $(this).toggleClass('is_active');
    $('.bg_gray').toggleClass('is_active');
    $('.float_navMenu').toggleClass('is_active');
  });

  $('.acordion_list dt').click(function() {
    $('.acordion_list dt').removeClass('current');
   if( $(this).hasClass('open_btn')) {
    $('.acordion_list dt').removeClass('open_btn');
    $(this).next().slideUp(200);
   } else {
    $('.acordion_list dt').removeClass('open_btn');
    $('.acordion_list dt').next().slideUp(200);
      $(this).addClass('open_btn');
      $(this).next().slideDown(200);
      $(this).addClass('current');
   }
      
     
  });


  function initHamburger() {
    const $button = $('.js-hamburger');
    const $nav = $('.js-drawer');
  
    $button.on('click', function () {
      const isOpen = $button.attr('aria-expanded') === 'true';
  
      $button.attr('aria-expanded', !isOpen);
      $button.toggleClass('is-open', !isOpen);
      $nav.toggleClass('is-open', !isOpen);
      $('body').toggleClass('is-fixed', !isOpen);
    });
  
    $('.js-drawer a').on('click', function () {
      $button.attr('aria-expanded', false).removeClass('is-open');
      $nav.removeClass('is-open');
      $('body').removeClass('is-fixed');
    });
  }
// フォームの設定

document.addEventListener('DOMContentLoaded', initHamburger);

  $(document).ready(function () {

    const $submitBtn = $('#JS-submit');
    const $submitBtn2 = $('#JS-submit2')
    $('.form input,.form textarea').on('change', function () {
      if (
        $('.form input[type="text"]').val() !== "" &&
        $('.form input[type="email"]').val() !== "" &&
        $('.form input[type="tel"]').val() !== "" 
        
      ) {
        $submitBtn.prop('disabled', false);
        $submitBtn.css('background-color', '#4282B8');
        $submitBtn.css('cursor', 'pointer');
        $submitBtn2.prop('disabled', false);
        $submitBtn2.css('background-color', '#4282B8');
        $submitBtn2.prop('disabled', false);
        $submitBtn2.css('cursor', 'pointer');
  
      } else {
        $submitBtn.prop('disabled', true);
        $submitBtn.css('background-color', '#ccc');
        $submitBtn2.prop('disabled', true);
        $submitBtn2.css('background-color', '#ccc');

      }
    });
  
  });


  $('#JS-submit').on('click',function(event) {
    event.preventDefault(); // フォームのデフォルト送信を防ぐ
    $(this).hide();
    $('.form-hide').addClass('complete');
  });

  $('#JS-submit2').on('click',function(event) {
    event.preventDefault(); // フォームのデフォルト送信を防ぐ
    $(this).hide();
    $('.form-hide').addClass('complete');
  });



// ふわっと出現するの設定


$(window).on('load' ,function () {

  $('#header').addClass('fadein');//クラス名が付与
  $('.main').addClass('fadein2');//クラス名が付与
 

  setTimeout(function () {
    $('.catch_list').addClass('fadein');//クラス名が付与//時間を遅らせて動かしたいソースコードを記述する
 }, 500);//この場合1秒後

 setTimeout(function () {
  $('.c-slider').addClass('fadein');//クラス名が付与//時間を遅らせて動かしたいソースコードを記述する
}, 460);//この場合1秒後
setTimeout(function () {
  $('.first_section').addClass('fadein');//クラス名が付与//時間を遅らせて動かしたいソースコードを記述する
}, 500);//この場合1秒後

$('#word').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadeUp');//クラス名が付与
  } 
});

$('#feature').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadeUp');//クラス名が付与
  } 
});

$('.banner').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadein3');//クラス名が付与
    
  } 
});

$('#content').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadeUp');//クラス名が付与
  } 
});

$('.bg_gray').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).removeClass('fadein');//クラス名が付与
    $(this).addClass('fadein');//クラス名が付与
  } 
});

$('#price').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadeUp');//クラス名が付与
  } 
});

$('.card_list').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadeUp');//クラス名が付与
  } 
});


$('#request').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadeUp');//クラス名が付与
  } 
});




$('.bt_main').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadein2');//クラス名が付与
  } 
});

$('footer').on('inview', function(event, isInView) {
  if (isInView) {//表示領域に入った時
    $(this).addClass('fadein3');//クラス名が付与
  } 
});


});

