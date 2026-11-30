// KBO FAN ZONE 메인 페이지 기능

const teamContainer = document.querySelector(".team-container");

if (teamContainer) {

    // 검색창 생성
    const searchInput = document.createElement("input");

    searchInput.type = "text";
    searchInput.id = "team-search";
    searchInput.placeholder = "구단 이름을 검색하세요.";

    searchInput.style.width = "100%";
    searchInput.style.maxWidth = "400px";
    searchInput.style.padding = "15px";
    searchInput.style.marginBottom = "30px";
    searchInput.style.borderRadius = "8px";
    searchInput.style.border = "1px solid #53657a";
    searchInput.style.background = "#1c293a";
    searchInput.style.color = "white";
    searchInput.style.fontSize = "16px";

    // 검색창을 구단 카드 위에 추가
    teamContainer.parentNode.insertBefore(
        searchInput,
        teamContainer
    );

    // 검색 결과 없음 안내
    const noResult = document.createElement("p");

    noResult.textContent = "검색 결과가 없습니다.";
    noResult.style.display = "none";
    noResult.style.color = "#ff7777";
    noResult.style.marginTop = "20px";

    teamContainer.after(noResult);

    // 검색 기능
    searchInput.addEventListener("input", function () {

        const keyword = searchInput.value
            .trim()
            .toLowerCase();

        const teamCards = document.querySelectorAll(".team-card");

        let visibleCount = 0;

        teamCards.forEach(function (card) {

            const teamName = card.textContent.toLowerCase();

            if (teamName.includes(keyword)) {

                card.style.display = "";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });

        // 검색 결과가 없으면 안내 문구 표시
        if (visibleCount === 0) {

            noResult.style.display = "block";

        } else {

            noResult.style.display = "none";

        }

    });

}