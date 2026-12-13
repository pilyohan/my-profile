
        // 체크박스
        const allAgree = document.getElementById("allAgree");
        const requiredAgree = document.getElementById("requiredAgree");
        const optionalAgree = document.getElementById("optionalAgree");

        // 약관 보기
        const privacyDetails = document.getElementById("privacyDetails");
        const privacyContent = document.getElementById("privacyContent");

        // 보기 클릭 시 약관 내용 표시
        privacyDetails.addEventListener("toggle", function() {
            privacyContent.style.display =
                privacyDetails.open ? "block" : "none";
        });

        // 전체 동의
        allAgree.addEventListener("change", function() {
            requiredAgree.checked = allAgree.checked;
            optionalAgree.checked = allAgree.checked;
        });

        // 개별 동의
        function updateAllAgree() {
            allAgree.checked =
                requiredAgree.checked && optionalAgree.checked;
        }

        requiredAgree.addEventListener("change", updateAllAgree);
        optionalAgree.addEventListener("change", updateAllAgree);

        // 필수 약관 동의 후에만 다음 단계로 이동
        requiredAgree.addEventListener("invalid", function() {
            requiredAgree.setCustomValidity("나의 프로필 이용약관에 동의해주세요.");
        });
        document.getElementById("termsForm").addEventListener("change", function() {
            requiredAgree.setCustomValidity("");
        });
        document.getElementById("termsForm").addEventListener("submit", function(event) {
            event.preventDefault();
            location.href = "signup_step2.html";
        });
