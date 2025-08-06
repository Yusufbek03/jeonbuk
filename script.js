// Language switching functionality
let currentLanguage = 'uz';

// Make currentLanguage available globally
window.currentLanguage = currentLanguage;

// Function to switch language
function switchLanguage(lang) {
  currentLanguage = lang;
  window.currentLanguage = lang;
  
  // Update active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  
  // Update HTML lang attribute
  document.documentElement.lang = lang;
  
  // Translate all elements with data-translate attribute
  translatePage();
}

// Function to translate the page
function translatePage() {
  const elements = document.querySelectorAll('[data-translate]');
  elements.forEach(element => {
    const key = element.dataset.translate;
    const translation = getTranslation(key);
    if (translation) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        // Для input и textarea обновляем placeholder
        if (element.hasAttribute('placeholder')) {
          element.placeholder = translation;
        } else {
          element.textContent = translation;
        }
      } else if (element.tagName === 'OPTION') {
        element.textContent = translation;
      } else {
        element.textContent = translation;
      }
    }
  });
}

// Function to get translation
function getTranslation(key) {
  return translations[currentLanguage]?.[key] || key;
}

// Make getTranslation available globally
window.getTranslation = getTranslation;

// Initialize language switching
document.addEventListener('DOMContentLoaded', function() {
  // Add event listeners to language buttons
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      switchLanguage(lang);
    });
  });
  
  // Set initial language
  switchLanguage('uz');
});

// Telegram Bot настройки
const TELEGRAM_TOKEN = '8296795603:AAHwfo0GktxoDsFmq5Zo7gMf3x7IM7bUj10';
const TELEGRAM_CHAT_ID = '8154497279';

// Функция для отправки сообщений в Telegram
async function sendToTelegram(message) {
  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
  
  try {
    console.log('Отправка сообщения в Telegram...');
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML'
      })
    });
    
    const result = await response.json();
    
    if (!result.ok) {
      throw new Error(`Telegram API error: ${result.description}`);
    }
    
    return result;
    
  } catch (error) {
    console.error('Error sending to Telegram:', error);
    throw error;
  }
}

// Функция для показа уведомлений
function showNotification(message, type = 'info') {
  const existingNotifications = document.querySelectorAll('.notification');
  existingNotifications.forEach(notification => notification.remove());
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <span class="notification-message">${message}</span>
      <button class="notification-close">&times;</button>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  const closeBtn = notification.querySelector('.notification-close');
  closeBtn.addEventListener('click', () => {
    notification.remove();
  });
  
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 5000);
}

// Воспроизведение видео
function playVideo() {
  const videoUrl = 'https://www.youtube.com/watch?v=5plMHt19H2w';
  window.open(videoUrl, '_blank');
}

// Улучшенное мобильное меню
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const menu = document.querySelector('.menu');
const dropdowns = document.querySelectorAll('.dropdown');

if (mobileMenuBtn && menu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    menu.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  });
}

// Обработка dropdown в мобильном меню
dropdowns.forEach(dropdown => {
  const dropdownLink = dropdown.querySelector('a');
  const dropdownMenu = dropdown.querySelector('ul');
  
  if (dropdownLink && dropdownMenu) {
    dropdownLink.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        dropdown.classList.toggle('active');
        
        // Анимация для подменю
        if (dropdown.classList.contains('active')) {
          dropdownMenu.style.display = 'block';
          dropdownMenu.style.opacity = '0';
          dropdownMenu.style.transform = 'translateY(-10px)';
          
          setTimeout(() => {
            dropdownMenu.style.opacity = '1';
            dropdownMenu.style.transform = 'translateY(0)';
          }, 10);
        } else {
          dropdownMenu.style.opacity = '0';
          dropdownMenu.style.transform = 'translateY(-10px)';
          
          setTimeout(() => {
            dropdownMenu.style.display = 'none';
          }, 200);
        }
      }
    });
  }
});

// Закрытие меню при клике на ссылку
const menuLinks = document.querySelectorAll('.menu a:not(.dropdown > a)');
menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      mobileMenuBtn.classList.remove('active');
      menu.classList.remove('active');
      document.body.style.overflow = '';
      
      // Закрываем все dropdown
      dropdowns.forEach(dropdown => {
        dropdown.classList.remove('active');
        const dropdownMenu = dropdown.querySelector('ul');
        if (dropdownMenu) {
          dropdownMenu.style.display = 'none';
        }
      });
    }
  });
});

// Закрытие меню при клике вне его
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav') && !e.target.closest('.menu')) {
    mobileMenuBtn.classList.remove('active');
    menu.classList.remove('active');
    document.body.style.overflow = '';
    
    // Закрываем все dropdown
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('active');
      const dropdownMenu = dropdown.querySelector('ul');
      if (dropdownMenu) {
        dropdownMenu.style.display = 'none';
      }
    });
  }
});

// Закрытие меню при изменении размера окна
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    mobileMenuBtn.classList.remove('active');
    menu.classList.remove('active');
    document.body.style.overflow = '';
    
    // Сбрасываем стили dropdown
    dropdowns.forEach(dropdown => {
      dropdown.classList.remove('active');
      const dropdownMenu = dropdown.querySelector('ul');
      if (dropdownMenu) {
        dropdownMenu.style.display = '';
        dropdownMenu.style.opacity = '';
        dropdownMenu.style.transform = '';
      }
    });
  }
});

// Плавная прокрутка для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Анимация при скролле
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Наблюдение за элементами для анимации
document.querySelectorAll('.step, .course-card, .testimonial-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Добавляем CSS анимации
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .notification {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    max-width: 400px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    border-left: 4px solid #257cff;
    animation: slideIn 0.3s ease;
  }
  
  .notification-success {
    border-left-color: #4CAF50;
  }
  
  .notification-error {
    border-left-color: #f44336;
  }
  
  .notification-info {
    border-left-color: #2196F3;
  }
  
  .notification-content {
    padding: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .notification-message {
    flex: 1;
    margin-right: 12px;
  }
  
  .notification-close {
    background: none;
    border: none;
    font-size: 20px;
    cursor: pointer;
    color: #666;
    padding: 0;
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;
document.head.appendChild(style);

// Модальные окна для учителей
function openTeacherModal(teacherId) {
  const modal = document.getElementById('teacherModal');
  const modalContent = document.getElementById('modalContent');
  
  let teacherData = {};
  
  switch(teacherId) {
    case 'zafarjon':
      teacherData = {
        name: 'ZAFARJON MIRZABOEV',
        image: 'zafarbek.png',
        career: [
          getTranslation('teacher.zafarjon.career.1'),
          getTranslation('teacher.zafarjon.career.2'),
          getTranslation('teacher.zafarjon.career.3')
        ],
        topik: {
          level: getTranslation('teacher.zafarjon.topik.level'),
          listening: 100,
          reading: 96,
          writing: 72
        },
        duties: [
          getTranslation('teacher.zafarjon.duties.1'),
          getTranslation('teacher.zafarjon.duties.2'),
          getTranslation('teacher.zafarjon.duties.3'),
          getTranslation('teacher.zafarjon.duties.4'),
          getTranslation('teacher.zafarjon.duties.5')
        ]
      };
      break;
    case 'kamronbek':
      teacherData = {
        name: 'YO\'lCHIYEV KAMRONBEK',
        image: 'kamronbek.png',
        career: [
          getTranslation('teacher.kamronbek.career.1'),
          getTranslation('teacher.kamronbek.career.2'),
          getTranslation('teacher.kamronbek.career.3')
        ],
        topik: {
          level: getTranslation('teacher.kamronbek.topik.level'),
          listening: 80,
          reading: 60,
          writing: 71
        },
        duties: [
          getTranslation('teacher.kamronbek.duties.1')
        ]
      };
      break;
    case 'nurmuhamad':
      teacherData = {
        name: 'TOHIROV NURMUHAMMAD',
        image: 'nurmuhammad.png',
        career: [
          getTranslation('teacher.nurmuhamad.career.1'),
          getTranslation('teacher.nurmuhamad.career.2'),
          getTranslation('teacher.nurmuhamad.career.3')
        ],
        topik: {
          level: getTranslation('teacher.nurmuhamad.topik.level'),
          listening: 90,
          reading: 78,
          writing: 78
        },
        duties: [
          getTranslation('teacher.nurmuhamad.duties.1'),
          getTranslation('teacher.nurmuhamad.duties.2')
        ]
      };
      break;
  }
  
  modalContent.innerHTML = `
    <div class="teacher-modal-content">
      <div class="teacher-modal-header">
        <img src="${teacherData.image}" alt="${teacherData.name}" class="teacher-modal-img">
        <h2 class="teacher-modal-name">${teacherData.name}</h2>
      </div>
      <div class="teacher-info">
        <h4 data-translate="teacher.modal.career">${getTranslation('teacher.modal.career')}</h4>
        <ul>
          ${teacherData.career.map(item => `<li>${item}</li>`).join('')}
        </ul>
        <h4 data-translate="teacher.modal.topik">${getTranslation('teacher.modal.topik')}</h4>
        <div class="topik-score">
          <span class="score">${teacherData.topik.level}</span>
          <div class="topik-details">
            <div class="topik-item">
              <span class="label" data-translate="teacher.modal.listening">${getTranslation('teacher.modal.listening')}</span>
              <span class="score">${teacherData.topik.listening}</span>
            </div>
            <div class="topik-item">
              <span class="label" data-translate="teacher.modal.reading">${getTranslation('teacher.modal.reading')}</span>
              <span class="score">${teacherData.topik.reading}</span>
            </div>
            <div class="topik-item">
              <span class="label" data-translate="teacher.modal.writing">${getTranslation('teacher.modal.writing')}</span>
              <span class="score">${teacherData.topik.writing}</span>
            </div>
          </div>
        </div>
        <h4 data-translate="teacher.modal.duties">${getTranslation('teacher.modal.duties')}</h4>
        <ul>
          ${teacherData.duties.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeTeacherModal() {
  const modal = document.getElementById('teacherModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Модальные окна для регистрации на курсы
function openCourseModal(courseName) {
  const modal = document.getElementById('courseModal');
  const courseTypeSelect = document.getElementById('courseType');
  
  // Устанавливаем выбранный курс
  switch(courseName) {
    case 'TOPIK 1 tayyorlash':
      courseTypeSelect.value = 'topik1';
      break;
    case 'TOPIK 2 tayyorlash':
      courseTypeSelect.value = 'topik2';
      break;
    case 'Noldan boshlash':
      courseTypeSelect.value = 'beginner';
      break;
    case 'Individual darslar':
      courseTypeSelect.value = 'individual';
      break;
  }
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
  
  // Переводим содержимое модального окна после его открытия
  setTimeout(() => {
    translatePage();
  }, 100);
}

function closeCourseModal() {
  const modal = document.getElementById('courseModal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
  
  // Очищаем форму
  document.getElementById('courseRegistrationForm').reset();
}

// Закрытие модального окна при клике вне его
window.onclick = function(event) {
  const teacherModal = document.getElementById('teacherModal');
  const courseModal = document.getElementById('courseModal');
  
  if (event.target === teacherModal) {
    closeTeacherModal();
  }
  if (event.target === courseModal) {
    closeCourseModal();
  }
}

// Закрытие модального окна при нажатии Escape
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeTeacherModal();
    closeCourseModal();
  }
});

// Обработка контактной формы
document.getElementById('contactForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const formData = new FormData(this);
  const data = Object.fromEntries(formData);
  
  // Формируем сообщение для Telegram
  const message = `
📞 <b>Yangi aloqa xabari</b>

👤 <b>Ism:</b> ${data.contactName || 'Ko\'rsatilmagan'}
📞 <b>Telefon:</b> ${data.contactPhone || 'Ko\'rsatilmagan'}
📱 <b>Telegram:</b> ${data.contactTelegram || 'Ko\'rsatilmagan'}
💬 <b>Xabar:</b> ${data.contactMessage || 'Ko\'rsatilmagan'}

⏰ <b>Vaqt:</b> ${new Date().toLocaleString('uz-UZ')}
  `;
  
  try {
    showNotification(getTranslation('notification.sending'), 'info');
    
    await sendToTelegram(message);
    
    showNotification(getTranslation('notification.success'), 'success');
    
    this.reset();
    
  } catch (error) {
    console.error('Ошибка отправки:', error);
    showNotification(getTranslation('notification.error'), 'error');
  }
});

// Обработка воспроизведения видео
document.querySelectorAll('.play-button').forEach(button => {
  button.addEventListener('click', function() {
    const videoCard = this.closest('.video-card');
    const videoInfo = videoCard.querySelector('.video-info h3');
    const videoTitle = videoInfo.textContent;
    
    // Определяем URL видео на основе заголовка
    let videoUrl = '';
    if (videoTitle.includes('TOPIK 1 Master Class')) {
      videoUrl = 'https://www.youtube.com/watch?v=ClOoshuwvUI';
    } else if (videoTitle.includes('TOPIK 2 Master Class')) {
      videoUrl = 'https://www.youtube.com/watch?v=dvALk2KFyi4';
    } else if (videoTitle.includes('TOPIK daraja olish')) {
      videoUrl = 'https://www.youtube.com/watch?v=5plMHt19H2w';
    }
    
    if (videoUrl) {
      window.open(videoUrl, '_blank');
    }
  });
});

// Обработка отправки формы регистрации на курс
document.getElementById('courseRegistrationForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const formData = new FormData(this);
  const data = Object.fromEntries(formData);
  
  // Проверяем обязательные поля
  if (!data.fullName || !data.phoneNumber || !data.telegramUsername || !data.location || !data.courseType) {
    showNotification(getTranslation('notification.course.error'), 'error');
    return;
  }
  
  // Формируем сообщение для Telegram
  const courseNames = {
    'topik1': 'TOPIK 1 tayyorlash',
    'topik2': 'TOPIK 2 tayyorlash',
    'beginner': 'Noldan boshlash',
    'individual': 'Individual darslar'
  };
  
  const message = `
🎓 <b>Yangi kurs ro'yxatdan o'tish</b>

👤 <b>Ism va familiya:</b> ${data.fullName}
📞 <b>Telefon raqam:</b> ${data.phoneNumber}
📱 <b>Telegram username:</b> ${data.telegramUsername}
🌍 <b>Mamlakat va shahar:</b> ${data.location}
📚 <b>Ilgari o'rganganmi:</b> ${data.previousStudy === 'yes' ? 'Ha' : 'Yo\'q'}
📊 <b>Hozirgi daraja:</b> ${data.currentLevel || 'Ko\'rsatilmagan'}
📖 <b>Kitob:</b> ${data.bookUsed || 'Ko\'rsatilmagan'}
🎯 <b>Kurs turi:</b> ${courseNames[data.courseType] || data.courseType}
💬 <b>Qo'shimcha ma'lumot:</b> ${data.additionalInfo || 'Ko\'rsatilmagan'}

⏰ <b>Vaqt:</b> ${new Date().toLocaleString('uz-UZ')}
  `;
  
  try {
    showNotification(getTranslation('notification.course.sending'), 'info');
    
    await sendToTelegram(message);
    
    showNotification(getTranslation('notification.course.success'), 'success');
    
    closeCourseModal();
    
  } catch (error) {
    console.error('Ошибка отправки:', error);
    showNotification(getTranslation('notification.error'), 'error');
  }
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
  console.log('JEONBUK KTM сайт загружен');
});
