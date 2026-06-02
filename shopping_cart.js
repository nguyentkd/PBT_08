function createCart() {
    let items = [];
    let discount = { type: "none", value: 0 };

    const formatMoney = (value) => value.toLocaleString("vi-VN") + "đ";

    const getSubtotal = () => items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const getDiscountAmount = () => {
        const subtotal = getSubtotal();

        if (discount.type === "percent") {
            return subtotal * discount.value;
        }

        if (discount.type === "fixed") {
            return discount.value;
        }

        return 0;
    };

    return {
        addItem(product, quantity = 1) {
            const existingItem = items.find(item => item.id === product.id);

            if (existingItem) {
                existingItem.quantity += quantity;
                existingItem.name = product.name;
                existingItem.price = product.price;
                return;
            }

            items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity
            });
        },

        removeItem(productId) {
            items = items.filter(item => item.id !== productId);
        },

        updateQuantity(productId, newQuantity) {
            if (newQuantity <= 0) {
                this.removeItem(productId);
                return;
            }

            const item = items.find(entry => entry.id === productId);

            if (item) {
                item.quantity = newQuantity;
            }
        },

        getTotal() {
            return Math.max(getSubtotal() - getDiscountAmount(), 0);
        },

        applyDiscount(code) {
            const normalizedCode = String(code).toUpperCase();

            if (normalizedCode === "SALE10") {
                discount = { type: "percent", value: 0.1 };
            } else if (normalizedCode === "SALE20") {
                discount = { type: "percent", value: 0.2 };
            } else if (normalizedCode === "FREESHIP") {
                discount = { type: "fixed", value: 30000 };
            } else {
                discount = { type: "none", value: 0 };
            }

            return this.getTotal();
        },

        printCart() {
            const subtotal = getSubtotal();
            const discountAmount = getDiscountAmount();
            const total = this.getTotal();

            const rows = items.map((item, index) => ({
                No: index + 1,
                Product: item.name,
                Qty: item.quantity,
                Price: formatMoney(item.price),
                Total: formatMoney(item.price * item.quantity)
            }));

            if (rows.length === 0) {
                console.log("Cart is empty.");
                return;
            }

            console.table(rows);
            console.log(`Subtotal: ${formatMoney(subtotal)}`);

            if (discountAmount > 0) {
                console.log(`Discount: -${formatMoney(discountAmount)}`);
            }

            console.log(`Total: ${formatMoney(total)}`);
        },

        getItemCount() {
            return items.reduce((sum, item) => sum + item.quantity, 0);
        },

        clearCart() {
            items = [];
            discount = { type: "none", value: 0 };
        }
    };
}

if (require.main === module) {
    const cart = createCart();

    cart.addItem({ id: 1, name: "iPhone 16", price: 25990000 }, 1);
    cart.addItem({ id: 3, name: "AirPods Pro", price: 6990000 }, 2);
    cart.addItem({ id: 1, name: "iPhone 16", price: 25990000 }, 1);

    cart.printCart();
    cart.applyDiscount("SALE10");
    cart.printCart();
    console.log("Số SP:", cart.getItemCount());
    cart.removeItem(3);
    console.log("Sau xóa:", cart.getItemCount());
}

module.exports = { createCart };