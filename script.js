document.addEventListener('DOMContentLoaded', function () {
    var colorInput = document.getElementById('color-input');
    var applyButton = document.getElementById('apply-btn');
    var resetButton = document.getElementById('reset-btn');
    var box = document.getElementById('box');

    if (!colorInput || !applyButton || !resetButton || !box) {
        console.error('Homepage load error: required elements are missing.');
        return;
    }

    applyButton.addEventListener('click', function () {
        box.style.backgroundColor = colorInput.value;
    });

    resetButton.addEventListener('click', function () {
        colorInput.value = '';
        box.style.backgroundColor = '#ddd';
    });
});
