$(function() {

/*
  $(window).on('scroll resize',
    function() { $('#footer').css({height: $(window).height()+'px'}); }
  );
  */
  
  
	// messages de seenthis sur ce tag : la section reste cachée s'il n'y en a pas
	if (typeof load_seenthis != 'undefined') $('#seenthis').load(load_seenthis, function () {
		if ($(this).children().length) $(this).prop('hidden', false);
	});

  $('.content a').filter(function() { return $('img', this).size(); }).addClass('aimg');

  // resize embedded videos
  $('article').fitVids();

});