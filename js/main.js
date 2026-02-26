$(function () {
  /*=================================================
  スムーススクロール
  ===================================================*/
  // ページ内のリンクをクリックした時に動作する
  $('a[href^="#"]').click(function () {
    // クリックしたaタグのリンクを取得
    let href = $(this).attr("href");
    // ジャンプ先のid名をセット hrefの中身が#もしくは空欄なら,htmlタグをセット
    let target = $(href == "#" || href == "" ? "html" : href);

    let headerHeight = $('header').outerHeight();
    let extraSpace = 20;

    // ページトップからジャンプ先の要素までの距離を取得
    let position = target.offset().top - headerHeight - extraSpace;
    // animateでスムーススクロールを行う   ページトップからpositionだけスクロールする
    // 600はスクロール速度で単位はミリ秒  swingはイージングのひとつ
    $("html, body").animate({ scrollTop: position }, 600, "swing");
    // urlが変化しないようにfalseを返す
    return false; 
  });

    $(".hamburger").on("click", function () {
      $("header").toggleClass("open"); 
    });

    // #maskのエリアをクリックした時にメニューを閉じる
    $("#mask").on("click", function () {
      $("header").removeClass("open");
    });

    // リンクをクリックした時にメニューを閉じる
    $("#navi a").on("click", function () {
      $("header").removeClass("open");
    });
});