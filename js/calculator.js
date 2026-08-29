/*=========================================================
        UJJAIN TRIP PLANNER
        calculator.js — Part 1A

    • Configuration
    • Budget Database
    • DOM References
    • Utility Functions
    • Budget Calculation Logic
=========================================================*/

"use strict";

/*=========================================================
                CONFIGURATION
=========================================================*/

const APP_CONFIG = {

    currency: "₹",

    locale: "en-IN",

    animationDuration: 800,

    maxBudget: 100000,

    chartColors: [

        "#FF9800",
        "#FFC107",
        "#FF5722",
        "#4CAF50",
        "#3F51B5",
        "#9C27B0"

    ]

};

/*=========================================================
                PRICE DATABASE
=========================================================*/

const PRICE_DB = {

    hotel: {

        budget: 1000,

        standard: 2500,

        premium: 4500,

        luxury: 7000

    },

    taxi: {

        local: 600,

        sedan: 1200,

        suv: 2000,

        luxury: 3500

    },

    food: {

        economy: 500,

        standard: 1000,

        premium: 1800

    },

    vip: {

        none: 0,

        mahakal: 250

    }

};

/*=========================================================
                DOM REFERENCES
=========================================================*/

const form = document.getElementById("budgetCalculatorForm");

const tripDays = document.getElementById("tripDays");

const travellers = document.getElementById("travellers");

const hotelType = document.getElementById("hotelType");

const taxiType = document.getElementById("taxiType");

const vipDarshan = document.getElementById("vipDarshan");

const foodBudget = document.getElementById("foodBudget");

const shoppingBudget = document.getElementById("shoppingBudget");

const miscBudget = document.getElementById("miscBudget");

const notes = document.getElementById("notes");

/*=========================================================
                RESULT ELEMENTS
=========================================================*/

const hotelExpense = document.getElementById("hotelExpense");

const foodExpense = document.getElementById("foodExpense");

const taxiExpense = document.getElementById("taxiExpense");

const vipExpense = document.getElementById("vipExpense");

const shoppingExpense = document.getElementById("shoppingExpense");

const miscExpense = document.getElementById("miscExpense");

const grandTotal = document.getElementById("grandTotal");

const summaryDays = document.getElementById("summaryDays");

const summaryPeople = document.getElementById("summaryPeople");

const perPersonCost = document.getElementById("perPersonCost");

const dailyBudget = document.getElementById("dailyBudget");

const progressFill = document.getElementById("budgetProgress");

/*=========================================================
                CHART VARIABLES
=========================================================*/

let budgetChart = null;

let currentBudget = {

    hotel: 0,

    food: 0,

    taxi: 0,

    vip: 0,

    shopping: 0,

    misc: 0,

    total: 0

};

/*=========================================================
                FORMAT CURRENCY
=========================================================*/

function formatCurrency(value){

    return APP_CONFIG.currency +

    Number(value).toLocaleString(APP_CONFIG.locale);

}

/*=========================================================
                SAFE NUMBER
=========================================================*/

function numberValue(element){

    return Number(element.value) || 0;

}

/*=========================================================
                RESET OUTPUT
=========================================================*/

function resetBudget(){

    currentBudget.hotel = 0;

    currentBudget.food = 0;

    currentBudget.taxi = 0;

    currentBudget.vip = 0;

    currentBudget.shopping = 0;

    currentBudget.misc = 0;

    currentBudget.total = 0;

}

/*=========================================================
                CALCULATE BUDGET
=========================================================*/

function calculateBudget(){

    resetBudget();

    const days = numberValue(tripDays);

    const people = numberValue(travellers);

    const hotel = numberValue(hotelType);

    const taxi = numberValue(taxiType);

    const vip = numberValue(vipDarshan);

    const food = numberValue(foodBudget);

    const shopping = numberValue(shoppingBudget);

    const misc = numberValue(miscBudget);

    /*-----------------------------
        HOTEL
    -----------------------------*/

    currentBudget.hotel =

    hotel * days;

    /*-----------------------------
        FOOD
    -----------------------------*/

    currentBudget.food =

    food * people * days;

    /*-----------------------------
        TAXI
    -----------------------------*/

    currentBudget.taxi =

    taxi * days;

    /*-----------------------------
        VIP DARSHAN
    -----------------------------*/

    currentBudget.vip =

    vip * people;

    /*-----------------------------
        SHOPPING
    -----------------------------*/

    currentBudget.shopping =

    shopping;

    /*-----------------------------
        MISC
    -----------------------------*/

    currentBudget.misc =

    misc;

    /*-----------------------------
        TOTAL
    -----------------------------*/

    currentBudget.total =

        currentBudget.hotel +

        currentBudget.food +

        currentBudget.taxi +

        currentBudget.vip +

        currentBudget.shopping +

        currentBudget.misc;

}

/*=========================================================
            UPDATE EXPENSE CARDS
=========================================================*/

function updateExpenseCards(){

    hotelExpense.textContent =

    formatCurrency(currentBudget.hotel);

    foodExpense.textContent =

    formatCurrency(currentBudget.food);

    taxiExpense.textContent =

    formatCurrency(currentBudget.taxi);

    vipExpense.textContent =

    formatCurrency(currentBudget.vip);

    shoppingExpense.textContent =

    formatCurrency(currentBudget.shopping);

    miscExpense.textContent =

    formatCurrency(currentBudget.misc);

    grandTotal.textContent =

    formatCurrency(currentBudget.total);

}

/*=========================================================
            UPDATE SUMMARY
=========================================================*/

function updateSummary(){

    const days = numberValue(tripDays);

    const people = numberValue(travellers);

    summaryDays.textContent =

    days + " Days";

    summaryPeople.textContent =

    people + " Traveller(s)";

    perPersonCost.textContent =

    formatCurrency(

        currentBudget.total / people

    );

    dailyBudget.textContent =

    formatCurrency(

        currentBudget.total / days

    );

}

/*=========================================================
            FORM SUBMIT
=========================================================*/

if(form){

    form.addEventListener("submit",function(e){

        e.preventDefault();

        calculateBudget();

        updateExpenseCards();

        updateSummary();

        // Chart update comes in Part 1B

    });

}

/*=========================================================
        UJJAIN TRIP PLANNER
        calculator.js — Part 1B

    • Chart.js Initialization
    • Budget Chart Updates
    • Progress Bar Animation
    • Live Form Updates
=========================================================*/

/*=========================================================
                CHART INITIALIZATION
=========================================================*/

function initializeChart(){

    const canvas = document.getElementById("budgetChart");

    if(!canvas) return;

    const ctx = canvas.getContext("2d");

    budgetChart = new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:[

                "Hotel",
                "Food",
                "Taxi",
                "VIP Darshan",
                "Shopping",
                "Miscellaneous"

            ],

            datasets:[{

                data:[0,0,0,0,0,0],

                backgroundColor:APP_CONFIG.chartColors,

                borderColor:"#ffffff",

                borderWidth:3,

                hoverOffset:15

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            cutout:"65%",

            animation:{

                duration:1000

            },

            plugins:{

                legend:{

                    position:"bottom",

                    labels:{

                        padding:20,

                        font:{

                            size:14,

                            weight:"600"

                        }

                    }

                },

                tooltip:{

                    callbacks:{

                        label:function(context){

                            return context.label +

                            ": " +

                            formatCurrency(context.raw);

                        }

                    }

                }

            }

        }

    });

}

/*=========================================================
                UPDATE CHART
=========================================================*/

function updateBudgetChart(){

    if(!budgetChart) return;

    budgetChart.data.datasets[0].data=[

        currentBudget.hotel,

        currentBudget.food,

        currentBudget.taxi,

        currentBudget.vip,

        currentBudget.shopping,

        currentBudget.misc

    ];

    budgetChart.update();

}

/*=========================================================
                PROGRESS BAR
=========================================================*/

function updateProgressBar(){

    if(!progressFill) return;

    let percentage=

    (currentBudget.total/

    APP_CONFIG.maxBudget)*100;

    if(percentage>100){

        percentage=100;

    }

    progressFill.style.width=

    percentage+"%";

}

/*=========================================================
                LIVE CALCULATION
=========================================================*/

function updateCalculator(){

    calculateBudget();

    updateExpenseCards();

    updateSummary();

    updateBudgetChart();

    updateProgressBar();

}

/*=========================================================
            LIVE FORM EVENTS
=========================================================*/

const liveInputs=[

    tripDays,

    travellers,

    hotelType,

    taxiType,

    vipDarshan,

    foodBudget,

    shoppingBudget,

    miscBudget

];

liveInputs.forEach(input=>{

    if(!input) return;

    input.addEventListener(

        "change",

        updateCalculator

    );

    input.addEventListener(

        "input",

        updateCalculator

    );

});

/*=========================================================
            RESET BUTTON (Optional)
=========================================================*/

const resetButton=

document.getElementById("resetBudget");

if(resetButton){

    resetButton.addEventListener(

        "click",

        ()=>{

            form.reset();

            updateCalculator();

        }

    );

}

/*=========================================================
        INITIALIZE ON PAGE LOAD
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        initializeChart();

        updateCalculator();

    }

);

/*=========================================================
        UJJAIN TRIP PLANNER
        calculator.js — Part 1C

    • PDF Export
    • FAQ Accordion
    • Newsletter Subscription
    • Share Budget
    • Back To Top
=========================================================*/

"use strict";

/*=========================================================
                PDF EXPORT
=========================================================*/

const downloadPDFBtn = document.getElementById("downloadPDF");

if(downloadPDFBtn){

    downloadPDFBtn.addEventListener("click",exportBudgetPDF);

}

function exportBudgetPDF(){

    const report = document.querySelector(".expense-breakdown");

    if(!report){

        alert("Budget report not found.");

        return;

    }

    const options={

        margin:10,

        filename:"Ujjain-Trip-Budget.pdf",

        image:{

            type:"jpeg",

            quality:0.98

        },

        html2canvas:{

            scale:2,

            useCORS:true

        },

        jsPDF:{

            unit:"mm",

            format:"a4",

            orientation:"portrait"

        }

    };

    html2pdf()

        .set(options)

        .from(report)

        .save();

}

/*=========================================================
                SHARE REPORT
=========================================================*/

const shareButton=document.getElementById("shareBudget");

if(shareButton){

    shareButton.addEventListener(

        "click",

        shareBudgetReport

    );

}

async function shareBudgetReport(){

    const message=

`My estimated Ujjain Trip Budget is ${formatCurrency(currentBudget.total)}.

Generated using Ujjain Trip Planner.`;

    if(navigator.share){

        try{

            await navigator.share({

                title:"Ujjain Trip Budget",

                text:message,

                url:window.location.href

            });

        }

        catch(error){

            console.log(error);

        }

    }

    else{

        navigator.clipboard.writeText(message);

        alert("Budget copied to clipboard.");

    }

}

/*=========================================================
                FAQ ACCORDION
=========================================================*/

const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const question=item.querySelector(".faq-question");

    question.addEventListener("click",()=>{

        faqItems.forEach(f=>{

            if(f!==item){

                f.classList.remove("active");

            }

        });

        item.classList.toggle("active");

    });

});

/*=========================================================
            NEWSLETTER SUBSCRIPTION
=========================================================*/

const newsletterForm=

document.getElementById("newsletterForm");

if(newsletterForm){

newsletterForm.addEventListener(

"submit",

function(e){

e.preventDefault();

const email=

this.querySelector("input").value.trim();

if(email===""){

alert("Please enter your email.");

return;

}

alert(

"Thank you for subscribing!\n\n"+

"Latest offers and travel tips will be sent to:\n\n"+

email

);

this.reset();

}

);

}

/*=========================================================
                BACK TO TOP
=========================================================*/

const backToTop=

document.getElementById("backToTop");

window.addEventListener(

"scroll",

()=>{

if(window.scrollY>400){

backToTop.classList.add("show");

}

else{

backToTop.classList.remove("show");

}

}

);

if(backToTop){

backToTop.addEventListener(

"click",

()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}

);

}

/*=========================================================
            SMALL BUTTON ANIMATIONS
=========================================================*/

document

.querySelectorAll(

".primary-btn,.secondary-btn"

)

.forEach(button=>{

button.addEventListener(

"mouseenter",

()=>{

button.style.transform=

"translateY(-4px) scale(1.02)";

}

);

button.addEventListener(

"mouseleave",

()=>{

button.style.transform=

"translateY(0) scale(1)";

}

);

});

/*=========================================================
        DOWNLOAD BUTTON EFFECT
=========================================================*/

if(downloadPDFBtn){

downloadPDFBtn.addEventListener(

"click",

()=>{

downloadPDFBtn.innerHTML=

'<i class="fas fa-spinner fa-spin"></i> Preparing PDF...';

setTimeout(()=>{

downloadPDFBtn.innerHTML=

'<i class="fas fa-download"></i> Download PDF';

},2500);

}

);

}

/*=========================================================
            SHARE BUTTON EFFECT
=========================================================*/

if(shareButton){

shareButton.addEventListener(

"click",

()=>{

shareButton.innerHTML=

'<i class="fas fa-check"></i> Shared';

setTimeout(()=>{

shareButton.innerHTML=

'<i class="fas fa-share-nodes"></i> Share Report';

},2000);

}

);

}

/*=========================================================
        UJJAIN TRIP PLANNER
        calculator.js — Part 1D

    • Page Loader
    • GSAP Animations
    • Counter Animation
    • Scroll Animations
    • Complete Page Initialization
=========================================================*/

"use strict";

/*=========================================================
                PAGE LOADER
=========================================================*/

function hidePageLoader() {

    const loader = document.getElementById("pageLoader");

    if (!loader) return;

    window.addEventListener("load", () => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

        loader.style.transition = "0.6s ease";

        setTimeout(() => {

            loader.remove();

        }, 700);

    });

}

/*=========================================================
                COUNTER ANIMATION
=========================================================*/

function animateCounter(element, target, prefix = "₹") {

    if (!element) return;

    let start = 0;

    const duration = 1200;

    const increment = target / (duration / 16);

    const timer = setInterval(() => {

        start += increment;

        if (start >= target) {

            start = target;

            clearInterval(timer);

        }

        element.textContent =
            prefix + Math.floor(start).toLocaleString("en-IN");

    }, 16);

}

/*=========================================================
            ANIMATE BUDGET VALUES
=========================================================*/

function animateBudgetCards() {

    animateCounter(hotelExpense, currentBudget.hotel);

    animateCounter(foodExpense, currentBudget.food);

    animateCounter(taxiExpense, currentBudget.taxi);

    animateCounter(vipExpense, currentBudget.vip);

    animateCounter(shoppingExpense, currentBudget.shopping);

    animateCounter(miscExpense, currentBudget.misc);

    animateCounter(grandTotal, currentBudget.total);

}

/*=========================================================
            GSAP HERO ANIMATION
=========================================================*/

function initializeGSAP() {

    if (typeof gsap === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    /* Hero */

    gsap.from(".calculator-hero .hero-content", {

        opacity: 0,

        y: 80,

        duration: 1,

        ease: "power3.out"

    });

    gsap.from(".calculator-box", {

        opacity: 0,

        y: 70,

        duration: 1.1,

        delay: .25,

        ease: "power3.out"

    });

    /* Expense Cards */

    gsap.utils.toArray(".expense-card").forEach((card) => {

        gsap.from(card, {

            opacity: 0,

            y: 70,

            duration: .8,

            scrollTrigger: {

                trigger: card,

                start: "top 85%"

            }

        });

    });

    /* Summary */

    gsap.utils.toArray(".summary-item").forEach((item) => {

        gsap.from(item, {

            opacity: 0,

            scale: .8,

            duration: .8,

            scrollTrigger: {

                trigger: item,

                start: "top 85%"

            }

        });

    });

    /* Tips */

    gsap.utils.toArray(".tip-card").forEach((tip) => {

        gsap.from(tip, {

            opacity: 0,

            y: 50,

            duration: .7,

            scrollTrigger: {

                trigger: tip,

                start: "top 85%"

            }

        });

    });

    /* CTA */

    gsap.from(".cta-box", {

        opacity: 0,

        scale: .9,

        duration: 1,

        scrollTrigger: {

            trigger: ".cta-box",

            start: "top 80%"

        }

    });

}

/*=========================================================
                CARD HOVER EFFECT
=========================================================*/

function initializeHoverEffects() {

    document

        .querySelectorAll(

            ".expense-card,.summary-item,.tip-card"

        )

        .forEach(card => {

            card.addEventListener("mouseenter", () => {

                gsap.to(card, {

                    y: -12,

                    duration: .3

                });

            });

            card.addEventListener("mouseleave", () => {

                gsap.to(card, {

                    y: 0,

                    duration: .3

                });

            });

        });

}

/*=========================================================
                BUTTON RIPPLE
=========================================================*/

function initializeRippleEffect() {

    document

        .querySelectorAll(

            ".calculate-btn,.primary-btn,.secondary-btn"

        )

        .forEach(button => {

            button.addEventListener("click", function (e) {

                const circle = document.createElement("span");

                const diameter = Math.max(

                    this.clientWidth,

                    this.clientHeight

                );

                circle.style.width =

                    circle.style.height =

                    diameter + "px";

                circle.style.left =

                    e.offsetX - diameter / 2 + "px";

                circle.style.top =

                    e.offsetY - diameter / 2 + "px";

                circle.classList.add("ripple");

                this.appendChild(circle);

                setTimeout(() => {

                    circle.remove();

                }, 600);

            });

        });

}

/*=========================================================
            FORM SUBMIT ANIMATION
=========================================================*/

if (form) {

    form.addEventListener("submit", () => {

        animateBudgetCards();

    });

}

/*=========================================================
            COMPLETE INITIALIZATION
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /* Loader */

    hidePageLoader();

    /* Chart */

    initializeChart();

    /* Initial Budget */

    updateCalculator();

    /* GSAP */

    initializeGSAP();

    /* Hover */

    initializeHoverEffects();

    /* Ripple */

    initializeRippleEffect();

    /* AOS */

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 900,

            once: true,

            easing: "ease-in-out"

        });

    }

    console.log(

        "%cUjjain Trip Planner Budget Calculator Loaded Successfully",

        "color:#ff9800;font-size:15px;font-weight:bold;"

    );

});

/*=========================================================
                END OF FILE
=========================================================*/