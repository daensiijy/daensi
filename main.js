
const constellations = [
    {
        name: "양자리 (Aries)",
        image: "https://www.allthesky.com/constellations/aries/constellation.jpg",
        description: "양자리는 황도 12궁의 첫 번째 별자리입니다. 그리스 신화에 나오는 황금 양에서 유래되었습니다."
    },
    {
        name: "황소자리 (Taurus)",
        image: "https://www.allthesky.com/constellations/taurus/constellation.jpg",
        description: "황소자리는 황도 12궁의 두 번째 별자리입니다. 제우스가 에우로페를 납치하기 위해 변신한 황소의 모습이라고 합니다."
    },
    {
        name: "쌍둥이자리 (Gemini)",
        image: "https://www.astronomytrek.com/wp-content/uploads/2017/11/Gemini-Constellation.jpg",
        description: "쌍둥이자리는 황도 12궁의 세 번째 별자리입니다. 카스토르와 폴룩스라는 두 형제의 우애를 기리기 위해 만들어진 별자리입니다."
    },
    {
        name: "게자리 (Cancer)",
        image: "https://www.allthesky.com/constellations/cancer/constellation.jpg",
        description: "게자리는 황도 12궁의 네 번째 별자리입니다. 헤라클레스의 발에 밟혀 죽은 게를 불쌍히 여겨 하늘의 별자리로 만들었다고 합니다."
    },
    {
        name: "사자자리 (Leo)",
        image: "https://www.allthesky.com/constellations/leo/constellation.jpg",
        description: "사자자리는 황도 12궁의 다섯 번째 별자리입니다. 헤라클레스에게 죽은 네메아의 사자의 모습이라고 합니다."
    },
    {
        name: "처녀자리 (Virgo)",
        image: "https://www.allthesky.com/constellations/virgo/constellation.jpg",
        description: "처녀자리는 황도 12궁의 여섯 번째 별자리입니다. 정의의 여신 아스트라이아의 모습이라고 합니다."
    },
    {
        name: "천칭자리 (Libra)",
        image: "https://www.allthesky.com/constellations/libra/constellation.jpg",
        description: "천칭자리는 황도 12궁의 일곱 번째 별자리입니다. 정의의 여신 아스트라이아가 들고 다니던 정의의 저울이라고 합니다."
    },
    {
        name: "전갈자리 (Scorpio)",
        image: "https://www.allthesky.com/constellations/scorpius/constellation.jpg",
        description: "전갈자리는 황도 12궁의 여덟 번째 별자리입니다. 오리온을 죽인 전갈의 모습이라고 합니다."
    },
    {
        name: "사수자리 (Sagittarius)",
        image: "https://www.allthesky.com/constellations/sagittarius/constellation.jpg",
        description: "사수자리는 황도 12궁의 아홉 번째 별자리입니다. 반인반마의 켄타우로스인 케이론의 모습이라고 합니다."
    },
    {
        name: "염소자리 (Capricorn)",
        image: "https://www.allthesky.com/constellations/capricornus/constellation.jpg",
        description: "염소자리는 황도 12궁의 열 번째 별자리입니다. 목신 판이 변신한 모습이라고 합니다."
    },
    {
        name: "물병자리 (Aquarius)",
        image: "https://www.allthesky.com/constellations/aquarius/constellation.jpg",
        description: "물병자리는 황도 12궁의 열한 번째 별자리입니다. 신들에게 술을 따르던 가니메데의 모습이라고 합니다."
    },
    {
        name: "물고기자리 (Pisces)",
        image: "https://www.allthesky.com/constellations/pisces/constellation.jpg",
        description: "물고기자리는 황도 12궁의 마지막 별자리입니다. 아프로디테와 에로스가 변신한 물고기의 모습이라고 합니다."
    }
];

const selector = document.getElementById("constellation-selector");
const nameElement = document.getElementById("constellation-name");
const imageElement = document.getElementById("constellation-image");
const descriptionElement = document.getElementById("constellation-description");

function populateSelector() {
    console.log("별자리 목록을 채웁니다.");
    constellations.forEach((constellation, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = constellation.name;
        selector.appendChild(option);
    });
    console.log("별자리 목록 채우기 완료.");
}

function showConstellation(index) {
    console.log(`별자리 정보를 표시합니다: ${constellations[index].name}`);
    const constellation = constellations[index];
    nameElement.textContent = constellation.name;
    imageElement.src = constellation.image;
    imageElement.alt = constellation.name;
    descriptionElement.textContent = constellation.description;
    console.log("별자리 정보 표시 완료.");
}

selector.addEventListener("change", (event) => {
    if (event.target.value) {
        console.log(`선택된 별자리 인덱스: ${event.target.value}`);
        showConstellation(event.target.value);
    }
});

populateSelector();
