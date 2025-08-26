$(document).ready(function(){

        $('.rolling').marquee({
        duration: 20000, // 속도
        gap: 10, // 간격
        delayBeforeStart: 500, // 시작 delay값
        direction: 'left', // 방향
        duplicated: true, // 선택 영역 복제
        pauseOnHover: true, // hover시 일시중지 여부
        startVisible: true,
    });

    var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3.2,
      spaceBetween: 20,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
          360: {
            slidesPerView: 1.2,  //브라우저가 768보다 클 때
            spaceBetween: 20,
          },
          780: {
            slidesPerView: 2,  //브라우저가 768보다 클 때
            spaceBetween: 20,
          },
          880: {
            slidesPerView: 1.8,  //브라우저가 880보다 클 때
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 2.8,  //브라우저가 1024보다 클 때
            spaceBetween: 20,
          },
        },
    });//swiper

    //sec3번 반응형 구현

    function updateVisibleItems(){
      const items = document.querySelectorAll('.sec3-container li');
      const width = window.innerWidth;
      let showCount = 8;// 기본

      if(width <= 1280 && width > 768) {
        showCount = 4;
      } else if(width <= 768){
        showCount = 4;
      }

      items.forEach((item, index) => {
        if(index < showCount) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none'
        }
      });
    }

    window.addEventListener('load', updateVisibleItems); //페이지가 처음 로드 될때
    window.addEventListener('resize', updateVisibleItems); //창크기 리사이즈



    //시즌세일

    const tabButtons = document.querySelectorAll('.category-tab button');
    const productLists = document.querySelectorAll('.product-list');

    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const selected = button.dataset.category;

        //버튼상태
        tabButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        //리스트 변경
        productLists.forEach(list => {
          if (list.dataset.category === selected) {
            list.classList.remove('hidden');
          } else {
            list.classList.add('hidden');
          }
        });
      });
      
    });






});//end