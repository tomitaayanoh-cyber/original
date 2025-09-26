$(function () {
  /*ハンバーガーメニュー*/
  $(".toggle_btn, #mask, #nav a").on("click", function () {

    ($("header").toggleClass("open"));
  });

  /*item*/
  $(".slide-items").slick({
    arrows: false,
    centerMode: true,
    centerPadding: "50px",
    slidesToShow: 5,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 800,
        settings: {
          centerPadding: "30px",
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 600,
        settings: {
          centerPadding: "10px",
          slidesToShow: 3,
        },
      },
    ],
  });


  /*pagetop*/

  let pagetop = $(".page-top");
  pagetop.hide();


  $(window).scroll(function () {
    if ($(this).scrollTop() > 700) {
      pagetop.fadeIn();
    } else {
      pagetop.fadeOut();
    }
  });

  pagetop.click(function () {
    $("body,html").animate({ scrollTop: 0 }, 500);

    return false;
  });
});