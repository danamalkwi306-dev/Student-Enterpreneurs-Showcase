function setupShowMore(buttonId, infoId) {

    var button = document.getElementById(buttonId);
    var info = document.getElementById(infoId);

    if (button && info) {

        button.addEventListener("click", function () {

            if (info.style.display === "none") {

                info.style.display = "block";
                button.textContent = "Show Less";

            } else {

                info.style.display = "none";
                button.textContent = "Show More";

            }

        });

    }

}

setupShowMore("showButton", "moreInfo");
setupShowMore("showButtonB", "moreInfoB");
setupShowMore("showButtonC", "moreInfoC");