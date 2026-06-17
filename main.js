// ==========================================
// EFECTOS VISUALES EXTRA
// ==========================================

// Desplazamiento suave (Smooth Scroll) para los enlaces del menú
document.querySelectorAll('.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Ajuste para la barra de navegación fija
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// LÓGICA DE LA CUENTA (MODAL)
// ==========================================

function toggleModal() {
    const modal = document.getElementById('auth-modal');
    modal.classList.toggle('active');
    document.body.style.overflow = modal.classList.contains('active') ? 'hidden' : 'auto';
}

// ==========================================
// SISTEMA INTERACTIVO DEL CARRITO DE COMPRAS
// ==========================================
let carrito = [];

function toggleCartModal() {
    const modal = document.getElementById('cart-modal');
    modal.classList.toggle('active');
    document.body.style.overflow = modal.classList.contains('active') ? 'hidden' : 'auto';
    if (modal.classList.contains('active')) {
        renderizarCarrito();
    }
}

function agregarAlCarrito(nombre, precio) {
    const itemExistente = carrito.find(item => item.nombre === nombre);
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    actualizarContadorNav();
    
    // Pequeño efecto visual de alerta (puedes cambiarlo por un toast/notificación más adelante)
    alert(`¡${nombre} se agregó al carrito!`);
}

function actualizarContadorNav() {
    const totalItems = carrito.reduce((acumulado, item) => acumulado + item.cantidad, 0);
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.innerText = totalItems;
    
    // Efecto visual: animar el contador cuando se agrega algo
    cartCountElement.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 200);
}

function cambiarCantidad(index, delta) {
    carrito[index].cantidad += delta;
    if (carrito[index].cantidad <= 0) {
        eliminarDelCarrito(index);
    } else {
        renderizarCarrito();
        actualizarContadorNav();
    }
}

function renderizarCarrito() {
    const container = document.getElementById('cart-items');
    const totalVal = document.getElementById('cart-total-val');
    
    if (carrito.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #777;">El carrito está vacío.</p>';
        totalVal.innerText = '0.00';
        return;
    }
    
    let html = '';
    let total = 0;
    
    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        
        html += `
            <div class="cart-item">
                <div>
                    <strong>${item.nombre}</strong>
                    <br><small style="color:#888;">$${item.precio.toFixed(2)} c/u</small>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                    <div style="display:flex; align-items:center; gap:5px; background: #efebe9; border-radius: 12px; padding: 2px 8px;">
                        <button onclick="cambiarCantidad(${index}, -1)" style="border:none; background:transparent; cursor:pointer; font-weight:bold; color:#6d4c41;">-</button>
                        <span style="color:#6d4c41; font-weight:bold; min-width:15px; text-align:center;">${item.cantidad}</span>
                        <button onclick="cambiarCantidad(${index}, 1)" style="border:none; background:transparent; cursor:pointer; font-weight:bold; color:#6d4c41;">+</button>
                    </div>
                    <span style="min-width:60px; text-align:right;">$${subtotal.toFixed(2)}</span>
                    <button class="btn-eliminar" onclick="eliminarDelCarrito(${index})">✕</button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
    totalVal.innerText = total.toFixed(2);
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    renderizarCarrito();
    actualizarContadorNav();
}

function cambiarMetodoPago() {
    const metodo = document.getElementById('metodo-pago').value;
    const seccionTarjeta = document.getElementById('datos-tarjeta');
    
    if (metodo === 'tarjeta') {
        seccionTarjeta.style.display = 'block';
    } else {
        seccionTarjeta.style.display = 'none';
    }
}

function procesarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío. Agrega productos primero.');
        return;
    }
    
    const metodo = document.getElementById('metodo-pago').value;
    if (!metodo) {
        alert('Por favor, selecciona un método de pago.');
        return;
    }
    
    if (metodo === 'tarjeta') {
        alert('💳 ¡Pago con tarjeta simulado con éxito! Tu orden inteligente está siendo preparada en Moka & Co.');
    } else {
        alert('💵 ¡Pedido Confirmado! Puedes pasar a pagar en caja al recibir tus productos.');
    }
    
    // Reiniciar Carrito
    carrito = [];
    actualizarContadorNav();
    toggleCartModal();
    document.getElementById('metodo-pago').value = '';
    document.getElementById('datos-tarjeta').style.display = 'none';
}

// ==========================================
// AVISOS LEGALES (MODAL)
// ==========================================

function toggleLegalModal(tipo) {
    const modal = document.getElementById('legal-modal');
    const titulo = document.getElementById('legal-title');
    const contenido = document.getElementById('legal-content');

    if (tipo === 'terminos') {
        titulo.innerText = 'Términos y Condiciones';
        contenido.innerHTML = `
            <p><strong>1. Uso de la plataforma:</strong> Al acceder a nuestra cafetería inteligente y usar nuestra plataforma web, aceptas regirte por estos términos.</p>
            <p><strong>2. Pedidos y Pagos:</strong> Los precios están en MXN. Moka & Co. se reserva el derecho de modificar el menú y los precios en cualquier momento.</p>
            <p><strong>3. Cancelaciones:</strong> Una vez que un pedido con tarjeta ha comenzado a prepararse, no se podrán realizar cancelaciones ni reembolsos en efectivo.</p>
            <p><strong>4. Propiedad Intelectual:</strong> Todo el contenido de este sitio web es propiedad exclusiva de Moka & Co.</p>
        `;
    } else if (tipo === 'privacidad') {
        titulo.innerText = 'Aviso de Privacidad';
        contenido.innerHTML = `
            <p><strong>1. Recopilación de datos:</strong> En Moka & Co. recopilamos tu nombre, correo electrónico y teléfono exclusivamente para gestionar tus pedidos y brindarte un servicio personalizado.</p>
            <p><strong>2. Protección de información:</strong> Tus datos de pago están cifrados y no los almacenamos en nuestros servidores.</p>
            <p><strong>3. Uso de la información:</strong> No compartiremos, venderemos ni alquilaremos tu información personal a terceros bajo ninguna circunstancia.</p>
            <p><strong>4. Derechos ARCO:</strong> Puedes solicitar el acceso, rectificación, cancelación u oposición al uso de tus datos escribiendo a nuestro correo de contacto.</p>
        `;
    }

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLegalModal() {
    document.getElementById('legal-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ==========================================
// LÓGICA DE LA IA BARISTA
// ==========================================

function toggleIA() {
    const body = document.getElementById('ai-barista-body');
    const icon = document.getElementById('ia-toggle-icon');
    if (body.style.display === 'none') {
        body.style.display = 'flex';
        icon.innerText = '▼';
    } else {
        body.style.display = 'none';
        icon.innerText = '▲';
    }
}

function handleIAKeyPress(e) {
    if (e.key === 'Enter') enviarMensajeIA();
}

function enviarMensajeIA() {
    const input = document.getElementById('ai-input');
    const text = input.value.trim().toLowerCase();
    if (!text) return;

    // Agrega mensaje del usuario
    agregarMensajeChat('user', input.value);
    input.value = '';

    // Simula la "mente" de la IA pensando y recomendando del menú con un pequeño retraso
    setTimeout(() => {
        let respuesta = "Suena bien. Te invito a checar nuestro menú, ¡seguro encuentras algo que te encantará!";
        
        if (text.includes('dulce') || text.includes('postre') || text.includes('chocolate')) {
            respuesta = "¡Claro! Si tienes antojo de algo dulce, te recomiendo muchísimo nuestro **Mocha** acompañado de un rico **Brownie** o unas **Donas** artesanales.";
        } else if (text.includes('salado') || text.includes('hambre') || text.includes('comer')) {
            respuesta = "Para calmar el hambre, nuestros **Baguettes** con aderezo pesto o el **Sándwich de Pavo** son opciones excelentes y llenadoras.";
        } else if (text.includes('fuerte') || text.includes('despertar') || text.includes('energia')) {
            respuesta = "¡Vamos a despertarte! Un **Espresso** doble extraído a alta presión o nuestro clásico **Americano** te darán toda la energía que necesitas.";
        } else if (text.includes('suave') || text.includes('leche') || text.includes('frio')) {
            respuesta = "Si buscas algo suave y equilibrado, un **Latte** o un **Cappuccino** calientito siempre caen bien al paladar.";
        } else if (text.includes('hola') || text.includes('buenos dias') || text.includes('buenas tardes')) {
            respuesta = "¡Hola de nuevo! Estoy listo para recomendarte lo mejor de Moka & Co. ¿Qué tipo de antojo tienes hoy?";
        } else if (text.includes('gracias')) {
            respuesta = "¡De nada! Aquí estoy si necesitas algo más. ☕";
        }

        agregarMensajeChat('ai', respuesta);
    }, 600);
}

function agregarMensajeChat(sender, text) {
    const chatBox = document.getElementById('ai-chat-box');
    const msgDiv = document.createElement('div');
    msgDiv.className = sender === 'user' ? 'user-message' : 'ai-message';
    // Simple formateo para que la IA resalte los nombres del menú en negrita
    msgDiv.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    chatBox.appendChild(msgDiv);
    
    // Auto-scroll hacia el último mensaje
    chatBox.scrollTop = chatBox.scrollHeight;
}

// ==========================================
// CIERRE GENERAL DE MODALES AL HACER CLIC FUERA
// ==========================================

window.onclick = function(event) {
    const authModal = document.getElementById('auth-modal');
    const cartModal = document.getElementById('cart-modal');
    const legalModal = document.getElementById('legal-modal');
    
    if (event.target === authModal) toggleModal();
    if (event.target === cartModal) toggleCartModal();
    if (event.target === legalModal) closeLegalModal();
}