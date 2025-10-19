document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-content h1');

    // Функция для имитации глитч-эффекта
    const applyGlitch = () => {
        heroTitle.classList.add('glitch');

        // Убираем класс через короткое время, чтобы создать эффект "вспышки"
        setTimeout(() => {
            heroTitle.classList.remove('glitch');
        }, 150); // Очень быстрое мерцание
    };

    // Применяем эффект при наведении
    heroTitle.addEventListener('mouseover', applyGlitch);
    
    // Опционально: применяем эффект при клике на кнопку
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', applyGlitch);
});



document.addEventListener('DOMContentLoaded', () => {
    // --- Имитация Данных Товаров (для реализма) ---
    const fakeProducts = [
        { id: 101, name: "SMART-JACKET BETA X-1", price: 999 },
        { id: 102, name: "FUSION SNEAKERS 700", price: 599 },
        { id: 103, name: "LED SCARF PRO-LITE", price: 199 },
        { id: 104, name: "NEURO-CAP V.2", price: 1299 },
        // Добавьте больше товаров, если расширяете HTML
    ];

    // --- Переменные для Корзины ---
    let cart = []; // Массив, где хранятся объекты {id, name, price, quantity}
    
    // Элементы DOM
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartCounterSpan = document.querySelector('.cart-counter');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    // --- ОСНОВНЫЕ ФУНКЦИИ КОРЗИНЫ ---

    /** Обновляет счетчик товаров в шапке */
    function updateCartCounter() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCounterSpan.textContent = totalItems;
    }

    /** Добавляет товар в массив корзины */
    function addToCart(productId) {
        const product = fakeProducts.find(p => p.id === productId);
        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            // Копируем свойства товара и добавляем quantity
            cart.push({ ...product, quantity: 1 }); 
        }
        
        updateCartCounter();
        console.log( cart);
    }

    /** Отображает содержимое массива cart в модальном окне */
    function renderCart() {
        cartItemsList.innerHTML = ''; // Очистка
        let total = 0;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<p class="empty-cart-message">Корзина пока пуста...</p>';
        } else {
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.classList.add('cart-item');
                
                itemElement.innerHTML = `
                    <span class="item-name">${item.name}</span>
                    <span class="item-quantity">x ${item.quantity}</span>
                    <span class="item-price">${item.price * item.quantity} ⚡</span>
                `;
                cartItemsList.appendChild(itemElement);
                total += item.price * item.quantity;
            });
        }
        cartTotalPrice.textContent = total;
    }

    // --- ОБРАБОТЧИКИ СОБЫТИЙ ---

    // 1. Привязка кнопок "Добавить в корзину"
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Получаем ID товара из data-атрибута родительской карточки
            const productId = parseInt(button.closest('.product-card').getAttribute('data-product-id'));
            addToCart(productId);
        });
    });

    // 2. Открытие Модального Окна
    openCartBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Предотвращаем переход по ссылке #
        renderCart(); 
        cartModal.style.display = 'flex';
    });

    // 3. Закрытие Модального Окна
    closeCartBtn.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    // 4. Закрытие по клику вне модального окна
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });
    
    // 5. Имитация фильтрации (добавляем класс "active" для визуального фидбека)
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // В реальном проекте здесь была бы логика фильтрации товаров
        });
    });

    // Инициализация счетчика при загрузке
    updateCartCounter();
});








// script.js

document.addEventListener('DOMContentLoaded', () => {
    // --- ИМИТАЦИЯ ДАННЫХ ТОВАРОВ (ОБНОВЛЕННЫЙ СПИСОК) ---
    const fakeProducts = [
        // Товары из Каталога
        { id: 101, name: "SMART-JACKET BETA X-1", price: 999 },
        { id: 102, name: "FUSION SNEAKERS 700", price: 599 },
        { id: 103, name: "LED SCARF PRO-LITE", price: 199 },
        { id: 104, name: "NEURO-CAP V.2", price: 1299 },
        // НОВЫЕ ТОВАРЫ ИЗ КОЛЛЕКЦИИ "CYBERPUNK GLITCH"
        { id: 201, name: "HOLO-TRENCHCOAT V-9", price: 1499 },
        { id: 202, name: "GLITCH-PANTS 1.1", price: 750 },
    ];
    
    // ... (Остальная логика корзины и обработчики событий остаются без изменений)
    // Код будет работать, потому что он ищет все кнопки '.add-to-cart-btn' 
    // и привязывает их к функции 'addToCart', используя 'data-product-id'.
    
    // ... (весь остальной код из предыдущего script.js)
});