function processOrder(orderId: number, onComplete: (id: number) => void) {
    console.log(`Processing order ${orderId}...`);
    onComplete(orderId);
}

processOrder(101, id => {
    console.log(`Order ${id} is ready`);
});

processOrder(102, id => {
    console.log(`Order ${id} is sent to delivery`);
});
