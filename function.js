$(document).ready(function() {

    
    $('.header-col-1').on('click', function() {
        $('.sidebar').css('width', '350px');
        
    });

    
    $('.close-btn').on('click', function() {
        $('.sidebar').css('width', '0px');
    });

});