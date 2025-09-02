
var btnSiOverflow = false


document.addEventListener("DOMContentLoaded", () => {
    const dates = {
        primera: {
            date: new Date(2025, 5, 5),
            title: "La primera vez que te escribi por ig 😭"
        },
        beso: {
            date: new Date(2025, 5, 14),
            title: "Primer beso 💘"
        },
        casa: {
            date: new Date(2025, 5, 30),
            title: "La primera vez que viniste a mi casa"
        },
        mama: {
            date: new Date(2025, 6, 14),
            title: "El día que tu mamá accedio a conocerme 💕"
        },
        padres: {
            date: new Date(2025, 6, 19),
            title: "Cuando conoci a tus a padres"
        },
        prenovios: {
            date: new Date(2025, 7, 1),
            title: "El día que quismos hacernos novios"
        },
        novios: {
            date: new Date(2025, 7, 2),
            title: "El día que nos hicimos novios 🥰"
        },
        asco: {
            date: new Date(2025, 7, 30),
            title: "😳"
        },
    }
    const datesContainer = document.querySelector(".list section")

    let c = 0
    for (let i in dates) {
        c++
        datesContainer.innerHTML += `
        <section class="date ${i}" style="transition: opacity ${0.5 + 0.2 * c}s ease-in">
            <h2>${dates[i].title}</h2>
            <div>${dates[i].date.toISOString().slice(0, 10)}</div>
        </section>
        `
    }

    // Botón "No" escurridizo
    const btnNo = document.getElementById('btnNo')
    const btnSi = document.getElementById('btnSi')
    const main = document.querySelector('.buttons')

    const imgDelante = document.getElementById('imgDelante');
    const imgDetras = document.getElementById('imgDetras');

    let btnSiScale = 1
    let tries = 0;
    
    btnNo.addEventListener('mouseenter', () => {
        const mainRect = main.getBoundingClientRect()
        const btnRect = btnNo.getBoundingClientRect()
        const maxLeft = mainRect.width - btnRect.width - 10
        const maxTop = 60 - btnRect.height
    
        // Ensure No button doesn't overlap Yes button
        const btnSiRect = btnSi.getBoundingClientRect();
        let randomLeft
        let randomTop
        do {
            randomLeft = Math.floor(Math.random() * maxLeft);
            randomTop = Math.floor(Math.random() * maxTop);
    
            const futureNoRect = {
                left: mainRect.left + randomLeft,
                top: mainRect.top + randomTop,
                right: mainRect.left + randomLeft + btnRect.width,
                bottom: mainRect.top + randomTop + btnRect.height
            };
    
            const overlap =
                futureNoRect.left < btnSiRect.right &&
                futureNoRect.right > btnSiRect.left &&
                futureNoRect.top < btnSiRect.bottom &&
                futureNoRect.bottom > btnSiRect.top;
    
            tries++;
            if (!overlap) {
                tries = 0
                break
            }
            if (tries > 20) {
                imgDetras.style.opacity = 1;
                imgDelante.style.opacity = 0;
                break
            }
        } while (true)
        btnNo.style.left = randomLeft + 'px'
        btnNo.style.top = randomTop + 'px'
        btnSiScale *= 1.12
        btnSi.style.transform = "scale(" + btnSiScale + ")"
    })

    const section1 = document.querySelector(".pregunta")
    const section2 = document.querySelector(".calc")

    btnSi.addEventListener("click", ()=> {
        imgDetras.style.opacity = 1;
        imgDelante.style.opacity = 0;

        setTimeout(()=> {
            section1.style.opacity = 0;

            section2.style.display = "block";
            section2.style.top = 0;
            section2.style.opacity = 1;

            // Progress bar logic
            const progressBar = document.getElementById('progressBar');
            const listSection = section2.querySelector('.list');
            let progress = 0;
            progressBar.style.width = '0%';
            listSection.style.opacity = 0;

            // Animate progress bar
            const duration = 2000;
            const interval = 30;
            const steps = duration / interval;
            let currentStep = 0;
            const timer = setInterval(() => {
                currentStep++;
                progress = Math.min(100, (currentStep / steps) * 100);
                progressBar.style.width = progress + '%';
                progressBar.textContent = Math.round(progress) + '%';
                if (progress >= 100) {
                    clearInterval(timer);
                    listSection.style.overflow = "auto";
                    listSection.style.height = "50vh";
                    listSection.style.opacity = 1;
                    listSection.classList.add("show")
                }
            }, interval);
        }, tries > 20 ? 100 : 1000)
    })
})