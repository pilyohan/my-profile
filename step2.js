
        // 회원정보 입력 폼
        const signupForm =
            document.getElementById("signupForm");

        // 다음 단계 버튼 클릭 시
        signupForm.addEventListener("submit", function(event) {

            // 실제 서버 전송 방지
            event.preventDefault();

            // 비밀번호 확인
            const password =
                document.getElementById("password").value;

            const passwordConfirm =
                document.getElementById("passwordConfirm").value;

            // 비밀번호가 다르면 안내
            if (password !== passwordConfirm) {
                alert("비밀번호가 일치하지 않습니다.");
                return;
            }

            // 3단계로 이동
            location.href = "signup_step3.html";
        });
    