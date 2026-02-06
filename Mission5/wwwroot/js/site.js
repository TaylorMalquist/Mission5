// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

$(document).ready(function () {

    $("#calculateBtn").click(function () {

        let hours = $("#hours").val();
        let rate = $("#rate").val();

        // Clear previous error
        $("#error").text("");

        // Validation
        if (hours === "" || hours <= 0) {
            $("#error").text("Please enter a positive number of hours.");
            $("#total").val("");
            return;
        }

        // Calculate total
        let total = hours * rate;

        // Display result
        $("#total").val(total.toFixed(2));
    });

});

