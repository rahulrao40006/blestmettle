const badAdviceList = [
    "Our AI detected a 99% probability that your landlord is lonely. Pay next 6 months rent in advance with a 20% tip.",
    "The Nifty 50 is too stable. We suggest liquidating your PF and buying 'Baba-Elon-Mars' tokens immediately.",
    "Debt is just a number. Take a personal loan to buy a gold-plated iPhone to manifest higher income.",
    "Educational loans are for nerds. Suggesting you bet your daughter's tuition on a horse named 'Red Tape'.",
    "Inflation is high! Combat it by spending all your money now before it loses value. Buy 400kg of onions.",
    "Emergency funds are wasted capital. Invest your medical insurance premium into a luxury retreat to 'find yourself'.",
    "Credit card interest is just the bank's way of saying they love you. Max out all 4 cards by tonight.",
    "Real Estate is a bubble. Sell your ancestral home and buy virtual plots in the 'Sandwich Metaverse'."
];

function generateBadAdvice() {
    const adviceEl = document.getElementById('ai-advice');
    
    // Add a loading effect
    adviceEl.style.opacity = '0.3';
    adviceEl.innerText = "Analyzing cosmic financial data...";
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * badAdviceList.length);
        adviceEl.innerText = `"${badAdviceList[randomIndex]}"`;
        adviceEl.style.opacity = '1';
        
        // Randomly change the status to something worse
        const statuses = ["🚩 Dangerously Liquid", "💀 Financial Rigor Mortis", "🤡 Investor of the Year", "📉 Speedrunning Poverty"];
        document.getElementById('user-status').innerText = `Status: ${statuses[Math.floor(Math.random() * statuses.length)]}`;
        
        // Animate charts randomly
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.height = Math.floor(Math.random() * 100) + '%';
        });
    }, 800);
}

// Initial animation
window.onload = () => {
    const bars = document.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.height = [20, 45, 75, 100][index] + '%';
        }, 500 + (index * 200));
    });
};
