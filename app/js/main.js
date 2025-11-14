var global_function={
	init: function() {
		global_function.show_menu_mb();
		if(window.innerWidth<=767) {
			var track=$('.list-number');
			track.append(track.html());
			var totalWidth=track[0].scrollWidth/2;
			track.css('--scroll-width',`${totalWidth}px`);
		}
	},
	show_menu_mb: function() {
		var btn_menu=jQuery('.btn-menu-mb');
		var btn_menu_dropdown=jQuery('.dropdown-toggle');
		if(btn_menu.length>0) {
			btn_menu.on('click',function() {
				jQuery('.menu-header').toggleClass('show-menu');
				return false;
			});
		}
		if(btn_menu_dropdown.length>0) {
			jQuery('.nav-item').on('click',function() {
				jQuery('.dropdown-menu').removeClass('show');
			});
			btn_menu_dropdown.on('click',function() {
				jQuery(this).closest('.nav-item').find('.dropdown-menu').toggleClass('show');
				return false;
			});
		}
	}
}
var slider_function={
	init: function() {
		slider_function.home_reviews();
	},
	home_reviews: function() {
		var list_slide=jQuery('.list-reviews'),
			item=jQuery('.list-reviews .item');
		if(list_slide.length>0&&item.length>1) {
			list_slide.slick({
				dots: false,
				arrow: true,
				speed: 1000,
				//autoplay: true,
				autoplaySpeed: 3000,
				slidesToShow: 1,
				slidesToScroll: 1,
				responsive: [
					{
						breakpoint: 575,
						settings: {
							slidesToShow: 1,
							slidesToScroll: 1,
							infinite: true,
							dots: false,
							centerMode: false,
							arrows: false,
						},
					},
				],
			});
		} else {
			list_slide.slick({
				slidesToShow: 1,
				slidesToScroll: 1,
				mobileFirst: true,
				arrows: false,
				dots: false,
				responsive: [
					{
						breakpoint: 575,
						settings: "unslick",
					},
				],
			});
		}
	}
}
jQuery(document).ready(function() {
	global_function.init();
	slider_function.init();
});

