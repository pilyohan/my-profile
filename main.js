// 자기소개 입력 안내와 글자 수
const introBox = document.querySelector('textarea#intro');
if (introBox) {
    const count = document.querySelector('#count');
    function showCount() {
        count.textContent = introBox.value.length + ' / 200자';
    }
    introBox.addEventListener('input', showCount);
    introBox.addEventListener('focus', () => {
        count.textContent = '취미나 관심 분야를 적어 보세요.  ·  ' + introBox.value.length + ' / 200자';
    });
    introBox.addEventListener('blur', showCount);
}

// 기기의 메일 앱에서 문의 초안을 연다.
const inquiry = document.querySelector('#contactForm');
if (inquiry) {
    const result = document.querySelector('#result');
    const manual = document.querySelector('#manualCopy');
    const recipient = document.querySelector('#recipient').getAttribute('href');
    const value = key => inquiry.elements.namedItem(key).value.trim();
    function draft() {
        for (const field of inquiry.querySelectorAll('[required]')) {
            field.setCustomValidity(field.value.trim() ? '' : '내용을 입력해 주세요.');
        }
        if (!inquiry.reportValidity()) return null;
        return {
            subject: value('subject'),
            body: ['이름: ' + value('sender'), '회신 이메일: ' + value('reply'), '', value('message')].join('\r\n')
        };
    }
    inquiry.addEventListener('input', event => {
        event.target.setCustomValidity('');
        result.textContent = '';
        manual.value = '';
        manual.hidden = true;
    });
    inquiry.addEventListener('submit', event => {
        event.preventDefault();
        const mail = draft();
        if (!mail) return;
        result.textContent = '메일 앱에서 보내기를 눌러야 전송됩니다. 앱이 열리지 않으면 문의 내용을 복사해 직접 보내 주세요.';
        location.href = recipient + '?subject=' + encodeURIComponent(mail.subject) + '&body=' + encodeURIComponent(mail.body);
    });
    document.querySelector('#copyInquiry').addEventListener('click', async () => {
        const mail = draft();
        if (!mail) return;
        const text = '제목: ' + mail.subject + '\r\n' + mail.body;
        try {
            await navigator.clipboard.writeText(text);
            result.textContent = '문의 내용을 복사했습니다. 메일에 붙여 넣어 보내 주세요.';
        } catch {
            manual.hidden = false;
            manual.value = text;
            manual.select();
            result.textContent = '아래 글을 선택해 복사해 주세요.';
        }
    });
}


// 오디오가 준비되면 기본 컨트롤을 파형 플레이어로 전환
const bgm = document.querySelector('.hero audio');
if (bgm) {
    const player = document.querySelector('.player');
    const play = player.querySelector('button');
    const [seek, volume] = player.querySelectorAll('input');
    const bars = player.querySelector('.bars');
    for (let i = 0; i < 42; i++) {
        const line = document.createElement('i');
        line.style.height = (15 + 80 * Math.abs(Math.sin(i * 2.1) * Math.sin(i * .18))) + '%';
        bars.append(line);
    }
    function clock(seconds) {
        return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
    }
    function updatePlayer() {
        if (!Number.isFinite(bgm.duration) || !bgm.duration) return;
        bgm.controls = false;
        player.hidden = false;
        play.textContent = bgm.paused ? '▶' : 'Ⅱ';
        play.setAttribute('aria-label', bgm.paused ? '배경음악 재생' : '배경음악 일시정지');
        seek.value = bgm.currentTime / bgm.duration * 100;
        Array.from(bars.children).forEach((bar, i) => { bar.style.backgroundColor = i < seek.value * .42 ? '#fff' : '#c790f6'; });
        player.querySelector('output').textContent = clock(bgm.currentTime) + ' / ' + clock(bgm.duration);
    }
    for (const event of ['loadedmetadata','play','pause','timeupdate']) bgm.addEventListener(event, updatePlayer);
    play.onclick = () => bgm.paused ? bgm.play().catch(() => {player.hidden = true; bgm.controls = true;}) : bgm.pause();
    seek.oninput = () => { bgm.currentTime = seek.value * bgm.duration / 100; };
    volume.oninput = () => { bgm.volume = volume.value; };
    updatePlayer();
}
