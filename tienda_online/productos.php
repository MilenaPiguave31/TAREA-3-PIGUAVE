<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=yes">
    <title>Tienda Tec | Productos y Carrito</title>
    <link rel="stylesheet" href="css/estilo.css">
</head>
<body>

<div class="shop-container">
    <div class="header-cart">
        <h1> Tienda Tec</h1>
        <div class="cart-summary">
            <span class="cart-icon"></span>
            <span class="cart-count" id="cartCountDisplay">0</span>
            <span class="cart-total" id="cartTotalDisplay">$0.00</span>
            <button class="view-cart-btn" id="openCartBtn">Ver carrito</button>
        </div>
    </div>


    <div id="productsGrid" class="products-grid"></div>
    <footer>* Agrega productos al carrito — actualización en tiempo real*</footer>
</div>


<div id="cartModal" class="cart-modal">
    <div class="cart-modal-content">
        <div class="cart-modal-header">
            <h2> Mi carrito de compras</h2>
            <button class="close-modal" id="closeModalBtn">&times;</button>
        </div>
        <div id="cartItemsContainer" class="cart-items-list">
            <div class="empty-message">El carrito está vacío</div>
        </div>
        <div class="cart-total-section">
            <span>Total a pagar:</span>
            <span id="modalTotalAmount">$0.00</span>
        </div>
        <div class="cart-actions">
            <button class="empty-cart-btn" id="emptyCartBtn">Vaciar carrito</button>
            <button class="checkout-btn" id="checkoutBtn">Finalizar compra</button>
        </div>
    </div>
</div>

<script>
  
    <?php
     
        $productos = [
            [
                'id' => 1,
                'nombre' => 'Aurora inalámbricos',
                'descripcion' => 'Audífonos con cancelación activa de ruido, 40h de batería y sonido Hi-Res.',
                'precio' => 89.99
            ],
            [
                'id' => 2,
                'nombre' => 'Mochila Nómada',
                'descripcion' => 'Mochila impermeable con puerto USB, acolchada para laptop de 15.6 pulgadas.',
                'precio' => 54.50
            ],
            [
                'id' => 3,
                'nombre' => 'Reloj inteligente Vivo',
                'descripcion' => 'Monitor cardíaco, GPS, resistencia al agua 5ATM, pantalla AMOLED.',
                'precio' => 129.99
            ],
            [
                'id' => 4,
                'nombre' => 'Lámpara LED escritorio',
                'descripcion' => 'Luz regulable, temperatura color ajustable, base metálica giratoria.',
                'precio' => 32.30
            ],
            [
                'id' => 5,
                'nombre' => 'Set tazas cerámica',
                'descripcion' => 'Pack 4 tazas artesanales esmaltadas, diseño minimalista y elegante.',
                'precio' => 27.45
            ],
            [
                'id' => 6,
                'nombre' => 'Teclado mecánico RGB',
                'descripcion' => 'Switch azul, retroiluminación RGB, anti-ghosting, cable USB-C.',
                'precio' => 79.90
            ]
        ];

    
        $productos_con_imagenes = [];
        $imgMap = [1=>20, 2=>26, 3=>42, 4=>55, 5=>68, 6=>82];
        
        foreach ($productos as $prod) {
            $imgNumber = $imgMap[$prod['id']] ?? 100;
            $finalImg = "https://picsum.photos/id/{$imgNumber}/400/280";
            
            $productos_con_imagenes[] = [
                'id' => $prod['id'],
                'nombre' => $prod['nombre'],
                'descripcion' => $prod['descripcion'],
                'precio' => $prod['precio'],
                'imagen' => $finalImg
            ];
        }
        
        $productos_json = json_encode($productos_con_imagenes, JSON_UNESCAPED_UNICODE);
        echo "const productosTienda = $productos_json;\n";
    ?>
</script>
<script src="script.js"></script>
</body>
</html>