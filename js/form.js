// お問い合わせフォーム内容をSSGformへ送信
const form = document.getElementById('form');

form.addEventListener('submit', async(e) => {
    e.preventDefault();
    const formData = new FormData(form);
    try {
        const response = await fetch('https://ssgform.com/s/A1w5gS2qPkuc', {
            method: 'POST',
            body: formData,
        });
        if (!response.ok) {
            throw new Error('送信に失敗しました。');
        }
        window.location.href = './thanks.html';
        } catch (e) {
            console.error(e);
        }
})