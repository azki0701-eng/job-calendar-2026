const calendar = document.getElementById("calendar");
const monthTitle = document.getElementById("monthTitle");
const selectedDateText = document.getElementById("selectedDate");
const scheduleInput = document.getElementById("schedule");
const diaryInput = document.getElementById("diary");

const modal = document.getElementById("modal");
const modalDate = document.getElementById("modalDate");
const modalSchedule = document.getElementById("modalSchedule");
const modalDiary = document.getElementById("modalDiary");

const year = 2026;
const monthNames = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

let currentMonth = 0;
let selectedKey = null;

function openModal() {
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
}

function createMonths() {
  for (let m = 0; m < 12; m++) {
    const monthDiv = document.createElement("div");
    monthDiv.className = "month";

    const weekRow = document.createElement("div");
    weekRow.className = "weekdays";
    weekdays.forEach(w => {
      const d = document.createElement("div");
      d.textContent = w;
      weekRow.appendChild(d);
    });
    monthDiv.appendChild(weekRow);

    const daysGrid = document.createElement("div");
    daysGrid.className = "days";

    const firstDay = new Date(year, m, 1).getDay();
    const lastDate = new Date(year, m + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      daysGrid.appendChild(document.createElement("div"));
    }

    for (let d = 1; d <= lastDate; d++) {
      const day = document.createElement("div");
      day.className = "day";
      day.textContent = d;

      const key = `${year}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

      if (localStorage.getItem(key)) {
        day.classList.add("has-data");
      }

      day.onclick = () => openDate(key);

      daysGrid.appendChild(day);
    }

    monthDiv.appendChild(daysGrid);
    calendar.appendChild(monthDiv);
  }
}

function updateSlide() {
  calendar.style.transform = `translateX(-${currentMonth * 100}%)`;
  monthTitle.textContent = `${year}年 ${monthNames[currentMonth]}`;
}

function openDate(key) {
  selectedKey = key;
  selectedDateText.textContent = key;

  const data = JSON.parse(localStorage.getItem(key));

  // まず編集欄を更新
  scheduleInput.value = data?.schedule || "";
  diaryInput.value = data?.diary || "";


  if (data && (data.schedule?.trim() || data.diary?.trim())) {
    modalDate.textContent = key;
    modalSchedule.textContent = "📌 予定： " + (data.schedule || "なし");
    modalDiary.textContent = "📖 日記： " + (data.diary || "");
    openModal();
  }
}

document.getElementById("prev").onclick = () => {
  if (currentMonth > 0) {
    currentMonth--;
    updateSlide();
  }
};

document.getElementById("next").onclick = () => {
  if (currentMonth < 11) {
    currentMonth++;
    updateSlide();
  }
};

document.getElementById("save").onclick = () => {
  if (!selectedKey) return alert("日付を選択してください");

  localStorage.setItem(selectedKey, JSON.stringify({
    schedule: scheduleInput.value,
    diary: diaryInput.value
  }));


  document.querySelectorAll(".day").forEach(day => {
    const d = day.textContent?.padStart(2, "0");
    if (selectedKey.endsWith(d)) {
      day.classList.add("has-data");
    }
  });

  alert("保存しました ✅");
};

document.getElementById("closeModal").onclick = () => {
  modal.classList.add("hidden");
};

createMonths();
updateSlide();
``
document.getElementById("closeModal").onclick = closeModal;
``
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}