// ?꾩뿭 蹂??let startDate = null;
let endDate = null;
let isSelectingStartDate = true;

// DOM ?붿냼??const selectStartDateBtn = document.getElementById('selectStartDate');
const selectEndDateBtn = document.getElementById('selectEndDate');
const calculateButton = document.getElementById('calculateButton');
const resultCard = document.getElementById('resultCard');
const resultText = document.getElementById('resultText');
const resultDetails = document.getElementById('resultDetails');
const startDateDisplay = document.getElementById('startDateDisplay');
const endDateDisplay = document.getElementById('endDateDisplay');

// 紐⑤떖 ?붿냼??const dateModal = document.getElementById('dateModal');
const modalTitle = document.getElementById('modalTitle');
const dateInput = document.getElementById('dateInput');
const closeModal = document.getElementById('closeModal');
const confirmDate = document.getElementById('confirmDate');
const cancelDate = document.getElementById('cancelDate');

// 珥덇린??document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    // ?ㅻ뒛 ?좎쭨瑜?湲곕낯媛믪쑝濡??ㅼ젙
    startDate = new Date();
    updateStartDateDisplay();
    
    // ?ㅻ뒛 ?좎쭨瑜?date input??理쒖냼媛믪쑝濡??ㅼ젙
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}

function setupEventListeners() {
    // ?좎쭨 ?좏깮 踰꾪듉??    selectStartDateBtn.addEventListener('click', () => openDateModal(true));
    selectEndDateBtn.addEventListener('click', () => openDateModal(false));
    
    // 怨꾩궛 踰꾪듉
    calculateButton.addEventListener('click', calculateWorkDays);
    
    // 紐⑤떖 愿??    closeModal.addEventListener('click', closeDateModal);
    cancelDate.addEventListener('click', closeDateModal);
    confirmDate.addEventListener('click', confirmDateSelection);
    
    // 紐⑤떖 諛곌꼍 ?대┃?쇰줈 ?リ린
    dateModal.addEventListener('click', (e) => {
        if (e.target === dateModal) {
            closeDateModal();
        }
    });
    
    // ESC ?ㅻ줈 紐⑤떖 ?リ린
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !dateModal.classList.contains('hidden')) {
            closeDateModal();
        }
    });
}

function openDateModal(isStart) {
    isSelectingStartDate = isStart;
    
    if (isStart) {
        modalTitle.textContent = '湲곗????좏깮';
        dateInput.value = startDate ? formatDateForInput(startDate) : '';
    } else {
        modalTitle.textContent = '紐⑺몴???좏깮';
        dateInput.value = endDate ? formatDateForInput(endDate) : '';
    }
    
    dateModal.classList.remove('hidden');
    dateInput.focus();
}

function closeDateModal() {
    dateModal.classList.add('hidden');
}

function confirmDateSelection() {
    const selectedDate = new Date(dateInput.value);
    
    if (isNaN(selectedDate.getTime())) {
        alert('?щ컮瑜??좎쭨瑜??좏깮?댁＜?몄슂.');
        return;
    }
    
    if (isSelectingStartDate) {
        startDate = selectedDate;
        updateStartDateDisplay();
    } else {
        endDate = selectedDate;
        updateEndDateDisplay();
    }
    
    closeDateModal();
}

function updateStartDateDisplay() {
    if (startDate) {
        startDateDisplay.textContent = formatDateKorean(startDate);
        startDateDisplay.style.display = 'flex';
    }
}

function updateEndDateDisplay() {
    if (endDate) {
        endDateDisplay.textContent = formatDateKorean(endDate);
        endDateDisplay.style.display = 'flex';
    }
}

function calculateWorkDays() {
    if (!startDate || !endDate) {
        alert('湲곗??쇨낵 紐⑺몴?쇱쓣 紐⑤몢 ?좏깮?댁＜?몄슂.');
        return;
    }
    
    if (startDate > endDate) {
        alert('湲곗??쇱? 紐⑺몴?쇰낫???댁쟾?댁뼱???⑸땲??');
        return;
    }
    
    const workDays = calculateWorkDaysBetween(startDate, endDate);
    const totalDays = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
    const weekends = totalDays - workDays;
    
    // 寃곌낵 ?쒖떆
    resultText.textContent = ${workDays}??;
    resultDetails.innerHTML = 
        <div>?뱟 珥?湲곌컙: ??/div>
        <div>?룫 洹쇰Т?? ??/div>
        <div>?룚截?二쇰쭚: ??/div>
    ;
    
    // 寃곌낵 移대뱶 ?쒖떆
    resultCard.classList.remove('hidden');
    
    // 寃곌낵 移대뱶濡??ㅽ겕濡?    resultCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function calculateWorkDaysBetween(startDate, endDate) {
    let workDays = 0;
    const currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
        const dayOfWeek = currentDate.getDay();
        // ?좎슂??6)怨??쇱슂??0)???꾨땶 寃쎌슦留?移댁슫??        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
            workDays++;
        }
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return workDays;
}

function formatDateKorean(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const dayNames = ['??, '??, '??, '??, '紐?, '湲?, '??];
    const dayName = dayNames[date.getDay()];
    
    return ${year}??????();
}

function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return ${year}--;
}

// PWA ?ㅼ튂 愿??let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // ?ㅼ튂 踰꾪듉 ?쒖떆 (?좏깮?ы빆)
    showInstallButton();
});

function showInstallButton() {
    // ?ㅼ튂 踰꾪듉???숈쟻?쇰줈 異붽??????덉뒿?덈떎
    console.log('?깆쓣 ?ㅼ튂?????덉뒿?덈떎!');
}

// ?쒕퉬???뚯빱 ?깅줉 (PWA??
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
