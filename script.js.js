// HTML에서 버튼과 제목 요소를 가져옵니다.
const changeBtn = document.getElementById('changeBtn');
const title = document.getElementById('title');

// 랜덤한 RGB 색상을 생성하는 함수
function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// 버튼 클릭 이벤트 리스너 추가
changeBtn.addEventListener('click', () => {
    // 1. body의 배경색을 랜덤 색상으로 변경
    const newColor = getRandomColor();
    document.body.style.backgroundColor = newColor;
    
    // 2. 제목 텍스트 변경
    title.innerText = "멋지네요! ✨";
    title.style.color = newColor;
});